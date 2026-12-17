import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'b18e7858649530679b71929adef355e232f31e0a' }, h("div", { key: '53c3690f1a5108479a464e42d634a70f4df3b3fd', class: "warning__body" }, h("bds-icon", { key: 'b4adc8e28227d55133d4bdca7e8c6a62351a7406', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '012b95754da0d112b4346343a51c5455d6749253', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: 'b9a74d6b51a9048c5f0534f733346494fb360901' })))));
    }
};
Warning.style = warningCss();

export { Warning as bds_warning };
