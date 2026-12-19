import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '31d05da10a2ab2611a7c9d4f094d130874aa763f', class: "alert__body" }, h("bds-typo", { key: 'd504b34ee948ea06db74b77aa20867657d1ec9b3', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '2d099c8bfa465d4647b2f2783a62360005c2415f' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
