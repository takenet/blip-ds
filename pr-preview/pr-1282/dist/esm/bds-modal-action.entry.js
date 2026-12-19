import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const modalActionCss = () => `.modal__action{display:-ms-flexbox;display:flex;padding-top:16px;bottom:32px;right:32px}`;

const BdsModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: 'c419e977e4958ea0b20f3b76920f4b6718373132', class: "modal__action" }, h("slot", { key: '0024079f633447973985d5f336a6bcae2b6a9c43' })));
    }
};
BdsModalAction.style = modalActionCss();

export { BdsModalAction as bds_modal_action };
