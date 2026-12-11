'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiNavbarContentCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiNavbarContent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '3ec81b53db6e42583b57f0d2bebdf97c0b184945', class: { NavbarContent: true } }, index.h("slot", { key: 'ee37eb7123a0823f8a15eff166190ef8defdb270' })));
    }
    get hostElement() { return index.getElement(this); }
};
UaiNavbarContent.style = uaiNavbarContentCss();

exports.uai_navbar_content = UaiNavbarContent;
