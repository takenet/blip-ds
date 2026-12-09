import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertActionsCss = () => `.alert__actions{width:100%;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-align:center;align-items:center;position:relative;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box}.alert__actions ::slotted(${transformTag("bds-button")}:nth-child(1)){margin-right:16px !important}`;

const AlertActions = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '1a1645292bb5cf999d8242f380c8471c895984b3', class: "alert__actions" }, h("slot", { key: '7bd7cb335c168a108e7dbf6ea9ca039aa49b02e5' })));
    }
};
AlertActions.style = alertActionsCss();

export { AlertActions as bds_alert_actions };
