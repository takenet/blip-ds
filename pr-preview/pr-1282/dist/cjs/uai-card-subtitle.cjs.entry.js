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
        return (index.h(index.Host, { key: 'a3bdc577cb69c9c8a51e9575d7240ca17f158038' }, index.h("uai-typo", { key: '346054aff83a357f7b8e87690b2d149518614cf7', variant: "body-base", tag: "p", bold: "regular", margin: false }, this.text ? this.text : index.h("slot", null))));
    }
};
UaiCardSubtitle.style = uaiCardSubtitleCss();

exports.uai_card_subtitle = UaiCardSubtitle;
