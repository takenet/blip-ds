import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: 'ce07c7b1fe555c906fab88364db80e8b61fa934f' }, h("div", { key: '1b6f37f459d7a36f20388d014658ea76ce3291df', class: "menu-list" }, h("div", { key: '1db81d256ab4142e75a9743ba50b52aa14d82c26', class: "menu-list__left" }), h("slot", { key: 'b83bfc141187b940d741fbe78d05496eda081ca1' }), h("div", { key: 'b5c03b7a406a216998633e5a2e6817b089e49e0f', class: "menu-list__right" }))));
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
