'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: 'f07921d64a4e55d66aa6d31a9d26ca381ea86076', role: "button" }, index.h("div", { key: '793625c50c6e7f8773b79d206e481ad0626fbd54', class: "menu-list-item" }, index.h("bds-icon", { key: '0bfb54405f3040db8aa570b6a8a77be1a2009b2b', color: color, name: this.icon }), index.h("bds-typo", { key: 'f215ae5c17cdc7aa380dcb1bf2138f315b4ba843', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: '845601289a22ba9599405cb39eb0b1f45d822685' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
