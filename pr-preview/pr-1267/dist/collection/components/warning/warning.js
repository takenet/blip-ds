import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: 'cfebb9b347b1dc5a41cef66ca2e202d59f3659c3' }, h("div", { key: 'f587246fe9693c691dc59149324f85b3cbabdc64', class: "warning__body" }, h("bds-icon", { key: 'd284b61e3f65a75f5536ac16a7e8ff16a266070a', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'a13543c0c6e56d3e148cf1d893bdc27bb9620143', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '5b4f1fcf707277b38d36ff3fdf53d45e93015d88' })))));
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
