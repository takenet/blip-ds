import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '09744a1d765539de81c57db1bb068a549a90b509' }, h("uai-grid", { key: '6aa1117d6f68f240d2f89cc41d89635dc578ae31', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '04b9368ba276bad6ae964de1a90baac8f43f91e6' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
