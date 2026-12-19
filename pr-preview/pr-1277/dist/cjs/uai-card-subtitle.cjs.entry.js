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
        return (index.h(index.Host, { key: 'dda2c98e8ff487902db2d2b114c0f9a6f0a21a82' }, index.h("uai-typo", { key: '6c57a252026089705867e6d9822e4326c84fd302', variant: "body-base", tag: "p", bold: "regular", margin: false }, this.text ? this.text : index.h("slot", null))));
    }
};
UaiCardSubtitle.style = uaiCardSubtitleCss();

exports.uai_card_subtitle = UaiCardSubtitle;
