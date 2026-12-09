import { h, Host } from "@stencil/core";
export class NavbarContent {
    render() {
        return (h(Host, { key: '259a7b86dc32e03242db0c30a9d67290ae1bde15', class: { NavbarContent: true } }, h("slot", { key: '4dc6b642d0346adaf0d32f5a7e35faaec0fbfbb9' })));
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
