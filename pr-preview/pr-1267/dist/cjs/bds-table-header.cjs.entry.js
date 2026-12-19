'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '2e71151f0767168d582a645df9aa3d3830533ccf' }, index.h("slot", { key: '48bfcb3f935750758d269c5bb0b27b5396b56f7a' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
