import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '1921c7a672806bfb8edca2be41d4b0eb24b7b3c1' }, h("div", { key: '5a8d8b7102bce8152f9c93d9d5a96146a42f2199', class: "warning__body" }, h("bds-icon", { key: '3b6ce442aa1ee31140f55ebada39533662dee83c', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '8a3809760352f08cb5ff8224923190be7ac8c94f', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '536c4861361ed0955987968f74f95a9b2b5853b9' })))));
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
