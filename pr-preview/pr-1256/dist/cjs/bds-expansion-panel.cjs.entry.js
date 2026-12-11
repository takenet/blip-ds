'use strict';

var index = require('./index-JW9Yq-qX.js');

const expansionPanelCss = () => `*{-webkit-transition:all 0.5s;-moz-transition:all 0.5s;transition:all 0.5s}:host{display:block}`;

const ExpansionPanel = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '936e6fc86187733568f6924ab71cb6965af7e70d' }, index.h("slot", { key: '66fdf040d0292f3c3a9119d66ef403d1c9790639' })));
    }
};
ExpansionPanel.style = expansionPanelCss();

exports.bds_expansion_panel = ExpansionPanel;
