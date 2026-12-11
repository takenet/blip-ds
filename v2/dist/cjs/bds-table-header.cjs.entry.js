'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '03be022c1034d62f5d710444899fd7a317b31ac1' }, index.h("slot", { key: '9d5ebbfca1691e255d50a3f19b2402089e4d971d' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
