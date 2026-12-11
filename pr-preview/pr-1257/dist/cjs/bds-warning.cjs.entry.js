'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '26fed93434d73df7628a91f808ed40af23a40e9e' }, index.h("div", { key: '5a2469dd5d11898b6d8c6e4c1eb3474eb7c60249', class: "warning__body" }, index.h("bds-icon", { key: '338fb2da69d2587e81718042429e00f9b507e5cf', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: 'f5f5127073f137367fbcdac06720d4aae4f7600f', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: 'c3767889fe102388ba693d223aab490ad4bef828' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
