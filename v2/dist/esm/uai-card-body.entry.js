import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '644c80bff6fdecd11513f2fd8ed656639becbb47' }, h("uai-grid", { key: '0b2ee7267315321781470e803f0a050fc8899acb', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '220207d29e1af790862fc1691187da0a2d6a2f8b' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
