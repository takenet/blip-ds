import { r as registerInstance, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';

const uaiNavbarContentCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiNavbarContent = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '0578df253d6f16edbdcd697202c9aaf8608f4644', class: { NavbarContent: true } }, h("slot", { key: 'd531264b8eccbe8254e83dbb4ea021ff0ad49679' })));
    }
    get hostElement() { return getElement(this); }
};
UaiNavbarContent.style = uaiNavbarContentCss();

export { UaiNavbarContent as uai_navbar_content };
