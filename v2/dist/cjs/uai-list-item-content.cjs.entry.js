'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiListItemContentCss = () => `.sc-uai-list-item-content-h{display:-ms-flexbox;display:flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}`;

const UaiListItemContent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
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
        return (index.h(index.Host, { key: '9663ac7ae1e43333af1b0024d4deab37ed74eaac', class: { list_item_content: true } }, index.h("uai-grid", { key: '75bc75d1fc787b307beea3ca9a4dd3fe78be3c3c', direction: this.direction, flexWrap: this.flexWrap, justifyContent: this.justifyContent, alignItems: this.alignItems, gap: this.gap }, index.h("slot", { key: '30147af451bb12593e2f1e4c47e6edf0fe404857' }))));
    }
    get hostElement() { return index.getElement(this); }
};
UaiListItemContent.style = uaiListItemContentCss();

exports.uai_list_item_content = UaiListItemContent;
