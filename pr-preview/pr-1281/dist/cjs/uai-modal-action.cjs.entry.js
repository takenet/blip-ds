'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '11479b7eb75547e190a92599a9ab05b2d84e63f7' }, index.h("div", { key: '61b19e151d8234c2d5d5427c24dee553014674a3', class: "modal__action", part: "action" }, index.h("slot", { key: '4bd075e23d0da66d2c93284f7758c37195babea5' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
