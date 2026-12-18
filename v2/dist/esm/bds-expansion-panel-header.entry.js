import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'edd0724c7dc251e8a0d0626568cf917e23dc2485' }, h("div", { key: 'b9e8cce8a9f90b6b5bebfff5613302f3839b24f8', class: "header" }, h("slot", { key: '7afb65502c611519b156fcfa72c84e82b5cc224a' })), h("bds-typo", { key: 'f49f09bb66f9509fa85c319d8ef3d8d2100b6f59', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

export { ExpansionPanelHeader as bds_expansion_panel_header };
