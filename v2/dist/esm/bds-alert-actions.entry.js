import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertActionsCss = () => `.alert__actions{width:100%;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-align:center;align-items:center;position:relative;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box}.alert__actions ::slotted(${transformTag("bds-button")}:nth-child(1)){margin-right:16px !important}`;

const AlertActions = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '6b7078f4db98a3f39a19667dd4c8cfdbf8714682', class: "alert__actions" }, h("slot", { key: '62e5d004b41d1a0d1ce6d510efc87398e9fe6643' })));
    }
};
AlertActions.style = alertActionsCss();

export { AlertActions as bds_alert_actions };
