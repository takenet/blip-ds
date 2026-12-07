'use strict';

var index = require('./index-GTJCA4wH.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'c1e3135968106287993e640a5dc317bded862f47' }, index.h("slot", { key: 'b75fc2a96743331cf570cdd8613e8e3f4332c08c' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
