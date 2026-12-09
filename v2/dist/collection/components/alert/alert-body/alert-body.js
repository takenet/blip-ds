import { h } from "@stencil/core";
export class AlertBody {
    render() {
        return (h("div", { key: 'e826fa43c7ebaf393021a929e30c9f76a1e501e6', class: "alert__body" }, h("bds-typo", { key: '75b5a4a236119eb7c2c71f4a584f19419b40e9df', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '1b853ad1f86d4be4861ab327e2911206096b1565' }))));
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
