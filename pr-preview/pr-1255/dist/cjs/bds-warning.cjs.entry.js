'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'cb6b568f237bf50a08c4e0b744a09130dc5a3508' }, index.h("div", { key: '365442d944318485a9db4b157c78ec58d000cbab', class: "warning__body" }, index.h("bds-icon", { key: 'd3971a2c3c5a5745b85b9f7052f8d972937a6f2c', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: 'a191c10a01ff003c2593a03a1fe3173b491b3351', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '31ca655b4828ad6f15b505d0a9d97b38ed0dec85' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
