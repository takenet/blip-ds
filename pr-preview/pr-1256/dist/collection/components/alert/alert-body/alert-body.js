import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: '1dcad1a74668cde813fc2475c9e8c09ac64af443', class: "alert__body" }, h("bds-typo", { key: '748483e31977308eaf1a23c3955b4d4d6878574c', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: 'a382a16efc74e5b77290d9539441abc62f6b2165' }))));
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
