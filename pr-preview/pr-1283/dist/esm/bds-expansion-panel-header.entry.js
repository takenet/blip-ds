import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'a4b2e137d711a904b47075c55d24ba878af6d051' }, h("div", { key: 'd57182d812201bef20b7019420458bccb98dc4c0', class: "header" }, h("slot", { key: '95bf017629def6a87da4c31e72b037bbbbcb42f5' })), h("bds-typo", { key: '60d78c0646545da1389bb0d19e5e19b1b057b2a9', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

export { ExpansionPanelHeader as bds_expansion_panel_header };
