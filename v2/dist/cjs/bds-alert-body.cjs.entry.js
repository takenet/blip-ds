'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: '1afdaf65fe4fc8c7116cfc1093db8758af460cec', class: "alert__body" }, index.h("bds-typo", { key: '08b03c9c0f245dcd2a2694efa4b8043af4eacfd1', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: 'eeca6ba0e6644737c0e08e35a04f51e2bf1247d1' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
