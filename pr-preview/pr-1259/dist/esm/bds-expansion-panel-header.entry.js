import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '045504776d447884ed7227a4eb7afc8499126dbd' }, h("div", { key: '5efe480ff382106425a96bdb1c8854319039ebfc', class: "header" }, h("slot", { key: 'cc7ee4123a80b6af712697eed077376609f21506' })), h("bds-typo", { key: 'aafced723e3df2aef0ff28f94642bbc21d7cd8e1', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

export { ExpansionPanelHeader as bds_expansion_panel_header };
