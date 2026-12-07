import { r as registerInstance, h, H as Host } from './index-B3G05Lxx.js';

const uaiTableBodyCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}`;

const UaiTableBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '2dc055abade8b21e3c8c0addb191288042b35d83', role: "rowgroup" }, h("slot", { key: 'bfa7123ea8da376b417eda36a8540b70a9cb11d4' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

export { UaiTableBody as uai_table_body };
