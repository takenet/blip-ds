'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '5b51700c69b89e045da3bad6f7fa5a3bf2092a7b' }, index.h("div", { key: 'be39f5057c902ed14126568ce4a5d193563a541a', class: "menu-list" }, index.h("div", { key: '5f377b24e0fe4006b493e711bafb74773e781d81', class: "menu-list__left" }), index.h("slot", { key: '8badacb78742d2c0f19b541cb129b877ab9f3765' }), index.h("div", { key: '7762dbeb5f497d4ed36408f4f9a08048fe6bf0e0', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
