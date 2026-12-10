import { r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '59b36e869e6af419a5f637a1ddd6e4bc02f80a9d', class: "alert__body" }, h("bds-typo", { key: '6b3380713527799134c3fa9808dfbbe78d79a8ea', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '5434f94418fe784c482ad8b9964b290dc1a2ccb6' }))));
    }
};
AlertBody.style = alertBodyCss();

export { AlertBody as bds_alert_body };
