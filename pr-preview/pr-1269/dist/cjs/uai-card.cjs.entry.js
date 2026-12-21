'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-eG43KjSD.js');

const uaiCardCss = () => `:host{display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;min-width:0}.card{position:relative;display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;-ms-flex-align:stretch;align-items:stretch;-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;min-width:0;overflow:hidden;border:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-radius:var(--uai-radius-xl, 1rem);background-color:var(--uai-surface-paper, #ffffff);color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree);text-align:start}:host([clickable]){outline:none;cursor:var(--uai-card-interactive-cursor, pointer)}:host([clickable]) .card{-webkit-transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){:host([clickable]) .card{-webkit-transition:none;transition:none}}:host([clickable]:hover) .card{-webkit-transform:var(--uai-card-hover-transform, translateY(calc(-1 * var(--uai-spacing-2xs, 0.25rem))));transform:var(--uai-card-hover-transform, translateY(calc(-1 * var(--uai-spacing-2xs, 0.25rem))));-webkit-box-shadow:var(--uai-card-hover-shadow, var(--uai-elevation-2, 0px 6px 16px -4px rgba(0, 0, 0, 0.16)));box-shadow:var(--uai-card-hover-shadow, var(--uai-elevation-2, 0px 6px 16px -4px rgba(0, 0, 0, 0.16)))}:host([clickable]:active) .card{-webkit-transform:none;transform:none;-webkit-box-shadow:none;box-shadow:none}:host([clickable]:focus-visible) .card{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}@media (prefers-reduced-motion: reduce){:host([clickable]:hover) .card{-webkit-transform:none;transform:none}}.card__media{position:relative;width:100%;overflow:hidden;-ms-flex-negative:0;flex-shrink:0}.card__image{display:block;width:100%;max-height:calc(var(--uai-sizing-4xl, 4rem) * 2.5);-o-object-fit:cover;object-fit:cover}.card__header{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-md, 1rem);-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;padding-top:var(--uai-spacing-lg, 1.5rem);padding-right:var(--uai-spacing-lg, 1.5rem);padding-bottom:var(--uai-spacing-xs, 0.5rem);padding-left:var(--uai-spacing-lg, 1.5rem);-ms-flex-negative:0;flex-shrink:0}.card__header--with-actions{gap:var(--uai-spacing-xs, 0.5rem);padding-top:var(--uai-spacing-md, 1rem);padding-right:var(--uai-spacing-md, 1rem)}.card--size-md .card__header{gap:var(--uai-spacing-lg, 1.5rem);padding-top:var(--uai-spacing-lg, 1.5rem);padding-right:var(--uai-spacing-lg, 1.5rem);padding-bottom:var(--uai-spacing-md, 1rem);padding-left:var(--uai-spacing-lg, 1.5rem)}.card--size-md .card__header--with-actions{padding-right:var(--uai-spacing-md, 1rem)}.card__icon{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;-ms-flex-negative:0;flex-shrink:0}.card__header-main{display:-ms-flexbox;display:flex;-ms-flex:1 1 0%;flex:1 1 0%;-ms-flex-direction:column;flex-direction:column;-ms-flex-align:start;align-items:flex-start;-ms-flex-pack:center;justify-content:center;gap:var(--uai-spacing-2xs, 0.25rem);min-width:0}.card__heading{margin:0;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree);font-size:var(--uai-title-font-size, 1rem);font-weight:var(--uai-font-weight-medium, 500);line-height:var(--uai-title-line-height, 1.5rem);letter-spacing:var(--uai-letter-spacing-normal, 0px)}.card__description{margin:0;width:100%;color:var(--uai-content-secondary, #5f676d);font-family:var(--uai-font-family-sans, Figtree);font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-body-base-line-height, 1.375rem);letter-spacing:var(--uai-letter-spacing-normal, 0px)}.card__actions{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-negative:0;flex-shrink:0}.card__body{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;-ms-flex-align:stretch;align-items:stretch;gap:var(--uai-spacing-xs, 0.5rem);-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;min-width:0;padding-top:var(--uai-spacing-lg, 1.5rem);padding-right:var(--uai-spacing-lg, 1.5rem);padding-bottom:var(--uai-spacing-lg, 1.5rem);padding-left:var(--uai-spacing-lg, 1.5rem)}.card--has-header .card__body{padding-top:var(--uai-spacing-xs, 0.5rem)}.card--size-md.card--has-header .card__body{padding-top:var(--uai-spacing-md, 1rem)}.card--has-footer .card__body{padding-bottom:var(--uai-spacing-xs, 0.5rem)}.card--size-md.card--has-footer .card__body{padding-bottom:var(--uai-spacing-md, 1rem)}.card__footer{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-xs, 0.5rem);-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;padding-top:var(--uai-spacing-xs, 0.5rem);padding-right:var(--uai-spacing-lg, 1.5rem);padding-bottom:var(--uai-spacing-lg, 1.5rem);padding-left:var(--uai-spacing-lg, 1.5rem);color:var(--uai-content-secondary, #5f676d);font-family:var(--uai-font-family-sans, Figtree);font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-body-base-line-height, 1.375rem);-ms-flex-negative:0;flex-shrink:0}.card--size-md .card__footer{padding-top:var(--uai-spacing-md, 1rem)}.card__region--empty,.card [hidden]{display:none}`;

const SIZES = ['sm', 'md'];
const HEADING_TAGS = ['h2', 'h3', 'h4', 'h5', 'h6', 'p'];
// Activations that start on these elements belong to the child control, not to the card.
const INTERACTIVE_SELECTOR = 'a[href], button, input, select, textarea, summary, label, [contenteditable="true"], ' +
    '[role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="menuitem"], [role="tab"], ' +
    '[tabindex]:not([tabindex="-1"])';
const UaiCard = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiClick = index.createEvent(this, "uaiClick");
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
            deprecation.warnDeprecated('uai-card', 'selectable', 'Use a uai-checkbox or uai-radio inside the card instead.');
        }
        if (this.selected !== undefined) {
            deprecation.warnDeprecated('uai-card', 'selected', 'Use a uai-checkbox or uai-radio inside the card instead.');
        }
        if (this.bgColor !== undefined) {
            deprecation.warnDeprecated('uai-card', 'bgColor', 'Surface color is fixed to --uai-surface-paper.');
        }
        if (this.borderColor !== undefined) {
            deprecation.warnDeprecated('uai-card', 'borderColor', 'Border color is fixed to --uai-border-default.');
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
        deprecation.warnLegacyValue('uai-card', 'size', candidate, 'sm');
        return 'sm';
    }
    resolveHeadingTag() {
        var _a;
        const candidate = String((_a = this.headingTag) !== null && _a !== void 0 ? _a : 'h3');
        if (HEADING_TAGS.includes(candidate))
            return candidate;
        deprecation.warnLegacyValue('uai-card', 'headingTag', candidate, 'h3');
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
        return (index.h(index.Host, { key: 'df2c4b4c05d12c3f1bedb0a88a6065002fdb559c', style: hostStyle, role: this.clickable ? 'button' : null, tabindex: this.clickable ? '0' : null, onKeyDown: this.handleKeyDown }, index.h("div", { key: '05c46f7625e60ab3cde5ddaa58fcced3f3cd9c6a', part: "card", "data-test": this.dataTest, ref: (el) => (this.surfaceRef = el), onClick: this.handleClick, class: {
                card: true,
                'card--clickable': this.clickable,
                [`card--size-${size}`]: true,
                'card--has-header': showHeader,
                'card--has-footer': showFooter,
            } }, hasMedia ? (index.h("div", { class: "card__media", part: "media" }, this.imageSrc ? index.h("img", { class: "card__image", src: this.imageSrc, alt: (_a = this.imageAlt) !== null && _a !== void 0 ? _a : '' }) : null, index.h("slot", { name: "media", onSlotchange: this.syncSlotFlags }))) : (index.h("slot", { name: "media", onSlotchange: this.syncSlotFlags })), showHeader ? (index.h("div", { class: {
                card__header: true,
                'card__header--with-actions': this.hasActionsSlot,
            }, part: "header" }, this.hasIconSlot ? (index.h("div", { class: "card__icon" }, index.h("slot", { name: "icon", onSlotchange: this.syncSlotFlags }))) : (index.h("slot", { name: "icon", onSlotchange: this.syncSlotFlags })), index.h("div", { class: "card__header-main" }, index.h("slot", { name: "header", onSlotchange: this.syncSlotFlags }, hasHeadingText && index.h(HeadingTag, { class: "card__heading" }, this.heading), hasDescriptionText && index.h("p", { class: "card__description" }, this.description))), this.hasActionsSlot ? (index.h("div", { class: "card__actions" }, index.h("slot", { name: "actions", onSlotchange: this.syncSlotFlags }))) : (index.h("slot", { name: "actions", onSlotchange: this.syncSlotFlags })))) : (index.h("div", { class: "card__region--empty", hidden: true }, index.h("slot", { name: "icon", onSlotchange: this.syncSlotFlags }), index.h("slot", { name: "header", onSlotchange: this.syncSlotFlags }), index.h("slot", { name: "actions", onSlotchange: this.syncSlotFlags }))), index.h("div", { key: 'd8894224e2f2bd5fb2646bd1d6b1550d3d097f53', class: "card__body", part: "body" }, index.h("slot", { key: '627eb7448efd0a56f341e2ed8346befb98973da2', onSlotchange: this.syncSlotFlags })), showFooter ? (index.h("div", { class: "card__footer", part: "footer" }, index.h("slot", { name: "footer", onSlotchange: this.syncSlotFlags }))) : (index.h("div", { class: "card__region--empty", hidden: true }, index.h("slot", { name: "footer", onSlotchange: this.syncSlotFlags }))))));
    }
    get el() { return index.getElement(this); }
};
UaiCard.style = uaiCardCss();

exports.uai_card = UaiCard;
