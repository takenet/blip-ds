'use strict';

var index = require('./index-GTJCA4wH.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '1775d9c67c273ffe4ac50136c10c00dc4dfa1f4c' }, index.h("div", { key: '0ce9fb048916275c9a5b4e2ae98c26f7636f98be', class: "warning__body" }, index.h("bds-icon", { key: '3c02e709b713310e606897388c0db002e8c23894', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: '194721d328ec752a8a9e4bfcad60eb1ddc374cec', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '5c80d1dcb65d3eeae6f2bac42ef63e25ca149650' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
