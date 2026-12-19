import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: '31d05da10a2ab2611a7c9d4f094d130874aa763f', class: "alert__body" }, h("bds-typo", { key: 'd504b34ee948ea06db74b77aa20867657d1ec9b3', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '2d099c8bfa465d4647b2f2783a62360005c2415f' }))));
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
