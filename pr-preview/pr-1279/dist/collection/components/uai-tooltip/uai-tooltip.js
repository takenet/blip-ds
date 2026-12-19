import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
import { supportsPopover } from "../../utils/uai-overlay";
const POSITIONS = [
    'top-center',
    'top-left',
    'top-right',
    'left-center',
    'left-top',
    'left-bottom',
    'bottom-center',
    'bottom-right',
    'bottom-left',
    'right-center',
    'right-top',
    'right-bottom',
];
let tooltipIds = 0;
const formatText = (text) => (text ? text.replace(/<br>/gi, '\r\n') : '');
/** What the browser focuses by itself (a tabindex makes anything focusable). */
const FOCUSABLE = 'a[href], area[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, [contenteditable=""], [contenteditable="true"], [tabindex]';
const tokens = (value) => (value || '').split(/\s+/).filter(Boolean);
const isCustomElement = (element) => element.tagName.includes('-');
/**
 * The trigger inside a slotted element: the element itself or its first descendant that is focusable or a component.
 * It does not look into the light DOM of a component (the items of a dropdown panel are not the trigger).
 */
const findTrigger = (element) => {
    if (element.matches(FOCUSABLE) || isCustomElement(element))
        return element;
    for (const child of Array.from(element.children)) {
        const trigger = findTrigger(child);
        if (trigger)
            return trigger;
    }
    return null;
};
/**
 * Short supplementary text shown on hover or keyboard focus of the wrapped element.
 * Use for brief hints; pair with UaiThemeProvider; avoid essential information or interactive content.
 *
 * The tip opens in the top layer (Popover API; `position: fixed` where it is missing), in a layer laid over the
 * wrapped element, so a container that scrolls or clips (`overflow`) around it does not cut it.
 *
 * The trigger in the slot (each slotted element or its first focusable descendant, without looking into the light DOM of
 * another component) is described by the tooltip text: the component keeps a hidden copy of the text in its light DOM
 * and adds its id to the trigger's `aria-describedby` (an id does not cross a shadow root). When the trigger is a
 * component (a uai-button), the element that gets the focus inside its shadow root gets the description through
 * `ariaDescribedByElements`. Other elements that get the focus in the slot are not described.
 *
 * @slot - The element that triggers the tooltip.
 * @part tip - The floating tooltip container.
 */
export class UaiTooltip {
    constructor() {
        this.isVisible = false;
        this.tipId = `uai-tooltip-${++tooltipIds}`;
        // Not `popover`: in the custom elements build this class is the element itself, and a `popover` field would set the
        // element's own popover attribute in its constructor, which the browser refuses (the element never upgrades).
        this.usesPopover = supportsPopover();
        this.frame = 0;
        /** Whether the layer is open (in the top layer, or shown where the Popover API is missing). */
        this.layerOpen = false;
        /** Bumped by every open and close: a fade-out that ends after the tooltip reopened does not close it. */
        this.closing = 0;
        /** Elements that got the description's id in their aria-describedby. */
        this.described = new Set();
        /** Elements inside a shadow root under the slot (a uai-button's inner button) that got it in ariaDescribedByElements. */
        this.reflected = new Set();
        /** Tooltip text; <br> breaks the line. Use short hints; pair with the wrapped element; avoid essential information. */
        this.tooltipText = 'Tooltip';
        /** Prevents the tooltip from showing. Use when the wrapped element is unavailable; pair with explanatory text elsewhere. */
        this.disabled = false;
        /** Placement relative to the wrapped element. Use the side with free space; avoid covering related content. */
        this.position = 'left-center';
        /** Maximum tooltip width as a CSS length. Defaults to the width/tooltip token; use for long text; avoid widths narrower than the content needs. */
        this.maxWidth = null;
        /** Test selector on the trigger wrapper. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dataTest = null;
        /**
         * Escape closes the tooltip first and is used up there, as the top overlay (the same rule as UaiOverlay): a modal or
         * overlay below it closes on the next Escape.
         */
        this.onDocumentKeyDown = (event) => {
            if (event.key !== 'Escape' || !this.isVisible)
                return;
            event.stopPropagation();
            event.preventDefault();
            this.isVisible = false;
        };
        this.onSlotChange = () => this.describeTriggers();
        /**
         * The element that got the focus inside the shadow root of a trigger (the inner button of a uai-button) is described
         * from then on, until the trigger leaves the slot or the tooltip is disabled. Any other element that gets the focus in
         * the slot (a second button, an item of a dropdown panel) is left as it is.
         */
        this.onFocusIn = (event) => {
            var _a;
            this.setVisibility(true);
            if (this.disabled)
                return;
            const focused = (_a = event.composedPath) === null || _a === void 0 ? void 0 : _a.call(event)[0];
            if ((focused === null || focused === void 0 ? void 0 : focused.nodeType) === 1 && this.insideTrigger(focused, this.triggers()))
                this.describe(focused);
        };
    }
    /** Shows the tooltip. Use for imperative control; pair with invisible. Avoid calling it while disabled. */
    async visible() {
        this.isVisible = true;
    }
    /** Hides the tooltip. Use for imperative control; pair with visible. Avoid leaving it open after the task ends. */
    async invisible() {
        this.isVisible = false;
    }
    tooltipTextChanged() {
        this.textVerify = formatText(this.tooltipText);
        if (this.description)
            this.description.textContent = this.textVerify;
    }
    maxWidthChanged() {
        this.maxWidthTooltip = this.maxWidth;
    }
    disabledChanged() {
        if (this.disabled)
            this.isVisible = false;
        this.describeTriggers();
    }
    componentDidLoad() {
        this.describeTriggers();
    }
    componentDidRender() {
        if (this.isVisible)
            this.openLayer();
        else if (this.layerOpen)
            this.closeLayerAfterFade();
    }
    disconnectedCallback() {
        // Taken out of the page: closed, so being put back and shown again opens it as new.
        this.isVisible = false;
        this.closeLayer();
    }
    /** Lays the layer over the wrapped element, in viewport coordinates: the tip keeps its place around it. */
    place() {
        var _a;
        if (!this.wrapper || !this.layer)
            return;
        const box = this.wrapper.getBoundingClientRect();
        if (box.top === ((_a = this.placed) === null || _a === void 0 ? void 0 : _a.top) &&
            box.left === this.placed.left &&
            box.width === this.placed.width &&
            box.height === this.placed.height)
            return;
        this.placed = box;
        const style = this.layer.style;
        style.top = `${box.top}px`;
        style.left = `${box.left}px`;
        style.width = `${box.width}px`;
        style.height = `${box.height}px`;
    }
    /**
     * While shown, the layer follows the wrapped element on every frame: a scroll anywhere (also inside a shadow root, as
     * a uai-modal's body, whose scroll does not reach the window), a resize, a reflow or an animation that moves it (a
     * modal opening). It only reads the element's box and writes when it moved; it stops when the tooltip closes.
     */
    follow(active) {
        if (typeof requestAnimationFrame === 'undefined')
            return;
        cancelAnimationFrame(this.frame);
        this.frame = 0;
        if (!active)
            return;
        const tick = () => {
            var _a;
            // The wrapped element lost its layout box (a dialog closed around it, display: none above it): nothing to point at,
            // so the tooltip closes and the loop stops. Out of the visible area it still has a box and keeps following.
            if (!((_a = this.wrapper) === null || _a === void 0 ? void 0 : _a.isConnected) || this.wrapper.getClientRects().length === 0) {
                this.frame = 0;
                this.isVisible = false;
                return;
            }
            this.place();
            this.frame = requestAnimationFrame(tick);
        };
        this.frame = requestAnimationFrame(tick);
    }
    openLayer() {
        this.closing++;
        if (!this.layer)
            return;
        if (this.layerOpen)
            return;
        this.placed = undefined;
        this.place();
        this.layerOpen = true;
        // While open, Escape pressed anywhere (the focus may be on an element around the trigger, as a uai-nav-tree item)
        // hides it without moving the focus.
        document.addEventListener('keydown', this.onDocumentKeyDown, true);
        if (this.usesPopover && !this.layer.matches(':popover-open'))
            this.layer.showPopover();
        this.follow(true);
    }
    closeLayer() {
        var _a;
        this.closing++;
        this.follow(false);
        if (!this.layerOpen)
            return;
        this.layerOpen = false;
        document.removeEventListener('keydown', this.onDocumentKeyDown, true);
        if (this.usesPopover && ((_a = this.layer) === null || _a === void 0 ? void 0 : _a.matches(':popover-open')))
            this.layer.hidePopover();
    }
    /**
     * The tip fades out before the layer closes: after the fade that is running ends (or is cancelled), at once when none
     * is (no transition, reduced motion, hidden before it was painted). It waits on the animations' own finish and cancel
     * events, not on promises: a page may replace Promise with a polyfill without allSettled (an older Portal), and the
     * layer would then stay open in the top layer.
     */
    closeLayerAfterFade() {
        var _a, _b, _c;
        const running = (_c = (_b = (_a = this.tip) === null || _a === void 0 ? void 0 : _a.getAnimations) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : [];
        if (!running.length) {
            this.closeLayer();
            return;
        }
        const ticket = ++this.closing;
        let left = running.length;
        const ended = () => {
            left -= 1;
            if (left === 0 && ticket === this.closing && !this.isVisible)
                this.closeLayer();
        };
        running.forEach((animation) => {
            if (animation.playState === 'finished' || animation.playState === 'idle')
                ended();
            else {
                const once = () => {
                    animation.removeEventListener('finish', once);
                    animation.removeEventListener('cancel', once);
                    ended();
                };
                animation.addEventListener('finish', once);
                animation.addEventListener('cancel', once);
            }
        });
    }
    componentWillLoad() {
        this.textVerify = formatText(this.tooltipText);
        this.maxWidthTooltip = this.maxWidth;
    }
    /** The description element, put back in the light DOM if the content around it was replaced. */
    ensureDescription() {
        if (!this.description) {
            this.description = this.el.ownerDocument.createElement('span');
            this.description.id = `${this.tipId}-description`;
            this.description.className = 'uai-tooltip__description';
            this.description.hidden = true;
        }
        this.description.textContent = this.textVerify;
        if (this.description.parentNode !== this.el)
            this.el.appendChild(this.description);
        return this.description;
    }
    /**
     * The triggers in the slot, in the light DOM: for each slotted element, itself or its first descendant that is
     * focusable or a component (see findTrigger).
     */
    triggers() {
        return Array.from(this.el.children).flatMap((child) => {
            if (child === this.description || child.hasAttribute('slot'))
                return [];
            const target = findTrigger(child);
            return target ? [target] : [];
        });
    }
    /** Whether an element is inside the shadow root of a trigger (also through nested shadow roots). */
    insideTrigger(element, triggers) {
        for (let host = element.getRootNode().host; host; host = host.getRootNode().host) {
            if (triggers.includes(host))
                return true;
        }
        return false;
    }
    /** Points the focusable elements in the slot to the description; takes it away from them while disabled. */
    describeTriggers() {
        if (this.disabled) {
            this.undescribe();
            return;
        }
        const description = this.ensureDescription();
        const triggers = this.triggers();
        const focusable = new Set(triggers.filter((element) => element.matches(FOCUSABLE)));
        this.described.forEach((element) => {
            if (!focusable.has(element))
                this.removeToken(element, description.id);
        });
        this.reflected.forEach((element) => {
            if (!this.insideTrigger(element, triggers))
                this.unreflect(element, description);
        });
        focusable.forEach((element) => this.describe(element));
    }
    /**
     * Describes an element: by id when it is in the description's tree, by ariaDescribedByElements when it is inside a
     * shadow root under the slot (an element may point to one in an ancestor tree; the browser has to support it).
     */
    describe(element) {
        var _a;
        const description = this.ensureDescription();
        if (element.getRootNode() === description.getRootNode()) {
            const ids = tokens(element.getAttribute('aria-describedby'));
            if (!ids.includes(description.id))
                element.setAttribute('aria-describedby', [...ids, description.id].join(' '));
            this.described.add(element);
            return;
        }
        const target = element;
        if (!('ariaDescribedByElements' in target))
            return;
        const elements = (_a = target.ariaDescribedByElements) !== null && _a !== void 0 ? _a : [];
        if (!elements.includes(description))
            target.ariaDescribedByElements = [...elements, description];
        this.reflected.add(target);
    }
    removeToken(element, id) {
        const ids = tokens(element.getAttribute('aria-describedby')).filter((token) => token !== id);
        if (ids.length)
            element.setAttribute('aria-describedby', ids.join(' '));
        else
            element.removeAttribute('aria-describedby');
        this.described.delete(element);
    }
    undescribe() {
        if (!this.description)
            return;
        const description = this.description;
        this.described.forEach((element) => this.removeToken(element, description.id));
        this.reflected.forEach((element) => this.unreflect(element, description));
    }
    unreflect(element, description) {
        var _a;
        const elements = ((_a = element.ariaDescribedByElements) !== null && _a !== void 0 ? _a : []).filter((candidate) => candidate !== description);
        element.ariaDescribedByElements = elements.length ? elements : null;
        this.reflected.delete(element);
    }
    setVisibility(value) {
        this.isVisible = this.disabled ? false : value;
    }
    render() {
        const position = POSITIONS.find((candidate) => candidate === this.position) || 'left-center';
        if (position !== this.position)
            warnLegacyValue('uai-tooltip', 'position', this.position, position);
        return (h(Host, { key: '7e14c7501b30ac70985cd475919f8fe51f2f36cc' }, h("div", { key: 'f15d79bf2c9391fed62386fb125d70fbbc4ad366', class: "tooltip__wrapper", ref: (element) => (this.wrapper = element) }, h("div", { key: '45134c4797f444ad1bacf358d3f55126cc6ca718', class: "tooltip__trigger", onMouseEnter: () => this.setVisibility(true), onMouseLeave: () => this.setVisibility(false), onFocusin: this.onFocusIn, onFocusout: () => this.setVisibility(false), "data-test": this.dataTest }, h("slot", { key: '1d8484c1d42a3685f8bb50b7efd73b5ecf203cba', onSlotchange: this.onSlotChange })), h("div", { key: '37f167c6e59bfbacefec90dc386b48af863771bb', class: "tooltip__layer", popover: this.usesPopover ? 'manual' : undefined, ref: (element) => (this.layer = element) }, h("div", { key: 'bcee9f84bb7a6f9b56bb6907b34bc16f7dd2eabe', id: this.tipId, ref: (element) => (this.tip = element), part: "tip", role: "tooltip", class: {
                tooltip__tip: true,
                [`tooltip__tip--${position}`]: true,
                'tooltip__tip--visible': this.isVisible,
            }, style: { maxWidth: this.maxWidthTooltip } }, h("uai-typo", { key: '09cac61425138eaf84ef840df9d5c339e0cc18dd', class: "tooltip__text", tag: "span", variant: "caption", margin: false }, this.textVerify))))));
    }
    static get is() { return "uai-tooltip"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-tooltip.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-tooltip.css"]
        };
    }
    static get properties() {
        return {
            "tooltipText": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Tooltip text; <br> breaks the line. Use short hints; pair with the wrapped element; avoid essential information."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "tooltip-text",
                "defaultValue": "'Tooltip'"
            },
            "disabled": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Prevents the tooltip from showing. Use when the wrapped element is unavailable; pair with explanatory text elsewhere."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "disabled",
                "defaultValue": "false"
            },
            "position": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiTooltipPositionType",
                    "resolved": "\"bottom-center\" | \"bottom-left\" | \"bottom-right\" | \"left-bottom\" | \"left-center\" | \"left-top\" | \"right-bottom\" | \"right-center\" | \"right-top\" | \"top-center\" | \"top-left\" | \"top-right\"",
                    "references": {
                        "UaiTooltipPositionType": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-tooltip/uai-tooltip.tsx",
                            "id": "src/components/uai-tooltip/uai-tooltip.tsx::UaiTooltipPositionType"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Placement relative to the wrapped element. Use the side with free space; avoid covering related content."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "position",
                "defaultValue": "'left-center'"
            },
            "maxWidth": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Maximum tooltip width as a CSS length. Defaults to the width/tooltip token; use for long text; avoid widths narrower than the content needs."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "max-width",
                "defaultValue": "null"
            },
            "dataTest": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Test selector on the trigger wrapper. Use for automation; pair with semantic queries. Avoid styling by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "isVisible": {},
            "textVerify": {},
            "maxWidthTooltip": {}
        };
    }
    static get methods() {
        return {
            "visible": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Shows the tooltip. Use for imperative control; pair with invisible. Avoid calling it while disabled.",
                    "tags": []
                }
            },
            "invisible": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Hides the tooltip. Use for imperative control; pair with visible. Avoid leaving it open after the task ends.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "tooltipText",
                "methodName": "tooltipTextChanged"
            }, {
                "propName": "maxWidth",
                "methodName": "maxWidthChanged"
            }, {
                "propName": "disabled",
                "methodName": "disabledChanged"
            }];
    }
}
