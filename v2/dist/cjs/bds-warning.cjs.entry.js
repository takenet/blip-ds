'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '7d3dacdcc2d1461d9012e7c153cf117f0c71f225' }, index.h("div", { key: '63711db8ed72c1f55d076cc064adb13aee457661', class: "warning__body" }, index.h("bds-icon", { key: '3a4225086990b5c500ec542ac9fb53dbdaf18795', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: '528be3a592c6d111fc076e8365a3a06c9ef58f10', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '5f66b6c2dd1204171dbcbc8843d99e4281988617' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
