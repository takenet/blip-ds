import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '89475f7cf4e4e2d5aae5e2e95d039e598b14adfb' }, h("div", { key: 'd6e3f74ccff3e776210dec3fabff7fa192ed0458', class: "warning__body" }, h("bds-icon", { key: 'd07832223809835a00b043c314133ad4eca741ad', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '7cbace9ea79a454d728b052cfb172c8a88975a21', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '5e38914d861a51964ccceb55958952cccacab0e9' })))));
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
