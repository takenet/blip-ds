'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '0ff0e23d640003b4fe74dc5d21e2250905bd7719' }, index.h("slot", { key: '5ee9bc73ad5f44235941dfc0165f9ee20e5f7b80' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
