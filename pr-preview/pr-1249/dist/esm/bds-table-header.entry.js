import { r as registerInstance, h, H as Host } from './index-B3G05Lxx.js';

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '56548dda5a1d16f37e3342a2c2f86e19bb307557' }, h("slot", { key: 'b9876c5cadf9415b86082245d7fa0a113f6b3798' })));
    }
};
TableHeader.style = tableHeaderCss();

export { TableHeader as bds_table_header };
