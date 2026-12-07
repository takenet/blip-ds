'use strict';

var index = require('./index-GTJCA4wH.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '55b10078e934d04f266167ea3e7530f7acc576fd' }, index.h("div", { key: 'd062a12722932ce12ef4e311ae5658f4cf06dc80', class: "header" }, index.h("slot", { key: 'a0b719b3f9100f8b3a8a123a1703dfd3f07bf042' })), index.h("bds-typo", { key: '56c4bfb757aa1597e6d09ad1f27efd4c4aa55f50', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
