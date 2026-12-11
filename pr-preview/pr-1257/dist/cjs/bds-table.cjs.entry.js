'use strict';

var index = require('./index-JW9Yq-qX.js');

const tableCss = () => `.sc-bds-table-h{width:100%;border-radius:8px;background-color:var(--color-surface-1, rgb(246, 246, 246));border:1px solid var(--color-border-3, rgba(0, 0, 0, 0.06))}.bds-table.sc-bds-table{display:table;width:100%;border-spacing:0px;-webkit-box-sizing:border-box;box-sizing:border-box;border-collapse:collapse}.scrollable.sc-bds-table-h{overflow-x:auto}.dense-table.sc-bds-table-h{height:-webkit-fit-content;height:-moz-fit-content;height:fit-content}`;

const Table = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'fbdb22edc0a280123a5c04948ed2150cbe30a419', class: { scrollable: this.scrollable, 'dense-table': this.denseTable } }, index.h("div", { key: '88995add0030ce55c4b5d72801792809de3f96ec', class: "bds-table" }, index.h("slot", { key: '33773f4cfd1e85171c6b17b028bcfd5bd5c2d630' }))));
    }
};
Table.style = tableCss();

exports.bds_table = Table;
