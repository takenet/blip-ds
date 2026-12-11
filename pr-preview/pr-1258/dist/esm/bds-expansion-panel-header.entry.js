import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'a43ca6f6df9ba387502a2eec5eb53e0427eb4330' }, h("div", { key: 'dd57f471f11126b930e220c7bee92d59629de1f2', class: "header" }, h("slot", { key: 'f58362a21583faa5e26bbc02e7f5b5bb76124b42' })), h("bds-typo", { key: 'aa544fdfe5ed209e41c6a55d682e2fe1accf43a7', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

export { ExpansionPanelHeader as bds_expansion_panel_header };
