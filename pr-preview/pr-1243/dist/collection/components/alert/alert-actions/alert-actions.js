import { h } from "@stencil/core";
export class AlertActions {
    render() {
        return (h("div", { key: '79f85cbb7727627d9de8e37c891d20da2f73b057', class: "alert__actions" }, h("slot", { key: '5c60f0dc902242f0e774e9806e1c87b6558c453d' })));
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
