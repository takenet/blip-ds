'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '1921c7a672806bfb8edca2be41d4b0eb24b7b3c1' }, index.h("div", { key: '5a8d8b7102bce8152f9c93d9d5a96146a42f2199', class: "warning__body" }, index.h("bds-icon", { key: '3b6ce442aa1ee31140f55ebada39533662dee83c', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: '8a3809760352f08cb5ff8224923190be7ac8c94f', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '536c4861361ed0955987968f74f95a9b2b5853b9' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
