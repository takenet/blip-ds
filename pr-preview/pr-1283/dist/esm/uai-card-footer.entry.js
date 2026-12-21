import { r as registerInstance, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';
import { w as warnLegacyValue } from './deprecation-DMB5IRbp.js';

const uaiCardFooterCss = () => `:host{display:-ms-flexbox;display:flex;width:100%;min-width:0}`;

const ALIGNS = [
    'flex-start',
    'center',
    'flex-end',
    'space-between',
    'space-around',
    'space-evenly',
];
const UaiCardFooter = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        /**
         * Horizontal distribution of children inside the footer.
         * Use `flex-end` for action buttons or `space-between` for dual metadata; pair with `UaiCard`; avoid invalid CSS alignment values.
         */
        this.align = 'flex-end';
    }
    componentWillLoad() {
        var _a, _b;
        if (((_b = (_a = this.el) === null || _a === void 0 ? void 0 : _a.parentElement) === null || _b === void 0 ? void 0 : _b.tagName) === 'UAI-CARD' && !this.el.hasAttribute('slot')) {
            this.el.setAttribute('slot', 'footer');
        }
    }
    resolveAlign() {
        var _a;
        const candidate = (_a = this.align) !== null && _a !== void 0 ? _a : 'flex-end';
        if (ALIGNS.includes(candidate))
            return candidate;
        warnLegacyValue('uai-card-footer', 'align', candidate, 'flex-end');
        return 'flex-end';
    }
    render() {
        const align = this.resolveAlign();
        return (h(Host, { key: 'a37acfa1b8c2c236a07bd85bb9aed85f4c3df0cf' }, h("uai-grid", { key: 'c289037ac659c3efa04386d754f857625b9155ea', xxs: "12", direction: "row", gap: "2", justifyContent: align, alignItems: "center" }, h("slot", { key: '04d2f8e28a0536bb2a31a39efda45f896ae21820' }))));
    }
    get el() { return getElement(this); }
};
UaiCardFooter.style = uaiCardFooterCss();

export { UaiCardFooter as uai_card_footer };
