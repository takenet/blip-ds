'use strict';

var index = require('./index-JW9Yq-qX.js');
var uaiAccordionDom = require('./uai-accordion-dom-Dmph-6YU.js');
var deprecation = require('./deprecation-eG43KjSD.js');
require('./tag-name-Iv4NZpK2.js');

const uaiAccordionHeaderCss = () => `:host{--header-padding-block:var(--uai-spacing-md, 1rem);--header-padding-right:var(--uai-spacing-md, 1rem);--header-padding-left:var(--uai-spacing-lg, 1.5rem);--header-gap:var(--uai-spacing-md, 1rem);--header-min-height:var(--uai-sizing-4xl, 4rem);--header-title-font-size:var(--uai-title-font-size, 1rem);--header-title-line-height:var(--uai-title-line-height, 1.5rem);display:block;color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree)}:host(.uai-accordion-header--short){--header-padding-block:var(--uai-spacing-2xs, 0.25rem);--header-padding-right:var(--uai-spacing-xs, 0.5rem);--header-padding-left:var(--uai-spacing-sm, 0.75rem);--header-gap:var(--uai-spacing-xs, 0.5rem);--header-min-height:var(--uai-control-height-medium, 2.5rem);--header-title-font-size:var(--uai-title-sm-font-size, 0.875rem);--header-title-line-height:var(--uai-title-sm-line-height, 1.25rem)}.header{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:var(--header-gap);-webkit-box-sizing:border-box;box-sizing:border-box;min-height:var(--header-min-height);padding:var(--header-padding-block) var(--header-padding-right) var(--header-padding-block) var(--header-padding-left);border-radius:var(--uai-radius-md, 0.5rem);background-color:transparent;cursor:pointer;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header{-webkit-transition:none;transition:none}}.header:hover{background-color:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08))}.header:has(.header__toggle:focus-visible){-webkit-box-shadow:inset 0 0 0 var(--uai-border-width-thick, 2px) var(--uai-border-ring, #242729);box-shadow:inset 0 0 0 var(--uai-border-width-thick, 2px) var(--uai-border-ring, #242729)}.header__toggle{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-align:center;align-items:center;gap:var(--header-gap);min-width:0;outline:none}.header__leading{-ms-flex:none;flex:none}.header__title{-ms-flex:0 1 auto;flex:0 1 auto;min-width:0;overflow:hidden;font-size:var(--header-title-font-size);font-weight:var(--uai-font-weight-semibold, 600);line-height:var(--header-title-line-height);text-overflow:ellipsis;white-space:nowrap}.header__slot{display:-ms-flexbox;display:flex;-ms-flex:1 1 0px;flex:1 1 0;-ms-flex-align:center;align-items:center;min-width:0;color:var(--uai-content-secondary, #5f676d);font-size:var(--uai-caption-font-size, 0.75rem);line-height:var(--uai-caption-line-height, 1.25rem)}.header__actions{display:-ms-flexbox;display:flex;-ms-flex:none;flex:none;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-2xs, 0.25rem);cursor:auto}.header__actions--empty{display:none}.header__arrow{display:-ms-inline-flexbox;display:inline-flex;-ms-flex:none;flex:none;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:var(--uai-sizing-xl, 2rem);height:var(--uai-sizing-xl, 2rem);border-radius:var(--uai-radius-md, 0.5rem);-webkit-transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header__arrow{-webkit-transition:none;transition:none}}:host(.uai-accordion-header--open) .header__arrow{-webkit-transform:rotate(180deg);transform:rotate(180deg)}@media (forced-colors: active){.header:has(.header__toggle:focus-visible){outline:var(--uai-border-width-thick, 2px) solid Highlight}}`;

const ICON_COLORS = [
    'content-primary',
    'content-secondary',
    'content-disabled',
    'content-inverse',
    'content-link',
    'feedback-info',
    'feedback-success',
    'feedback-warning',
    'feedback-error',
];
const SIZES = ['standard', 'short'];
const UaiAccordionHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.hasActions = false;
        /** Title of the section, on one line with ellipsis. Use a short name; pair with icon or avatar when it helps scanning; avoid long sentences. */
        this.accordionTitle = null;
        /** Leading UAI icon name, shown only without avatar. Use to identify the section; pair with accordionTitle; avoid icons without meaning. */
        this.icon = null;
        /** Color of the icon and the arrow: 'inherit', a UAI icon color (e.g. content-secondary) or a CSS color. Use the content colors; pair with icon; avoid color as the only meaning. */
        this.iconColor = 'inherit';
        /** Avatar name; the avatar takes priority over icon. Use for people or bots; pair with avatarThumb; avoid it together with icon. */
        this.avatarName = null;
        /** Avatar image URL; the avatar takes priority over icon. Use with avatarName as fallback; pair with avatarName; avoid decorative images. */
        this.avatarThumb = null;
        /** Header size: standard (64 pixels, default) or short (40 pixels, for dense UIs). The body follows it. Use short in inspectors and side panels; pair with size="short" actions; avoid mixing sizes in one group. */
        this.size = 'standard';
        /** Test selector on the header row. Use for automation; pair with semantic queries; avoid styling by it. */
        this.dataTest = null;
        /**
         * Open state mirrored from the owning uai-accordion.
         * @internal
         */
        this.expanded = false;
        /**
         * Ids of the bodies this header controls, set by the owning uai-accordion.
         * @internal
         */
        this.controls = null;
        /** Click on the toggle, the arrow or the header padding toggles; click on an action does not. */
        this.onClick = (event) => {
            if (this.isInActions(event))
                return;
            this.toggle();
        };
        this.onKeyDown = (event) => {
            if (event.target !== this.toggleEl)
                return;
            if (event.key === 'Enter') {
                event.preventDefault();
                this.toggle();
            }
            else if (event.key === ' ') {
                // Like a native button: Space does not scroll on keydown and toggles on keyup.
                event.preventDefault();
            }
        };
        this.onKeyUp = (event) => {
            if (event.target === this.toggleEl && event.key === ' ') {
                event.preventDefault();
                this.toggle();
            }
        };
        this.onActionsSlotChange = (event) => {
            this.hasActions = event.target.assignedElements().length > 0;
        };
    }
    /** Toggles the owning uai-accordion, which emits uaiToggle. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    async toggle() {
        const accordion = uaiAccordionDom.accordionOf(this.el);
        if (accordion)
            await accordion.toggle();
        else
            this.expanded = !this.expanded;
    }
    /** Opens the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    async open() {
        const accordion = uaiAccordionDom.accordionOf(this.el);
        if (accordion)
            await accordion.open();
        else
            this.expanded = true;
    }
    /** Closes the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    async close() {
        const accordion = uaiAccordionDom.accordionOf(this.el);
        if (accordion)
            await accordion.close();
        else
            this.expanded = false;
    }
    sizeChanged() {
        const accordion = uaiAccordionDom.accordionOf(this.el);
        if (accordion)
            index.forceUpdate(accordion);
    }
    componentWillLoad() {
        this.hasActions = Array.from(this.el.children).some((child) => child.getAttribute('slot') === 'actions');
    }
    componentDidRender() {
        this.linkBodies();
    }
    get resolvedSize() {
        if (SIZES.includes(this.size))
            return this.size;
        deprecation.warnLegacyValue('uai-accordion-header', 'size', this.size, 'standard');
        return 'standard';
    }
    /**
     * aria-controls on an element inside the shadow root cannot name ids of the light DOM, so the bodies are linked by
     * element reference (ARIA element reflection), which may point to elements of an ancestor tree.
     */
    linkBodies() {
        const toggle = this.toggleEl;
        if (!toggle || !('ariaControlsElements' in toggle))
            return;
        const root = this.el.getRootNode();
        const bodies = (this.controls || '')
            .split(' ')
            .filter(Boolean)
            .map((id) => { var _a; return (_a = root.getElementById) === null || _a === void 0 ? void 0 : _a.call(root, id); })
            .filter(Boolean);
        toggle.ariaControlsElements = bodies.length ? bodies : null;
    }
    isInActions(event) {
        return event.composedPath().some((target) => { var _a; return (_a = target.classList) === null || _a === void 0 ? void 0 : _a.contains('header__actions'); });
    }
    iconColorProps() {
        const color = this.iconColor;
        if (!color || color === 'inherit')
            return {};
        if (ICON_COLORS.includes(color))
            return { color: color };
        return { style: { color } };
    }
    render() {
        const size = this.resolvedSize;
        const iconSize = size === 'short' ? 'small' : 'medium';
        const iconColor = this.iconColorProps();
        const hasAvatar = !!(this.avatarName || this.avatarThumb);
        return (index.h(index.Host, { key: '5156f331bd6f1d051453aa42975bdbae289dcb15', class: { 'uai-accordion-header--open': this.expanded, [`uai-accordion-header--${size}`]: true } }, index.h("div", { key: '03f4d33d40dd124a619562b0f6beb0a6f6e2c3c0', class: "header", part: "header", "data-test": this.dataTest, onClick: this.onClick }, index.h("div", { key: '29fc37589b0c16c43caa19e698a8004c8bf867d3', class: "header__toggle", part: "toggle", role: "button", tabindex: "0", "aria-expanded": this.expanded ? 'true' : 'false', ref: (el) => (this.toggleEl = el), onKeyDown: this.onKeyDown, onKeyUp: this.onKeyUp }, hasAvatar ? (index.h("uai-avatar", { class: "header__leading", name: this.avatarName, thumbnail: this.avatarThumb, size: size === 'short' ? 'micro' : 'extra-small' })) : (this.icon && index.h("uai-icon", Object.assign({ class: "header__leading", name: this.icon, size: iconSize }, iconColor))), this.accordionTitle && index.h("span", { key: '542d7f970ced6c44df9806c56e852c1df9bf3b97', class: "header__title" }, this.accordionTitle), index.h("div", { key: '9db92c28a9d2ae373aa97c93c27441cbb0665ce4', class: "header__slot" }, index.h("slot", { key: 'b7684683513030a8163c0c496d2babebb63950a0' }))), index.h("div", { key: '0507fc6902876d907e1b2ecb55fbbfe0fc9d26af', class: { header__actions: true, 'header__actions--empty': !this.hasActions }, part: "actions" }, index.h("slot", { key: '27212089b9eff557c1d6be6470d4c9684c34f6d2', name: "actions", onSlotchange: this.onActionsSlotChange })), index.h("span", { key: '4cc2a3d967f9b8b518cdc5e4ac47fbc08f07d6ec', class: "header__arrow", part: "arrow", "aria-hidden": "true" }, index.h("uai-icon", Object.assign({ key: 'b609af9e28da2367428f1673cfcd50bdba296d81', name: "arrow-down", size: iconSize }, iconColor))))));
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "size": [{
                "sizeChanged": 0
            }]
    }; }
};
UaiAccordionHeader.style = uaiAccordionHeaderCss();

exports.uai_accordion_header = UaiAccordionHeader;
