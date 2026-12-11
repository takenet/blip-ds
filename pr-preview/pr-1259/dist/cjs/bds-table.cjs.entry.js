'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '0a9819a1d57cb55fa879723e9fa492f38586a6a9', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '02994b66653a3de4915b31b30aa6342647e4ad80', class: "bds-table" }, index.h("slot", { key: '07d27ee62a4dc541d75e2d8a903d151adf1ad67f' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
