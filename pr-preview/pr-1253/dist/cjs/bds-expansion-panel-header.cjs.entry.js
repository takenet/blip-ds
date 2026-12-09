'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '6bc253b299ce649d037f06aa19b72e225ccf693f' }, index.h("div", { key: '51e59cb126d4d254ff885b1c72ec546e53b1deff', class: "header" }, index.h("slot", { key: '373e38c0eff701810e48fdfccd631ad8fde11dce' })), index.h("bds-typo", { key: 'e9436b98a1e9fe95ba32fea282e6f7041fdbbea5', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
