'use strict';

var index = require('./index-JW9Yq-qX.js');

const menuListItemCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1}.menu-list-item{background-color:#f6f6f6;color:currentColor;cursor:pointer;width:76px;height:56px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;-ms-flex-align:center;align-items:center;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-o-user-select:none;-ms-user-select:none;user-select:none}.menu-list-item:hover,.menu-list-item:hover>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item:active,.menu-list-item:active>.menu-list-item__text{background-color:#d1e3fa;color:#3f7de8}.menu-list-item:focus,.menu-list-item:focus>.menu-list-item__text{background-color:#f3f6fa;color:#3f7de8}.menu-list-item__text{color:#e3e3e3}`;

const MenuListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const color = this.color || 'currentColor';
        return (index.h(index.Host, { key: 'd27565f8bb3f5b8f8ad26568dc9c5ef395153b18', role: "button" }, index.h("div", { key: '6744cbe2cb2e933e47e4742f805a1ab9e0c7ba5d', class: "menu-list-item" }, index.h("bds-icon", { key: '425299ed396d2cd157d5bbae4a2549bd9ac96598', color: color, name: this.icon }), index.h("bds-typo", { key: 'c8428275bd3b68976cb56a1951bf200a87d3238b', class: "menu-list-item__text", variant: "fs-10" }, index.h("slot", { key: '22b2f2188dda96025d609a16058564578b8f3ea5' })))));
    }
};
MenuListItem.style = menuListItemCss();

exports.bds_menu_list_item = MenuListItem;
