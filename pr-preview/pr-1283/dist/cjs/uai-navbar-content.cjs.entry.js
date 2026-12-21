'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiNavbarContentCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiNavbarContent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '6539f65b66ef537d15865b8bedc7b0230122fe6d', class: { NavbarContent: true } }, index.h("slot", { key: '08f6dc06f074df5bdd2a88609bcb879d5ade5095' })));
    }
    get hostElement() { return index.getElement(this); }
};
UaiNavbarContent.style = uaiNavbarContentCss();

exports.uai_navbar_content = UaiNavbarContent;
