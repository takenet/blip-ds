import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: '2158821cdba775b96742d6e28700b55aea518a71', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '8e4576bd2551465a6cdb66c6498fd7c9449372f4', xxs: "12", margin: "t-2" }, h("div", { key: '8526333f73672096b315f93c0c548d5183abce45', class: "titulo" }, h("bds-typo", { key: 'ab377a5facbfad9fcbedfdd266f15a2ff3328c4d', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '0513975be11de12f480cd69b6a0b463db79d42fb', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: '69d968e1199ef6ffb35830c5077f681e435352af', theme: "light" }, h("bds-paper", { key: '7226611add64627c1faea46ae50ac9ab2b43a248', elevation: "none", border: true }, h("bds-grid", { key: '11d92661d4e0eeda19ea3549be362baacebdc0bd', padding: "2" })))), h("bds-grid", { key: '84f723543d272e2e2a67a4b892ac0d0e0c69eccd', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '9788b56d57e91259500dfeda592194748a6b2065', theme: "dark" }, h("bds-paper", { key: '2f7bcefece0666072db0881ffc7f3531190184f1', elevation: "none", border: true }, h("bds-grid", { key: 'b7d074e4b3a42e07a9986121bcacac6ba18e13a4', padding: "2" }))))));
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
