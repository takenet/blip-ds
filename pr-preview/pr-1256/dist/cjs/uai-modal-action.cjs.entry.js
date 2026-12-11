'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'dcd62805b090db11f6c9cac86a16b796852595ec' }, index.h("div", { key: '2fb9f2889906cb7be840bdad16e583e8511c7e9c', class: "modal__action", part: "action" }, index.h("slot", { key: '867d155cb3f61b4b614773997a20dbb716a87570' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
