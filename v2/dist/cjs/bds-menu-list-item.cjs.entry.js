'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: 'f5caacdb6c4dede1c1603d82fdeee2e3924bb765', role: "button" }, index.h("div", { key: '9d3936c0ec56059a784ee48e59d34b5a53907a15', class: "menu-list-item" }, index.h("bds-icon", { key: '998e51cb4916ca3b1d247c2a99b47329825c78e7', color: color, name: this.icon }), index.h("bds-typo", { key: '16484674c0b98c55866243f7103d88f6fe52f683', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: 'edddbd5e8b6e0f55fbf5cf9d1e06560fd71b3c32' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
