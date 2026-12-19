import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'cfebb9b347b1dc5a41cef66ca2e202d59f3659c3' }, h("div", { key: 'f587246fe9693c691dc59149324f85b3cbabdc64', class: "warning__body" }, h("bds-icon", { key: 'd284b61e3f65a75f5536ac16a7e8ff16a266070a', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'a13543c0c6e56d3e148cf1d893bdc27bb9620143', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '5b4f1fcf707277b38d36ff3fdf53d45e93015d88' })))));
    }
};
Warning.style = warningCss();

export { Warning as bds_warning };
