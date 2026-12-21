import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '88acec87e3de6a6d7b223a2dad0ef820c1b069a0', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, h("div", { key: 'cb00b8b93c26247d1ac3f02fd63a4c6a60be76cc', class: "bds-table" }, h("slot", { key: '663698d698c2f04bfadc61e03af65d56b2e11395' }))));
    }
};
Table.style = tableCss();

export { Table as bds_table };
