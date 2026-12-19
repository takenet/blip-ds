'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'be79c3025904bc040a0cb3d55486cb0c48efc7bd' }, index.h("div", { key: '2ef761107e3202d16670cc4f156cae9eb86b408f', class: "header" }, index.h("slot", { key: '4cd7d46901555079598e7c0a9270dd4138075f91' })), index.h("bds-typo", { key: 'caef079b2d019f957f2f551ba6f21ca6988d1cb7', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
