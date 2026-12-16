import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiTableBodyCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}`;

const UaiTableBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '9a60dc1fc3ca02250a0e54566da053cde3d85461', role: "rowgroup" }, h("slot", { key: 'bab7a986e7aec2d38d5221105cabfee792edf79d' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

export { UaiTableBody as uai_table_body };
