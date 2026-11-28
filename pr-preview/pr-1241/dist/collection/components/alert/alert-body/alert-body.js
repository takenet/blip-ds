import { h } from "@stencil/core";
export class AlertBody {
    render() {
        return (h("div", { key: '7fd180f942f34720c4805b837747c2c337a099a6', class: "alert__body" }, h("bds-typo", { key: 'a8030173154704e08edc3e03aced866b5c82e9ee', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '616e6d354da3b7e9963993683156947c4c96830d' }))));
    }
    static get is() { return "bds-alert-body"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["alert-body.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["alert-body.css"]
        };
    }
}
