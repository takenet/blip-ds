'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '2c32cf1cad22a72a44ef8a74e6657b54df2a1b01' }, index.h("div", { key: '57de2dce868a469ef001e6d678adbf583f726740', class: "warning__body" }, index.h("bds-icon", { key: 'dcf69620ca6a1ad7f43e9fb6f509039899474c84', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: '255847aa911ded14014c87e62189c781b782ea32', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: 'e9fe705646c57a456ff449f09dfd6a4d1a970a2d' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
