'use strict';

var index = require('./index-GTJCA4wH.js');

const uaiTableBodyCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}`;

const UaiTableBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '2dc055abade8b21e3c8c0addb191288042b35d83', role: "rowgroup" }, index.h("slot", { key: 'bfa7123ea8da376b417eda36a8540b70a9cb11d4' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

exports.uai_table_body = UaiTableBody;
