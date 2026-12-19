import { Host, h } from "@stencil/core";
import { accordionOf } from "../uai-accordion/uai-accordion-dom";
/**
 * Content of a uai-accordion, shown while the item is open. Its height follows the content, also when the content
 * changes while open, and its padding follows the size of the header. Use one per accordion, after the header; pair it with uai-accordion-header; avoid fixed heights.
 *
 * @slot - Section content. Use any content; pair it with the header title; avoid another accordion header here.
 * @part body - The animated wrapper of the content.
 * @part content - The padded box around the slot.
 */
export class UaiAccordionBody {
    constructor() {
        this.hasDivisor = true;
        /** Test selector on the content box. Use for automation; pair with semantic queries; avoid styling by it. */
        this.dataTest = null;
        /**
         * Open state mirrored from the owning uai-accordion.
         * @internal
         */
        this.expanded = false;
        /**
         * Size copied from the header by the owning uai-accordion; the body has no size of its own.
         * @internal
         */
        this.size = 'standard';
    }
    /** Toggles the owning uai-accordion, which emits uaiToggle. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    async toggle() {
        const accordion = accordionOf(this.el);
        if (accordion)
            await accordion.toggle();
        else
            this.expanded = !this.expanded;
    }
    /** Opens the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    async open() {
        const accordion = accordionOf(this.el);
        if (accordion)
            await accordion.open();
        else
            this.expanded = true;
    }
    /** Closes the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    async close() {
        const accordion = accordionOf(this.el);
        if (accordion)
            await accordion.close();
        else
            this.expanded = false;
    }
    /** Shows or hides the line below the item. Set by uai-accordion from its divisor; use the accordion or group divisor instead; avoid calling it directly. */
    async divisor(value) {
        this.hasDivisor = value !== false;
    }
    render() {
        return (h(Host, { key: 'd0885f131f9d3836831adf4ce0e7afd420a087c1', role: "region", class: {
                'uai-accordion-body--open': this.expanded,
                'uai-accordion-body--divisor': this.hasDivisor,
                'uai-accordion-body--short': this.size === 'short',
            } }, h("div", { key: 'f0964807a1a213f0ae617464dd0688c376650e96', class: "body", part: "body" }, h("div", { key: 'c1bb58468b56f0f43470576522ac13b9dea2d64f', class: "body__clip" }, h("div", { key: '57cee0f8f688ffe82fe50ab3bdd1ad569e83c55a', class: "body__content", part: "content", "data-test": this.dataTest }, h("slot", { key: '753ff292c3596b341247ff92a0c02ca7363de897' }))))));
    }
    static get is() { return "uai-accordion-body"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-accordion-body.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-accordion-body.css"]
        };
    }
    static get properties() {
        return {
            "dataTest": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Test selector on the content box. Use for automation; pair with semantic queries; avoid styling by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            },
            "expanded": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [{
                            "name": "internal",
                            "text": undefined
                        }],
                    "text": "Open state mirrored from the owning uai-accordion."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "expanded",
                "defaultValue": "false"
            },
            "size": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "UaiAccordionHeaderSize",
                    "resolved": "\"short\" | \"standard\"",
                    "references": {
                        "UaiAccordionHeaderSize": {
                            "location": "import",
                            "path": "../uai-accordion/uai-accordion-dom",
                            "id": "src/components/uai-accordion/uai-accordion-dom.ts::UaiAccordionHeaderSize",
                            "referenceLocation": "UaiAccordionHeaderSize"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [{
                            "name": "internal",
                            "text": undefined
                        }],
                    "text": "Size copied from the header by the owning uai-accordion; the body has no size of its own."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size",
                "defaultValue": "'standard'"
            }
        };
    }
    static get states() {
        return {
            "hasDivisor": {}
        };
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
                    "text": "Toggles the owning uai-accordion, which emits uaiToggle. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion.",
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
                    "text": "Opens the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion.",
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
                    "text": "Closes the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion.",
                    "tags": []
                }
            },
            "divisor": {
                "complexType": {
                    "signature": "(value: boolean) => Promise<void>",
                    "parameters": [{
                            "name": "value",
                            "type": "boolean",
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
                    "text": "Shows or hides the line below the item. Set by uai-accordion from its divisor; use the accordion or group divisor instead; avoid calling it directly.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
}
