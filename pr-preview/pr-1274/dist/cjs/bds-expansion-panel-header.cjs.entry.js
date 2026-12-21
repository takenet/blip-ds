'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'a4b2e137d711a904b47075c55d24ba878af6d051' }, index.h("div", { key: 'd57182d812201bef20b7019420458bccb98dc4c0', class: "header" }, index.h("slot", { key: '95bf017629def6a87da4c31e72b037bbbbcb42f5' })), index.h("bds-typo", { key: '60d78c0646545da1389bb0d19e5e19b1b057b2a9', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
