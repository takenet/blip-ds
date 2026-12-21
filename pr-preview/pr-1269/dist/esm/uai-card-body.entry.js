import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '409311170c5aed5b3097532e12fc34d3acd67985' }, h("uai-grid", { key: 'dfce7dc9cdeda03d58aaac04d357e35080a2c8bf', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '7b6b5813f59340e3c30ac172762caf76b142336d' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
