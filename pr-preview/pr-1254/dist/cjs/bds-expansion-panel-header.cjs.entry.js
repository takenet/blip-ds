'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '37478c87aa60f398a2932c7d6492e29f0ef432cf' }, index.h("div", { key: 'b77ee29a2905ed88606639139605de1edb5a3ded', class: "header" }, index.h("slot", { key: '22b37564b8afd06dc0d2a8f5f5610610e2a8f743' })), index.h("bds-typo", { key: 'c03b46be1e3ee42b494d14d0362cc4def03aec7f', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
