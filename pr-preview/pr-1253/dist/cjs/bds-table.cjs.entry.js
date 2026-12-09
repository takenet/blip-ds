'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '281167cd2e1af71cf5c48734fc61f5f8cfe8f26b', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '9d4bfef275e063f08e38d4cb766f43badfe3bf37', class: "bds-table" }, index.h("slot", { key: 'a90129fa219aa4c69947e7f0822855bf67927be1' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
