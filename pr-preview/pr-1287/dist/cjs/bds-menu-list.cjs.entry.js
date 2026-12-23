'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '48e1f9c5d1b426141d3860bd3703f8a3c7f0ccf0' }, index.h("div", { key: '14c0fed638bb209e8b69880201771beb0c98fd07', class: "menu-list" }, index.h("div", { key: '64b176ed6b04ea6c311e483b5821506131273b3b', class: "menu-list__left" }), index.h("slot", { key: 'a3db6126c8f46d52d212ff01db013ddcdba3e3b4' }), index.h("div", { key: 'f706808ff740db8228992d91e36f9e47a4a10da4', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
