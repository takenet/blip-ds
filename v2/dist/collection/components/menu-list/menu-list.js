import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '99c61806ee5aabf246407ef3226cb73face13015' }, h("div", { key: 'f3579701407a237c290112d859d553a088f652ca', class: "menu-list" }, h("div", { key: 'f1a1bb0162939085d0c18cc3c920fd171cef4f6f', class: "menu-list__left" }), h("slot", { key: '6d27f70c4123f946ce714c87b1acefeb45516bd0' }), h("div", { key: 'd4dac8173e2407646ecd5a7852b0185ed2ebff6e', class: "menu-list__right" }))));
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
