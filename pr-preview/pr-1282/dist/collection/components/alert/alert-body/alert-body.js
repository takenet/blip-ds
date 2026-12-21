import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: '6b1b3b17f9fa555e4d284a1f9a4190e2294673a0', class: "alert__body" }, h("bds-typo", { key: '120472b0b2c1b0c92f8569776308285d60585fad', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '48f3582b2fbeed7f77063659713fbf7cfd0ff643' }))));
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
