import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '1d1c2caa722a7d61baeaeb911d13d171a91e9eba' }, h("div", { key: '517a05d2232b4f8e8ebd278fef7dce0b28b0fad8', class: "header" }, h("slot", { key: 'e9bcbf7d08b46f259f22bac15785a2e794b16521' })), h("bds-typo", { key: 'efa7f9d853f19d64a69fe48daf863fbcbab2dae4', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

export { ExpansionPanelHeader as bds_expansion_panel_header };
