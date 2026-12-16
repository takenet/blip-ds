'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: '25681d8b3b0419adcbedf3af8873cca9411319bc', class: "alert__body" }, index.h("bds-typo", { key: '461ef6c67f523fa80fe354146eac638d4464b78e', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: '593d74c459fd117a598ec2fa1de3f04ae06cec6c' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
