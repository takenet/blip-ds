import { h, Host } from "@stencil/core";
/**
 * @deprecated Use uai-navbar-content inside uai-navbar with UaiThemeProvider.
 */
export class NavbarContent {
    render() {
        return (h(Host, { key: 'f4715cea5c53e7050439eb25858472cbbd050cd0', class: { NavbarContent: true } }, h("slot", { key: '2c349f491baae06731d72c8ccf7b455b78756659' })));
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
