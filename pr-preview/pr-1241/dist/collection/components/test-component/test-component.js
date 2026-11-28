import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: 'b8ab6f122f87c17b5b4145b0637f05a92fa85b5d', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '00a6b5202998b5b7ff58d31d5563f633b7c60f70', xxs: "12", margin: "t-2" }, h("div", { key: '2c46e5bdfaca216ab127a50ecf9c651f6f28e114', class: "titulo" }, h("bds-typo", { key: 'ea51e32dd817bcbe6fd7c698d20639e154264318', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '28133cadd846cea3457ae0c64374cb2975a26ba6', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: 'cf4037d48f56e4b00fe27c6903b2b0cc4d5dfe62', theme: "light" }, h("bds-paper", { key: 'd4334a368f3ea395e779e1f0b0cf813aec491f8d', elevation: "none", border: true }, h("bds-grid", { key: '7b5bfe1a591d3248be0c69fad0ef121361eca663', padding: "2" })))), h("bds-grid", { key: 'dd0e9d56b7ca6fb3e76e94a86b3041b70798247e', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '15718e361b92776d9fc0eb41291689c872091e7a', theme: "dark" }, h("bds-paper", { key: '8e93ce2ac39ab9b306891704404801b6cda2f99d', elevation: "none", border: true }, h("bds-grid", { key: 'aa465a1c2f4158e7d791909bc8660ea2763e3f1b', padding: "2" }))))));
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
