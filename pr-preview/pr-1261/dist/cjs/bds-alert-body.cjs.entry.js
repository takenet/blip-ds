'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: 'd34ed56c0538b101b8d690597c8f8fa817012e4f', class: "alert__body" }, index.h("bds-typo", { key: 'c747ff3d0f59dedc30cfc8f5ee4f53ca2b598fa8', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: '8c117e30694979855162e9837d4260427de29fea' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
