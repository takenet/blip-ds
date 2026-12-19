'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '746f7aedc30a03623eafccfe7d157eae9724f7c9', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '7a1cd334bfbe585083f7c920b1d380543affc9e9', class: "bds-table" }, index.h("slot", { key: '92cf4db60c1b21f5526327c96e6656c7a824136a' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
