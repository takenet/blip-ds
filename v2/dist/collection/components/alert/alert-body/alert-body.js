import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: '25681d8b3b0419adcbedf3af8873cca9411319bc', class: "alert__body" }, h("bds-typo", { key: '461ef6c67f523fa80fe354146eac638d4464b78e', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '593d74c459fd117a598ec2fa1de3f04ae06cec6c' }))));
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
