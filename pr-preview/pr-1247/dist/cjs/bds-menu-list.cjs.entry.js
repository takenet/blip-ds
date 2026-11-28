'use strict';

var index = require('./index-GTJCA4wH.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '81c2bce44681b70d83976eba17f41acbec0f9aa8' }, index.h("div", { key: 'dfa7ae852d51ed4281043f419f9271e55154bba1', class: "menu-list" }, index.h("div", { key: 'e362dc0fc4456415dd0db20a0f530bb3c0b47914', class: "menu-list__left" }), index.h("slot", { key: '45bfd4630ee95d5428cbd0b9525dd7b1862f7084' }), index.h("div", { key: '89d784faf993b538f52c63a3c8599fc9dfcea158', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
