import { Host, h, forceUpdate, transformTag, } from "@stencil/core";
/**
 * Groups uai-nav-tree nodes into one tree (the 1:1 migration of bds-nav-tree-group): coordinates collapse, emits
 * closeAll/openAll and passes iconOnly to its nodes. Use one per navigation; pair with the app's container; avoid
 * putting the container's header, footer or rail inside it.
 *
 * @slot - The uai-nav-tree nodes.
 */
export class UaiNavTreeGroup {
    constructor() {
        this.itemsElement = null;
        /** Interaction of the nodes: 'single' closes the others when one opens, 'multiple' keeps several open. */
        this.collapse = 'single';
        /** Only the icons show with the text in tooltips. Use in narrow rails; the app decides when. */
        this.iconOnly = false;
        /** Accessible name of the tree. Use the name of the navigation ("Menu da solução"). */
        this.treeLabel = null;
    }
    /** The nodes read iconOnly from the group: turning it on or off re-renders them, without remounting. */
    iconOnlyChanged() {
        this.element.querySelectorAll('uai-nav-tree, uai-nav-tree-item').forEach((node) => forceUpdate(node));
    }
    componentWillRender() {
        // getElementsByTagName is not rewritten by the compiler like querySelector, so it takes the registered name.
        this.itemsElement = this.element.getElementsByTagName(transformTag('uai-nav-tree'));
        for (let i = 0; i < this.itemsElement.length; i++) {
            this.itemsElement[i].reciveNumber(i);
        }
    }
    /** Closes the nodes; with 'single', all but the one at actNumber. */
    async closeAll(actNumber) {
        this.uaiNavTreeGroupCloseAll.emit();
        for (let i = 0; i < this.itemsElement.length; i++) {
            if (this.collapse != 'multiple') {
                if (actNumber != i)
                    this.itemsElement[i].close();
            }
            else {
                this.itemsElement[i].close();
            }
        }
    }
    /** Opens the nodes; with 'single', all but the one at actNumber. */
    async openAll(actNumber) {
        this.uaiNavTreeGroupOpenAll.emit();
        for (let i = 0; i < this.itemsElement.length; i++) {
            if (this.collapse != 'multiple') {
                if (actNumber != i)
                    this.itemsElement[i].open();
            }
            else {
                this.itemsElement[i].open();
            }
        }
    }
    render() {
        return (h(Host, { key: '9083d11397ef254dd446f3aa30feca861b7117dd', role: "tree", "aria-label": this.treeLabel }, h("div", { key: '26c8ad77d11c13d656a77ad845bc66f107ab5268', class: "group" }, h("slot", { key: '71c3d02b56d6b9efe13425eee0b57502239b4047' }))));
    }
    static get is() { return "uai-nav-tree-group"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-nav-tree.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-nav-tree.css"]
        };
    }
    static get properties() {
        return {
            "collapse": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiNavTreeCollapse",
                    "resolved": "\"multiple\" | \"single\"",
                    "references": {
                        "UaiNavTreeCollapse": {
                            "location": "import",
                            "path": "./uai-nav-tree",
                            "id": "src/components/uai-nav-tree/uai-nav-tree.tsx::UaiNavTreeCollapse",
                            "referenceLocation": "UaiNavTreeCollapse"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Interaction of the nodes: 'single' closes the others when one opens, 'multiple' keeps several open."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "collapse",
                "defaultValue": "'single'"
            },
            "iconOnly": {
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
                    "text": "Only the icons show with the text in tooltips. Use in narrow rails; the app decides when."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "icon-only",
                "defaultValue": "false"
            },
            "treeLabel": {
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
                    "text": "Accessible name of the tree. Use the name of the navigation (\"Menu da solu\u00E7\u00E3o\")."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "tree-label",
                "defaultValue": "null"
            }
        };
    }
    static get events() {
        return [{
                "method": "uaiNavTreeGroupCloseAll",
                "name": "uaiNavTreeGroupCloseAll",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "When closeAll runs."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "uaiNavTreeGroupOpenAll",
                "name": "uaiNavTreeGroupOpenAll",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "When openAll runs."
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
                    "signature": "(actNumber?: any) => Promise<void>",
                    "parameters": [{
                            "name": "actNumber",
                            "type": "any",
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
                    "text": "Closes the nodes; with 'single', all but the one at actNumber.",
                    "tags": []
                }
            },
            "openAll": {
                "complexType": {
                    "signature": "(actNumber?: any) => Promise<void>",
                    "parameters": [{
                            "name": "actNumber",
                            "type": "any",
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
                    "text": "Opens the nodes; with 'single', all but the one at actNumber.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "element"; }
    static get watchers() {
        return [{
                "propName": "iconOnly",
                "methodName": "iconOnlyChanged"
            }];
    }
}
