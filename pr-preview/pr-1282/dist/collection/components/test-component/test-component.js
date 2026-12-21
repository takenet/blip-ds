import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '1bc70e0b88c36410bd18f59da45e990e863024a7', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '82568f9c4691a748896167fcd626dc0e13f0f627', xxs: "12", margin: "t-2" }, h("div", { key: '922cdcf9df360c81fc9a57f9fd3460b0ff220a26', class: "titulo" }, h("bds-typo", { key: 'ef9ead22771e22533b03ed6b02b49488886cb882', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: 'ec9d93c371a96343984b5d7072edac7c0b77b843', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: '315a9fbaa9b03da58ea61c8adadfac1d51a1ab7c', theme: "light" }, h("bds-paper", { key: '95ef8ae258f6ac8a9007ec65a0523bfe3c974504', elevation: "none", border: true }, h("bds-grid", { key: '1506bb03958a9d587bcf44026024aaa81ceac34a', padding: "2" })))), h("bds-grid", { key: '4e28a055136e279804ffc99c355d9e3df68c3493', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: 'c525cf6e6c191f9a39625e2c5e80195cfa9ccb1d', theme: "dark" }, h("bds-paper", { key: 'd80470959dfcb4b1da290f564fb031646b8da7bb', elevation: "none", border: true }, h("bds-grid", { key: 'd620c17079f30afbbb53cf02bc364df6380d5642', padding: "2" }))))));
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
