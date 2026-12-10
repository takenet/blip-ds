import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '8312b9bed00e6d6c2b93143e57861f7902eb49a8', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '077fc72d646249de7a4a6d734b589a8901557236', xxs: "12", margin: "t-2" }, h("div", { key: 'e6b1419af12cd045bb9a85b10e567f88dadd639f', class: "titulo" }, h("bds-typo", { key: '6c5ef77d84727e67c94afae7e7dda867ea1ab462', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: 'd391f30393f0132072d487a3bd9862c6deb7e9a6', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: 'bf8407e5cb02e87ea57300d8d7333d540cb389b4', theme: "light" }, h("bds-paper", { key: '7bc456a3136656953284c5fe29e34e489bf12107', elevation: "none", border: true }, h("bds-grid", { key: '29caad059125169cb7d229de778e8b4afa69b93f', padding: "2" })))), h("bds-grid", { key: '94d672de4acfa75eb5f75a3b26ee26a460160f80', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '90e194fdedfe285cbc144aaad4b63d6e9fb2b8c4', theme: "dark" }, h("bds-paper", { key: 'e7c6f2e537e7b62578854aae5b081950d3fc961b', elevation: "none", border: true }, h("bds-grid", { key: '68846188c21029a76af81476fa3fcd55573147f0', padding: "2" }))))));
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
