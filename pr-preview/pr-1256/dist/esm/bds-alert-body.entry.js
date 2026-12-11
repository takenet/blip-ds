import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '9dd34fc1c636ab4e512d5f3e189f78ed25a2e50a', class: "alert__body" }, h("bds-typo", { key: '63e466a82e6083f8030621e5f1fedfc71903e41b', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '506b5dafa5e6e46d3c579dc744da2264f16e4293' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
