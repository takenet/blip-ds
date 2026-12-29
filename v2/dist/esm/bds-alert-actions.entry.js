import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertActionsCss = () => `.alert__actions{width:100%;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-align:center;align-items:center;position:relative;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box}.alert__actions ::slotted(${transformTag("bds-button")}:nth-child(1)){margin-right:16px !important}`;

const AlertActions = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '0ce6cedaf6574f7bab07891f2df731cfe8baece5', class: "alert__actions" }, h("slot", { key: '2b7686b970978a9955d978ea4e9b4ebac7b82707' })));
    }
};
AlertActions.style = alertActionsCss();

export { AlertActions as bds_alert_actions };
