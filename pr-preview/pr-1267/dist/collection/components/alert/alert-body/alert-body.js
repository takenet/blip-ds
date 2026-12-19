import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: 'fffc81d68194999e4d491af31fadb3ad456fae37', class: "alert__body" }, h("bds-typo", { key: '0a96d0f203166ac36f15ae12a570b796c82064c0', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '4db8e7fdf8eadcea136823b2b9727fd1acb2dd70' }))));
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
