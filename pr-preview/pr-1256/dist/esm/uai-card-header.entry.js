import { r as registerInstance, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';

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
        return 'space-between';
    }
    render() {
        const align = this.resolveAlign();
        return (h(Host, { key: '56ca343aa2fe133f34534081866712451ddfcb34' }, h("uai-grid", { key: 'db3fa647c458b70d39e8f647cb71140722e951c8', xxs: "12", direction: "row", gap: "1", justifyContent: align, alignItems: "center" }, h("slot", { key: 'd0946b11e90e2e4dee09049cf9537fdd9beaee68' }))));
    }
    get el() { return getElement(this); }
};
UaiCardHeader.style = uaiCardHeaderCss();

export { UaiCardHeader as uai_card_header };
