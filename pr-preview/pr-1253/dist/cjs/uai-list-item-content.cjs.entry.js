'use strict';

var index = require('./index-GTJCA4wH.js');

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
        return (index.h(index.Host, { key: '5103d3715fd31265f776937a7ea2ff4355102254', class: { list_item_content: true } }, index.h("uai-grid", { key: '8273bb73a5b418980eac64e18943836f4d250270', direction: this.direction, flexWrap: this.flexWrap, justifyContent: this.justifyContent, alignItems: this.alignItems, gap: this.gap }, index.h("slot", { key: 'd0842224e71dbf5bd7b1d21be1a7159fa933eb4c' }))));
    }
    get hostElement() { return index.getElement(this); }
};
UaiListItemContent.style = uaiListItemContentCss();

exports.uai_list_item_content = UaiListItemContent;
