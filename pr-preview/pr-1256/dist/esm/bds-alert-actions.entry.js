import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertActionsCss = () => `.alert__actions{width:100%;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-align:center;align-items:center;position:relative;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box}.alert__actions ::slotted(${transformTag("bds-button")}:nth-child(1)){margin-right:16px !important}`;

const AlertActions = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: 'c3d8d1c1bf31465f9cfafd5f99a989e9a8c062de', class: "alert__actions" }, h("slot", { key: '52364eef0fad405fecdc8bc001be4c077b85ba3a' })));
    }
};
AlertActions.style = alertActionsCss();

export { AlertActions as bds_alert_actions };
