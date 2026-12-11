'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '25d49243698043ce7402353b394bbc8db75c8c04' }, index.h("div", { key: '211bf3294d0602e6df0cafb8600c97e669a6d9cb', class: "header" }, index.h("slot", { key: 'fa17e635022be855365e1bb60230ec9cd7144377' })), index.h("bds-typo", { key: '1a3fc5e5e4de3f4159e733ebe0d3d1907aed38a8', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
