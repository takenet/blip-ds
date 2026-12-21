import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '4604b3fd0a2625a6cee37ebebaac63721b170e21', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: 'd9d0136b126362eef036878868c2285338ce0c64', xxs: "12", margin: "t-2" }, h("div", { key: 'fcccbaf749cee3d1ddf1e393fc72e57d7638b886', class: "titulo" }, h("bds-typo", { key: '91655078e66c99b051ba07b4f20fbb405ed8f6ed', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: 'eaf7d9a7742669695efa46c641a2ea5ad86eb6a5', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: 'b5f85134fca18a3eb14e9d9489a46e611fc02395', theme: "light" }, h("bds-paper", { key: 'd6f656842987ab55411df56dff9d1ce3dce34429', elevation: "none", border: true }, h("bds-grid", { key: '0e9e5120b070f3cd4f7b5857184eff5e3c02b5b3', padding: "2" })))), h("bds-grid", { key: 'ec0ec6d922ab210b36d4b1488906aad452ade612', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '1f23011dcaa858f8331ea698fdcd871c2d4c4256', theme: "dark" }, h("bds-paper", { key: '29ba6402ceed2c33d1c6d1ec828adaf64bbe53e0', elevation: "none", border: true }, h("bds-grid", { key: '01270d18c7dba5232910d42030072d11fd1db763', padding: "2" }))))));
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
