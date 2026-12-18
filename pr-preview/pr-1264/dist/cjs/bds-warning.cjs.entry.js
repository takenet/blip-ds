'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'e80c220c6cc36f074009a54f99cd4812bcfac84f' }, index.h("div", { key: '4f8116cfbb87735b52ff8a5835778e402cfb43b7', class: "warning__body" }, index.h("bds-icon", { key: '66a2e2b3377d42aee01d5d5b44466e10710a5013', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: '540b364f66fdf6b0e55f080506163f6bbe79a19e', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: 'b36121bf8578a523e0900383d775fe199c2f0953' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
