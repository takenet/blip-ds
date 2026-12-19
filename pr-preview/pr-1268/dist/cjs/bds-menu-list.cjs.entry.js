'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'feaf09593049edf58d666f62a4972b4560dae08d' }, index.h("div", { key: '01db20dfb33171f8fdf8329565f44dd6c083d523', class: "menu-list" }, index.h("div", { key: '8abfaca4b5fc5358610c12860aceb1c3b69a1395', class: "menu-list__left" }), index.h("slot", { key: 'ea4f225585aadfe2d36a72a98c4c941ea0bab122' }), index.h("div", { key: '5b38ae6c3b9c632189ba34c3f8e5c3499fe178a6', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
