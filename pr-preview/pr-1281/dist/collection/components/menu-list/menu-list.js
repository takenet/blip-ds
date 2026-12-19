import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '0f0563d22b8ab3dccbb7d9d9352737001c724d1e' }, h("div", { key: 'c71ad17a520cf69fc5c155089614a1d49a13917c', class: "menu-list" }, h("div", { key: 'cce4bfa32ffa00af2ba06e2626ecebbf39944019', class: "menu-list__left" }), h("slot", { key: '05554da327f5bcd65d6eb694e1e16bc4a5c906a5' }), h("div", { key: '4446ded03ae171e7e1461ef05d0d46bf879fc9da', class: "menu-list__right" }))));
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
