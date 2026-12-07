'use strict';

var index = require('./index-GTJCA4wH.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: '9fc548aeec1f6514e43afe7b1fee8dc5790a8e8b', role: "button" }, index.h("div", { key: '26835de3f607f589a39defbbff3942a61d168f4e', class: "menu-list-item" }, index.h("bds-icon", { key: 'c6aa53026c8cc4fe79c579002686dfa53fb85dd5', color: color, name: this.icon }), index.h("bds-typo", { key: 'd775ae7497cdbfa4245c9b19926947558ac2ae69', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: 'dcb87335062beae5d74adcfee4ddc47cdabcca95' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
