'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelCss = () => `*{-webkit-transition:all 0.5s;-moz-transition:all 0.5s;transition:all 0.5s}:host{display:block}`;

const ExpansionPanel = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'a21654ac7a8f0c9af50fba2e355c2b09ba8ad77e' }, index.h("slot", { key: '04395d6e59f8b349d6129a514bb8f45c19c71eb7' })));
    }
};
ExpansionPanel.style = expansionPanelCss();

exports.bds_expansion_panel = ExpansionPanel;
