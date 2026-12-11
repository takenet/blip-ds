'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '4276baf88aa4174fbc3fde5272fc53b9b091fd67' }, index.h("div", { key: '19f29d85ae6e5a6c69b14d9dd7bfd513526a2173', class: "warning__body" }, index.h("bds-icon", { key: 'c2f11f1c998759d9392bdeeb9f3f365a9212208b', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: '86f3c256e625b718ff63209a0de63e9e410f958b', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '2788b5907ac2527f465121485b97dbb44ef207c0' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
