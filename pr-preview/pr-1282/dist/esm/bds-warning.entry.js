import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '11588e39e1ce2c643bf43e6447d7601037adfdc1' }, h("div", { key: '22663b11a8aca11882b0bdb05e07fd0ac426dfdc', class: "warning__body" }, h("bds-icon", { key: 'b335b6b82da48fef7394ab245eff87ffd3f6bcec', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '3224919b877f901a1da6ea2ba8e9f44a8186c4c1', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '0373f6216f4ae09471dca2a81a6fb50842f8ddc8' })))));
    }
};
Warning.style = warningCss();

export { Warning as bds_warning };
