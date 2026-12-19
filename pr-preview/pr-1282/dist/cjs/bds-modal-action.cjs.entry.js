'use strict';

var index = require('./index-JW9Yq-qX.js');

const modalActionCss = () => `.modal__action{display:-ms-flexbox;display:flex;padding-top:16px;bottom:32px;right:32px}`;

const BdsModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: 'c419e977e4958ea0b20f3b76920f4b6718373132', class: "modal__action" }, index.h("slot", { key: '0024079f633447973985d5f336a6bcae2b6a9c43' })));
    }
};
BdsModalAction.style = modalActionCss();

exports.bds_modal_action = BdsModalAction;
