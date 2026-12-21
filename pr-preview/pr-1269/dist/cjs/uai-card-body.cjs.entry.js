'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '409311170c5aed5b3097532e12fc34d3acd67985' }, index.h("uai-grid", { key: 'dfce7dc9cdeda03d58aaac04d357e35080a2c8bf', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: '7b6b5813f59340e3c30ac172762caf76b142336d' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
