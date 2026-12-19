import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '9c4c53c1d90b887bcce1ee4ee37eb83687a050e4' }, h("div", { key: '4db0c77b64ee82d11dc4e0330961146ef6d15dd5', class: "menu-list" }, h("div", { key: '2cc0395eaea380f9e3fe12210d0d225cf727ed8d', class: "menu-list__left" }), h("slot", { key: '2816ac667d8b9d3d6b072bad335b8be8b53ce044' }), h("div", { key: 'a3c077e8c7e76f2241245e57cd9d0cce5c297715', class: "menu-list__right" }))));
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
