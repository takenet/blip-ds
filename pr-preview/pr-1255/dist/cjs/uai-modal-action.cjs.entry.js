'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'efc7f46d87fb07a79cd99bbeece8a7110550e449' }, index.h("div", { key: '98155328fe9219330874887d910c2b2eeb64c78f', class: "modal__action", part: "action" }, index.h("slot", { key: '3feb88884e49077c9549e52f8384fee8bca4b31e' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
