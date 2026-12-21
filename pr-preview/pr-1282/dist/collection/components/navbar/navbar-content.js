import { h, Host } from "@stencil/core";
/**
 * @deprecated Use uai-navbar-content inside uai-navbar with UaiThemeProvider.
 */
export class NavbarContent {
    render() {
        return (h(Host, { key: '948c4e90385997d0303bd2e510e79da1248d2caf', class: { NavbarContent: true } }, h("slot", { key: '88196eab6dfc96e72ee695f0641abd410963d253' })));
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
