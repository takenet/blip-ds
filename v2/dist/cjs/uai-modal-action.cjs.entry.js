'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '734b8e579b0782d5ecbdb2e4aa41fc69640d510e' }, index.h("div", { key: '592fd7b44a70636e6e6b42608788e735f390deab', class: "modal__action", part: "action" }, index.h("slot", { key: 'ec99b5c6a290ab51b482249a1f451d014b620db2' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
