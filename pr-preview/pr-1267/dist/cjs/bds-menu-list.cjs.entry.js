'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '6c9aebe20a7ee2c9bae00ae5fadbe8b4b46ace66' }, index.h("div", { key: '5a374a11e973b1fa241aa965f85fb0fd62561d9a', class: "menu-list" }, index.h("div", { key: 'f06db4a90f57e98ae78ec9230a01eb8061b87147', class: "menu-list__left" }), index.h("slot", { key: '1fc40985fca4c06e0cc219c9cf77bea039ed7035' }), index.h("div", { key: 'ef9ce196dc314e371dbb33aea3ca099eea937466', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
