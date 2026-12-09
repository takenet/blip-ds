'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'e39214aa89d6404b9de502f95db0af1437ac81bb', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '3e04fab6e424fdcf3a5efc9b3759a9dc7fc1735c', class: "bds-table" }, index.h("slot", { key: 'f162890081fea7dacdff9569f75a21f8d3e84cfe' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
