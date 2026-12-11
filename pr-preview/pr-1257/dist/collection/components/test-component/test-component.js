import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '9362e6e3a18675eb20d6ef8bcb1a20e76b102694', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '1950e5c39109cc8a4b1505debbb0412baf45cf7d', xxs: "12", margin: "t-2" }, h("div", { key: '427673e1582439f27137eaabf69cc1d620409178', class: "titulo" }, h("bds-typo", { key: 'd144565ba629234b411d69c636a47b742c4081df', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: 'bfc4e2639b883c1d010056aa9f3bedca4beec8b6', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: '4f30c7051ee7fbd702e91f71cfc650056f1fa548', theme: "light" }, h("bds-paper", { key: '116afc809c8a3db3fa4460e81f42cd687f8127b3', elevation: "none", border: true }, h("bds-grid", { key: '49d3b69ec4b51300c177b39940146f7b592594c0', padding: "2" })))), h("bds-grid", { key: '460b4dc0e2420ae1cbc7550b946e59146d70e30e', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '410f8df13cd351e2975e1b79b07d7077ef90f40f', theme: "dark" }, h("bds-paper", { key: '40fa57b2ef4dc78f17337d53d5be441b814027db', elevation: "none", border: true }, h("bds-grid", { key: 'b5e47d6fa9a3fb7e3c822f246e29b11b6278f133', padding: "2" }))))));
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
