'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '68596ea585a0ff114999fad4abdcf26ce90a3709' }, index.h("slot", { key: '607e44662ba76fbffca1ab1d74a304abd47aa550' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
