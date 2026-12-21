import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'fa593ca0a4b628ce23c5cc525deb6a3624c67285' }, h("div", { key: 'cad2dfc3dc8fd9478f9b53dd16e0b6b7b3c25c52', class: "modal__action", part: "action" }, h("slot", { key: '40a57f80552820676e41f575999ed48f3fa5a985' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

export { UaiModalAction as uai_modal_action };
