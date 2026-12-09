import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: 'cb5f7940c18f3143c8451f947abe0e66069f3161', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '4e9eefb72d1a2430a107f93ea787c9bcd32dd627', xxs: "12", margin: "t-2" }, h("div", { key: '7ef6cf150d1d67db7a59800f04d507e78321a544', class: "titulo" }, h("bds-typo", { key: '2244874e92bbc84658d1c0e11f693573d704712c', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '3b9e2da69439035b412fc6adad5087a63e35bebd', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: '34d68631e83e5d9c559491a19b8e75891a09cdff', theme: "light" }, h("bds-paper", { key: '3e263e56ad19094590af815f9e3dd6e07f59929d', elevation: "none", border: true }, h("bds-grid", { key: 'fe56dcfd63fc24de6ad00a19fec7c68ff0ec853b', padding: "2" })))), h("bds-grid", { key: '103cb9719f7a70a906a026325cd1432ef5fd0792', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: 'b692aca490ab6d7f8593762cc24456bc52b54db8', theme: "dark" }, h("bds-paper", { key: '206f56dfaa753c899997bef690d7fb357b841f9e', elevation: "none", border: true }, h("bds-grid", { key: '9bcc8430f15b062349fee2ece7cc4cda62f6ae87', padding: "2" }))))));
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
