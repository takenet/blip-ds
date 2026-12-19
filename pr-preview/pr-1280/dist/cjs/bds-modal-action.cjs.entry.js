'use strict';

var index = require('./index-JW9Yq-qX.js');

const modalActionCss = () => `.modal__action{display:-ms-flexbox;display:flex;padding-top:16px;bottom:32px;right:32px}`;

const BdsModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: 'c9cccec4395130cb8db52a1628cfdce9706fb73f', class: "modal__action" }, index.h("slot", { key: 'dff33bccc93d1ca4561f23d98cff5ef46223dc0d' })));
    }
};
BdsModalAction.style = modalActionCss();

exports.bds_modal_action = BdsModalAction;
