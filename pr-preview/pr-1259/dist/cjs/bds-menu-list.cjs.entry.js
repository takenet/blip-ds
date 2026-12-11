'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'b8ef3c2d7f170ab1283b53160726d15e18247b76' }, index.h("div", { key: '33c1448e4350b0d145f390295b9926fb8655cdf0', class: "menu-list" }, index.h("div", { key: 'dfd99a225ba116b0ad4cee8c7a484292ffb39766', class: "menu-list__left" }), index.h("slot", { key: '6e204d1a60b803fb73066cdb8c59a2e53be18e15' }), index.h("div", { key: '2484c24d705bbbd9ff1ab5e9382a50310d054e38', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
