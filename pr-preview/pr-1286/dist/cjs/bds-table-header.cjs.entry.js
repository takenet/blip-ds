'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '7bc6ff0e75435b11682f2a7d4d260ce6e3c42bbc' }, index.h("slot", { key: '2b769a51a0c748308c52ba451284e225acee7ff5' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
