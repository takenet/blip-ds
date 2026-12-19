import { h, Host } from "@stencil/core";
/**
 * @deprecated Use uai-navbar-content inside uai-navbar with UaiThemeProvider.
 */
export class NavbarContent {
    render() {
        return (h(Host, { key: 'c3e8ebc0be2df7a90048279ea9674b8dcd3305ee', class: { NavbarContent: true } }, h("slot", { key: '7c437b13db64234c16a0f17cb987ce15ac76aae4' })));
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
