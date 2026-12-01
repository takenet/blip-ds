import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '7fdb079739103248e78baeda33caac5dd64db018', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: 'f060759c5314ca09d45b5cbe2275caba3682f098', xxs: "12", margin: "t-2" }, h("div", { key: '38deb08e3c05bf2a29105fad84f99a9cec18bb3b', class: "titulo" }, h("bds-typo", { key: '4d11ef39dc3b375cd0a71ea2a2f4df4807cc9a56', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '768eedd05fb2de12c00d9407f451fb08271a1aaf', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: '8a76604ceb818d14cbb9e8f4a4fe217adc7fd1f9', theme: "light" }, h("bds-paper", { key: '041b5bb48b8e50ae4e8d812a22e15d7c62e10fa3', elevation: "none", border: true }, h("bds-grid", { key: 'd2c5e1cc69f8fbb8bc50e9b95364a35533886996', padding: "2" })))), h("bds-grid", { key: '3ebf02a9c4e81ae9e1e1e846e367e6421ca8ed07', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: 'f0edb54857d9674b5d07537169c5a5205aa969b1', theme: "dark" }, h("bds-paper", { key: 'ccb44648738f2a7aff5f4c474e10ec62d75efbf1', elevation: "none", border: true }, h("bds-grid", { key: '337fb4385b5fb00bfc0b3effffe30c5e920cdf16', padding: "2" }))))));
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
