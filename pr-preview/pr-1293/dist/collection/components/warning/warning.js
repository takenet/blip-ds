import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '2c32cf1cad22a72a44ef8a74e6657b54df2a1b01' }, h("div", { key: '57de2dce868a469ef001e6d678adbf583f726740', class: "warning__body" }, h("bds-icon", { key: 'dcf69620ca6a1ad7f43e9fb6f509039899474c84', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '255847aa911ded14014c87e62189c781b782ea32', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: 'e9fe705646c57a456ff449f09dfd6a4d1a970a2d' })))));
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
