'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '6220793821a1d1e89e2146e00c40576b90786bbf' }, index.h("div", { key: '845c2ffa0608eb9597a685cc09c12f02051f605a', class: "header" }, index.h("slot", { key: '9f98464698cc106daed2c30eadf107d9209d0b40' })), index.h("bds-typo", { key: 'f826114a2ce1aa92993edabfe1dadcbef5e90e51', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
