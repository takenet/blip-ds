import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: 'de38673fa51b23592e9b61d1e68c3aa6c8b2e0a0' }, h("div", { key: '86b3bfcfc7d6f13c9450ebd2731168a73184eb4f', class: "menu-list" }, h("div", { key: 'b2ba878e0db3859b706ed1572bbc6d0dc9c9deaf', class: "menu-list__left" }), h("slot", { key: '6687e90dbf2a9455731f93b8ef20f851f9f14c77' }), h("div", { key: '84820b2a73e9058aee6ccfb3d98582cb80e2ae36', class: "menu-list__right" }))));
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
