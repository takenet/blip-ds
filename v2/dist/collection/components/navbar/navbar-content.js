import { h, Host } from "@stencil/core";
/**
 * @deprecated Use uai-navbar-content inside uai-navbar with UaiThemeProvider.
 */
export class NavbarContent {
    render() {
        return (h(Host, { key: '61ad43a757eea4c58cae78a793959527acd1b0a2', class: { NavbarContent: true } }, h("slot", { key: '50f6c9fcd3014ff4d625fbf03fc5ad52fefc4340' })));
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
