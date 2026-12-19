import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: 'fffc81d68194999e4d491af31fadb3ad456fae37', class: "alert__body" }, h("bds-typo", { key: '0a96d0f203166ac36f15ae12a570b796c82064c0', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '4db8e7fdf8eadcea136823b2b9727fd1acb2dd70' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
