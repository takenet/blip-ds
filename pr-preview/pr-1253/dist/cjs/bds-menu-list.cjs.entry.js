'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListCss = () => `.menu-list{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;-webkit-box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));box-shadow:0px 6px 16px -4px var(--color-shadow-1, rgba(0, 0, 0, 0.16));height:56px;border-radius:8px}.menu-list ${index.transformTag("bds-menu-list-item")}+${index.transformTag("bds-menu-list-item")}{border-left:1px solid #d4d4d4}.menu-list__left{width:7px;height:56px;border-radius:8px 0px 0px 8px;background-color:#f6f6f6}.menu-list__right{width:7px;height:56px;border-radius:0px 8px 8px 0px;background-color:#f6f6f6}`;

const MenuList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '2c9b86f115438fa1d5bb2a6c7f69ea203d102b87' }, index.h("div", { key: '00899c2a8f535d08304de82e6f040d9508a6fcb4', class: "menu-list" }, index.h("div", { key: '02edc89349c5b86647c96369e4f172e461085baf', class: "menu-list__left" }), index.h("slot", { key: '7646c1f1ff4aba3c1f49ebbd846e371c752425e6' }), index.h("div", { key: '37fff4a1fe8618f11e29535a9a2e8bfe36b295e0', class: "menu-list__right" }))));
    }
};
MenuList.style = menuListCss();

exports.bds_menu_list = MenuList;
