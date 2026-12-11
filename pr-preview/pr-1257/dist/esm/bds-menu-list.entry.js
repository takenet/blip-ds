import { t as transformTag, r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${transformTag("bds-menu-list-item")}+${transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '99d9a4989c06fa4756ab72f4081f00a0d221a32d' }, h("div", { key: 'fb86163496f7b64543ac099761fc3775ff69823f', class: "menu-list" }, h("div", { key: '4d57e5bbd8ebdaf5490aeb6ca9ef3fe5885f3571', class: "menu-list__left" }), h("slot", { key: 'a75d7d1e2dc99e0e198191d2b97796c669d9af3b' }), h("div", { key: 'a6ae25603e9a3e59e5a0cd370579db584067a76a', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

export { MenuList as bds_menu_list };
