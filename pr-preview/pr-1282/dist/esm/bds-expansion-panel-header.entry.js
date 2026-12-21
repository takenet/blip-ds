import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const expansionPanelHeaderCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.header{width:70px;padding-right:6px}`;

const ExpansionPanelHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '745a44b02be51095d0378eb784f2a99eccca9f89' }, h("div", { key: 'f97e7b522484659ddade564f171647d07eb0b234', class: "header" }, h("slot", { key: '5519b85060e2a73def62f18aa43564ec9887921e' })), h("bds-typo", { key: 'd6f3a47feabe0fc09b4cb49e6bf73938482796e5', tag: "p", variant: "fs-12" }, this.text)));
    }
};
ExpansionPanelHeader.style = expansionPanelHeaderCss();

export { ExpansionPanelHeader as bds_expansion_panel_header };
