import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: 'e069017bf1ddd1f50f93c409e6e0b51425eb96f1', class: "alert__body" }, h("bds-typo", { key: '5a36ac2eca44ca9de0d4066b862754e5ea3447a6', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: 'ea58de818f505c31054ea324d7f467aa9aa79bca' }))));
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
