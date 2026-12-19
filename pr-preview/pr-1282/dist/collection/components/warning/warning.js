import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: '11588e39e1ce2c643bf43e6447d7601037adfdc1' }, h("div", { key: '22663b11a8aca11882b0bdb05e07fd0ac426dfdc', class: "warning__body" }, h("bds-icon", { key: 'b335b6b82da48fef7394ab245eff87ffd3f6bcec', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: '3224919b877f901a1da6ea2ba8e9f44a8186c4c1', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '0373f6216f4ae09471dca2a81a6fb50842f8ddc8' })))));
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
