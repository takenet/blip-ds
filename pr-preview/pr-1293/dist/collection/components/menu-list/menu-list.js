import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '564d97f24755e5b2c9021373f6f7328f098ed397' }, h("div", { key: '27c382a28ab8e07b17336f17a5ca1075fa2419d4', class: "menu-list" }, h("div", { key: 'f5d0023be7be26430b0e485543d0e9ec5a078926', class: "menu-list__left" }), h("slot", { key: '5d976065af104672d5bba8256068c203ae837ccf' }), h("div", { key: '6ed69027a103808d83cb169aae349f48bf9d11b3', class: "menu-list__right" }))));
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
