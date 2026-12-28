import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: '0b311fa3f5b508ef56449961843332e3f44868ae', class: "alert__body" }, h("bds-typo", { key: 'c685c1f118963dea91262c3584760e6e8df1b3ff', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: 'd0b21283596aa059dbeb555cc19c01cfaaa4a5e0' }))));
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
