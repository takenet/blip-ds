import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '1da6343240873aa604234933e37c3da5614c56be' }, h("div", { key: '3a0329f655a51d48c9c76304b7fabd4872154827', class: "modal__action", part: "action" }, h("slot", { key: '9af7b961555fde7ee26900a28dc32d4110534881' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

export { UaiModalAction as uai_modal_action };
