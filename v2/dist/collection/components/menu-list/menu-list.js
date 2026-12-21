import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '48e1f9c5d1b426141d3860bd3703f8a3c7f0ccf0' }, h("div", { key: '14c0fed638bb209e8b69880201771beb0c98fd07', class: "menu-list" }, h("div", { key: '64b176ed6b04ea6c311e483b5821506131273b3b', class: "menu-list__left" }), h("slot", { key: 'a3db6126c8f46d52d212ff01db013ddcdba3e3b4' }), h("div", { key: 'f706808ff740db8228992d91e36f9e47a4a10da4', class: "menu-list__right" }))));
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
