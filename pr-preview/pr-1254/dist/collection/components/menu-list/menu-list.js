import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: 'b673e021c5a81b4f49a36204f441034019ee50d3' }, h("div", { key: 'ad91e653986e343dbaa9c1cc62c013e9ab2f4f4a', class: "menu-list" }, h("div", { key: '4e1e86a2040af4b8dbd4beeedffabe7834d775cb', class: "menu-list__left" }), h("slot", { key: '5980fbe8b5562fd7aeff740bb373d7b1b09f3de7' }), h("div", { key: 'aeeeed62d63149c04bef31a9b1df8bca9a039a91', class: "menu-list__right" }))));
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
