import { Host, h } from "@stencil/core";
import { warnDeprecated, warnLegacyValue } from "../../utils/deprecation";
const SIZES = ['sm', 'md'];
const HEADING_TAGS = ['h2', 'h3', 'h4', 'h5', 'h6', 'p'];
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
         * Use a short noun phrase; pair with `description`, `headingTag`, or `slot="actions"`; avoid duplicating a `uai-card-title` inside `slot="header"`.
         */
        this.heading = '';
        /**
         * Semantic HTML tag rendered for `heading` (`h2`, `h3`, `h4`, `h5`, `h6`, or `p`).
         * Use to match the surrounding document outline (`h3` by default); pair with `uai-section-title`; avoid skipping heading levels.
         */
        this.headingTag = 'h3';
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
            const children = Array.from(this.el.children);
            const hasDirectSlot = (name) => children.some((child) => child.getAttribute('slot') === name);
            this.hasMediaSlot = hasDirectSlot('media');
            this.hasIconSlot = hasDirectSlot('icon');
            this.hasHeaderSlot = hasDirectSlot('header');
            this.hasActionsSlot = hasDirectSlot('actions');
            this.hasFooterSlot = hasDirectSlot('footer');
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
            if (event.repeat)
                return;
            this.uaiClick.emit();
        };
    }
    componentWillLoad() {
        this.warnLegacyProps();
        this.routeLegacySubcomponents();
        this.syncSlotFlags();
    }
    warnLegacyProps() {
        if (this.selectable !== undefined) {
            warnDeprecated('uai-card', 'selectable', 'Use a uai-checkbox or uai-radio inside the card instead.');
        }
        if (this.selected !== undefined) {
            warnDeprecated('uai-card', 'selected', 'Use a uai-checkbox or uai-radio inside the card instead.');
        }
        if (this.bgColor !== undefined) {
            warnDeprecated('uai-card', 'bgColor', 'Surface color is fixed to --uai-surface-paper.');
        }
        if (this.borderColor !== undefined) {
            warnDeprecated('uai-card', 'borderColor', 'Border color is fixed to --uai-border-default.');
        }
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
    resolveHeadingTag() {
        var _a;
        const candidate = String((_a = this.headingTag) !== null && _a !== void 0 ? _a : 'h3');
        if (HEADING_TAGS.includes(candidate))
            return candidate;
        warnLegacyValue('uai-card', 'headingTag', candidate, 'h3');
        return 'h3';
    }
    render() {
        var _a;
        const size = this.resolveSize();
        const HeadingTag = this.resolveHeadingTag();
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
        return (h(Host, { key: 'df2c4b4c05d12c3f1bedb0a88a6065002fdb559c', style: hostStyle, role: this.clickable ? 'button' : null, tabindex: this.clickable ? '0' : null, onKeyDown: this.handleKeyDown }, h("div", { key: '05c46f7625e60ab3cde5ddaa58fcced3f3cd9c6a', part: "card", "data-test": this.dataTest, ref: (el) => (this.surfaceRef = el), onClick: this.handleClick, class: {
                card: true,
                'card--clickable': this.clickable,
                [`card--size-${size}`]: true,
                'card--has-header': showHeader,
                'card--has-footer': showFooter,
            } }, hasMedia ? (h("div", { class: "card__media", part: "media" }, this.imageSrc ? h("img", { class: "card__image", src: this.imageSrc, alt: (_a = this.imageAlt) !== null && _a !== void 0 ? _a : '' }) : null, h("slot", { name: "media", onSlotchange: this.syncSlotFlags }))) : (h("slot", { name: "media", onSlotchange: this.syncSlotFlags })), showHeader ? (h("div", { class: {
                card__header: true,
                'card__header--with-actions': this.hasActionsSlot,
            }, part: "header" }, this.hasIconSlot ? (h("div", { class: "card__icon" }, h("slot", { name: "icon", onSlotchange: this.syncSlotFlags }))) : (h("slot", { name: "icon", onSlotchange: this.syncSlotFlags })), h("div", { class: "card__header-main" }, h("slot", { name: "header", onSlotchange: this.syncSlotFlags }, hasHeadingText && h(HeadingTag, { class: "card__heading" }, this.heading), hasDescriptionText && h("p", { class: "card__description" }, this.description))), this.hasActionsSlot ? (h("div", { class: "card__actions" }, h("slot", { name: "actions", onSlotchange: this.syncSlotFlags }))) : (h("slot", { name: "actions", onSlotchange: this.syncSlotFlags })))) : (h("div", { class: "card__region--empty", hidden: true }, h("slot", { name: "icon", onSlotchange: this.syncSlotFlags }), h("slot", { name: "header", onSlotchange: this.syncSlotFlags }), h("slot", { name: "actions", onSlotchange: this.syncSlotFlags }))), h("div", { key: 'd8894224e2f2bd5fb2646bd1d6b1550d3d097f53', class: "card__body", part: "body" }, h("slot", { key: '627eb7448efd0a56f341e2ed8346befb98973da2', onSlotchange: this.syncSlotFlags })), showFooter ? (h("div", { class: "card__footer", part: "footer" }, h("slot", { name: "footer", onSlotchange: this.syncSlotFlags }))) : (h("div", { class: "card__region--empty", hidden: true }, h("slot", { name: "footer", onSlotchange: this.syncSlotFlags }))))));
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
                    "text": "Primary title displayed in the card header.\nUse a short noun phrase; pair with `description`, `headingTag`, or `slot=\"actions\"`; avoid duplicating a `uai-card-title` inside `slot=\"header\"`."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "heading",
                "defaultValue": "''"
            },
            "headingTag": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiCardHeadingTag",
                    "resolved": "\"h2\" | \"h3\" | \"h4\" | \"h5\" | \"h6\" | \"p\"",
                    "references": {
                        "UaiCardHeadingTag": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-card/uai-card.tsx",
                            "id": "src/components/uai-card/uai-card.tsx::UaiCardHeadingTag"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Semantic HTML tag rendered for `heading` (`h2`, `h3`, `h4`, `h5`, `h6`, or `p`).\nUse to match the surrounding document outline (`h3` by default); pair with `uai-section-title`; avoid skipping heading levels."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "heading-tag",
                "defaultValue": "'h3'"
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
            },
            "selectable": {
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
                    "tags": [{
                            "name": "deprecated",
                            "text": "Selection state does not exist in Figma UAI Card; use an explicit `uai-checkbox` or `uai-radio` inside the card instead."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "selectable"
            },
            "selected": {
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
                    "tags": [{
                            "name": "deprecated",
                            "text": "Selection state does not exist in Figma UAI Card; manage selection with `uai-checkbox` or `uai-radio` instead."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "selected"
            },
            "bgColor": {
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
                    "tags": [{
                            "name": "deprecated",
                            "text": "UAI Card always uses `--uai-surface-paper`; custom background colors are ignored."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "bg-color"
            },
            "borderColor": {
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
                    "tags": [{
                            "name": "deprecated",
                            "text": "UAI Card always uses `--uai-border-default`; custom border colors are ignored."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "border-color"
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
