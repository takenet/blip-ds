'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '881a1219da11bd06acff10925a79ea7def9947e2', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '6b33aab692d1b96b5b70ba3c4e555b3692541555', class: "bds-table" }, index.h("slot", { key: '0e0a416d2ea609a80fff324b0eef64a893a66d07' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
