'use strict';

var index = require('./index-GTJCA4wH.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '8445fe34443ec30b55c0d6c17be7e2b87a8d92bc' }, index.h("div", { key: '280a9184e91617a7f5b888bc01403d3f567be7e1', class: "modal__action", part: "action" }, index.h("slot", { key: '583307a347142cdc9f4bf8d0b748d9a00bd95fda' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
