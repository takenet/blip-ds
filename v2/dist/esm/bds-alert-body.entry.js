import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: 'e826fa43c7ebaf393021a929e30c9f76a1e501e6', class: "alert__body" }, h("bds-typo", { key: '75b5a4a236119eb7c2c71f4a584f19419b40e9df', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '1b853ad1f86d4be4861ab327e2911206096b1565' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
