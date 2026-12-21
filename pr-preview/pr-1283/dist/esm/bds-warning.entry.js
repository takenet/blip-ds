import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '89475f7cf4e4e2d5aae5e2e95d039e598b14adfb' }, h("div", { key: 'd6e3f74ccff3e776210dec3fabff7fa192ed0458', class: "warning__body" }, h("bds-icon", { key: 'd07832223809835a00b043c314133ad4eca741ad', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '7cbace9ea79a454d728b052cfb172c8a88975a21', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '5e38914d861a51964ccceb55958952cccacab0e9' })))));
    }
};
Warning.style = warningCss();

export { Warning as bds_warning };
