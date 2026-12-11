'use strict';

var index = require('./index-JW9Yq-qX.js');
var uaiAccordionDom = require('./uai-accordion-dom-Dmph-6YU.js');
require('./tag-name-Iv4NZpK2.js');

const uaiAccordionCss = () => `:host{display:block}`;

const UaiAccordion = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiToggle = index.createEvent(this, "uaiToggle");
        this.uaiAccordionOpen = index.createEvent(this, "uaiAccordionOpen");
        this.uaiAccordionClose = index.createEvent(this, "uaiAccordionClose");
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
            const headers = uaiAccordionDom.partsOf(this.el, uaiAccordionDom.HEADER_TAG);
            const bodies = uaiAccordionDom.partsOf(this.el, uaiAccordionDom.BODY_TAG);
            const headerIds = headers.map((header) => uaiAccordionDom.ensureId(header, 'uai-accordion-header'));
            const bodyIds = bodies.map((body) => uaiAccordionDom.ensureId(body, 'uai-accordion-body'));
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
        const group = uaiAccordionDom.groupOf(this.el);
        if (!group || group.collapse === 'multiple')
            return false;
        const items = uaiAccordionDom.itemsOf(group);
        return items.slice(0, items.indexOf(this.el)).some(uaiAccordionDom.startsOpen);
    }
    get effectiveDivisor() {
        const group = uaiAccordionDom.groupOf(this.el);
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
        const group = uaiAccordionDom.groupOf(this.el);
        if (!group || group.collapse === 'multiple')
            return;
        for (const item of uaiAccordionDom.itemsOf(group))
            if (item !== this.el)
                item.close();
    }
    render() {
        return (index.h(index.Host, { key: 'be36050867ddfbfb2dd9050d4f1e898d528c7a6c' }, index.h("slot", { key: '19f81a75bf1cc0bad80614f21ea49336d7e6f71d', onSlotchange: this.syncParts })));
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "divisor": [{
                "divisorChanged": 0
            }]
    }; }
};
UaiAccordion.style = uaiAccordionCss();

exports.uai_accordion = UaiAccordion;
