import { h } from "@stencil/core";
export class TestComponent {
    render() {
        return (h("bds-grid", { key: 'a40f02f9030705a641a75b738d43e976959f9836', xxs: "12", padding: "x-2", "flex-wrap": "wrap" }, h("bds-grid", { key: '7fa72f6ba198446c4835f69718375eb83e1af0d5', xxs: "12", margin: "t-2" }, h("div", { key: '736756c97e9954d14311d475c3c4fada90239f04', class: "titulo" }, h("bds-typo", { key: '5dd30e4eb20baeeaa07c2bd6b9363d4c4d506dfe', variant: "fs-40", bold: "bold" }, "Titulo de teste fora de temas"))), h("bds-grid", { key: '0bef8e0a2083b4c88f046409f28ab78bd9eb449a', xxs: "6", padding: "r-1" }, h("bds-theme-provider", { key: 'a69b4e3d03ed5566d79357c7be223f63f01b28b6', theme: "light" }, h("bds-paper", { key: '2c007e782f9c3c8fb7f3f0736a4455465a1cd2d9', elevation: "none", border: true }, h("bds-grid", { key: 'b524daab1a207d975559b019c2c5f4b750ebe50f', padding: "2" })))), h("bds-grid", { key: 'ca0eb80cd009bbae456fff67e0f5573908ed97f4', xxs: "6", padding: "l-1" }, h("bds-theme-provider", { key: '1ebed7455f951046ecd9628b6d0b49f87a6a2ebc', theme: "dark" }, h("bds-paper", { key: '4dff12c77c49c55f9dd4f4226e8a5289a3f2b576', elevation: "none", border: true }, h("bds-grid", { key: '8c4ac696db822900f057a3315fe8c0d25be27097', padding: "2" }))))));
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
