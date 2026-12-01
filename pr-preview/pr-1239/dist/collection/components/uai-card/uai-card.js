import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
const SIZES = ['sm', 'md'];
// Activations that start on these elements belong to the child control, not to the card.
const INTERACTIVE_SELECTOR = 'a[href], button, input, select, textarea, summary, label, [contenteditable="true"], ' +
    '[role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="menuitem"], [role="tab"], ' +
    '[tabindex]:not([tabindex="-1"])';
/**
 * Structured surface for grouping related information, metrics, charts, and actions.
 * Use with `heading`, `description`, and named slots (`icon`, `actions`, `media`, `footer`) or `uai-card-*` subcomponents;
 * pair with `UaiGrid` for multi-card rows; set `clickable` when the whole card triggers one action (hover lifts the card); cards with their own controls stay passive.
 *
 * @slot - Main body content of the card (metrics, progress bars, charts, text, or `uai-card-body`).
 * @slot media - Optional top media or cover image.
 * @slot icon - Optional leading icon or `uai-icon-box` in the header.
 * @slot header - Optional custom header content or `uai-card-header`.
 * @slot actions - Optional trailing action controls (such as `uai-icon-button`) in the header.
 * @slot footer - Optional footer content or `uai-card-footer`.
 * @part card - The card surface container.
 * @part media - The top media container when rendered.
 * @part header - The header region when rendered.
 * @part body - The main content slot container.
 * @part footer - The footer region when rendered.
 */
export class UaiCard {
    constructor() {
        this.hasMediaSlot = false;
        this.hasIconSlot = false;
        this.hasHeaderSlot = false;
        this.hasActionsSlot = false;
        this.hasFooterSlot = false;
        /**
         * Spacing preset of the card layout (`sm` or `md`).
         * Use `sm` for compact KPI/indicator cards and `md` for cards with subtitle or full charts; pair with `heading` and `description`; avoid arbitrary padding overrides.
         */
        this.size = 'sm';
        /**
         * Primary title displayed in the card header.
         * Use a short noun phrase; pair with `description` or `slot="actions"`; avoid duplicating a `uai-card-title` inside `slot="header"`.
         */
        this.heading = '';
        /**
         * Supporting description displayed below `heading` in the card header.
         * Use to clarify metric scope or period; pair with `heading` and `size="md"`; avoid long paragraphs.
         */
        this.description = '';
        /**
         * Optional cover image URL rendered in the top media region.
         * Use for illustrated or editorial cards; pair with `imageAlt` when informative; avoid combining with `slot="media"`.
         */
        this.imageSrc = null;
        /**
         * Accessible alternative text for `imageSrc` (empty string when decorative).
         * Use to describe informative media; pair with `imageSrc`; avoid repeating the `heading` text.
         */
        this.imageAlt = '';
        /**
         * Explicit CSS height applied to the card host.
         * Use token-based values or `100%` when stretching in a grid; pair with `width`; avoid hardcoded pixel heights that clip dynamic content.
         */
        this.height = null;
        /**
         * Explicit CSS width applied to the card host.
         * Use `100%` or `fit-content` according to layout; pair with `UaiGrid` in multi-column rows; avoid fixed pixel widths in responsive layouts.
         */
        this.width = null;
        /**
         * Automation selector applied to the inner card surface.
         * Use in automated tests; pair with accessible role queries; avoid styling by this attribute.
         */
        this.dataTest = null;
        /**
         * Makes the whole card a single action: focusable, activated by click, Enter or Space, and lifted on hover.
         * Use when the card opens a detail or navigates; pair with `onUaiClick` and a descriptive `heading`; avoid placing other controls inside a clickable card (nested interactive elements); use a passive card with actions instead.
         */
        this.clickable = false;
        this.syncSlotFlags = () => {
            if (!this.el)
                return;
            this.routeLegacySubcomponents();
            this.hasMediaSlot = Boolean(this.el.querySelector('[slot="media"]'));
            this.hasIconSlot = Boolean(this.el.querySelector('[slot="icon"]'));
            this.hasHeaderSlot = Boolean(this.el.querySelector('[slot="header"]'));
            this.hasActionsSlot = Boolean(this.el.querySelector('[slot="actions"]'));
            this.hasFooterSlot = Boolean(this.el.querySelector('[slot="footer"]'));
        };
        this.handleClick = (event) => {
            if (!this.clickable || this.startsOnChildControl(event))
                return;
            this.uaiClick.emit();
        };
        this.handleKeyDown = (event) => {
            if (!this.clickable || event.target !== this.el)
                return;
            if (event.key !== 'Enter' && event.key !== ' ')
                return;
            event.preventDefault();
            this.uaiClick.emit();
        };
    }
    componentWillLoad() {
        this.routeLegacySubcomponents();
        this.syncSlotFlags();
    }
    routeLegacySubcomponents() {
        var _a;
        if (!((_a = this.el) === null || _a === void 0 ? void 0 : _a.children))
            return;
        Array.from(this.el.children).forEach((child) => {
            if (child.hasAttribute('slot'))
                return;
            if (child.tagName === 'UAI-CARD-HEADER')
                child.setAttribute('slot', 'header');
            if (child.tagName === 'UAI-CARD-FOOTER')
                child.setAttribute('slot', 'footer');
        });
    }
    startsOnChildControl(event) {
        for (const node of event.composedPath()) {
            if (node === this.surfaceRef)
                return false;
            if (node.nodeType === 1 && node.matches(INTERACTIVE_SELECTOR))
                return true;
        }
        return false;
    }
    resolveSize() {
        var _a;
        const candidate = (_a = this.size) !== null && _a !== void 0 ? _a : 'sm';
        if (SIZES.includes(candidate))
            return candidate;
        warnLegacyValue('uai-card', 'size', candidate, 'sm');
        return 'sm';
    }
    render() {
        var _a;
        const size = this.resolveSize();
        const hasMedia = Boolean(this.imageSrc) || this.hasMediaSlot;
        const hasHeadingText = Boolean(this.heading && this.heading.trim());
        const hasDescriptionText = Boolean(this.description && this.description.trim());
        const showHeader = hasHeadingText || hasDescriptionText || this.hasIconSlot || this.hasHeaderSlot || this.hasActionsSlot;
        const showFooter = this.hasFooterSlot;
        const hostStyle = {};
        if (this.width)
            hostStyle.width = this.width;
        if (this.height)
            hostStyle.height = this.height;
        return (h(Host, { key: 'f871c541554c09b7c475d3cc740f9712341dc21b', style: hostStyle, role: this.clickable ? 'button' : null, tabindex: this.clickable ? '0' : null, onKeyDown: this.handleKeyDown }, h("div", { key: '7b52c0ec84806564ff56fbab075ec6cad2afe7eb', part: "card", "data-test": this.dataTest, ref: (el) => (this.surfaceRef = el), onClick: this.handleClick, class: {
                card: true,
                'card--clickable': this.clickable,
                [`card--size-${size}`]: true,
                'card--has-header': showHeader,
                'card--has-footer': showFooter,
            } }, hasMedia ? (h("div", { class: "card__media", part: "media" }, this.imageSrc ? h("img", { class: "card__image", src: this.imageSrc, alt: (_a = this.imageAlt) !== null && _a !== void 0 ? _a : '' }) : null, h("slot", { name: "media", onSlotchange: this.syncSlotFlags }))) : (h("slot", { name: "media", onSlotchange: this.syncSlotFlags })), showHeader ? (h("div", { class: {
                card__header: true,
                'card__header--with-actions': this.hasActionsSlot,
            }, part: "header" }, this.hasIconSlot ? (h("div", { class: "card__icon" }, h("slot", { name: "icon", onSlotchange: this.syncSlotFlags }))) : (h("slot", { name: "icon", onSlotchange: this.syncSlotFlags })), h("div", { class: "card__header-main" }, h("slot", { name: "header", onSlotchange: this.syncSlotFlags }, hasHeadingText && h("p", { class: "card__heading" }, this.heading), hasDescriptionText && h("p", { class: "card__description" }, this.description))), this.hasActionsSlot ? (h("div", { class: "card__actions" }, h("slot", { name: "actions", onSlotchange: this.syncSlotFlags }))) : (h("slot", { name: "actions", onSlotchange: this.syncSlotFlags })))) : (h("div", { class: "card__region--empty", hidden: true }, h("slot", { name: "icon", onSlotchange: this.syncSlotFlags }), h("slot", { name: "header", onSlotchange: this.syncSlotFlags }), h("slot", { name: "actions", onSlotchange: this.syncSlotFlags }))), h("div", { key: '14d8c41790e5272cff3c8a92e17fe52b7ccd8ab9', class: "card__body", part: "body" }, h("slot", { key: '15a69e62bdc92817b89c4201e8a459ec56a80344', onSlotchange: this.syncSlotFlags })), showFooter ? (h("div", { class: "card__footer", part: "footer" }, h("slot", { name: "footer", onSlotchange: this.syncSlotFlags }))) : (h("div", { class: "card__region--empty", hidden: true }, h("slot", { name: "footer", onSlotchange: this.syncSlotFlags }))))));
    }
    static get is() { return "uai-card"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-card.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-card.css"]
        };
    }
    static get properties() {
        return {
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiCardSize",
                    "resolved": "\"md\" | \"sm\"",
                    "references": {
                        "UaiCardSize": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-card/uai-card.tsx",
                            "id": "src/components/uai-card/uai-card.tsx::UaiCardSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Spacing preset of the card layout (`sm` or `md`).\nUse `sm` for compact KPI/indicator cards and `md` for cards with subtitle or full charts; pair with `heading` and `description`; avoid arbitrary padding overrides."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size",
                "defaultValue": "'sm'"
            },
            "heading": {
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
                    "text": "Primary title displayed in the card header.\nUse a short noun phrase; pair with `description` or `slot=\"actions\"`; avoid duplicating a `uai-card-title` inside `slot=\"header\"`."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "heading",
                "defaultValue": "''"
            },
            "description": {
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
                    "text": "Supporting description displayed below `heading` in the card header.\nUse to clarify metric scope or period; pair with `heading` and `size=\"md\"`; avoid long paragraphs."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "description",
                "defaultValue": "''"
            },
            "imageSrc": {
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
                    "text": "Optional cover image URL rendered in the top media region.\nUse for illustrated or editorial cards; pair with `imageAlt` when informative; avoid combining with `slot=\"media\"`."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "image-src",
                "defaultValue": "null"
            },
            "imageAlt": {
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
                    "text": "Accessible alternative text for `imageSrc` (empty string when decorative).\nUse to describe informative media; pair with `imageSrc`; avoid repeating the `heading` text."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "image-alt",
                "defaultValue": "''"
            },
            "height": {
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
                    "text": "Explicit CSS height applied to the card host.\nUse token-based values or `100%` when stretching in a grid; pair with `width`; avoid hardcoded pixel heights that clip dynamic content."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "height",
                "defaultValue": "null"
            },
            "width": {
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
                    "text": "Explicit CSS width applied to the card host.\nUse `100%` or `fit-content` according to layout; pair with `UaiGrid` in multi-column rows; avoid fixed pixel widths in responsive layouts."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "width",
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
                    "text": "Automation selector applied to the inner card surface.\nUse in automated tests; pair with accessible role queries; avoid styling by this attribute."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            },
            "clickable": {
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
                    "text": "Makes the whole card a single action: focusable, activated by click, Enter or Space, and lifted on hover.\nUse when the card opens a detail or navigates; pair with `onUaiClick` and a descriptive `heading`; avoid placing other controls inside a clickable card (nested interactive elements); use a passive card with actions instead."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "clickable",
                "defaultValue": "false"
            }
        };
    }
    static get states() {
        return {
            "hasMediaSlot": {},
            "hasIconSlot": {},
            "hasHeaderSlot": {},
            "hasActionsSlot": {},
            "hasFooterSlot": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiClick",
                "name": "uaiClick",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when a `clickable` card is activated by click, Enter or Space; not emitted when the activation starts on a control inside the card."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get elementRef() { return "el"; }
}
