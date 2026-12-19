'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: 'dccecb967a438692baab49722e40b4334f8f8c52', class: "alert__body" }, index.h("bds-typo", { key: '8941061ffdf5e7d82438265ff9d92798a32e19aa', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: '81d4e5ab3392e464c598320590d799dad0044ceb' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
