import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiTableBodyCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}`;

const UaiTableBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'bdaae54b0f20a1b6c5270d5736a7b0ab24f6a8a4', role: "rowgroup" }, h("slot", { key: '43cf6f436a342c39ac4d6e5176b764eedb46597d' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

export { UaiTableBody as uai_table_body };
