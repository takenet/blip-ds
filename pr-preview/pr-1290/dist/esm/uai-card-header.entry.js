import { r as registerInstance, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';
import { w as warnLegacyValue } from './deprecation-DMB5IRbp.js';

const uaiCardHeaderCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const ALIGNS = [
    'flex-start',
    'center',
    'flex-end',
    'space-between',
    'space-around',
    'space-evenly',
];
const UaiCardHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        /**
         * Horizontal distribution of children inside the header.
         * Use `space-between` for title + actions or `flex-start` for stacked headings; pair with `UaiCardTitle`; avoid invalid CSS alignment values.
         */
        this.align = 'space-between';
    }
    componentWillLoad() {
        var _a, _b;
        if (((_b = (_a = this.el) === null || _a === void 0 ? void 0 : _a.parentElement) === null || _b === void 0 ? void 0 : _b.tagName) === 'UAI-CARD' && !this.el.hasAttribute('slot')) {
            this.el.setAttribute('slot', 'header');
        }
    }
    resolveAlign() {
        var _a;
        const candidate = (_a = this.align) !== null && _a !== void 0 ? _a : 'space-between';
        if (ALIGNS.includes(candidate))
            return candidate;
        warnLegacyValue('uai-card-header', 'align', candidate, 'space-between');
        return 'space-between';
    }
    render() {
        const align = this.resolveAlign();
        return (h(Host, { key: '2bfc30cb8fdf03889497d71f24dd46462b90cfe6' }, h("uai-grid", { key: 'bd2a2b8340cb3e32483b5a44713e58eb25ac49a0', xxs: "12", direction: "row", gap: "1", justifyContent: align, alignItems: "center" }, h("slot", { key: '05a61a8fcacab0df5910b22f9fb2c27b464ac859' }))));
    }
    get el() { return getElement(this); }
};
UaiCardHeader.style = uaiCardHeaderCss();

export { UaiCardHeader as uai_card_header };
