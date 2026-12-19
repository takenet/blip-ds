'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'feaff9a2235550bb802769631a6f9fc903b5b760' }, index.h("div", { key: '6b8706d922aa77e7e341ed509606c6643da03db7', class: "warning__body" }, index.h("bds-icon", { key: 'c36823d47a6dde1f828c53516a16ddddfa7c8e84', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: 'd868f86afc8e0098821b4a525930f1027a86ae33', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '0f574c94637df5fc24832d946227d6a8c3571c64' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
