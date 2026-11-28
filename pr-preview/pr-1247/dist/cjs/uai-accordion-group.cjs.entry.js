'use strict';

var index = require('./index-GTJCA4wH.js');
var uaiAccordionDom = require('./uai-accordion-dom-CkeV0Dsc.js');
require('./tag-name-f2wnNW4a.js');

const uaiAccordionGroupCss = () => `:host{display:block}`;

const UaiAccordionGroup = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiAccordionCloseAll = index.createEvent(this, "uaiAccordionCloseAll");
        this.uaiAccordionOpenAll = index.createEvent(this, "uaiAccordionOpenAll");
        /** single: opening an item closes the others; multiple: each item is independent. Use single for long sections; pair multiple with openAll and closeAll; avoid single when users compare sections. */
        this.collapse = 'single';
        /** Default line below every item. Use to separate stacked items; pair with the item divisor attribute, which overrides it; avoid turning it off without other separation. */
        this.divisor = true;
    }
    /** Closes every item; in single, skips the item at actNumber. Use for a "close all" control; pair with uaiAccordionCloseAll; avoid it to close one item (use its close()). */
    async closeAll(actNumber) {
        this.uaiAccordionCloseAll.emit();
        uaiAccordionDom.itemsOf(this.el).forEach((item, index) => {
            if (this.collapse === 'multiple' || actNumber !== index)
                item.close();
        });
    }
    /** Opens every item, also in single; in single, skips the item at actNumber. Use for an "open all" control; pair with uaiAccordionOpenAll; avoid it in long groups. */
    async openAll(actNumber) {
        this.uaiAccordionOpenAll.emit();
        uaiAccordionDom.itemsOf(this.el).forEach((item, index) => {
            if (this.collapse === 'multiple' || actNumber !== index)
                item.openFromGroup();
        });
    }
    divisorChanged() {
        uaiAccordionDom.itemsOf(this.el).forEach((item) => index.forceUpdate(item));
    }
    componentWillRender() {
        uaiAccordionDom.itemsOf(this.el).forEach((item, index) => item.reciveNumber(index));
    }
    render() {
        return (index.h(index.Host, { key: '29ab11e18c0485e338ab0480c4ba8481b219bf80' }, index.h("slot", { key: '3cff4d78fc643e90fdd8adffe20a51efc9e8d017' })));
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "divisor": [{
                "divisorChanged": 0
            }]
    }; }
};
UaiAccordionGroup.style = uaiAccordionGroupCss();

exports.uai_accordion_group = UaiAccordionGroup;
