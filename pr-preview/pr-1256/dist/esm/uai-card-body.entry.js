import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '0c5a4915dd04bb53011795a72ef83599be2e87b9' }, h("uai-grid", { key: '342653ccd5aef62a2cfa43bf3b38a48e7e4f2118', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '89cb03d65e7cf6b655866473435f1b62acfe5c7e' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
