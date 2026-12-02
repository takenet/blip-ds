import { r as registerInstance, h, H as Host, g as getElement } from './index-B3G05Lxx.js';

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
        return (h(Host, { key: 'eb5300a1a79db59b63d4e5821bcd0bde8f18147c', class: { list_item_content: true } }, h("uai-grid", { key: '65b3551bd8b5de671294fcf470a5d55ce67f5784', direction: this.direction, flexWrap: this.flexWrap, justifyContent: this.justifyContent, alignItems: this.alignItems, gap: this.gap }, h("slot", { key: '7fae85ee4d2e9cd1d363c11937fc9817b76bd6b7' }))));
    }
    get hostElement() { return getElement(this); }
};
UaiListItemContent.style = uaiListItemContentCss();

export { UaiListItemContent as uai_list_item_content };
