import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '81c2bce44681b70d83976eba17f41acbec0f9aa8' }, h("div", { key: 'dfa7ae852d51ed4281043f419f9271e55154bba1', class: "menu-list" }, h("div", { key: 'e362dc0fc4456415dd0db20a0f530bb3c0b47914', class: "menu-list__left" }), h("slot", { key: '45bfd4630ee95d5428cbd0b9525dd7b1862f7084' }), h("div", { key: '89d784faf993b538f52c63a3c8599fc9dfcea158', class: "menu-list__right" }))));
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
