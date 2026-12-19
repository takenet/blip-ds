'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '0f0563d22b8ab3dccbb7d9d9352737001c724d1e' }, index.h("div", { key: 'c71ad17a520cf69fc5c155089614a1d49a13917c', class: "menu-list" }, index.h("div", { key: 'cce4bfa32ffa00af2ba06e2626ecebbf39944019', class: "menu-list__left" }), index.h("slot", { key: '05554da327f5bcd65d6eb694e1e16bc4a5c906a5' }), index.h("div", { key: '4446ded03ae171e7e1461ef05d0d46bf879fc9da', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
