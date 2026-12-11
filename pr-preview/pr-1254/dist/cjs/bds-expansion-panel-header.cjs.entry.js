'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '153883a8b5f7692137352a3160c6c84650ce8263' }, index.h("div", { key: 'd236a5e41f3a74c6b7d88c7e05993521b1a65e32', class: "header" }, index.h("slot", { key: 'dc7d7825986d00ba0a6db0b2857befa48cb03673' })), index.h("bds-typo", { key: 'e4b0b8033db047df07ef128fc45c0731e4037756', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
