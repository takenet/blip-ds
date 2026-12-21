'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '758b654968c0810ed02cd113b6f0f2d70618e04d' }, index.h("uai-grid", { key: '54bb3f9ff89eb4545ae67a1ff9a67f273b06f5ae', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: 'bbac3647823ecb0a98f60f7c8ac82bfe5956dcc9' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
