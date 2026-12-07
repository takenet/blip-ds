import { h } from "@stencil/core";
export class AlertActions {
    render() {
        return (h("div", { key: '5f6cb095dc90ea80cdf42df149b1ad897e95d55d', class: "alert__actions" }, h("slot", { key: 'f46503080fef4db9d5a4a221b5f88c234d509600' })));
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
