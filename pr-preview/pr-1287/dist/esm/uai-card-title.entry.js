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
        return (h(Host, { key: 'e97a1e91780739c477709f6f1399101ea8bf3314' }, h("uai-typo", { key: '92eba8e570d56ace8b9db03ffa8ed800faabac20', class: "card-title__text", variant: "title", tag: "h4", bold: "medium", margin: false }, this.text ? this.text : h("slot", null))));
    }
};
UaiCardTitle.style = uaiCardTitleCss();

export { UaiCardTitle as uai_card_title };
