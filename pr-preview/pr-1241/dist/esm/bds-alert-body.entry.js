import { r as registerInstance, h } from './index-B3G05Lxx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '7fd180f942f34720c4805b837747c2c337a099a6', class: "alert__body" }, h("bds-typo", { key: 'a8030173154704e08edc3e03aced866b5c82e9ee', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '616e6d354da3b7e9963993683156947c4c96830d' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
