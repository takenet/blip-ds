import { r as registerInstance, c as createEvent, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';
import { p as partsOf, e as ensureId, g as groupOf, i as itemsOf, s as startsOpen, H as HEADER_TAG, B as BODY_TAG } from './uai-accordion-dom-DWfWlqbY.js';
import './tag-name-rZFUllgd.js';

const uaiAccordionCss = () => `:host{display:block}`;

const UaiAccordion = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.uaiToggle = createEvent(this, "uaiToggle");
        this.uaiAccordionOpen = createEvent(this, "uaiAccordionOpen");
        this.uaiAccordionClose = createEvent(this, "uaiAccordionClose");
        this.isOpen = false;
        this.divisorExplicit = false;
        // Index given by the group (reciveNumber), kept for bds-accordion parity.
        this.numberElement = null;
        /** Opens the item when it loads. Use for the section the user needs first; pair with collapse="single", where only the first item with startOpen opens; avoid changing it after load, which has no effect. */
        this.startOpen = false;
        /** Line below the item. Use to separate stacked items; pair with the group divisor, which is the default inside a group; set the attribute explicitly to override the group. */
        this.divisor = true;
        /** Mirrors the state on the header and the body, links them for assistive technology, copies the header size to the body and sets the divisor. */
        this.syncParts = () => {
            var _a;
            const headers = partsOf(this.el, HEADER_TAG);
            const bodies = partsOf(this.el, BODY_TAG);
            const headerIds = headers.map((header) => ensureId(header, 'uai-accordion-header'));
            const bodyIds = bodies.map((body) => ensureId(body, 'uai-accordion-body'));
            const divisor = this.effectiveDivisor;
            const size = ((_a = headers[0]) === null || _a === void 0 ? void 0 : _a.size) === 'short' ? 'short' : 'standard';
            for (const header of headers) {
                header.expanded = this.isOpen;
                header.controls = bodyIds.join(' ') || null;
            }
            for (const body of bodies) {
                body.expanded = this.isOpen;
                body.size = size;
                if (headerIds.length)
                    body.setAttribute('aria-labelledby', headerIds[0]);
                body.divisor(divisor);
            }
        };
    }
    /** Inverts the open state and emits uaiToggle. Use for controls outside the header; pair with uaiToggle; avoid it when the target state is known (use open or close). */
    async toggle() {
        this.setOpen(!this.isOpen, { toggle: true });
    }
    /** Opens the item without emitting uaiToggle. Use to reveal a section from code; pair with uaiAccordionOpen; avoid it for user toggles. */
    async open() {
        this.setOpen(true);
    }
    /** Closes the item without emitting uaiToggle. Use to collapse a section from code; pair with uaiAccordionClose; avoid it for user toggles. */
    async close() {
        this.setOpen(false);
    }
    /**
     * Sets startOpen to false. Kept for bds-accordion parity; it has no visual effect.
     * @deprecated Kept for bds-accordion parity; it has no visual effect. Set startOpen instead.
     */
    async notStart() {
        this.startOpen = false;
    }
    /**
     * Receives the item index from the group. Kept for bds-accordion parity, with its original spelling.
     * @deprecated Internal to uai-accordion-group; kept for bds-accordion parity.
     */
    async reciveNumber(number) {
        this.numberElement = number;
    }
    /**
     * Opens the item for openAll() without closing the other items of a single group.
     * @internal
     */
    async openFromGroup() {
        this.setOpen(true, { collapse: false });
    }
    divisorChanged() {
        this.divisorExplicit = true;
        this.syncParts();
    }
    componentWillLoad() {
        this.divisorExplicit = this.el.hasAttribute('divisor') || this.divisor === false;
        if (this.startOpen && !this.startOpenTakenByEarlierItem())
            this.setOpen(true);
    }
    componentDidRender() {
        this.syncParts();
    }
    /** In a single group, only the first item with startOpen opens. */
    startOpenTakenByEarlierItem() {
        const group = groupOf(this.el);
        if (!group || group.collapse === 'multiple')
            return false;
        const items = itemsOf(group);
        return items.slice(0, items.indexOf(this.el)).some(startsOpen);
    }
    get effectiveDivisor() {
        const group = groupOf(this.el);
        if (this.divisorExplicit || !group || typeof group.divisor !== 'boolean')
            return this.divisor;
        return group.divisor;
    }
    setOpen(open, { toggle = false, collapse = true } = {}) {
        if (open === this.isOpen)
            return;
        this.isOpen = open;
        this.syncParts();
        if (open && collapse)
            this.collapseSiblings();
        if (open)
            this.uaiAccordionOpen.emit();
        else
            this.uaiAccordionClose.emit();
        if (toggle)
            this.uaiToggle.emit({ value: open });
    }
    /** In a single group, opening this item closes the others. It does not emit uaiAccordionCloseAll. */
    collapseSiblings() {
        const group = groupOf(this.el);
        if (!group || group.collapse === 'multiple')
            return;
        for (const item of itemsOf(group))
            if (item !== this.el)
                item.close();
    }
    render() {
        return (h(Host, { key: '9392f8aece26b4a35ed01e9cd5725a213459e41a' }, h("slot", { key: '9e40a842cb4e58ae4d5cb4eed16bf9bc6c11268c', onSlotchange: this.syncParts })));
    }
    get el() { return getElement(this); }
    static get watchers() { return {
        "divisor": [{
                "divisorChanged": 0
            }]
    }; }
};
UaiAccordion.style = uaiAccordionCss();

export { UaiAccordion as uai_accordion };
