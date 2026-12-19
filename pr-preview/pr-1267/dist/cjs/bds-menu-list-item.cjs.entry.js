'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: '1a68fa30fd2b1a0f598cb0107a4c1a28c1c26ac2', role: "button" }, index.h("div", { key: '35d5bfdfad294f8831bafcc8ca9c9353c2711204', class: "menu-list-item" }, index.h("bds-icon", { key: 'c91cbc0697e99e95cba7cec25ad3f29c7a9d1d16', color: color, name: this.icon }), index.h("bds-typo", { key: 'bb51b906ade8309a6a4feea235be8625b1790587', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: '562892ccbf3c104a8cd9ed47b5f37e7fd1af185c' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
