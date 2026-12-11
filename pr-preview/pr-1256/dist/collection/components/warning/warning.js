import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: 'd3714fb6511674ba99fe073f48ba062e1874ee63' }, h("div", { key: '671f0efc2f863f0b0ee5bacd083a0e11565443fe', class: "warning__body" }, h("bds-icon", { key: '0d5cb5de1df820bd9c744cb13ed97d526c0acb29', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '2319f9434852453beddc70f07324e5d56cba97c3', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: 'c53e42b71f7fd7edd2a15eb91401d8e9a154bd6f' })))));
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
