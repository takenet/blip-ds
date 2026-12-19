import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '52d56592125af0f9f1a0187921e5a777ecd4e204', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '7c5d253edafb5e2406e934f1f77568f18e1af462', xxs: "12", margin: "t-2" }, h("div", { key: '355958042e65aa6304013a5b65a8832513275988', class: "titulo" }, h("bds-typo", { key: '71469ebaffceef88704ab287e6a21a3bb2d75800', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '1c5f8e6b896f78927e9370c83f0073aee649497b', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: '62fde322eb9cfad55e36e2d6f7facb2af0248344', theme: "light" }, h("bds-paper", { key: '3f2e1b7fee6fba510180a6f97c71365012c84a48', elevation: "none", border: true }, h("bds-grid", { key: '53b8867df6ac4ef5df19f8ea2c9eb0eb9d71b0cb', padding: "2" })))), h("bds-grid", { key: '7276850f432bdd4483182285ec6afdc3ac19e809', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: 'f97e7c4a8e0ff3b74def3fffab4f7c1388948178', theme: "dark" }, h("bds-paper", { key: '8821cd1f9d0ef96373cb4e39101a85188a612450', elevation: "none", border: true }, h("bds-grid", { key: '8658f7590e003155e62450c8de9a4fd31f2f330d', padding: "2" }))))));
    }
    static get is() { return "bds-test-component"; }
    static get originalStyleUrls() {
        return {
            "$": ["test-component.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["test-component.css"]
        };
    }
}
