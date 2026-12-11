'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: '27bc19a2dd3c674830ba4a25552c80266289923d', class: "alert__body" }, index.h("bds-typo", { key: 'c02e60a4f1300ca1463d5c2b1149891e4c99cffb', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: '9fc106435d72af4a861ae8cd10364cc28ce0086f' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
