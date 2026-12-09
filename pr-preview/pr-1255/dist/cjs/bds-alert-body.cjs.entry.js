'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: 'a418da4816fd2e2cd0846c7c9c13216a56d55c4a', class: "alert__body" }, index.h("bds-typo", { key: '346f4796b8cca71004b2469598464ffdb33b2310', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: '9a82fb6c3e72b2307dab02c6279d541c4ffe3300' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
