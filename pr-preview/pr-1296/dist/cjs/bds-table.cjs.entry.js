'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '14bd3813dba17c576cf30ac2ff451fb4eb050fc5', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '739765dad825ac365e1487b8a4c409dfe7940895', class: "bds-table" }, index.h("slot", { key: 'cc47cd5307f47e65b5a0288c8642638b193407ae' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
