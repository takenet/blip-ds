import { t as transformTag, r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${transformTag("bds-menu-list-item")}+${transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '9c4c53c1d90b887bcce1ee4ee37eb83687a050e4' }, h("div", { key: '4db0c77b64ee82d11dc4e0330961146ef6d15dd5', class: "menu-list" }, h("div", { key: '2cc0395eaea380f9e3fe12210d0d225cf727ed8d', class: "menu-list__left" }), h("slot", { key: '2816ac667d8b9d3d6b072bad335b8be8b53ce044' }), h("div", { key: 'a3c077e8c7e76f2241245e57cd9d0cce5c297715', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

export { MenuList as bds_menu_list };
