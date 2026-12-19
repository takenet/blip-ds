import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: 'feaff9a2235550bb802769631a6f9fc903b5b760' }, h("div", { key: '6b8706d922aa77e7e341ed509606c6643da03db7', class: "warning__body" }, h("bds-icon", { key: 'c36823d47a6dde1f828c53516a16ddddfa7c8e84', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'd868f86afc8e0098821b4a525930f1027a86ae33', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '0f574c94637df5fc24832d946227d6a8c3571c64' })))));
    }
    static get is() { return "bds-warning"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["warning.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["warning.css"]
        };
    }
}
