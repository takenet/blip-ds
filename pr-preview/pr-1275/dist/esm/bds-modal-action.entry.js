import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const modalActionCss = () => `.modal__action{display:-ms-flexbox;display:flex;padding-top:16px;bottom:32px;right:32px}`;

const BdsModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: 'c9cccec4395130cb8db52a1628cfdce9706fb73f', class: "modal__action" }, h("slot", { key: 'dff33bccc93d1ca4561f23d98cff5ef46223dc0d' })));
    }
};
BdsModalAction.style = modalActionCss();

export { BdsModalAction as bds_modal_action };
