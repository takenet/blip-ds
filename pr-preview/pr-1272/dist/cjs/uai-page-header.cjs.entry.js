'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-CJdMzX8k.js');

const uaiPageHeaderCss = () => `:host{display:block;min-width:0}.header{display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-md, 1rem);-webkit-box-sizing:border-box;box-sizing:border-box;padding:var(--uai-spacing-md, 1rem);color:var(--uai-content-primary, #242729);background:var(--uai-surface-paper, #ffffff);border-bottom:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}.header__main{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex:1 1 auto;flex:1 1 auto;min-height:var(--uai-control-height-medium, 2.5rem);min-width:0;max-width:100%;overflow-wrap:anywhere}.header__actions{display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);max-width:100%;-webkit-margin-start:auto;margin-inline-start:auto}`;

const UaiPageHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiBreadcrumbItemClick = index.createEvent(this, "uaiBreadcrumbItemClick");
        this.uaiBreadcrumbItemEdit = index.createEvent(this, "uaiBreadcrumbItemEdit");
        /**
         * Visual composition. Use primary for title and secondary for breadcrumb; pair with items; avoid treating it as a depth limit.
         */
        this.level = 'primary';
        /**
         * Primary page heading. Use with level primary; pair with actions; avoid expecting a secondary breadcrumb fallback.
         */
        this.heading = '';
        /**
         * Secondary breadcrumb items, as JSON or array. Use ancestor-to-current order; pair with level secondary; avoid context selectors.
         */
        this.items = [];
        /**
         * Collapses intermediate breadcrumb items above three. Use false to show all; pair with items; avoid imposing a depth limit.
         */
        this.wrapItems = true;
        /**
         * Enables editing of the secondary breadcrumb's current item. Use with the edit event; pair with items; avoid editing primary title.
         */
        this.editable = false;
        /**
         * Language for breadcrumb messages. Use a supported locale; pair with labels; avoid translating consumer-provided titles implicitly.
         */
        this.language = 'pt_BR';
    }
    render() {
        let level = this.level;
        if (level !== 'primary' && level !== 'secondary') {
            deprecation.warnLegacyValue('uai-page-header', 'level', level, 'primary');
            level = 'primary';
        }
        return (index.h("header", { key: 'a3b2a48e7501add3f0230f33b29a160134c901fa', class: "header" }, index.h("div", { key: 'd77513b4c978ed0bf1051f3c72101a38ad500f31', class: "header__main" }, level === 'primary' ? (index.h("uai-typo", { class: "header__title", tag: "h1", variant: "title-md", bold: "semibold", margin: false }, this.heading)) : (index.h("uai-breadcrumb", { items: this.items, wrapItems: this.wrapItems, editable: this.editable, language: this.language, labels: this.labels, currentHeadingLevel: 1 }))), index.h("div", { key: '3e39bad71629474acdf8d57110459617fb9906f0', class: "header__actions" }, index.h("slot", { key: '170d607fd0149871cd87f4b53d9644475c68c9cb', name: "actions" }))));
    }
};
UaiPageHeader.style = uaiPageHeaderCss();

exports.uai_page_header = UaiPageHeader;
