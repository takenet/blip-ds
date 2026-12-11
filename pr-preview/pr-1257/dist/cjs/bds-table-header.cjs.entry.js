'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'bf21393de2d23e7bffe2603fb5a41ffc3e0aa741' }, index.h("slot", { key: 'f846b5ca2285f4819bd406246dd6f7dfb65eb1ef' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
