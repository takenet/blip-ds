'use strict';

var index = require('./index-GTJCA4wH.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: '40f0dc6696a35ff8d2244d88de1658d9f4825507', class: "alert__body" }, index.h("bds-typo", { key: '3e94264577a1b377a257183c3c8104a89a669ef6', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: '7e01d911af566d10ef4b0d6656d3c8aea80ed482' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
