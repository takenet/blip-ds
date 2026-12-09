import { t as transformTag, r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${transformTag("bds-menu-list-item")}+${transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'de38673fa51b23592e9b61d1e68c3aa6c8b2e0a0' }, h("div", { key: '86b3bfcfc7d6f13c9450ebd2731168a73184eb4f', class: "menu-list" }, h("div", { key: 'b2ba878e0db3859b706ed1572bbc6d0dc9c9deaf', class: "menu-list__left" }), h("slot", { key: '6687e90dbf2a9455731f93b8ef20f851f9f14c77' }), h("div", { key: '84820b2a73e9058aee6ccfb3d98582cb80e2ae36', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

export { MenuList as bds_menu_list };
