'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '72a317a73f11b2bd32612f53d3a8c4121ecd3325' }, index.h("div", { key: '6f513cd9a460bb0b59d228da1b41e2f440d70d08', class: "header" }, index.h("slot", { key: '5b80b29e5834f21239293b6918c50f4caa047915' })), index.h("bds-typo", { key: '655ac2232add9f1f38b666815f6b915cc6e5328a', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

exports.bds_expansion_panel_header = ExpansionPanelHeader;
