import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertActionsCss = () => `.alert__actions{width:100%;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-align:center;align-items:center;position:relative;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box}.alert__actions ::slotted(${transformTag("bds-button")}:nth-child(1)){margin-right:16px !important}`;

const AlertActions = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '64ab823bfe7f4e5ed6d329c9d237aa1097a58b62', class: "alert__actions" }, h("slot", { key: '974d99954af26832adde1c49a62b9cb5870af2df' })));
    }
};
AlertActions.style = alertActionsCss();

export { AlertActions as bds_alert_actions };
