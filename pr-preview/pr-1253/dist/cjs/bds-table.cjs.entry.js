'use strict';

var index = require('./index-GTJCA4wH.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '0f3df770f7510406aace2f463583105f634f2fb6', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '6c150b84e93e5a54ad27366f6b08b86fa4f4d88b', class: "bds-table" }, index.h("slot", { key: 'bb47fcf61abaeac9e81754665f62a0338b66ce59' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
