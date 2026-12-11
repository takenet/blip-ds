'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableHeaderCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}::slotted(${index.transformTag("uai-table-row")}:not([variant=bar])){height:var(--uai-sizing-3xl, 3rem)}`;

const UaiTableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'f31759bec38135e1711f953422778e31ae49ec56', role: "rowgroup" }, index.h("slot", { key: '6712f0db3db87cc153d90a8e9de5e30831248d7d' })));
    }
};
UaiTableHeader.style = uaiTableHeaderCss();

exports.uai_table_header = UaiTableHeader;
