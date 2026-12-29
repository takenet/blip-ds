'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '6be2cb25ac4efa9de6f54b5509c15f1b74547391' }, index.h("div", { key: 'e694eb2c922b8e0cbbd004833b46b0f36fef5622', class: "header" }, index.h("slot", { key: '8970458776921c930927f33b30e7587dfadb8135' })), index.h("bds-typo", { key: '27bcbaf808ce41b13b6cc0de8be01cf64b150328', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
