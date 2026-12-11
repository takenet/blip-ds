import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '1dcad1a74668cde813fc2475c9e8c09ac64af443', class: "alert__body" }, h("bds-typo", { key: '748483e31977308eaf1a23c3955b4d4d6878574c', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: 'a382a16efc74e5b77290d9539441abc62f6b2165' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
