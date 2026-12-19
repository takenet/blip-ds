'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: 'd3be9a9481ab1bde8aee8d67415bbd8e56dd4545', class: "alert__body" }, index.h("bds-typo", { key: '8779630c02c0f0f8d204222f0de39f9249f942d1', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: '0c61b844fb2a24480318e8fae5cb32fc47113ebf' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
