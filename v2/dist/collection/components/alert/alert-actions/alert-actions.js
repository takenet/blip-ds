import { h } from "@stencil/core";
export class AlertActions {
    render() {
        return (h("div", { key: '1a1645292bb5cf999d8242f380c8471c895984b3', class: "alert__actions" }, h("slot", { key: '7bd7cb335c168a108e7dbf6ea9ca039aa49b02e5' })));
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
