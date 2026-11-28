import { r as registerInstance, c as createEvent, f as forceUpdate, h, H as Host, g as getElement } from './index-B3G05Lxx.js';
import { i as itemsOf } from './uai-accordion-dom-N8UR4vd7.js';
import './tag-name-C_DDxI_a.js';

const uaiAccordionGroupCss = () => `:host{display:block}`;

const UaiAccordionGroup = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.uaiAccordionCloseAll = createEvent(this, "uaiAccordionCloseAll");
        this.uaiAccordionOpenAll = createEvent(this, "uaiAccordionOpenAll");
        /** single: opening an item closes the others; multiple: each item is independent. Use single for long sections; pair multiple with openAll and closeAll; avoid single when users compare sections. */
        this.collapse = 'single';
        /** Default line below every item. Use to separate stacked items; pair with the item divisor attribute, which overrides it; avoid turning it off without other separation. */
        this.divisor = true;
    }
    /** Closes every item; in single, skips the item at actNumber. Use for a "close all" control; pair with uaiAccordionCloseAll; avoid it to close one item (use its close()). */
    async closeAll(actNumber) {
        this.uaiAccordionCloseAll.emit();
        itemsOf(this.el).forEach((item, index) => {
            if (this.collapse === 'multiple' || actNumber !== index)
                item.close();
        });
    }
    /** Opens every item, also in single; in single, skips the item at actNumber. Use for an "open all" control; pair with uaiAccordionOpenAll; avoid it in long groups. */
    async openAll(actNumber) {
        this.uaiAccordionOpenAll.emit();
        itemsOf(this.el).forEach((item, index) => {
            if (this.collapse === 'multiple' || actNumber !== index)
                item.openFromGroup();
        });
    }
    divisorChanged() {
        itemsOf(this.el).forEach((item) => forceUpdate(item));
    }
    componentWillRender() {
        itemsOf(this.el).forEach((item, index) => item.reciveNumber(index));
    }
    render() {
        return (h(Host, { key: '29ab11e18c0485e338ab0480c4ba8481b219bf80' }, h("slot", { key: '3cff4d78fc643e90fdd8adffe20a51efc9e8d017' })));
    }
    get el() { return getElement(this); }
    static get watchers() { return {
        "divisor": [{
                "divisorChanged": 0
            }]
    }; }
};
UaiAccordionGroup.style = uaiAccordionGroupCss();

export { UaiAccordionGroup as uai_accordion_group };
