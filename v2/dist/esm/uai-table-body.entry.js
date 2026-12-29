import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiTableBodyCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}`;

const UaiTableBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'c4c1ffbf34aaac215c871afb2ddbfbbbecad413a', role: "rowgroup" }, h("slot", { key: '47ddd44ec241276ff719b293adb680ac8356d71b' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

export { UaiTableBody as uai_table_body };
