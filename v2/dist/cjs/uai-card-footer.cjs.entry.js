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
        return (index.h(index.Host, { key: '8f68afa67a4b46f912c2ebf6667d2c7eb9511555' }, index.h("uai-grid", { key: '2f07394b121dfd6a81a2d4bd95fa6cb0fb040e7f', xxs: "12", direction: "row", gap: "2", justifyContent: align, alignItems: "center" }, index.h("slot", { key: 'e071cf635aa85e887a6f6995f6bf3b87457ffa67' }))));
    }
    get el() { return index.getElement(this); }
};
UaiCardFooter.style = uaiCardFooterCss();

exports.uai_card_footer = UaiCardFooter;
