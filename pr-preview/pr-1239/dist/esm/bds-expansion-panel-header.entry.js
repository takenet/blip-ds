import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'f1bc3dbd891639e8285b6ee5c3f7b7dc4cb118a7' }, h("div", { key: 'c1ac24a751d24e4dd241a35fc2f89d7b02e30df7', class: "header" }, h("slot", { key: '0b8724cc98ff735df76b702d1089a609dea05ec9' })), h("bds-typo", { key: '08c8a86dd99887237d90ae41d65c68ef610db3f4', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

export { ExpansionPanelHeader as bds_expansion_panel_header };
