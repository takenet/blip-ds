import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with message prop or default slot instead of bds-alert-body.
 */
export class AlertBody {
    render() {
        return (h("div", { key: 'a418da4816fd2e2cd0846c7c9c13216a56d55c4a', class: "alert__body" }, h("bds-typo", { key: '346f4796b8cca71004b2469598464ffdb33b2310', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '9a82fb6c3e72b2307dab02c6279d541c4ffe3300' }))));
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
