'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'c9dc0beeada2555685b872ad3ddec2653c9c83be', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: 'd8f811fdee05612389f6b96392c265471b59de56', class: "bds-table" }, index.h("slot", { key: '4123ca183f1b857ce593636b21a0e81c5118f602' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
