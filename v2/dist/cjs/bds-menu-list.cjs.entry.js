'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'c8b5394d26c4891598c7ffb2fbc5adcaa3b62ff7' }, index.h("div", { key: 'd8f7e080b084c208b367c510ddebe9313e560d24', class: "menu-list" }, index.h("div", { key: '5fd97c139bc8a5dd1dc198f444af24a4d716acf1', class: "menu-list__left" }), index.h("slot", { key: '22181c4209dfbf6e0888cb9caefcab58c2ffe220' }), index.h("div", { key: '275b95164889aa4703c7149c0811d530a32d51f1', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
