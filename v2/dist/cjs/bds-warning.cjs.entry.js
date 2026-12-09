'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '77869d400a1b474c08c736957a75e65b4ee9f0fe' }, index.h("div", { key: 'f19d74b3da2bed4703afe34d608748ca9898fb8f', class: "warning__body" }, index.h("bds-icon", { key: '49bbaadb181ef4a104dfb5a8e8ba8f65bba33b80', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: 'ffcc1d6cbff416ac059487a6859f7c1ce81e432d', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '2e93016fe2057f5bd4c1e540c8785add2921b01c' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
