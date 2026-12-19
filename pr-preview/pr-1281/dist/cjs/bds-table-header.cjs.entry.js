'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '43d79c4f1f814161fff23866e4269dc717b12ca9' }, index.h("slot", { key: '80718bb22a60dbe6ae15fd78a0661ade78ecc21d' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
