'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '9bb25e9192d7e4bbf64391995cce6ee60f22b6c3' }, index.h("uai-grid", { key: 'c6ea7e16ba32c9e5a32c1c3631c9fd7ba94ed207', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: '91376292dbf2ada94af42d1eb311af504f2dd4f4' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
