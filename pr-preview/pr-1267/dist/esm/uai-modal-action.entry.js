import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '108468a084ef9358ea533d92594e80251899f816' }, h("div", { key: '15eef34f529b0043073b2a5880c5bfc599fdcd09', class: "modal__action", part: "action" }, h("slot", { key: 'aedd319964014436fe09132a427355b2d1c4236c' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

export { UaiModalAction as uai_modal_action };
