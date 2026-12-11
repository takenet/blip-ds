'use strict';

var index = require('./index-JW9Yq-qX.js');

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
        index.registerInstance(this, hostRef);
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
        return 'flex-end';
    }
    render() {
        const align = this.resolveAlign();
        return (index.h(index.Host, { key: 'facb24a26a50934621159345e0b15705b012650b' }, index.h("uai-grid", { key: '6a5b7d28b7639feecc5cc6f8105dcfdf5436fd0f', xxs: "12", direction: "row", gap: "2", justifyContent: align, alignItems: "center" }, index.h("slot", { key: 'c57133d6c84f8dd4462a0917ac52ba2e971211a1' }))));
    }
    get el() { return index.getElement(this); }
};
UaiCardFooter.style = uaiCardFooterCss();

exports.uai_card_footer = UaiCardFooter;
