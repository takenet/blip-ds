'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '1c4d210c87bcd4c125ca4efa96bf7a3cff83a68e' }, index.h("div", { key: '1b360b3d797988af2ccedda2f7c54d0395e6122c', class: "modal__action", part: "action" }, index.h("slot", { key: 'f57c21467677aebda5259eb33cb4af7ad4c24159' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
