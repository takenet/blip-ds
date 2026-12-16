'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '33db0b09e76ff6d026184db561d41af4a894e76d' }, index.h("uai-grid", { key: 'e6578e6ac185795053a5626cce31f2df777cb204', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: '43349e805602a5337ae8906f9e14ed0aea783a1c' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
