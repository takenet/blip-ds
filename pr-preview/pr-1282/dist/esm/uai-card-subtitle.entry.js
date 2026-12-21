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
        return (h(Host, { key: '37b84ad6b903920f92e7b8634d8d7aa096bf7695' }, h("uai-typo", { key: '1edff557cdf8f4e59ed7cbf568f9eea3a269388d', variant: "body-base", tag: "p", bold: "regular", margin: false }, this.text ? this.text : h("slot", null))));
    }
};
UaiCardSubtitle.style = uaiCardSubtitleCss();

export { UaiCardSubtitle as uai_card_subtitle };
