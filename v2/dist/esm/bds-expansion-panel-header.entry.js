import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '6bc253b299ce649d037f06aa19b72e225ccf693f' }, h("div", { key: '51e59cb126d4d254ff885b1c72ec546e53b1deff', class: "header" }, h("slot", { key: '373e38c0eff701810e48fdfccd631ad8fde11dce' })), h("bds-typo", { key: 'e9436b98a1e9fe95ba32fea282e6f7041fdbbea5', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

export { ExpansionPanelHeader as bds_expansion_panel_header };
