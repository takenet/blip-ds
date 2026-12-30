import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '0b311fa3f5b508ef56449961843332e3f44868ae', class: "alert__body" }, h("bds-typo", { key: 'c685c1f118963dea91262c3584760e6e8df1b3ff', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: 'd0b21283596aa059dbeb555cc19c01cfaaa4a5e0' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
