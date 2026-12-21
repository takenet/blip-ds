'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '659774070447ecc20dceb5a34b67aa4f8eab06f4' }, index.h("slot", { key: '5256b639683b1cc37b15f79e970228d3c1f2df49' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
