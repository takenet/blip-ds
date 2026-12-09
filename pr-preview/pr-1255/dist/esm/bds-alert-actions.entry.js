import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertActionsCss = () => `.alert__actions{width:100%;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-align:center;align-items:center;position:relative;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box}.alert__actions ::slotted(${transformTag("bds-button")}:nth-child(1)){margin-right:16px !important}`;

const AlertActions = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '54f2f5944efa39de412fb08a7320896d52ec669b', class: "alert__actions" }, h("slot", { key: '592fe9b22e2030893e57a0636ec45d6b94722de3' })));
    }
};
AlertActions.style = alertActionsCss();

export { AlertActions as bds_alert_actions };
