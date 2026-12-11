import { t as transformTag, r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiTableHeaderCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}::slotted(${transformTag("uai-table-row")}:not([variant=bar])){height:var(--uai-sizing-3xl, 3rem)}`;

const UaiTableHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'a9c1b3746b27ddece96162f94b62b1ba442e83f8', role: "rowgroup" }, h("slot", { key: 'e3d17298d660cbcebdd28ba553dd9549d4c15037' })));
    }
};
UaiTableHeader.style = uaiTableHeaderCss();

export { UaiTableHeader as uai_table_header };
