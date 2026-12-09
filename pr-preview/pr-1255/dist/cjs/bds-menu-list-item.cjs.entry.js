'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: '6d93b776b3acc240fdd465ac4e507c35c988ee4c', role: "button" }, index.h("div", { key: '1dc235ab9ccd62a8ee554830e9c543f6f6532706', class: "menu-list-item" }, index.h("bds-icon", { key: 'bd0b4d4a82f6b589f23a6da7900e3a7ec1797e61', color: color, name: this.icon }), index.h("bds-typo", { key: '13093e10582b49069bc05046e92caa5245a60309', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: '3816ff007cd9b541e3f0b9eaac61ce1d4fecdf77' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
