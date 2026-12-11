'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableBodyCss = () => `:host{display:block;width:100%;min-width:var(--uai-table-min-width, 100%)}`;

const UaiTableBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '88c8bfe8bad02337337d01465615a25975387154', role: "rowgroup" }, index.h("slot", { key: 'e25150582b5be7ffaa70cac0513e0c48d457ef1b' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

exports.uai_table_body = UaiTableBody;
