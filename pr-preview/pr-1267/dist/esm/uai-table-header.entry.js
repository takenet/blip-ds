import { t as transformTag, r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiTableHeaderCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}::slotted(${transformTag("uai-table-row")}:not([variant=bar])){height:var(--uai-sizing-3xl, 3rem)}`;

const UaiTableHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'dfa4409f7f055b0877daf942dc633e2d6ee55ca6', role: "rowgroup" }, h("slot", { key: '1bc5d4164e2ae554a0631f2f464c90edcb9a64d0' })));
    }
};
UaiTableHeader.style = uaiTableHeaderCss();

export { UaiTableHeader as uai_table_header };
