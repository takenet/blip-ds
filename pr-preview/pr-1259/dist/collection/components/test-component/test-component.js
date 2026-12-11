import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '668964e070eb05c095255d1212a6feae5f3840ff', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '759bf2eb349c1817cb05ff71b1052eb1e8b39fa8', xxs: "12", margin: "t-2" }, h("div", { key: 'cbbd170e56ce6b21c1c52120b0705b536ba7e434', class: "titulo" }, h("bds-typo", { key: 'a79a31f071475e740031a2ffb696f325f096ed12', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: 'a8fba7680144c24e9921920aed160b75ebaf1a72', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: '2fd6d3fec36c78b59beb71acbdd2bf4c3612da7e', theme: "light" }, h("bds-paper", { key: '66ffced4dc588a4335448155b90fdab9f96518e6', elevation: "none", border: true }, h("bds-grid", { key: '5d8920d2b25ba8bfb773b2132ccd8769bfe15b8d', padding: "2" })))), h("bds-grid", { key: '8cc7d7985771c77764ecc281c6badef91ea365b0', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '705ef052a73c274179cc3607115fd2c5580732ef', theme: "dark" }, h("bds-paper", { key: 'fc3e3bb8b8f9268a7801ddf4cb5d2c0d87917941', elevation: "none", border: true }, h("bds-grid", { key: '9df324bad0046b2e197261e08eefd08121b284d3', padding: "2" }))))));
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
