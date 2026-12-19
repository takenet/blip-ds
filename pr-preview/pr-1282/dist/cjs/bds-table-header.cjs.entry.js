'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'c93a232b7395dd693ac6bb77545ee0493f0b5676' }, index.h("slot", { key: '2184a891a1254f05179c3c160755f5e79af41926' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
