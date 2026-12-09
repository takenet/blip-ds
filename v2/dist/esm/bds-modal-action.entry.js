import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const modalActionCss = () => `.modal__action{display:-ms-flexbox;display:flex;padding-top:16px;bottom:32px;right:32px}`;

const BdsModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '5d63399eb5ddcedf17e8ac3e64db323bb35cb4a8', class: "modal__action" }, h("slot", { key: '61f87f7d2d46a1860a0fd14ce73e9260960360f8' })));
    }
};
BdsModalAction.style = modalActionCss();

export { BdsModalAction as bds_modal_action };
