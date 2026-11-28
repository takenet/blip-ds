import { r as registerInstance, h, H as Host } from './index-B3G05Lxx.js';

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '245cc4388800c8f3e6d049bbdba1eee361a68548' }, h("div", { key: '89458f2ef5ce39d47026d317aed0fc0c1a173401', class: "modal__action", part: "action" }, h("slot", { key: '457a374a69521e5d788cfe09bd95c49f00d45c3a' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

export { UaiModalAction as uai_modal_action };
