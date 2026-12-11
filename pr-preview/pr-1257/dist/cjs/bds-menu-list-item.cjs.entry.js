'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: 'e1bd7cf040f7bae2944ddd434e4a89793a7ea63e', role: "button" }, index.h("div", { key: '6080d0d0f2308ca5d2c6f392b77dfaae24a9636a', class: "menu-list-item" }, index.h("bds-icon", { key: '662875bbb665a3bf4521b1103e7c7f6d0eefb37c', color: color, name: this.icon }), index.h("bds-typo", { key: '0ebf6f1d1033e88294fb3c8abcda99e5a7386894', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: 'c71c6cfa8c69e91ff1ed64edd79a1b02b6aa7f15' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
