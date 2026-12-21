import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: '1afdaf65fe4fc8c7116cfc1093db8758af460cec', class: "alert__body" }, h("bds-typo", { key: '08b03c9c0f245dcd2a2694efa4b8043af4eacfd1', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: 'eeca6ba0e6644737c0e08e35a04f51e2bf1247d1' }))));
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
