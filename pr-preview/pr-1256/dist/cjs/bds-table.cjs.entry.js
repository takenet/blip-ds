'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '0f4c047316384f29b9b08ec4651a3764c8de176e', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: 'b370149b1b83b9e742050134115819d42943fe22', class: "bds-table" }, index.h("slot", { key: '3e3f29935e107f914c86902a703a9d6a0306b1f0' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
