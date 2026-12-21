'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: 'e0a355a7e23a8e4cb277860dfc5887c75c6b74e0', role: "button" }, index.h("div", { key: 'e1b01971ca059e4fd9c9452914122239f91ce848', class: "menu-list-item" }, index.h("bds-icon", { key: '6bf5e80e5e7f733b183f128a052616e1dab97fe1', color: color, name: this.icon }), index.h("bds-typo", { key: '9b51cad1190e428e00a41ac3f6c8d50244913c1f', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: '2a22986eda5da88bcc4895b79dee26927772f0ef' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
