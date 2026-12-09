import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '0b0980aff432bd390a6214ad534eb908ab441b17', class: "alert__body" }, h("bds-typo", { key: 'a0b217cf439744a2e09d3600b8ae74544aa8cf68', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: 'dd1a2fe3ae646cb12259b645e9407175dbaf790a' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
