'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '217867f81c2631434a887d1daf1061575e273f76' }, index.h("slot", { key: '7c638ee2859c050420035685a569d53b135f4877' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
