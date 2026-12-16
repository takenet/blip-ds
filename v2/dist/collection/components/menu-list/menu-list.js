import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: 'b8ef3c2d7f170ab1283b53160726d15e18247b76' }, h("div", { key: '33c1448e4350b0d145f390295b9926fb8655cdf0', class: "menu-list" }, h("div", { key: 'dfd99a225ba116b0ad4cee8c7a484292ffb39766', class: "menu-list__left" }), h("slot", { key: '6e204d1a60b803fb73066cdb8c59a2e53be18e15' }), h("div", { key: '2484c24d705bbbd9ff1ab5e9382a50310d054e38', class: "menu-list__right" }))));
    }
    static get is() { return "bds-menu-list"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["menu-list.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["menu-list.css"]
        };
    }
}
