'use strict';

var index = require('./index-GTJCA4wH.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '56548dda5a1d16f37e3342a2c2f86e19bb307557' }, index.h("slot", { key: 'b9876c5cadf9415b86082245d7fa0a113f6b3798' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
