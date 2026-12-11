import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: 'c8b5394d26c4891598c7ffb2fbc5adcaa3b62ff7' }, h("div", { key: 'd8f7e080b084c208b367c510ddebe9313e560d24', class: "menu-list" }, h("div", { key: '5fd97c139bc8a5dd1dc198f444af24a4d716acf1', class: "menu-list__left" }), h("slot", { key: '22181c4209dfbf6e0888cb9caefcab58c2ffe220' }), h("div", { key: '275b95164889aa4703c7149c0811d530a32d51f1', class: "menu-list__right" }))));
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
