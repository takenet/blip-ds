'use strict';

var index = require('./index-GTJCA4wH.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '2e23caef8411c27678e3d349274cce92d35a9aed' }, index.h("div", { key: 'a92181567452ea705e03eb3311c66d1756a94187', class: "menu-list" }, index.h("div", { key: '72698798630589087e4313cc61a3c5c6a05b7a60', class: "menu-list__left" }), index.h("slot", { key: '4ed33466dc4137d3c3cd585ce398afb1474ff685' }), index.h("div", { key: '957793fc351de91e331320aff3987084e1c5be13', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
