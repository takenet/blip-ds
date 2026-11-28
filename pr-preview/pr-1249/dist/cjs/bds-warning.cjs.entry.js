'use strict';

var index = require('./index-GTJCA4wH.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '586eb2968abcb52b4d95573bff9ac00d7937856a' }, index.h("div", { key: '04ad700f1b84584e0f8cf9e798f7f749cf0b44ca', class: "warning__body" }, index.h("bds-icon", { key: 'e0ea725fb1df9ad213de96cf97bfdd71688e08e0', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: 'ad467263fc26f34e90c8f35795b0b86884e96a41', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: 'ce2d00c5705ce1c64d41b170c8a677c3e2d43419' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
