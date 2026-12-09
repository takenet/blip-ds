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
        return (index.h(index.Host, { key: '5215a8f608aed8f332c9f816c91e76a1bd9cc5a1' }, index.h("uai-typo", { key: '85256762f7354c0a6137b1bfb516a56fa82bebb8', class: "card-title__text", variant: "title", tag: "h4", bold: "medium", margin: false }, this.text ? this.text : index.h("slot", null))));
    }
};
UaiCardTitle.style = uaiCardTitleCss();

exports.uai_card_title = UaiCardTitle;
