'use strict';

var index = require('./index-GTJCA4wH.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'dbe26039d061d62e5d4b03a5f9f0e47618f8df41', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '5e6242c24612cd3fa40db3b4d527727ed1cea454', class: "bds-table" }, index.h("slot", { key: 'b2c8a5c6e5beef2154f067a4e4675f1287971faa' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
