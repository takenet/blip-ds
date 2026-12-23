'use strict';

var index = require('./index-JW9Yq-qX.js');

const modalActionCss = () => `.modal__action{display:-ms-flexbox;display:flex;padding-top:16px;bottom:32px;right:32px}`;

const BdsModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: '00f88e1d072ec83314a5f50a9b99b2e8c6b9b4cc', class: "modal__action" }, index.h("slot", { key: 'cd0abea1cebd25c35ac5c284d7fe1802db4f3e37' })));
    }
};
BdsModalAction.style = modalActionCss();

exports.bds_modal_action = BdsModalAction;
