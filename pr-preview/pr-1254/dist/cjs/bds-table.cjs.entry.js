'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '85d64df9b2c828183f496450044e65f8b1e40417', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: 'f8cbf83c1a2c12de4bb2b33416beabf253b966ac', class: "bds-table" }, index.h("slot", { key: '948eeac204a5bf318b2c3e6da17ec765dd0bd5fd' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
