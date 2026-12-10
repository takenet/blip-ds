'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'b673e021c5a81b4f49a36204f441034019ee50d3' }, index.h("div", { key: 'ad91e653986e343dbaa9c1cc62c013e9ab2f4f4a', class: "menu-list" }, index.h("div", { key: '4e1e86a2040af4b8dbd4beeedffabe7834d775cb', class: "menu-list__left" }), index.h("slot", { key: '5980fbe8b5562fd7aeff740bb373d7b1b09f3de7' }), index.h("div", { key: 'aeeeed62d63149c04bef31a9b1df8bca9a039a91', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
