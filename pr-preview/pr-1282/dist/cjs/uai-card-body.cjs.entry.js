'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'c7a2be1311186dcbaa736c5fd6b42aab01f5b0dd' }, index.h("uai-grid", { key: 'f20446839ae70c927aca8c6ac3bddc5a55aa9d0f', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: '830bf6111e5233d5e2379678e56e2e4ac07bec04' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
