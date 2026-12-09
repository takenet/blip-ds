import { h, Host } from "@stencil/core";
export class NavbarContent {
    render() {
        return (h(Host, { key: 'f2bec43e7cec20e16009a0a2d0fc11154b2610e1', class: { NavbarContent: true } }, h("slot", { key: 'e8b0d8fbf05cf40b6eb498fa6448466cb4e0f35b' })));
    }
    static get is() { return "bds-navbar-content"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["navbar.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["navbar.css"]
        };
    }
    static get elementRef() { return "hostElement"; }
}
