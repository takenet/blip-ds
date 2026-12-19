import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '2e71151f0767168d582a645df9aa3d3830533ccf' }, h("slot", { key: '48bfcb3f935750758d269c5bb0b27b5396b56f7a' })));
    }
};
TableHeader.style = tableHeaderCss();

export { TableHeader as bds_table_header };
