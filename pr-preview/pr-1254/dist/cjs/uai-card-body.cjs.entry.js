'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '144c9b32d96e9fdb49f59c3ba9e59ae929e235c9' }, index.h("uai-grid", { key: 'ebfee65a41767b2fd887379bdfd6b8f7e9654339', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: '2569125c96f6b641dba0d40d343c5055ef59e7db' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
