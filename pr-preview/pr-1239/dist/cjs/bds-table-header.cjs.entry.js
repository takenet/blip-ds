'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '8638bd1a45267accf25ad7668e59be28f597eb39' }, index.h("slot", { key: '53d1f5ae7d42c9988ea1035576d358a4daa08ac6' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
