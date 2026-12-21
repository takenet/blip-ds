'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-sR0KZkQo.js');
var uaiOverlay = require('./uai-overlay-BrJPYq2J.js');

const uaiTooltipCss = () => `:host{display:inline-block;vertical-align:middle}.tooltip__wrapper{display:inline-block;position:relative}.tooltip__trigger{display:inline-block}.tooltip__layer{position:fixed;inset:auto;-webkit-box-sizing:border-box;box-sizing:border-box;margin:0;padding:0;border:0;background:none;color:inherit;overflow:visible;pointer-events:none;z-index:9000}.tooltip__tip{--tooltip-bg:var(--uai-surface-inverse, #242729);--tooltip-arrow-size:var(--uai-sizing-2xs, 0.5rem);--tooltip-hairline:var(--uai-border-width-default, 1px);--tooltip-gap:calc(var(--tooltip-arrow-size) + var(--uai-spacing-3xs, 0.125rem));position:absolute;left:50%;-webkit-box-sizing:border-box;box-sizing:border-box;width:-webkit-max-content;width:-moz-max-content;width:max-content;min-width:var(--uai-sizing-lg, 1.5rem);max-width:var(--uai-width-tooltip, 15rem);padding:var(--uai-spacing-xs, 0.5rem);border-radius:var(--uai-radius-md, 0.5rem);background:var(--tooltip-bg);-webkit-box-shadow:var(--uai-elevation-2, 0px 6px 16px -4px rgba(0, 0, 0, 0.16));box-shadow:var(--uai-elevation-2, 0px 6px 16px -4px rgba(0, 0, 0, 0.16));color:var(--uai-content-inverse, #ffffff);font-family:var(--uai-font-family-sans, Figtree), sans-serif;white-space:break-spaces;cursor:default;visibility:hidden;opacity:0;pointer-events:none;-webkit-transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), visibility var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), visibility var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.tooltip__tip{-webkit-transition:none;transition:none}}.tooltip__tip--visible{visibility:visible;opacity:1}.tooltip__tip::before{content:"";left:50%;border:solid transparent;height:0;width:0;position:absolute;pointer-events:none;margin-left:calc(-1 * var(--tooltip-arrow-size));border-width:var(--tooltip-arrow-size)}.tooltip__tip--top-center,.tooltip__tip--top-left,.tooltip__tip--top-right{bottom:calc(100% + var(--tooltip-gap))}.tooltip__tip--top-center::before,.tooltip__tip--top-left::before,.tooltip__tip--top-right::before{top:100%;border-top-color:var(--tooltip-bg)}.tooltip__tip--top-left{left:0;-webkit-transform:translateX(-15%);transform:translateX(-15%)}.tooltip__tip--top-left::before{left:calc(15% + var(--tooltip-arrow-size))}.tooltip__tip--top-right{left:initial;right:0;-webkit-transform:translateX(15%);transform:translateX(15%)}.tooltip__tip--top-right::before{left:calc(85% - var(--tooltip-arrow-size))}.tooltip__tip--bottom-center,.tooltip__tip--top-center{-webkit-transform:translateX(-50%);transform:translateX(-50%)}.tooltip__tip--left-center,.tooltip__tip--right-center{-webkit-transform:translateX(0) translateY(-50%);transform:translateX(0) translateY(-50%)}.tooltip__tip--right-center,.tooltip__tip--right-top,.tooltip__tip--right-bottom{left:calc(100% + var(--tooltip-gap));top:50%}.tooltip__tip--right-center::before,.tooltip__tip--right-top::before,.tooltip__tip--right-bottom::before{left:calc(var(--tooltip-hairline) - var(--tooltip-arrow-size));top:50%;-webkit-transform:translateX(0) translateY(-50%);transform:translateX(0) translateY(-50%);border-right-color:var(--tooltip-bg)}.tooltip__tip--right-top{top:0}.tooltip__tip--right-top::before{top:40%}.tooltip__tip--right-bottom{top:initial;bottom:0}.tooltip__tip--right-bottom::before{top:60%}.tooltip__tip--bottom-center,.tooltip__tip--bottom-right,.tooltip__tip--bottom-left{top:calc(100% + var(--tooltip-gap))}.tooltip__tip--bottom-center::before,.tooltip__tip--bottom-right::before,.tooltip__tip--bottom-left::before{bottom:100%;border-bottom-color:var(--tooltip-bg)}.tooltip__tip--bottom-right{left:initial;right:0;-webkit-transform:translateX(15%);transform:translateX(15%)}.tooltip__tip--bottom-right::before{left:calc(85% - var(--tooltip-arrow-size))}.tooltip__tip--bottom-left{left:0;-webkit-transform:translateX(-15%);transform:translateX(-15%)}.tooltip__tip--bottom-left::before{left:calc(15% + var(--tooltip-arrow-size))}.tooltip__tip--left-center,.tooltip__tip--left-top,.tooltip__tip--left-bottom{left:auto;right:calc(100% + var(--tooltip-gap));top:50%}.tooltip__tip--left-center::before,.tooltip__tip--left-top::before,.tooltip__tip--left-bottom::before{left:auto;right:calc(var(--tooltip-hairline) - 2 * var(--tooltip-arrow-size));top:50%;-webkit-transform:translateX(0) translateY(-50%);transform:translateX(0) translateY(-50%);border-left-color:var(--tooltip-bg)}.tooltip__tip--left-top{top:0}.tooltip__tip--left-top::before{top:40%}.tooltip__tip--left-bottom{top:initial;bottom:0}.tooltip__tip--left-bottom::before{top:60%}.tooltip__text{--uai-typo-color:currentColor;display:block;white-space:break-spaces}@starting-style{.tooltip__tip--visible{visibility:hidden;opacity:0}}`;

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
/**
 * Find the first focusable control. A shadow host represents its internal control, if any;
 * its light DOM (such as dropdown panel items) is not part of the search.
 */
const findTrigger = (element) => {
    var _a;
    if (element.matches(FOCUSABLE))
        return element;
    const root = (_a = element.shadowRoot) !== null && _a !== void 0 ? _a : element;
    for (const child of Array.from(root.children)) {
        const trigger = findTrigger(child);
        if (trigger)
            return element.shadowRoot ? element : trigger;
    }
    return null;
};
const UaiTooltip = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.isVisible = false;
        this.tipId = `uai-tooltip-${++tooltipIds}`;
        // Not `popover`: in the custom elements build this class is the element itself, and a `popover` field would set the
        // element's own popover attribute in its constructor, which the browser refuses (the element never upgrades).
        this.usesPopover = uaiOverlay.supportsPopover();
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
    /** At most one trigger per element in the default slot. */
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
            deprecation.warnLegacyValue('uai-tooltip', 'position', this.position, position);
        return (index.h(index.Host, { key: '2a4735ed78ca2608cd600e028b9e574921de9f78' }, index.h("div", { key: '0e6e4d046bae9872f0ae1a4e33fadff4cde77172', class: "tooltip__wrapper", ref: (element) => (this.wrapper = element) }, index.h("div", { key: '69b334033186d3948816e869bc082b3cc37bcc8d', class: "tooltip__trigger", onMouseEnter: () => this.setVisibility(true), onMouseLeave: () => this.setVisibility(false), onFocusin: this.onFocusIn, onFocusout: () => this.setVisibility(false), "data-test": this.dataTest }, index.h("slot", { key: '91f5a12758b2fdab92e678b200578aecac3573cf', onSlotchange: this.onSlotChange })), index.h("div", { key: '8eedf0d56c756f3be271b9beaf516f70810ec012', class: "tooltip__layer", popover: this.usesPopover ? 'manual' : undefined, ref: (element) => (this.layer = element) }, index.h("div", { key: '489429f77deb4d102471f7442b237731aa88254c', id: this.tipId, ref: (element) => (this.tip = element), part: "tip", role: "tooltip", class: {
                tooltip__tip: true,
                [`tooltip__tip--${position}`]: true,
                'tooltip__tip--visible': this.isVisible,
            }, style: { maxWidth: this.maxWidthTooltip } }, index.h("uai-typo", { key: 'a6bfc662babb5e5ac2c8463ab71e753c750cb659', class: "tooltip__text", tag: "span", variant: "caption", margin: false }, this.textVerify))))));
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "tooltipText": [{
                "tooltipTextChanged": 0
            }],
        "maxWidth": [{
                "maxWidthChanged": 0
            }],
        "disabled": [{
                "disabledChanged": 0
            }]
    }; }
};
UaiTooltip.style = uaiTooltipCss();

exports.uai_tooltip = UaiTooltip;
