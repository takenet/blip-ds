'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'fff295add0ea91e22008aa4f3e7a7642f816b9b2' }, index.h("slot", { key: 'fe082904fe7a4f922120b8f2240f799e5656301b' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
