'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '10cde52181edb3af61b9a94d80d5cc6bb68e6eb7' }, index.h("slot", { key: '8a0c21d7bb3a6e9b8d2fca217279aedfb8b37732' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
