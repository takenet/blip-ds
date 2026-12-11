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
        return (h(Host, { key: '8251e3495898ad61bd90d2c6b58b3d3db3c002c7' }, h("uai-typo", { key: '6254f00aaacc692d09e09ebe160c1c9ae542078e', class: "card-title__text", variant: "title", tag: "h4", bold: "medium", margin: false }, this.text ? this.text : h("slot", null))));
    }
};
UaiCardTitle.style = uaiCardTitleCss();

export { UaiCardTitle as uai_card_title };
