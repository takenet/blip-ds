import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: 'feaf09593049edf58d666f62a4972b4560dae08d' }, h("div", { key: '01db20dfb33171f8fdf8329565f44dd6c083d523', class: "menu-list" }, h("div", { key: '8abfaca4b5fc5358610c12860aceb1c3b69a1395', class: "menu-list__left" }), h("slot", { key: 'ea4f225585aadfe2d36a72a98c4c941ea0bab122' }), h("div", { key: '5b38ae6c3b9c632189ba34c3f8e5c3499fe178a6', class: "menu-list__right" }))));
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
