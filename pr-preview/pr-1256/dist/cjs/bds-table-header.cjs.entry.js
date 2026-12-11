'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '56c279abb695c0a17fa4a504fa1c33d84d05c159' }, index.h("slot", { key: '668b2ac0a2c1bf4a2bb296494cc4920e9036db32' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
