'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiNavbarContentCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiNavbarContent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'ebf31229eb7fad09b8d01b7110b3396f58d2cdbd', class: { NavbarContent: true } }, index.h("slot", { key: '4a9b53fce91d741ec9403b837c8692d9b3c6a407' })));
    }
    get hostElement() { return index.getElement(this); }
};
UaiNavbarContent.style = uaiNavbarContentCss();

exports.uai_navbar_content = UaiNavbarContent;
