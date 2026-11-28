'use strict';

var index = require('./index-GTJCA4wH.js');

const uaiTableBodyCss = () => `:host{display:block}`;

const UaiTableBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '45772e32265bcc73c55726453cef762d90ce35a4', role: "rowgroup" }, index.h("slot", { key: '17b6a5adb721e240cd3c3b4422a8ce773fa645ff' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

exports.uai_table_body = UaiTableBody;
