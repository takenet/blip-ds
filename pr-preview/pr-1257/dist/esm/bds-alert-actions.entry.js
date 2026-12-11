import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertActionsCss = () => `.alert__actions{width:100%;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-align:center;align-items:center;position:relative;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box}.alert__actions ::slotted(${transformTag("bds-button")}:nth-child(1)){margin-right:16px !important}`;

const AlertActions = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '380f96e93067c73317b30b1f61cf4212aa5e5f86', class: "alert__actions" }, h("slot", { key: 'f93e8fa9b110db297ae7b2961e481638d1d4675e' })));
    }
};
AlertActions.style = alertActionsCss();

export { AlertActions as bds_alert_actions };
