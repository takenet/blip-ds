import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'b657682eb86cec0a567e75f88fc62f821134e081' }, h("div", { key: '653578ce0053298ded2f5daaadca5e79d9abf1e9', class: "header" }, h("slot", { key: 'ba043d40a2ac432911dce9d8517b3788065d60d9' })), h("bds-typo", { key: '89d3858e7da289aa30aa80f06986a51db785e8a5', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

export { ExpansionPanelHeader as bds_expansion_panel_header };
