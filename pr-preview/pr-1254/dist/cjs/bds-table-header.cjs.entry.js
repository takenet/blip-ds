'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '7af68a03c4256fce449c6da5d926ee8c256bb6a4' }, index.h("slot", { key: '67b642d90e727ff715645d21d3e25562bfb871a3' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
