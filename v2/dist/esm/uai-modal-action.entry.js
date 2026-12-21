import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '0489b5b56938b765418a5eac01363558f9161aab' }, h("div", { key: '4d1b13ec3cd483eaf8332d3eb0e0a30054acbd14', class: "modal__action", part: "action" }, h("slot", { key: '5b22953b5ecec3d3bdbad2ef6988b04c8f295f28' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

export { UaiModalAction as uai_modal_action };
