import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertActionsCss = () => `.alert__actions{width:100%;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-align:center;align-items:center;position:relative;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box}.alert__actions ::slotted(${transformTag("bds-button")}:nth-child(1)){margin-right:16px !important}`;

const AlertActions = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h("div", { key: 'fab54de2f73f0d3bc8fc3df27a601fed598f648d', class: "alert__actions" }, h("slot", { key: '75bdaec1e3f37a2aa77c0dbad890276b29ad4723' })));
    }
};
AlertActions.style = alertActionsCss();

export { AlertActions as bds_alert_actions };
