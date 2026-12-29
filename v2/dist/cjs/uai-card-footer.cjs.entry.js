'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-sR0KZkQo.js');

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
        deprecation.warnLegacyValue('uai-card-footer', 'align', candidate, 'flex-end');
        return 'flex-end';
    }
    render() {
        const align = this.resolveAlign();
        return (index.h(index.Host, { key: '5868bf8b1d6ac062916d579c007a44f2fab5df78' }, index.h("uai-grid", { key: '34de8b059ef13eb4c774d79ecabd29c712658696', xxs: "12", direction: "row", gap: "2", justifyContent: align, alignItems: "center" }, index.h("slot", { key: '726e5fd97456f4127a3473f9c0dc8d7405e125f8' }))));
    }
    get el() { return index.getElement(this); }
};
UaiCardFooter.style = uaiCardFooterCss();

exports.uai_card_footer = UaiCardFooter;
