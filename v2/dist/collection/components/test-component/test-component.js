import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: 'f407bdbf202c5b7416ad3b039cb89fb229aaa9e0', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '4bf90483c9add3b134d425cf70890a6d759a0e22', xxs: "12", margin: "t-2" }, h("div", { key: 'dcfd4674ab04b9e4fccf1ad326b1bae4206f4322', class: "titulo" }, h("bds-typo", { key: 'dda7bc514dbcd18918a210e6517ea8b6793f6798', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '5a2ebf29593fc445534fce9ba5346746cd765b02', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: 'a51f6856adb329357ade81a52c6caf0b5ec40a1c', theme: "light" }, h("bds-paper", { key: '15b8f15f6034862374d3172505a7a6c4bb74978f', elevation: "none", border: true }, h("bds-grid", { key: '43a4dd91a0a03ebbe63238fc306f8944686cf028', padding: "2" })))), h("bds-grid", { key: '48066f8e4fa8c8d5ef8b8807955c013719d0b2d3', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: 'f9895a9beb9cb5047b226ecf7612767025b4fa05', theme: "dark" }, h("bds-paper", { key: '0dae5194ae626e9825cffc46e6ed2ce8e2ca6c82', elevation: "none", border: true }, h("bds-grid", { key: '280d315748814b280723193e4fd64c8282ef1673', padding: "2" }))))));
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
