import { Host, h } from "@stencil/core";
export class Warning {
    render() {
        return (h(Host, { key: 'da65d77549d56c434863e593c54769f8ebec724b' }, h("div", { key: '83b87701e46f4a0ad3577030cf3bd6be5d0194c0', class: "warning__body" }, h("bds-icon", { key: '016c083e4323de7282e00080e37a0220b86b074b', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), h("bds-typo", { key: 'ab018ae06a5d194a38c8f5a2eb5ae1efb5d0b4e3', variant: "fs-14", tag: "span", class: "warning__message" }, h("slot", { key: '22c15ed5fb9fb6d4add1d04eaae08f6310071e33' })))));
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
