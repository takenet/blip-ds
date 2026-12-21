'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '0489b5b56938b765418a5eac01363558f9161aab' }, index.h("div", { key: '4d1b13ec3cd483eaf8332d3eb0e0a30054acbd14', class: "modal__action", part: "action" }, index.h("slot", { key: '5b22953b5ecec3d3bdbad2ef6988b04c8f295f28' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
