'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '68dee3a9242d5cba5cac8bc20129311ede8dd90c' }, index.h("div", { key: 'cfd3b2bdc1a394b1e2db3111f66b7ba724d367bd', class: "modal__action", part: "action" }, index.h("slot", { key: '67307b65bca5b1f298e8ddff81b13faf34cb4e82' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;
