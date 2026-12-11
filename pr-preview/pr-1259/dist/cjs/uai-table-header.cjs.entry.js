'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableHeaderCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}::slotted(${index.transformTag("uai-table-row")}:not([variant=bar])){height:var(--uai-sizing-3xl, 3rem)}`;

const UaiTableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'd998ab3f9371d08bf0f2255e09e60ff51c2e3995', role: "rowgroup" }, index.h("slot", { key: '860c7044db58e05ecee354e3d981c1c05bf45ccb' })));
    }
};
UaiTableHeader.style = uaiTableHeaderCss();

exports.uai_table_header = UaiTableHeader;
