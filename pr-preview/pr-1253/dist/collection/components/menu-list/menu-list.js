import { Host, h } from "@stencil/core";
export class MenuList {
    render() {
        return (h(Host, { key: '2c9b86f115438fa1d5bb2a6c7f69ea203d102b87' }, h("div", { key: '00899c2a8f535d08304de82e6f040d9508a6fcb4', class: "menu-list" }, h("div", { key: '02edc89349c5b86647c96369e4f172e461085baf', class: "menu-list__left" }), h("slot", { key: '7646c1f1ff4aba3c1f49ebbd846e371c752425e6' }), h("div", { key: '37fff4a1fe8618f11e29535a9a2e8bfe36b295e0', class: "menu-list__right" }))));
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
