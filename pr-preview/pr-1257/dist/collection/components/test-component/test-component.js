import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: 'ee1c43dfdda1cad25a6d5bfcfa56276409c74032', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '2dbe59fe3f3443ae00f2f3fb75336f80ac0e506b', xxs: "12", margin: "t-2" }, h("div", { key: '134f093534f36f66ea77b7fc3eabdd731a74f232', class: "titulo" }, h("bds-typo", { key: 'd2da8d1186364f96d8de0a9cc37870ccd252d9db', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '39626a821549a1099c88c3c5b7f0709e71ba5ba3', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: 'f0ac1204f27dec23963457c55f0405337a723930', theme: "light" }, h("bds-paper", { key: '159492738de95d95c6467c05f5e42b41b2b4ebbc', elevation: "none", border: true }, h("bds-grid", { key: '103c65ade20db9ca9cd9b3819065de6273b270bf', padding: "2" })))), h("bds-grid", { key: '3f5c53f0294ebe1a713359cffa2b3d926a98e922', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: 'c329c647166d0808b7280915d74aab3037e1e2fa', theme: "dark" }, h("bds-paper", { key: '305ccc10dcdf5e4c56054b809792287c4105b75e', elevation: "none", border: true }, h("bds-grid", { key: 'abad66c17eaf05486f32604725dd521bf7c752d3', padding: "2" }))))));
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
