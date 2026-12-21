'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '5d7bf64ed72829f46b262f1a5ef2b85c77428162', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: 'f881c074329a8536b18bda20bd2040a50ddac0e3', class: "bds-table" }, index.h("slot", { key: '0e0c4fc61faebd1577540703e01cd8a57b906b45' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
