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
        return (h(Host, { key: '338515695c252c93e527880df656f52c8c0c8cfd', class: { list_item_content: true } }, h("uai-grid", { key: '56f4dfc04f7ae2e71c2b98bcf70b013085741e04', direction: this.direction, flexWrap: this.flexWrap, justifyContent: this.justifyContent, alignItems: this.alignItems, gap: this.gap }, h("slot", { key: '5dbc59fb4cacda337ca76c8f7b7ef13bb880209b' }))));
    }
    get hostElement() { return getElement(this); }
};
UaiListItemContent.style = uaiListItemContentCss();

export { UaiListItemContent as uai_list_item_content };
