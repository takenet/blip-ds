import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '37c1de425161bf75762fb5a0ec359a5339c729ba' }, h("uai-grid", { key: 'c2271bd074758b7442be999ea8ce8a96bd5543bc', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '989d7187872e012e79e8aded4191e087511df486' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
