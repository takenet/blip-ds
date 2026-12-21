'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableHeaderCss = () => `.sc-bds-table-header-h{display:table-header-group;border-bottom:1px solid var(--color-border-1, rgba(0, 0, 0, 0.2))}`;

const TableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'ffc67190e530e3fe98824051785a2e30b41821fe' }, index.h("slot", { key: '841498bb2da79722228f31b3211f323da484254e' })));
    }
};
TableHeader.style = tableHeaderCss();

exports.bds_table_header = TableHeader;
