import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: 'e8ed293011682d61061911500dd48a3207f5f06e', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '78793e89f8defb391bb5cb5cf171fc780921cacb', xxs: "12", margin: "t-2" }, h("div", { key: '73033418f086b334b2c552b2b4f6c1177dbc4744', class: "titulo" }, h("bds-typo", { key: '1c73bcf73f81020dcc40360c688e4e390e0d8ac8', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: 'cd2f50a14d3ca880ac2fc4ca5ea6a883e284e2c8', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: 'bc41fc50c7f74ff25ed136467408f10df90fc07e', theme: "light" }, h("bds-paper", { key: '30b3e7cace5f88b64ed4300e364d628b5554ee3d', elevation: "none", border: true }, h("bds-grid", { key: 'a8d872ac793a51cc7f0444c85c78e3221fbd17b7', padding: "2" })))), h("bds-grid", { key: '220120710d88ecbbc3d6c1ad7d809b7f145dbe3c', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '06a6a44d6a55f7055d2753458eff3ceae36906a2', theme: "dark" }, h("bds-paper", { key: '2184757177b585b3d231153fae39d98a81117725', elevation: "none", border: true }, h("bds-grid", { key: 'a4c04d950573a9225652945e2ab09a6d8c3e78b9', padding: "2" }))))));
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
