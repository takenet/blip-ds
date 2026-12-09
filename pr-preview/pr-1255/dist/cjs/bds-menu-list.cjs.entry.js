'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'de38673fa51b23592e9b61d1e68c3aa6c8b2e0a0' }, index.h("div", { key: '86b3bfcfc7d6f13c9450ebd2731168a73184eb4f', class: "menu-list" }, index.h("div", { key: 'b2ba878e0db3859b706ed1572bbc6d0dc9c9deaf', class: "menu-list__left" }), index.h("slot", { key: '6687e90dbf2a9455731f93b8ef20f851f9f14c77' }), index.h("div", { key: '84820b2a73e9058aee6ccfb3d98582cb80e2ae36', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
