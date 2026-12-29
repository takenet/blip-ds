'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: '0b311fa3f5b508ef56449961843332e3f44868ae', class: "alert__body" }, index.h("bds-typo", { key: 'c685c1f118963dea91262c3584760e6e8df1b3ff', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: 'd0b21283596aa059dbeb555cc19c01cfaaa4a5e0' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
