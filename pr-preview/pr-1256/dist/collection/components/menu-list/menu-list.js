import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: 'e4520f74d75d6d0cf913f87232edf2eeb7837e34' }, h("div", { key: '9de01cd41f3ea4ada0c4ed730748e02766b08322', class: "menu-list" }, h("div", { key: '78073f744bdaf41dd42ee9efd03d512e1718eaf6', class: "menu-list__left" }), h("slot", { key: 'a44985e00524789ad02b247f34c495dc05809305' }), h("div", { key: '10aa91685acbc91a71bbc23790fc0225784ba91c', class: "menu-list__right" }))));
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
