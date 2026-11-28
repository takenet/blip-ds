import { r as registerInstance, h, H as Host } from './index-B3G05Lxx.js';

const uaiTableBodyCss = () => `:host{display:block}`;

const UaiTableBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '45772e32265bcc73c55726453cef762d90ce35a4', role: "rowgroup" }, h("slot", { key: '17b6a5adb721e240cd3c3b4422a8ce773fa645ff' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

export { UaiTableBody as uai_table_body };
