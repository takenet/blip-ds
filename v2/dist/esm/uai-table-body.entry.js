import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiTableBodyCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}`;

const UaiTableBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '48bd4b492aace460e2edb394b361a9cf2dbc1982', role: "rowgroup" }, h("slot", { key: '76780459ad7bfa841db42884bb6a728daf4a2cdf' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

export { UaiTableBody as uai_table_body };
