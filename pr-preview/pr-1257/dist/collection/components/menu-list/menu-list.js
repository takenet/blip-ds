import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '99d9a4989c06fa4756ab72f4081f00a0d221a32d' }, h("div", { key: 'fb86163496f7b64543ac099761fc3775ff69823f', class: "menu-list" }, h("div", { key: '4d57e5bbd8ebdaf5490aeb6ca9ef3fe5885f3571', class: "menu-list__left" }), h("slot", { key: 'a75d7d1e2dc99e0e198191d2b97796c669d9af3b' }), h("div", { key: 'a6ae25603e9a3e59e5a0cd370579db584067a76a', class: "menu-list__right" }))));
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
