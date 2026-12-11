import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '7d3dacdcc2d1461d9012e7c153cf117f0c71f225' }, h("div", { key: '63711db8ed72c1f55d076cc064adb13aee457661', class: "warning__body" }, h("bds-icon", { key: '3a4225086990b5c500ec542ac9fb53dbdaf18795', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '528be3a592c6d111fc076e8365a3a06c9ef58f10', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '5f66b6c2dd1204171dbcbc8843d99e4281988617' })))));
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
