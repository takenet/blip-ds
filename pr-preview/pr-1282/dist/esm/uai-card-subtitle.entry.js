import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardSubtitleCss = () => `:host{display:block;width:100%;min-width:0;color:var(--uai-content-secondary, #5f676d)}`;

const UaiCardSubtitle = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        /**
         * Text rendered as the card subtitle.
         * Use for secondary context such as timestamps or scope; pair with `UaiCardTitle`; avoid duplicating the default slot.
         */
        this.text = '';
    }
    render() {
        return (h(Host, { key: 'a24dcb8ac7f9299f3226c283a03a431998d677b9' }, h("uai-typo", { key: '9bba3f0453ad7692a288b9903000e4bf52f9fae4', variant: "body-base", tag: "p", bold: "regular", margin: false }, this.text ? this.text : h("slot", null))));
    }
};
UaiCardSubtitle.style = uaiCardSubtitleCss();

export { UaiCardSubtitle as uai_card_subtitle };
