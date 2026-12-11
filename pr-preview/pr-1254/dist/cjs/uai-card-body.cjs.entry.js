'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'fc873b94b10f5e3fd965461de5853bf033d1a5da' }, index.h("uai-grid", { key: 'f3a5cc827780e7bbabb3683b0287359adb21bb99', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: '40c8fb0ca866f2c0caaf51f35d3aa55d52fb9927' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
