'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '76d0fdb645033affc4f24e1fc7ead3596fa291b7' }, index.h("slot", { key: 'a8f8c5c8f54aab37d04f522792adfc0bdc8a2263' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
