import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'da6438defea3938f386954d16efc024805f1c36e' }, h("div", { key: '5525e53efe1909034e9b2613f49f49c54d7d007a', class: "warning__body" }, h("bds-icon", { key: '4f50d1f7c93b5fee9af557caf0983267af027dcb', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '53c7644533be54077c22dd4bade418aba99eb9c0', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '9c7777d5d446da12bdfd4da2736b320d7ca3a230' })))));
    }
};
Warning.style = warningCss();

export { Warning as bds_warning };
