import { h, Host } from "@stencil/core";
/**
 * @deprecated Use uai-navbar-content inside uai-navbar with UaiThemeProvider.
 */
export class NavbarContent {
    render() {
        return (h(Host, { key: 'f40f0e0ee559370f0080ee5bbfffacd3c5fefbff', class: { NavbarContent: true } }, h("slot", { key: '2a58f6c40ac28299038a9fd03b4225f959120ca3' })));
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
