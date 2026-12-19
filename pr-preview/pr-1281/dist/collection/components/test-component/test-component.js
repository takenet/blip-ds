import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '2315c7673d265933f8f981eb67835024091713ff', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: 'd87944349777beb0bcefbafa6f71024429eed0e5', xxs: "12", margin: "t-2" }, h("div", { key: '3ac9c1ccc34a0c9e72200409c8a4660606e33103', class: "titulo" }, h("bds-typo", { key: '9b6011b62db2624e160f05b5f9685be4d7593494', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '5593cd922110e1c5e4cc6efb94fac26152d3ab20', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: '3a516cc6c5478c6adfab09f2462ee0f45e8ef49f', theme: "light" }, h("bds-paper", { key: '1bb756da575091adb18d88be20cddf3a8dbd1814', elevation: "none", border: true }, h("bds-grid", { key: 'dd96f08de858bb3bc774c191495980f16c6da9cc', padding: "2" })))), h("bds-grid", { key: 'bbb0c850321bb6782b33ce02276351a48a4212d5', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '526d2b2333085ad4583a510f84dfcecb588362f2', theme: "dark" }, h("bds-paper", { key: 'c39a7ca0cbf7aa1cdad0b24e866587ff5652ebe2', elevation: "none", border: true }, h("bds-grid", { key: 'bc7bc7015bc796c82d31a636d071ced875288e27', padding: "2" }))))));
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
