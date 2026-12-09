import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '8573c5c6fa37927b26b84da238f69bc8e562bd4e' }, h("uai-grid", { key: 'f7b0ab3fcd770fdb68425fb5aa35175b6565d7e3', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '564150ef3b0e218f081c72c1b37e0da37e46239c' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
