import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: 'd3be9a9481ab1bde8aee8d67415bbd8e56dd4545', class: "alert__body" }, h("bds-typo", { key: '8779630c02c0f0f8d204222f0de39f9249f942d1', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '0c61b844fb2a24480318e8fae5cb32fc47113ebf' }))));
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
