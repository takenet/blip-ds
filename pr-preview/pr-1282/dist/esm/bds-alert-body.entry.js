import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '6b1b3b17f9fa555e4d284a1f9a4190e2294673a0', class: "alert__body" }, h("bds-typo", { key: '120472b0b2c1b0c92f8569776308285d60585fad', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '48f3582b2fbeed7f77063659713fbf7cfd0ff643' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
