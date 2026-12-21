'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '8356fb8c1c0425253a2314ab229e310f9668b748' }, index.h("div", { key: '93d61a85c7c542dfe31a87b6060ad14537fe1b4f', class: "menu-list" }, index.h("div", { key: '0fc0c87f203f5d64d2a9574505fc60f6eb776ab8', class: "menu-list__left" }), index.h("slot", { key: '828e4405128fab5858ff78826f5f7f0c2749da16' }), index.h("div", { key: 'bf5d9ffb4a40b45b9763942d36500b27164c4b57', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
