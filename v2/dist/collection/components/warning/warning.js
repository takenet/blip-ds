import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '69ff815fc203d7ad680677e7dc5dbaffb833ba2c' }, h("div", { key: '228d3c4a937a21dfec8260495dfe6e4cecd44313', class: "warning__body" }, h("bds-icon", { key: 'deb5ed7f90146279c26855e1997dcb7c880251a9', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '45acc4b001ddc1da7162bcd5e412318c7c900556', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '857febd7075245a1ba826a7501b6df2f51e3b0d0' })))));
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
