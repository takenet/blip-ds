'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '0c5a4915dd04bb53011795a72ef83599be2e87b9' }, index.h("uai-grid", { key: '342653ccd5aef62a2cfa43bf3b38a48e7e4f2118', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: '89cb03d65e7cf6b655866473435f1b62acfe5c7e' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
