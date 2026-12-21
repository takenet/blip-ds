'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'd5be7163857bf810aab1c1189360e60b0aa793d1' }, index.h("div", { key: 'b5b8c2086710743e54b6dad3322a578d7a4997d0', class: "header" }, index.h("slot", { key: 'c1cdff96bf1f7eb76b998b96673b010ecf8ad115' })), index.h("bds-typo", { key: '64adea15aa9f0ad8fcc205a678ba04fe8048b563', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
