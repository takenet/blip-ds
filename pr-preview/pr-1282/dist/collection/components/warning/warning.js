import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '19ac9e9187de0581e5fe4954f3ec624b9af6cce9' }, h("div", { key: 'd50751a7670a50eb28b992bfe05b52a13681d7cd', class: "warning__body" }, h("bds-icon", { key: '1419de5544e24e1b24143fa082e31d32aa06ae98', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '30e2535196cdacfe50dc11160933d5a977065b52', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '7cc819f1118cacb1c304eb00448f88d06cc33a03' })))));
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
