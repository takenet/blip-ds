'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '8573c5c6fa37927b26b84da238f69bc8e562bd4e' }, index.h("uai-grid", { key: 'f7b0ab3fcd770fdb68425fb5aa35175b6565d7e3', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: '564150ef3b0e218f081c72c1b37e0da37e46239c' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
