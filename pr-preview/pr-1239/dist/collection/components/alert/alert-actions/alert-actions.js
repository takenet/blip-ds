import { h } from "@stencil/core";
export class AlertActions {
    render() {
        return (h("div", { key: '478e16fb1227c40fb4c91ac2889cb47e635a8385', class: "alert__actions" }, h("slot", { key: 'd260cef9993a0a6790b158e4ee3277549e70050d' })));
    }
    static get is() { return "bds-alert-actions"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["alert-actions.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["alert-actions.css"]
        };
    }
}
