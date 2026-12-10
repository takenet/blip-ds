'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardSubtitleCss = () => `:host{display:block;width:100%;min-width:0;color:var(--uai-content-secondary, #5f676d)}`;

const UaiCardSubtitle = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /**
         * Text rendered as the card subtitle.
         * Use for secondary context such as timestamps or scope; pair with `UaiCardTitle`; avoid duplicating the default slot.
         */
        this.text = '';
    }
    render() {
        return (index.h(index.Host, { key: '0a6d0302ec807a80178634203d704b15192ec5c2' }, index.h("uai-typo", { key: 'aae1bd6081fea27585f0da2a81346838ce417c55', variant: "body-base", tag: "p", bold: "regular", margin: false }, this.text ? this.text : index.h("slot", null))));
    }
};
UaiCardSubtitle.style = uaiCardSubtitleCss();

exports.uai_card_subtitle = UaiCardSubtitle;
