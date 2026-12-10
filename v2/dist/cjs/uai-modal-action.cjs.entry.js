'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'f65d50a0209420a583b96a38e9e5b8c0dc07dd2d' }, index.h("div", { key: 'afd83854fec26c324188a8f68243843812fba1b1', class: "modal__action", part: "action" }, index.h("slot", { key: '3ce1eee65d067cdd862c25cfefc126cd796e416a' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
