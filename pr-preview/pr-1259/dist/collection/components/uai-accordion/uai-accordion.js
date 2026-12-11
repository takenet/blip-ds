import { Host, h } from "@stencil/core";
import { BODY_TAG, HEADER_TAG, ensureId, groupOf, itemsOf, partsOf, startsOpen, } from "./uai-accordion-dom";
/**
 * One expandable section: a uai-accordion-header that toggles a uai-accordion-body. Use it alone or inside
 * uai-accordion-group; pair each item with one header and one body; avoid hiding content the user needs to compare.
 *
 * The open state lives here. The header and the body only show it: their own methods ask this element.
 *
 * @slot - One uai-accordion-header and one uai-accordion-body. Use them in this order; pair them one to one; avoid other content.
 */
export class UaiAccordion {
    constructor() {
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
        return (h(Host, { key: '9e9d089c3d4caf586fa24876916d183e5a7b0640' }, h("slot", { key: '32dfba1cca5f0ab2ecb7d77d48803a83639d95c7', onSlotchange: this.syncParts })));
    }
    static get is() { return "uai-accordion"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-accordion.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-accordion.css"]
        };
    }
    static get properties() {
        return {
            "startOpen": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Opens the item when it loads. Use for the section the user needs first; pair with collapse=\"single\", where only the first item with startOpen opens; avoid changing it after load, which has no effect."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "start-open",
                "defaultValue": "false"
            },
            "divisor": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Line below the item. Use to separate stacked items; pair with the group divisor, which is the default inside a group; set the attribute explicitly to override the group."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "divisor",
                "defaultValue": "true"
            }
        };
    }
    static get states() {
        return {
            "numberElement": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiToggle",
                "name": "uaiToggle",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted on every toggle: header click, Enter, Space and toggle(). Use to track the user's choice; pair with uaiAccordionOpen/Close for every change; avoid expecting it from open() or close()."
                },
                "complexType": {
                    "original": "{ value: boolean }",
                    "resolved": "{ value: boolean; }",
                    "references": {}
                }
            }, {
                "method": "uaiAccordionOpen",
                "name": "uaiAccordionOpen",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted whenever the item opens, startOpen included. Use to load content lazily; pair with uaiAccordionClose; avoid reopening the item from the handler."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "uaiAccordionClose",
                "name": "uaiAccordionClose",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted whenever the item closes, also when a single group closes it. Use to release content; pair with uaiAccordionOpen; avoid opening other items from the handler."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "toggle": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Inverts the open state and emits uaiToggle. Use for controls outside the header; pair with uaiToggle; avoid it when the target state is known (use open or close).",
                    "tags": []
                }
            },
            "open": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Opens the item without emitting uaiToggle. Use to reveal a section from code; pair with uaiAccordionOpen; avoid it for user toggles.",
                    "tags": []
                }
            },
            "close": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Closes the item without emitting uaiToggle. Use to collapse a section from code; pair with uaiAccordionClose; avoid it for user toggles.",
                    "tags": []
                }
            },
            "notStart": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Sets startOpen to false. Kept for bds-accordion parity; it has no visual effect.",
                    "tags": [{
                            "name": "deprecated",
                            "text": "Kept for bds-accordion parity; it has no visual effect. Set startOpen instead."
                        }]
                }
            },
            "reciveNumber": {
                "complexType": {
                    "signature": "(number: number) => Promise<void>",
                    "parameters": [{
                            "name": "number",
                            "type": "number",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Receives the item index from the group. Kept for bds-accordion parity, with its original spelling.",
                    "tags": [{
                            "name": "deprecated",
                            "text": "Internal to uai-accordion-group; kept for bds-accordion parity."
                        }]
                }
            },
            "openFromGroup": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Opens the item for openAll() without closing the other items of a single group.",
                    "tags": [{
                            "name": "internal",
                            "text": undefined
                        }]
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "divisor",
                "methodName": "divisorChanged"
            }];
    }
}
