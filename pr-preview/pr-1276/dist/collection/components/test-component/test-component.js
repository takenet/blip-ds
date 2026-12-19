import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '0f3491ae86d1de131c65727ac920f79ead873ab0', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '0abcb467f38a2b3a0416c773e345399edf8e3e2b', xxs: "12", margin: "t-2" }, h("div", { key: '20e455cc3538ddcada6a9bb86d58973e73f758ae', class: "titulo" }, h("bds-typo", { key: '6b355e9b893efd3cd6591e0182de1dc252eaa179', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '7cbff4c2df5c24e3251bd169013e5021fb608125', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: 'e3a3f29fb7061ebb2aff9413d4ab4b842839259a', theme: "light" }, h("bds-paper", { key: '13acd48ce0d30ef2241439ba95189ad9e0331f1e', elevation: "none", border: true }, h("bds-grid", { key: '3b1ffda1c715dba29f35606a802157c28bd7d1c5', padding: "2" })))), h("bds-grid", { key: 'ef8d010fe779c1769afbc2730709bbda711f548e', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '8a452b9f62077e80d5a12d48deec08130181434d', theme: "dark" }, h("bds-paper", { key: '3826b4a8a6da1dcacf3ff08ea80ea82db20f1302', elevation: "none", border: true }, h("bds-grid", { key: 'a175b359d56075cd80ef16978f1a370ea2531d05', padding: "2" }))))));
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
