import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'da93af36ccdf9af3310b87d639e94fb85f8780a1' }, h("uai-grid", { key: '649b7808b99f8ad5417f5563969ea3d08c5fc303', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: 'c7125916b25079bec2b8be858585d06ca5fd6e35' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
