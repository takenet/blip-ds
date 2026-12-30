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
        return (h(Host, { key: '07d1715f57eb67ecdc178c3b62a88f75817db0d3' }, h("uai-typo", { key: '55eacd11ff9e1f9bc39cbc9911cc9fcc30fb04ca', class: "card-title__text", variant: "title", tag: "h4", bold: "medium", margin: false }, this.text ? this.text : h("slot", null))));
    }
};
UaiCardTitle.style = uaiCardTitleCss();

export { UaiCardTitle as uai_card_title };
