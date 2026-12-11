import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '6cc02a722c38df60bb6a557b9187571ef45468a3' }, h("div", { key: 'f2287d9c85e5fee4ef631a43a536fb73bc170f11', class: "warning__body" }, h("bds-icon", { key: 'aebc171974e550dcb5d2bb01b1ca3eb3bb731813', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'a7f8f057f9ed9006c7156d7ee4c1581d6bdb06de', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: 'f532bd6c91220ba636ac969661251d8f0363e6e2' })))));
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
