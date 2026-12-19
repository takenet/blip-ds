'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-CJdMzX8k.js');

const uaiSectionTitleCss = () => `:host{display:block;min-width:0}.section-title{display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-md, 1rem);-webkit-box-sizing:border-box;box-sizing:border-box;padding:var(--uai-spacing-xs, 0.5rem) var(--uai-spacing-md, 1rem)}.section-title__content{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex:1 1 auto;flex:1 1 auto;gap:var(--uai-spacing-none, 0rem);min-width:0}.section-title__heading{margin:0;font-family:var(--uai-font-family-sans, Figtree);font-size:var(--uai-heading-md-font-size, 1.25rem);line-height:var(--uai-heading-md-line-height, 1.75rem);font-weight:var(--uai-font-weight-medium, 500);letter-spacing:var(--uai-letter-spacing-normal, 0px);color:var(--uai-content-primary, #242729);overflow-wrap:anywhere}.section-title__description{margin:0;font-family:var(--uai-font-family-sans, Figtree);font-size:var(--uai-body-base-font-size, 0.875rem);line-height:var(--uai-body-base-line-height, 1.375rem);font-weight:var(--uai-font-weight-regular, 400);letter-spacing:var(--uai-letter-spacing-normal, 0px);color:var(--uai-content-secondary, #5f676d);overflow-wrap:anywhere}.section-title__actions{display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:center;align-items:center;-ms-flex-negative:0;flex-shrink:0;gap:var(--uai-spacing-xs, 0.5rem);-webkit-margin-start:auto;margin-inline-start:auto}`;

const HEADING_TAGS = ['h2', 'h3', 'h4'];
const UaiSectionTitle = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.hasActions = false;
        /**
         * Main text of the section heading.
         * Use a short phrase introducing the section; pair with `headingTag`; avoid leaving empty if no description or actions are present.
         */
        this.heading = '';
        /**
         * Optional supporting description rendered below the heading when non-empty.
         * Use to clarify scope or time range; pair with `heading`; avoid long multi-sentence paragraphs.
         */
        this.description = '';
        /**
         * HTML heading element tag (`h2`, `h3`, or `h4`) to preserve document outline hierarchy.
         * Use `h2` under `uai-page-header` (`h1`) and `h3`/`h4` for nested sections; pair with `uai-card` `headingTag`; avoid skipping heading levels.
         */
        this.headingTag = 'h2';
        /**
         * Selector attribute applied to the container for automated tests.
         * Use in automated test suites; pair with accessible heading queries; avoid styling by this attribute.
         */
        this.dataTest = null;
        this.syncActionsSlot = () => {
            this.hasActions = Array.from(this.el.children).some((child) => child.getAttribute('slot') === 'actions');
        };
    }
    componentWillLoad() {
        this.syncActionsSlot();
    }
    connectedCallback() {
        if (typeof MutationObserver === 'undefined' || this.childObserver)
            return;
        // The actions wrapper is not rendered while empty, so `slotchange` cannot detect late-added actions.
        this.childObserver = new MutationObserver(this.syncActionsSlot);
        this.childObserver.observe(this.el, { childList: true, attributes: true, attributeFilter: ['slot'], subtree: true });
    }
    disconnectedCallback() {
        var _a;
        (_a = this.childObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.childObserver = undefined;
    }
    resolveHeadingTag() {
        var _a;
        const rawTag = String((_a = this.headingTag) !== null && _a !== void 0 ? _a : 'h2');
        if (HEADING_TAGS.includes(rawTag)) {
            return rawTag;
        }
        deprecation.warnLegacyValue('uai-section-title', 'headingTag', rawTag, 'h2');
        return 'h2';
    }
    render() {
        const HeadingTag = this.resolveHeadingTag();
        const hasHeading = Boolean(this.heading && this.heading.trim().length > 0);
        const hasDescription = Boolean(this.description && this.description.trim().length > 0);
        return (index.h(index.Host, { key: 'cb92d6e3470fcb833ef86275932ddca2c6c36ce9' }, index.h("div", { key: '5208d1f60f3c4dc66c6dd4efcf49efbba2b1c3f2', class: "section-title", part: "container", "data-test": this.dataTest }, index.h("div", { key: 'fe6ea50c1d6ba4dc028980c3108deac039e86015', class: "section-title__content" }, hasHeading && (index.h(HeadingTag, { key: 'f426faf67179274eae32cf1067e7fcbca4bd2311', class: "section-title__heading", part: "heading" }, this.heading)), hasDescription && (index.h("p", { key: '578b332f3dbb9a52feb6465303edcb5453128e9a', class: "section-title__description", part: "description" }, this.description))), this.hasActions && (index.h("div", { key: '178a255a1e1e33ca94c275c87ec898f3db8ceeef', class: "section-title__actions", part: "actions" }, index.h("slot", { key: 'ada24464928207fbe291d35e426b8a4cd5033e31', name: "actions", onSlotchange: this.syncActionsSlot }))))));
    }
    get el() { return index.getElement(this); }
};
UaiSectionTitle.style = uaiSectionTitleCss();

exports.uai_section_title = UaiSectionTitle;
