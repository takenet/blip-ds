import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardBodyCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const UaiCardBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '316e2b8385ede1a6af8addb609b218e577e00d92' }, h("uai-grid", { key: '037f596237ce421258a32b90fe044dfbd1bf8b56', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: 'c4612dc838337ac4a7a7bce184c9662f3053892f' }))));
    }
};
UaiCardBody.style = uaiCardBodyCss();

export { UaiCardBody as uai_card_body };
