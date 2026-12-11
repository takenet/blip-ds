'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'd3714fb6511674ba99fe073f48ba062e1874ee63' }, index.h("div", { key: '671f0efc2f863f0b0ee5bacd083a0e11565443fe', class: "warning__body" }, index.h("bds-icon", { key: '0d5cb5de1df820bd9c744cb13ed97d526c0acb29', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: '2319f9434852453beddc70f07324e5d56cba97c3', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: 'c53e42b71f7fd7edd2a15eb91401d8e9a154bd6f' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
