'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: 'e826fa43c7ebaf393021a929e30c9f76a1e501e6', class: "alert__body" }, index.h("bds-typo", { key: '75b5a4a236119eb7c2c71f4a584f19419b40e9df', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: '1b853ad1f86d4be4861ab327e2911206096b1565' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
