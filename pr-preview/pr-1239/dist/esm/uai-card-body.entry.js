import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '797dc6179b5a21e5b68188d85c023806c1ca9a53' }, h("uai-grid", { key: '3c09e5f72a287a58ba9f69efdc39b68df9f06139', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '440181f882227fa21ba750e4bfc3e48db2931d16' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
