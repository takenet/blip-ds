import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertActionsCss = () => `.alert__actions{width:100%;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-align:center;align-items:center;position:relative;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box}.alert__actions ::slotted(${transformTag("bds-button")}:nth-child(1)){margin-right:16px !important}`;

const AlertActions = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: '33fa9a32b2289a0e859ba3c805c16b13c84e9abc', class: "alert__actions" }, h("slot", { key: 'efd0c3d585589a78128244fdb38b33afbe414345' })));
    }
};
AlertActions.style = alertActionsCss();

export { AlertActions as bds_alert_actions };
