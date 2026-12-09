import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'f3a2ba6ce27ad86492b779d2a8b7ca17af8907c9' }, h("div", { key: '79928bed94537db9a7f5a361495410b19af11fa3', class: "modal__action", part: "action" }, h("slot", { key: '0031fc08c26f605425499b9d441c6cbc3cafdc48' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

export { UaiModalAction as uai_modal_action };
