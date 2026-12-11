'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '6cc02a722c38df60bb6a557b9187571ef45468a3' }, index.h("div", { key: 'f2287d9c85e5fee4ef631a43a536fb73bc170f11', class: "warning__body" }, index.h("bds-icon", { key: 'aebc171974e550dcb5d2bb01b1ca3eb3bb731813', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: 'a7f8f057f9ed9006c7156d7ee4c1581d6bdb06de', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: 'f532bd6c91220ba636ac969661251d8f0363e6e2' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
