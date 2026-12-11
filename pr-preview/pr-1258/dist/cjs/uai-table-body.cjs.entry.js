'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableBodyCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}`;

const UaiTableBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '06e64531235d2f787a9c7dcd8be543646bc27655', role: "rowgroup" }, index.h("slot", { key: 'b9377ec02942c6793a46760a57582e9ead0e8193' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

exports.uai_table_body = UaiTableBody;
