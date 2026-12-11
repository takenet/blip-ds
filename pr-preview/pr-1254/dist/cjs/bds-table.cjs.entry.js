'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '30165885dcbc4a2ff0ceb6a82e22688d95625cde', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '2d909e7c87bcba4216eb68c8a4718233e77f60da', class: "bds-table" }, index.h("slot", { key: '3971b3b5e1b905e4baf5f5b63cc49427b3631192' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
