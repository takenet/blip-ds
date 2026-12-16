'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '25d32052240a26d12d83412a2e3bd311e8ca7d38' }, index.h("div", { key: 'eb91216c773fe01a567ced197d5940683ad58364', class: "modal__action", part: "action" }, index.h("slot", { key: '799b91b62d1fc2d816ad7a74208aad708b2584a8' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
