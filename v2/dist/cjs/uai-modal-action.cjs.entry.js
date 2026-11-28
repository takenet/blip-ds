'use strict';

var index = require('./index-GTJCA4wH.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'bc53d77814fbfb1951ae2137610df32c13d18be2' }, index.h("div", { key: '4e607cad3724a1a00a1b54440b19fe5eba3ef751', class: "modal__action", part: "action" }, index.h("slot", { key: '7121fcd4d77680497b7a24ff705a62746747d2fb' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
