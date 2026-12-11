import { r as registerInstance, c as createEvent, f as forceUpdate, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';
import { i as itemsOf } from './uai-accordion-dom-DWfWlqbY.js';
import './tag-name-rZFUllgd.js';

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
        return (h(Host, { key: '3013259729a361b58c3d1b1b0e46a111bfbcc0da' }, h("slot", { key: '5edd03c371e5db052465bd77593cbcd638dfe48b' })));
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
