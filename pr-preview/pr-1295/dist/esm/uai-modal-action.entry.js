import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '7eeaf1a7c919ffef36ecf2bed7b9cc58214ff671' }, h("div", { key: '2b69a12b29199ca5f59102a17b43dbbc604e4f25', class: "modal__action", part: "action" }, h("slot", { key: '1cdd7fb6e2277b0dec67be55d2b8aa2a01e14cdc' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

export { UaiModalAction as uai_modal_action };
