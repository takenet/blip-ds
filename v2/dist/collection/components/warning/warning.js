import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '47434a9013f5feae3fa5585755c7ff0d2e74065a' }, h("div", { key: '934139f512586db11f0364194441fe3a8b24c9c3', class: "warning__body" }, h("bds-icon", { key: '8f6e3e81069faf7bf5273f1ddf49c96500fd01c1', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'f4b93dc3db3d953a00ee8c5737e466577da7b3ad', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '515338014458bee54c7f97a578dc8543314534df' })))));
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
