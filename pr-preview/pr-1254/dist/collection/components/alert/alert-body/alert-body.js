import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: '59b36e869e6af419a5f637a1ddd6e4bc02f80a9d', class: "alert__body" }, h("bds-typo", { key: '6b3380713527799134c3fa9808dfbbe78d79a8ea', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '5434f94418fe784c482ad8b9964b290dc1a2ccb6' }))));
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
