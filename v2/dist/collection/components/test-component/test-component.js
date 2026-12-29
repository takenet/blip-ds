import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '7962a8915b06b35a3475f5dd4ac94256410c8442', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '516382e9fec4f46c9d41dfeee5425af9dcdd920d', xxs: "12", margin: "t-2" }, h("div", { key: 'dbf9b394e4baab063e12950085a3e3eee9745dd6', class: "titulo" }, h("bds-typo", { key: '03dafeaff703c5551aac4ea8011366f5e3eb3d63', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '09924c3f93fadfb2e9bdcfdad8c72665588fb9ec', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: '7e081e4e4081a2083bda536a935722108f8ec47c', theme: "light" }, h("bds-paper", { key: 'db95e349a39490f5e643365a9bb54615abf9593d', elevation: "none", border: true }, h("bds-grid", { key: '8723098b3dc55ba6600c0f0ea2657a0eed085e59', padding: "2" })))), h("bds-grid", { key: '6b08f31ec22306ea00a1369f55cc78f00f3ae966', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '783fd99d0c7cc351199b019d7bd65476b18c308b', theme: "dark" }, h("bds-paper", { key: 'e2be68f05ecee6732f4b5d6b7a6a05659568faa2', elevation: "none", border: true }, h("bds-grid", { key: '6034f29b1476ebafd2c92c401822303dc53b8b40', padding: "2" }))))));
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
