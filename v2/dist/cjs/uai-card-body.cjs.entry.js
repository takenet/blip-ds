'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '09744a1d765539de81c57db1bb068a549a90b509' }, index.h("uai-grid", { key: '6aa1117d6f68f240d2f89cc41d89635dc578ae31', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: '04b9368ba276bad6ae964de1a90baac8f43f91e6' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
