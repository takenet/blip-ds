'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: 'eb335b174fc3e6c5edb0a778c9bed449757f9cb2', role: "button" }, index.h("div", { key: '06e59f00c2da40a9819d73e6cdcad3fad9f9fa70', class: "menu-list-item" }, index.h("bds-icon", { key: '5a440dc88bcc342cdabd012dfde934499c953616', color: color, name: this.icon }), index.h("bds-typo", { key: 'a8977c03a063ede78c7971ef5181b8287ad5820a', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: '3aa915ab6590c422a4f3e3bfc976c9f8165b3667' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
