import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: 'e80c220c6cc36f074009a54f99cd4812bcfac84f' }, h("div", { key: '4f8116cfbb87735b52ff8a5835778e402cfb43b7', class: "warning__body" }, h("bds-icon", { key: '66a2e2b3377d42aee01d5d5b44466e10710a5013', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '540b364f66fdf6b0e55f080506163f6bbe79a19e', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: 'b36121bf8578a523e0900383d775fe199c2f0953' })))));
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
