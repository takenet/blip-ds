'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'a75ef8cbaecb4d89d7021a5dabed0d466ddaf0c8', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '8eff7d5a2685fb2dc76336378d8a5d501ce3646b', class: "bds-table" }, index.h("slot", { key: '5326ed9728e5360ad4705909e948f89ecb6365d8' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
