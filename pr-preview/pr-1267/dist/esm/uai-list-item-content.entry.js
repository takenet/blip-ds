import { r as registerInstance, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';

const uaiListItemContentCss = () => `.sc-uai-list-item-content-h{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}`;

const UaiListItemContent = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        /** Flex direction of the content. Use column for stacked text; pair with gap. Avoid reverse directions for reading order. */
        this.direction = 'column';
        /** Main-axis alignment. Use flex-start by default; pair with direction. Avoid space-around in narrow rows. */
        this.justifyContent = 'flex-start';
        /** Wrapping of the content. Use wrap by default; pair with gap. Avoid nowrap with long content. */
        this.flexWrap = 'wrap';
        /** Cross-axis alignment. Use flex-start by default; pair with direction. Avoid stretch with icons. */
        this.alignItems = 'flex-start';
    }
    render() {
        return (h(Host, { key: 'e23ec646a0ad3638ab9d08f4e6f853f79b3dc03c', class: { list_item_content: true } }, h("uai-grid", { key: 'e5e9a374cc2a94370cd66c7ae9d7500d729d97ec', direction: this.direction, flexWrap: this.flexWrap, justifyContent: this.justifyContent, alignItems: this.alignItems, gap: this.gap }, h("slot", { key: '077f0627b81d5dfa2a7417184401ed37a3ae350f' }))));
    }
    get hostElement() { return getElement(this); }
};
UaiListItemContent.style = uaiListItemContentCss();

export { UaiListItemContent as uai_list_item_content };
