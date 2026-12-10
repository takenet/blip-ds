import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiTableBodyCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}`;

const UaiTableBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '47765177a348e745ed97441ee986a7309731760e', role: "rowgroup" }, h("slot", { key: 'efeb67760394e0f3b6c4d9294376ccdabedb538f' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

export { UaiTableBody as uai_table_body };
