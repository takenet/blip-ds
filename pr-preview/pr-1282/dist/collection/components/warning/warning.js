import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '4147a4a8a3f9e5de493b547d87cbd430e30bd8dd' }, h("div", { key: '7a69730a1fd9e91fc53aee865bfe99ca65c8ca61', class: "warning__body" }, h("bds-icon", { key: '8615369a5ed691f0cdcb91ae7ec26dd27cf471b1', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '481af8637d649105c73ea9a39cc49381fda9f3af', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '7a35782acaa4cc84b2e4b4feda67dba6a95f2413' })))));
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
