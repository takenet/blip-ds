'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '9a1a8a3e03670bc35109a570a7d80b3b26c4ffb2' }, index.h("div", { key: '0954cfb16009b2ef9238429ab4a5e716bdb42110', class: "modal__action", part: "action" }, index.h("slot", { key: '25c657039a3411d1e1e728291fb96846db5b5d9c' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
