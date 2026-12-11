'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'a3ac1f416772d9b8fdaf5f8f83589f9f5fa31584' }, index.h("div", { key: '044041b6d497ea47bbce8c2f1d08839e3c5533ad', class: "warning__body" }, index.h("bds-icon", { key: 'e9586eef62d3cf462096805a5ca412b117de9184', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: 'f4cf43877310387192df396efb0153caf4c14bda', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: 'b5300390c131f129f309409c0291a4d9d8521d3f' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
