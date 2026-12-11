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
        return (index.h(index.Host, { key: '39ded95b054a754c86553b6a462057c6923a7ba1', class: { list_item_content: true } }, index.h("uai-grid", { key: '18e715987db4e8969ba13d871b6b39d2cccfd2ee', direction: this.direction, flexWrap: this.flexWrap, justifyContent: this.justifyContent, alignItems: this.alignItems, gap: this.gap }, index.h("slot", { key: 'eafadb111c0028ef8938f9105ba34cea34cd2696' }))));
    }
    get hostElement() { return index.getElement(this); }
};
UaiListItemContent.style = uaiListItemContentCss();

exports.uai_list_item_content = UaiListItemContent;
