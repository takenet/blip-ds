'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'f1bc3dbd891639e8285b6ee5c3f7b7dc4cb118a7' }, index.h("div", { key: 'c1ac24a751d24e4dd241a35fc2f89d7b02e30df7', class: "header" }, index.h("slot", { key: '0b8724cc98ff735df76b702d1089a609dea05ec9' })), index.h("bds-typo", { key: '08c8a86dd99887237d90ae41d65c68ef610db3f4', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
