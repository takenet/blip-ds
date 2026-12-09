import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertActionsCss = () => `.alert__actions{width:100%;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-align:center;align-items:center;position:relative;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box}.alert__actions ::slotted(${transformTag("bds-button")}:nth-child(1)){margin-right:16px !important}`;

const AlertActions = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '478e16fb1227c40fb4c91ac2889cb47e635a8385', class: "alert__actions" }, h("slot", { key: 'd260cef9993a0a6790b158e4ee3277549e70050d' })));
    }
};
AlertActions.style = alertActionsCss();

export { AlertActions as bds_alert_actions };
