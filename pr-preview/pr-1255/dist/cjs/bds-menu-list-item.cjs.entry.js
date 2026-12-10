'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: '0b0cfb7101e2c53c7f563f0252e9539d643a9f48', role: "button" }, index.h("div", { key: '8450ada93941be3be049e1e5b7018eda88b78231', class: "menu-list-item" }, index.h("bds-icon", { key: 'c02558c7c52dbe244a202d526b83bc303a874219', color: color, name: this.icon }), index.h("bds-typo", { key: '651fb8a1a620cb8ffc64b6275f62fc4f1d0c9320', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: '1e38c8566b004b7978a54174abb1886e2c88efb1' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
