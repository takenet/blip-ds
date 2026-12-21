import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'd5be7163857bf810aab1c1189360e60b0aa793d1' }, h("div", { key: 'b5b8c2086710743e54b6dad3322a578d7a4997d0', class: "header" }, h("slot", { key: 'c1cdff96bf1f7eb76b998b96673b010ecf8ad115' })), h("bds-typo", { key: '64adea15aa9f0ad8fcc205a678ba04fe8048b563', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

export { ExpansionPanelHeader as bds_expansion_panel_header };
