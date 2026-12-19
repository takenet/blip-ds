'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '63289a88c341afd536a9c10b0e5cad00db429790' }, index.h("div", { key: 'fc46879522f20d5248bb9561faa9d4d86ac590b0', class: "header" }, index.h("slot", { key: 'a78ad4aa529056c85cd29c5a0da615c9c38d414b' })), index.h("bds-typo", { key: '9c59fcda932f3b31dc4a63c13c9190babc8a6733', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
