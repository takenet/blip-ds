import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '26fed93434d73df7628a91f808ed40af23a40e9e' }, h("div", { key: '5a2469dd5d11898b6d8c6e4c1eb3474eb7c60249', class: "warning__body" }, h("bds-icon", { key: '338fb2da69d2587e81718042429e00f9b507e5cf', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'f5f5127073f137367fbcdac06720d4aae4f7600f', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: 'c3767889fe102388ba693d223aab490ad4bef828' })))));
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
