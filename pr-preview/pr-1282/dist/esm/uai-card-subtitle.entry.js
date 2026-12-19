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
        return (h(Host, { key: 'a3bdc577cb69c9c8a51e9575d7240ca17f158038' }, h("uai-typo", { key: '346054aff83a357f7b8e87690b2d149518614cf7', variant: "body-base", tag: "p", bold: "regular", margin: false }, this.text ? this.text : h("slot", null))));
    }
};
UaiCardSubtitle.style = uaiCardSubtitleCss();

export { UaiCardSubtitle as uai_card_subtitle };
