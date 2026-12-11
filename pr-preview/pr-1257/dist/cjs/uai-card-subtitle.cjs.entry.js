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
        return (index.h(index.Host, { key: 'd27b80ecbd273993694c378ef07462e413783d87' }, index.h("uai-typo", { key: 'e211486401d12f65b030ef222472d51e0b9110bf', variant: "body-base", tag: "p", bold: "regular", margin: false }, this.text ? this.text : index.h("slot", null))));
    }
};
UaiCardSubtitle.style = uaiCardSubtitleCss();

exports.uai_card_subtitle = UaiCardSubtitle;
