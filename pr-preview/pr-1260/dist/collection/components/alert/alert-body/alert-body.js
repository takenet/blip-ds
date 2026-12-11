import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: 'd34ed56c0538b101b8d690597c8f8fa817012e4f', class: "alert__body" }, h("bds-typo", { key: 'c747ff3d0f59dedc30cfc8f5ee4f53ca2b598fa8', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '8c117e30694979855162e9837d4260427de29fea' }))));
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
