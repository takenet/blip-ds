import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '72bb1b2b01f7f9fb40b2067641075fc768da00f4' }, h("uai-grid", { key: '787c05bb67a61575ba84898d1467591da92d6783', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '913f428736bda08ff120e3df51921ff179d0eefb' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
