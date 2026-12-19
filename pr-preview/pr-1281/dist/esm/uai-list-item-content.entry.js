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
        return (h(Host, { key: '0302b51b0b0075d4f855fb333dda2e436a012d7f', class: { list_item_content: true } }, h("uai-grid", { key: 'f4e0d36dc3b34e336155a1eb45e877fb345e4b1b', direction: this.direction, flexWrap: this.flexWrap, justifyContent: this.justifyContent, alignItems: this.alignItems, gap: this.gap }, h("slot", { key: '13a2378c704a399a8c12fc3d06c22245a2da639e' }))));
    }
    get hostElement() { return getElement(this); }
};
UaiListItemContent.style = uaiListItemContentCss();

export { UaiListItemContent as uai_list_item_content };
