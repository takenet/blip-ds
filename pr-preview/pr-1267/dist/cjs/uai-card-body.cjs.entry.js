'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '46003a7913a7cb0bd9c1c391d35dffb4b053d5ad' }, index.h("uai-grid", { key: 'c22d9c092919786acba5762565c61b0a01c42b53', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: 'e498b48b3d1d378f69a7ed1942199731a48d34cd' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
