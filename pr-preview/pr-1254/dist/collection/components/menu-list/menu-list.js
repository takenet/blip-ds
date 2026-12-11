import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '56cf9a071539ec3317bc88b25e7b51170f74d7cf' }, h("div", { key: 'bccd497f0c3326b54b757cdbf16be1394b5ff5a5', class: "menu-list" }, h("div", { key: '51bd1a8a122f0473216de0b3ac7eaf3dda3bdf9b', class: "menu-list__left" }), h("slot", { key: '6be229d76a70a279f79b1d78e31e461b49c84698' }), h("div", { key: 'b09e980d080218492708b1e51aa94490981ac6c7', class: "menu-list__right" }))));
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
