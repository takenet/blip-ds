import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '5b570f07bd584819b738611aac989a5e768760c8', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '0973e7e88857101ac159ad25ca2dc99c7c395cb5', xxs: "12", margin: "t-2" }, h("div", { key: '1f011ab5eb4d2bbacd9bf6da9fd7787bd21510eb', class: "titulo" }, h("bds-typo", { key: '01c3abc0b7ad49410e816d399460a481488f4b3a', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '710bead00314e2e77d875c4c50aaa02d7b2b8dfa', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: 'feadf1ed87e359f5f89c0c73cc6034e1b66bb6fa', theme: "light" }, h("bds-paper", { key: '5cc731f404213af0d9f83da8ec707394112fa075', elevation: "none", border: true }, h("bds-grid", { key: 'c8ad505fb70069870c125a048430d57d75cdec5c', padding: "2" })))), h("bds-grid", { key: '0446e325a705522edd119ad43d57bb9e48428e5e', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '50c9f500f694043c0cbd6be5cd5b1a82a22ba216', theme: "dark" }, h("bds-paper", { key: '6472215d0b6b6e78bfbce4c500c3a2f4dde03760', elevation: "none", border: true }, h("bds-grid", { key: 'b7ad10dc1c1ed493590a5e69665b9d4ebe97d736', padding: "2" }))))));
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
