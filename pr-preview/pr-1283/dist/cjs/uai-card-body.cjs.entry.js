'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'da93af36ccdf9af3310b87d639e94fb85f8780a1' }, index.h("uai-grid", { key: '649b7808b99f8ad5417f5563969ea3d08c5fc303', xxs: "12", direction: "column", gap: "1" }, index.h("slot", { key: 'c7125916b25079bec2b8be858585d06ca5fd6e35' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

exports.uai_card_body = UaiCardBody;
