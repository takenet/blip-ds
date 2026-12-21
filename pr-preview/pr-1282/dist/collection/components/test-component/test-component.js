import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '8921679f30c336c6d5498b9fd0f312f745b0f433', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: 'd6ac9c43719743a7f9519ad6d508cdfe4c3d16c2', xxs: "12", margin: "t-2" }, h("div", { key: 'b30ce114e46d4994e389f67f8a4ef0ee3d5438e5', class: "titulo" }, h("bds-typo", { key: 'a41385bfc993bfba0439d79db84f9aa6da16dafe', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '9222472cb9ae52040104913e56acb3ade629de9b', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: 'c628da41fd551d27ded23d4889abaff5100002bb', theme: "light" }, h("bds-paper", { key: 'f8fe96ec88fc02fb725212a93195637af159f066', elevation: "none", border: true }, h("bds-grid", { key: 'b763390a6ead4e7ce1696f3d5cc1e7966083f15a', padding: "2" })))), h("bds-grid", { key: '114bbdee5b2f2d23c1a9d10ce58f72a419d8d83c', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: 'a13c1d44e8242aa000b3d75d035e8bac73a5c5f6', theme: "dark" }, h("bds-paper", { key: '4f99af218c19fab3d5ac332169eb4cfbd586c010', elevation: "none", border: true }, h("bds-grid", { key: '0e781475dafcacad9f73a908adc1de9a4db38e36', padding: "2" }))))));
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
