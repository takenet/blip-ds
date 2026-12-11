'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableBodyCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}`;

const UaiTableBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'a55e245801e6bdf4f331c858ab2f4af2766fda86', role: "rowgroup" }, index.h("slot", { key: 'ffa443c8b4452e6384060e1d2ddbde13235e9980' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

exports.uai_table_body = UaiTableBody;
