import { h } from "@stencil/core";
export class AlertBody {
    render() {
        return (h("div", { key: '40f0dc6696a35ff8d2244d88de1658d9f4825507', class: "alert__body" }, h("bds-typo", { key: '3e94264577a1b377a257183c3c8104a89a669ef6', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: '7e01d911af566d10ef4b0d6656d3c8aea80ed482' }))));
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
