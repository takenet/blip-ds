import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: 'eade7adf9f8fb818705618dd4e4e21e20a46385d', class: "alert__body" }, h("bds-typo", { key: 'bb75a333ec46b166e903ace6e68646c8fcfa7ca1', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: 'ec9838cbac13e31ce2643a72c63938dd88bca87b' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
