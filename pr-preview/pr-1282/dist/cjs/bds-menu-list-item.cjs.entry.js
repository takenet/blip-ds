'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: '5c21acc8a66d1dd4475fc38602cc41392666b572', role: "button" }, index.h("div", { key: '17ec3c3022932c03776b77262cf4523500781b32', class: "menu-list-item" }, index.h("bds-icon", { key: 'e8f9952ab9c43e745a7f901f1e6d938d6f3696e0', color: color, name: this.icon }), index.h("bds-typo", { key: 'facd00597e4d565d3e6bedf6005468a70888ce9b', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: '4c63f3c4944fec43d5e06a7d9428c4e99ac8187e' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
