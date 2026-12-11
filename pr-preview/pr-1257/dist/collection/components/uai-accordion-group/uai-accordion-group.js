import { Host, forceUpdate, h } from "@stencil/core";
import { itemsOf } from "../uai-accordion/uai-accordion-dom";
/**
 * Stack of uai-accordion items that share the collapse rule and the divisor. Use it for two or more related
 * sections; pair it with uai-accordion items; avoid nesting groups inside items.
 *
 * Its items are the uai-accordion elements whose closest group is this one, with no other accordion between them.
 *
 * @slot - uai-accordion items. Use only accordions here; pair each with a header and a body; avoid other interactive content.
 */
export class UaiAccordionGroup {
    constructor() {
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
        return (h(Host, { key: '4e8d8ef391f8a922117e7d093edd48155a8b8293' }, h("slot", { key: '2b74b0a99cae42ab5c534c0a52ba084d98d371b2' })));
    }
    static get is() { return "uai-accordion-group"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-accordion-group.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-accordion-group.css"]
        };
    }
    static get properties() {
        return {
            "collapse": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiAccordionCollapse",
                    "resolved": "\"multiple\" | \"single\"",
                    "references": {
                        "UaiAccordionCollapse": {
                            "location": "import",
                            "path": "../uai-accordion/uai-accordion-dom",
                            "id": "src/components/uai-accordion/uai-accordion-dom.ts::UaiAccordionCollapse",
                            "referenceLocation": "UaiAccordionCollapse"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "single: opening an item closes the others; multiple: each item is independent. Use single for long sections; pair multiple with openAll and closeAll; avoid single when users compare sections."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "collapse",
                "defaultValue": "'single'"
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
                    "text": "Default line below every item. Use to separate stacked items; pair with the item divisor attribute, which overrides it; avoid turning it off without other separation."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "divisor",
                "defaultValue": "true"
            }
        };
    }
    static get events() {
        return [{
                "method": "uaiAccordionCloseAll",
                "name": "uaiAccordionCloseAll",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when closeAll() is called. Use to sync controls outside the group; pair with closeAll; avoid expecting it when a single group closes the other items."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "uaiAccordionOpenAll",
                "name": "uaiAccordionOpenAll",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when openAll() is called. Use to sync controls outside the group; pair with openAll; avoid opening items from the handler."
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
            "closeAll": {
                "complexType": {
                    "signature": "(actNumber?: number) => Promise<void>",
                    "parameters": [{
                            "name": "actNumber",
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
                    "text": "Closes every item; in single, skips the item at actNumber. Use for a \"close all\" control; pair with uaiAccordionCloseAll; avoid it to close one item (use its close()).",
                    "tags": []
                }
            },
            "openAll": {
                "complexType": {
                    "signature": "(actNumber?: number) => Promise<void>",
                    "parameters": [{
                            "name": "actNumber",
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
                    "text": "Opens every item, also in single; in single, skips the item at actNumber. Use for an \"open all\" control; pair with uaiAccordionOpenAll; avoid it in long groups.",
                    "tags": []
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
