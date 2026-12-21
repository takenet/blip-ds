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
        return (h(Host, { key: '631e980efddf5a5406cc05bf6306bdb23105bb00' }, h("uai-grid", { key: '2c831d086117b2e3695d9752b9a65bed6b3c92b8', xxs: "12", direction: "row", gap: "2", justifyContent: align, alignItems: "center" }, h("slot", { key: '24ef90cae2fed634cb07dc61c8d9e169d40e3e36' }))));
    }
    get el() { return getElement(this); }
};
UaiCardFooter.style = uaiCardFooterCss();

export { UaiCardFooter as uai_card_footer };
