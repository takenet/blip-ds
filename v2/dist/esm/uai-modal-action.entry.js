import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'c963ac3d0d360384374a78e5ea641cd1468dd29a' }, h("div", { key: '5b6024c79ba862883d34fcb00e8a0942acf2b1ce', class: "modal__action", part: "action" }, h("slot", { key: '74e1f3b868e225f9b82bdadd791fa54c01605701' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

export { UaiModalAction as uai_modal_action };
