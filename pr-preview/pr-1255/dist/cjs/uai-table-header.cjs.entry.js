'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableHeaderCss = () => `:host{display:block}::slotted(${index.transformTag("uai-table-row")}:not([variant=bar])){min-height:0}`;

const UaiTableHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '3de1b6f24bb140becca8ebf4ecab8c45f19631e9', role: "rowgroup" }, index.h("slot", { key: '1887eb134ca70981588d7920e72cccbe5733f2c6' })));
    }
};
UaiTableHeader.style = uaiTableHeaderCss();

exports.uai_table_header = UaiTableHeader;
