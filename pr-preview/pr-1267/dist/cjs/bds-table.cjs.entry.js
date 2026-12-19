'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '4e7f0cb4f734d3696f6622585e4283b7d58462a3', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: 'd01afd5c912167f11c589f1158b68621b75e362d', class: "bds-table" }, index.h("slot", { key: 'fc22aa13251bf9e716c2cb4926b5469386720d65' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
