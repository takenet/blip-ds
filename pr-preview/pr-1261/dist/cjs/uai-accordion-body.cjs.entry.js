'use strict';

var index = require('./index-JW9Yq-qX.js');
var uaiAccordionDom = require('./uai-accordion-dom-Dmph-6YU.js');
require('./tag-name-Iv4NZpK2.js');

const uaiAccordionBodyCss = () => `:host{display:block;color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree);font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-body-base-line-height, 1.375rem)}:host(.uai-accordion-body--divisor){border-bottom:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}.body{display:grid;grid-template-rows:0fr;visibility:hidden;-webkit-transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), visibility 0s var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) var(--uai-duration-moderate, 200ms);transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), visibility 0s var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) var(--uai-duration-moderate, 200ms);transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), visibility 0s var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) var(--uai-duration-moderate, 200ms), -ms-grid-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.body{-webkit-transition:none;transition:none}}:host(.uai-accordion-body--open) .body{grid-template-rows:1fr;visibility:visible;-webkit-transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), visibility 0s;transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), visibility 0s;transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), visibility 0s, -ms-grid-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){:host(.uai-accordion-body--open) .body{-webkit-transition:none;transition:none}}.body__clip{min-height:0;overflow:hidden}.body__content{padding:var(--uai-spacing-xs, 0.5rem) var(--uai-spacing-lg, 1.5rem) var(--uai-spacing-lg, 1.5rem)}:host(.uai-accordion-body--short) .body__content{padding:var(--uai-spacing-2xs, 0.25rem) var(--uai-spacing-sm, 0.75rem) var(--uai-spacing-sm, 0.75rem)}`;

const UaiAccordionBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.hasDivisor = true;
        /** Test selector on the content box. Use for automation; pair with semantic queries; avoid styling by it. */
        this.dataTest = null;
        /**
         * Open state mirrored from the owning uai-accordion.
         * @internal
         */
        this.expanded = false;
        /**
         * Size copied from the header by the owning uai-accordion; the body has no size of its own.
         * @internal
         */
        this.size = 'standard';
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
    /** Shows or hides the line below the item. Set by uai-accordion from its divisor; use the accordion or group divisor instead; avoid calling it directly. */
    async divisor(value) {
        this.hasDivisor = value !== false;
    }
    render() {
        return (index.h(index.Host, { key: '6699efd81a93ff10a3edcb0d3cc44fae20f5a77f', role: "region", class: {
                'uai-accordion-body--open': this.expanded,
                'uai-accordion-body--divisor': this.hasDivisor,
                'uai-accordion-body--short': this.size === 'short',
            } }, index.h("div", { key: '5a6d5dec303e80b595087d4164e16f621115b48e', class: "body", part: "body" }, index.h("div", { key: 'b1676cff903170021d2141fc0c07cf0fa3970a7a', class: "body__clip" }, index.h("div", { key: '34e8f8cf5b1e3706265e7546ffb2eba0dba74176', class: "body__content", part: "content", "data-test": this.dataTest }, index.h("slot", { key: '5105040ecc3448957fc32a23e8d3abe5cb526102' }))))));
    }
    get el() { return index.getElement(this); }
};
UaiAccordionBody.style = uaiAccordionBodyCss();

exports.uai_accordion_body = UaiAccordionBody;
