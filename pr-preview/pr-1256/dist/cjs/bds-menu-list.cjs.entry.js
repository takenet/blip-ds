'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '56cf9a071539ec3317bc88b25e7b51170f74d7cf' }, index.h("div", { key: 'bccd497f0c3326b54b757cdbf16be1394b5ff5a5', class: "menu-list" }, index.h("div", { key: '51bd1a8a122f0473216de0b3ac7eaf3dda3bdf9b', class: "menu-list__left" }), index.h("slot", { key: '6be229d76a70a279f79b1d78e31e461b49c84698' }), index.h("div", { key: 'b09e980d080218492708b1e51aa94490981ac6c7', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
