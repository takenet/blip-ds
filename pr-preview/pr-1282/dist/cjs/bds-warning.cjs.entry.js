'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '19ac9e9187de0581e5fe4954f3ec624b9af6cce9' }, index.h("div", { key: 'd50751a7670a50eb28b992bfe05b52a13681d7cd', class: "warning__body" }, index.h("bds-icon", { key: '1419de5544e24e1b24143fa082e31d32aa06ae98', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: '30e2535196cdacfe50dc11160933d5a977065b52', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '7cc819f1118cacb1c304eb00448f88d06cc33a03' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
