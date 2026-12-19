'use strict';

var index = require('./index-JW9Yq-qX.js');

const modalActionCss = () => `.modal__action{display:-ms-flexbox;display:flex;padding-top:16px;bottom:32px;right:32px}`;

const BdsModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: '3fa7f3f2372d64fa666a50a41295f194714fea00', class: "modal__action" }, index.h("slot", { key: '6ad2253854ed49cd67367b21297c361d39e2f556' })));
    }
};
BdsModalAction.style = modalActionCss();

exports.bds_modal_action = BdsModalAction;
