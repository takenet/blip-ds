'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableBodyCss = () => `:host{display:block}`;

const UaiTableBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '1be1e142ee66085742f2ae71cbf5f7adcf750a66', role: "rowgroup" }, index.h("slot", { key: '197ad39fd2a3755d4bdade22b39427c9f9083ca4' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

exports.uai_table_body = UaiTableBody;
