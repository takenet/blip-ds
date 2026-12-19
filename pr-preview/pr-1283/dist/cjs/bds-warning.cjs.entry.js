'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '69ff815fc203d7ad680677e7dc5dbaffb833ba2c' }, index.h("div", { key: '228d3c4a937a21dfec8260495dfe6e4cecd44313', class: "warning__body" }, index.h("bds-icon", { key: 'deb5ed7f90146279c26855e1997dcb7c880251a9', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: '45acc4b001ddc1da7162bcd5e412318c7c900556', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '857febd7075245a1ba826a7501b6df2f51e3b0d0' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
