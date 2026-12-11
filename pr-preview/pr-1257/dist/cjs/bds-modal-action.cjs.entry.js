'use strict';

var index = require('./index-JW9Yq-qX.js');

const modalActionCss = () => `.modal__action{display:-ms-flexbox;display:flex;padding-top:16px;bottom:32px;right:32px}`;

const BdsModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: 'a3cf063be5f042a13999424f0515e29b18c08bd4', class: "modal__action" }, index.h("slot", { key: 'bafb5dddb5dafff833a70dcac4852173f897d1b2' })));
    }
};
BdsModalAction.style = modalActionCss();

exports.bds_modal_action = BdsModalAction;
