'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '745a44b02be51095d0378eb784f2a99eccca9f89' }, index.h("div", { key: 'f97e7b522484659ddade564f171647d07eb0b234', class: "header" }, index.h("slot", { key: '5519b85060e2a73def62f18aa43564ec9887921e' })), index.h("bds-typo", { key: 'd6f3a47feabe0fc09b4cb49e6bf73938482796e5', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
