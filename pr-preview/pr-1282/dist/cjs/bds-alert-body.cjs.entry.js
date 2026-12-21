'use strict';

var index = require('./index-JW9Yq-qX.js');

const alertBodyCss = () => `.alert__body{position:relative;width:100%;padding:12px 16px;margin-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box}`;

const AlertBody = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h("div", { key: 'e069017bf1ddd1f50f93c409e6e0b51425eb96f1', class: "alert__body" }, index.h("bds-typo", { key: '5a36ac2eca44ca9de0d4066b862754e5ea3447a6', variant: "fs-14", bold: "regular", slot: "body" }, index.h("slot", { key: 'ea58de818f505c31054ea324d7f467aa9aa79bca' }))));
    }
};
AlertBody.style = alertBodyCss();

exports.bds_alert_body = AlertBody;
