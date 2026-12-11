import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: '27bc19a2dd3c674830ba4a25552c80266289923d', class: "alert__body" }, h("bds-typo", { key: 'c02e60a4f1300ca1463d5c2b1149891e4c99cffb', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '9fc106435d72af4a861ae8cd10364cc28ce0086f' }))));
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
