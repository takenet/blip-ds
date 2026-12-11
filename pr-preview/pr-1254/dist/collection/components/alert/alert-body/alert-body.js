import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: '9dd34fc1c636ab4e512d5f3e189f78ed25a2e50a', class: "alert__body" }, h("bds-typo", { key: '63e466a82e6083f8030621e5f1fedfc71903e41b', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '506b5dafa5e6e46d3c579dc744da2264f16e4293' }))));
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
