import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '2e23caef8411c27678e3d349274cce92d35a9aed' }, h("div", { key: 'a92181567452ea705e03eb3311c66d1756a94187', class: "menu-list" }, h("div", { key: '72698798630589087e4313cc61a3c5c6a05b7a60', class: "menu-list__left" }), h("slot", { key: '4ed33466dc4137d3c3cd585ce398afb1474ff685' }), h("div", { key: '957793fc351de91e331320aff3987084e1c5be13', class: "menu-list__right" }))));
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
