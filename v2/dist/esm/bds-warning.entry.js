import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '4147a4a8a3f9e5de493b547d87cbd430e30bd8dd' }, h("div", { key: '7a69730a1fd9e91fc53aee865bfe99ca65c8ca61', class: "warning__body" }, h("bds-icon", { key: '8615369a5ed691f0cdcb91ae7ec26dd27cf471b1', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '481af8637d649105c73ea9a39cc49381fda9f3af', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '7a35782acaa4cc84b2e4b4feda67dba6a95f2413' })))));
    }
};
Warning.style = warningCss();

export { Warning as bds_warning };
