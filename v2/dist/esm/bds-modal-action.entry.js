import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const modalActionCss = () => `.modal__action{display:-ms-flexbox;display:flex;padding-top:16px;bottom:32px;right:32px}`;

const BdsModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '4035f28ccfcf5874cdcf63e5e946404014d7686a', class: "modal__action" }, h("slot", { key: '90b252fa9ce692bb7ededd22bad642c773d67ad0' })));
    }
};
BdsModalAction.style = modalActionCss();

export { BdsModalAction as bds_modal_action };
