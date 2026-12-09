import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '77869d400a1b474c08c736957a75e65b4ee9f0fe' }, h("div", { key: 'f19d74b3da2bed4703afe34d608748ca9898fb8f', class: "warning__body" }, h("bds-icon", { key: '49bbaadb181ef4a104dfb5a8e8ba8f65bba33b80', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'ffcc1d6cbff416ac059487a6859f7c1ce81e432d', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '2e93016fe2057f5bd4c1e540c8785add2921b01c' })))));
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
