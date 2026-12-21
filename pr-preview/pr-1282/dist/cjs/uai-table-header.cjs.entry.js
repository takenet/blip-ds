'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableHeaderCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}::slotted(${index.transformTag("uai-table-row")}:not([variant=bar])){height:var(--uai-sizing-3xl, 3rem)}`;

const UaiTableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'e6b9fa49d8d0df3566706438d3c0d553999e06a8', role: "rowgroup" }, index.h("slot", { key: '2b756d4928a4f2f4714076bf43885f23fa7ebb9a' })));
    }
};
UaiTableHeader.style = uaiTableHeaderCss();

exports.uai_table_header = UaiTableHeader;
