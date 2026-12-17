import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: 'b18e7858649530679b71929adef355e232f31e0a' }, h("div", { key: '53c3690f1a5108479a464e42d634a70f4df3b3fd', class: "warning__body" }, h("bds-icon", { key: 'b4adc8e28227d55133d4bdca7e8c6a62351a7406', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '012b95754da0d112b4346343a51c5455d6749253', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: 'b9a74d6b51a9048c5f0534f733346494fb360901' })))));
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
