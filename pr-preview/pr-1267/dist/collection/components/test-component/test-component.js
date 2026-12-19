import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '99725adec5f5434e9eeeb7890a97504e6a15c2fe', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '6fef99fdca479cac2788747152b334a0c7c26c5d', xxs: "12", margin: "t-2" }, h("div", { key: '9c712d68190635dafcffb2da3d1318bcb91f5fad', class: "titulo" }, h("bds-typo", { key: 'c4a28ccc7f8d4c0ba0946f2461594ce0a2e78af7', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: 'f07ae996f7139c7818964abe9c3aa9f25cc06bfd', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: '2337672ea80d99d0af3b7e4eaeb17d747f15a362', theme: "light" }, h("bds-paper", { key: '0c6f5f14cd7f6e9215a4b13652d3122fa632e9f8', elevation: "none", border: true }, h("bds-grid", { key: 'c47cfbf8e118fe380f74a53dc76e35ea57471f85', padding: "2" })))), h("bds-grid", { key: '3a3c5612b0664bfcaad3ce3801d5f9a58997840d', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: 'e48e4f79d3ef275e9f3f23fd5a06f4acfe981879', theme: "dark" }, h("bds-paper", { key: 'a084aca40a9fa1816179f87b8524c0d002b6e898', elevation: "none", border: true }, h("bds-grid", { key: '21e4d0d0e23ff768d323316b07cceabedb3bcaaf', padding: "2" }))))));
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
