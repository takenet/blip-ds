'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelCss = () => `*{-webkit-transition:all 0.5s;-moz-transition:all 0.5s;transition:all 0.5s}:host{display:block}`;

const ExpansionPanel = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '0fe5cc4612a70ee90b85d6e91c381e0b20ae330f' }, index.h("slot", { key: '902809c3f52c8c94dddf6a9071759481d7b7eb00' })));
    }
};
ExpansionPanel.style = expansionPanelCss();

exports.bds_expansion_panel = ExpansionPanel;
