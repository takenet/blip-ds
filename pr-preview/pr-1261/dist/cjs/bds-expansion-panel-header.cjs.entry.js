'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'a43ca6f6df9ba387502a2eec5eb53e0427eb4330' }, index.h("div", { key: 'dd57f471f11126b930e220c7bee92d59629de1f2', class: "header" }, index.h("slot", { key: 'f58362a21583faa5e26bbc02e7f5b5bb76124b42' })), index.h("bds-typo", { key: 'aa544fdfe5ed209e41c6a55d682e2fe1accf43a7', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
