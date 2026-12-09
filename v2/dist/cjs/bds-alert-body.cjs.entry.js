'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: '0b0980aff432bd390a6214ad534eb908ab441b17', class: "alert__body" }, index.h("bds-typo", { key: 'a0b217cf439744a2e09d3600b8ae74544aa8cf68', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: 'dd1a2fe3ae646cb12259b645e9407175dbaf790a' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
