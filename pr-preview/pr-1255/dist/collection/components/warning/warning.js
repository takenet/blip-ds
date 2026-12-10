import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: 'cb6b568f237bf50a08c4e0b744a09130dc5a3508' }, h("div", { key: '365442d944318485a9db4b157c78ec58d000cbab', class: "warning__body" }, h("bds-icon", { key: 'd3971a2c3c5a5745b85b9f7052f8d972937a6f2c', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'a191c10a01ff003c2593a03a1fe3173b491b3351', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '31ca655b4828ad6f15b505d0a9d97b38ed0dec85' })))));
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
