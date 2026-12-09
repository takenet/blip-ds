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
        return (h(Host, { key: '9f7e9fd4f0d8d3d35dae5374ec4b22f392c455e5' }, h("uai-typo", { key: '039c611f1a290e5d7d6c5c3cb39f7c77fb2947a4', variant: "body-base", tag: "p", bold: "regular", margin: false }, this.text ? this.text : h("slot", null))));
    }
};
UaiCardSubtitle.style = uaiCardSubtitleCss();

export { UaiCardSubtitle as uai_card_subtitle };
