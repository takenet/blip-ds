'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelCss = () => `*{-webkit-transition:all 0.5s;-moz-transition:all 0.5s;transition:all 0.5s}:host{display:block}`;

const ExpansionPanel = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '86e371e38aa8123dc540caa288d105f9d2a044fa' }, index.h("slot", { key: '38661d3fa734e8811eaad813ca79a125535806cf' })));
    }
};
ExpansionPanel.style = expansionPanelCss();

exports.bds_expansion_panel = ExpansionPanel;
