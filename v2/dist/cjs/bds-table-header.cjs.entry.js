'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '31e89dac7c1e9a0767d6f4914edb2ac6d17a0093' }, index.h("slot", { key: '82d59c1cec580e1ac5411f9e48fb4e2164064481' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
