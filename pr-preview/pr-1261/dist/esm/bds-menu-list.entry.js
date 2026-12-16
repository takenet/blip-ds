import { t as transformTag, r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${transformTag("bds-menu-list-item")}+${transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: 'ce07c7b1fe555c906fab88364db80e8b61fa934f' }, h("div", { key: '1b6f37f459d7a36f20388d014658ea76ce3291df', class: "menu-list" }, h("div", { key: '1db81d256ab4142e75a9743ba50b52aa14d82c26', class: "menu-list__left" }), h("slot", { key: 'b83bfc141187b940d741fbe78d05496eda081ca1' }), h("div", { key: 'b5c03b7a406a216998633e5a2e6817b089e49e0f', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

export { MenuList as bds_menu_list };
