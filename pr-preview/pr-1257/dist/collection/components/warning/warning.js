import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: 'a3ac1f416772d9b8fdaf5f8f83589f9f5fa31584' }, h("div", { key: '044041b6d497ea47bbce8c2f1d08839e3c5533ad', class: "warning__body" }, h("bds-icon", { key: 'e9586eef62d3cf462096805a5ca412b117de9184', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'f4cf43877310387192df396efb0153caf4c14bda', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: 'b5300390c131f129f309409c0291a4d9d8521d3f' })))));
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
