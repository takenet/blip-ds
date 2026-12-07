import { t as transformTag, r as registerInstance, h, H as Host } from './index-B3G05Lxx.js';

const uaiTableHeaderCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}::slotted(${transformTag("uai-table-row")}:not([variant=bar])){height:var(--uai-sizing-3xl, 3rem)}`;

const UaiTableHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '7c154356aa59d8706dae442513aa8f91539d4541', role: "rowgroup" }, h("slot", { key: '771f4c6bed89f34c6dcf839db986f9e19564d1db' })));
    }
};
UaiTableHeader.style = uaiTableHeaderCss();

export { UaiTableHeader as uai_table_header };
