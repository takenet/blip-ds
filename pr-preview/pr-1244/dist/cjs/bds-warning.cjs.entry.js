'use strict';

var index = require('./index-GTJCA4wH.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '47434a9013f5feae3fa5585755c7ff0d2e74065a' }, index.h("div", { key: '934139f512586db11f0364194441fe3a8b24c9c3', class: "warning__body" }, index.h("bds-icon", { key: '8f6e3e81069faf7bf5273f1ddf49c96500fd01c1', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: 'f4b93dc3db3d953a00ee8c5737e466577da7b3ad', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '515338014458bee54c7f97a578dc8543314534df' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;
