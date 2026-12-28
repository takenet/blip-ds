import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '9bb25e9192d7e4bbf64391995cce6ee60f22b6c3' }, h("uai-grid", { key: 'c6ea7e16ba32c9e5a32c1c3631c9fd7ba94ed207', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '91376292dbf2ada94af42d1eb311af504f2dd4f4' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
