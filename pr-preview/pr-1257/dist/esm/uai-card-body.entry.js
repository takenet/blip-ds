import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '5a4683a345b8a190e36912d6db6255ce431fb955' }, h("uai-grid", { key: 'e11136ba52182ea0406817443a9a6a5077ad7f79', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: 'c4f95534554ccdc9437928aabfcaa92d759a793e' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
