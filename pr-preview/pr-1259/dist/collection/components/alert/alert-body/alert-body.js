import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: 'dccecb967a438692baab49722e40b4334f8f8c52', class: "alert__body" }, h("bds-typo", { key: '8941061ffdf5e7d82438265ff9d92798a32e19aa', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '81d4e5ab3392e464c598320590d799dad0044ceb' }))));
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
