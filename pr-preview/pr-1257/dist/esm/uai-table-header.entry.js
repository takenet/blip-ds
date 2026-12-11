import { t as transformTag, r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiTableHeaderCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}::slotted(${transformTag("uai-table-row")}:not([variant=bar])){height:var(--uai-sizing-3xl, 3rem)}`;

const UaiTableHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '9e1d41c34c554ccd9c76a72da34a7b817f429012', role: "rowgroup" }, h("slot", { key: '0b89a1c3ba84cd37f1ea39c2599803e75397b8f4' })));
    }
};
UaiTableHeader.style = uaiTableHeaderCss();

export { UaiTableHeader as uai_table_header };
