import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '6c9aebe20a7ee2c9bae00ae5fadbe8b4b46ace66' }, h("div", { key: '5a374a11e973b1fa241aa965f85fb0fd62561d9a', class: "menu-list" }, h("div", { key: 'f06db4a90f57e98ae78ec9230a01eb8061b87147', class: "menu-list__left" }), h("slot", { key: '1fc40985fca4c06e0cc219c9cf77bea039ed7035' }), h("div", { key: 'ef9ce196dc314e371dbb33aea3ca099eea937466', class: "menu-list__right" }))));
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
