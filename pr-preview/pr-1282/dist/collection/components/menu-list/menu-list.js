import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '5b51700c69b89e045da3bad6f7fa5a3bf2092a7b' }, h("div", { key: 'be39f5057c902ed14126568ce4a5d193563a541a', class: "menu-list" }, h("div", { key: '5f377b24e0fe4006b493e711bafb74773e781d81', class: "menu-list__left" }), h("slot", { key: '8badacb78742d2c0f19b541cb129b877ab9f3765' }), h("div", { key: '7762dbeb5f497d4ed36408f4f9a08048fe6bf0e0', class: "menu-list__right" }))));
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
