'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableBodyCss = () => `:host{display:block}`;

const UaiTableBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '59829927fce39ac3255a9cfb2830f5fe9dea2b32', role: "rowgroup" }, index.h("slot", { key: '1070f86eaea425b8cea571d00b55dc99b6828382' })));
    }
};
UaiTableBody.style = uaiTableBodyCss();

exports.uai_table_body = UaiTableBody;
