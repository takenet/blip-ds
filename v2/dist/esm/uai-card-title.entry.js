import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardTitleCss = () => `:host{display:block;width:100%;min-width:0;color:var(--uai-content-primary, #242729)}.card-title__text{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;

const UaiCardTitle = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        /**
         * Text rendered as the card title.
         * Use a concise label; pair with `UaiCardHeader`; avoid duplicating the default slot content.
         */
        this.text = '';
    }
    render() {
        return (h(Host, { key: '5215a8f608aed8f332c9f816c91e76a1bd9cc5a1' }, h("uai-typo", { key: '85256762f7354c0a6137b1bfb516a56fa82bebb8', class: "card-title__text", variant: "title", tag: "h4", bold: "medium", margin: false }, this.text ? this.text : h("slot", null))));
    }
};
UaiCardTitle.style = uaiCardTitleCss();

export { UaiCardTitle as uai_card_title };
