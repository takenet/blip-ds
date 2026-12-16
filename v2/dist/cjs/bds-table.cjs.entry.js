'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '6e5384f5360854f944a6170c66143fbf1daa84ce', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '3f1945ef5eed42823b7d8ec16a27be8f8dc97bc4', class: "bds-table" }, index.h("slot", { key: '5836a1d0d1b4ede43927c7eb8161e7a6826aa392' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
