import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: 'f2c368c2300cac8f012c4cb7bc88a28421cb9aca' }, h("div", { key: '2678defccc8fc4667e0cd301884ec16daa146382', class: "warning__body" }, h("bds-icon", { key: '3139774797ff13065aaede243e30248eee401268', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'a63876ee8f79c8f60d11f6a66d4a18e1cdf9ad8c', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '2c9a59a9dacc8dcc9b46cfc80c5c3f543c9fcca1' })))));
    }
    static get is() { return "bds-warning"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["warning.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["warning.css"]
        };
    }
}
