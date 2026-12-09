'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardTitleCss = () => `:host{display:block;width:100%;min-width:0;color:var(--uai-content-primary, #242729)}.card-title__text{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;

const UaiCardTitle = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /**
         * Text rendered as the card title.
         * Use a concise label; pair with `UaiCardHeader`; avoid duplicating the default slot content.
         */
        this.text = '';
    }
    render() {
        return (index.h(index.Host, { key: '6689a03a2f6c9112a8b383349430183344160482' }, index.h("uai-typo", { key: 'edfcdd00c00b893f42f986c8560394fdac91a729', class: "card-title__text", variant: "title", tag: "h4", bold: "medium", margin: false }, this.text ? this.text : index.h("slot", null))));
    }
};
UaiCardTitle.style = uaiCardTitleCss();

exports.uai_card_title = UaiCardTitle;
