import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: 'eade7adf9f8fb818705618dd4e4e21e20a46385d', class: "alert__body" }, h("bds-typo", { key: 'bb75a333ec46b166e903ace6e68646c8fcfa7ca1', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: 'ec9838cbac13e31ce2643a72c63938dd88bca87b' }))));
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
