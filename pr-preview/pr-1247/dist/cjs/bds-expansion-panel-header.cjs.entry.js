'use strict';

var index = require('./index-GTJCA4wH.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '1f8295f56196fc53eb417f9735ef3187b536daf2' }, index.h("div", { key: '4f40918bc582aa5f216bbbe95f16592f4e953029', class: "header" }, index.h("slot", { key: 'ec2b2a2e4aac81088094a73148767ea347048888' })), index.h("bds-typo", { key: 'e40666905c9e4e49ae109063cb37c19c1b8697a9', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
