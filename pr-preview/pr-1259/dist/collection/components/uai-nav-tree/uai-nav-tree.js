import { Host, h, forceUpdate, } from "@stencil/core";
import { isTag } from "../../utils/tag-name";
import { NavTreeNode } from "./uai-nav-tree-header";
import { handleTreeKey, prefersReducedMotion, scheduleTabStops, syncTabStops, watchChildren, } from "./uai-nav-tree-keyboard";
/**
 * Root node of a navigation tree (the 1:1 migration of bds-nav-tree): icon, text and secondary text, the
 * header-content slot (a uai-badge, for instance) and, inside, its uai-nav-tree-item children, shown while it is open.
 * Use it inside a uai-nav-tree-group; pair the container (side menu, docs index, side panel) on the app side; avoid
 * putting the container's header, footer or rail inside it.
 *
 * Keyboard (WAI-ARIA tree): ↑/↓ move between the shown nodes, → opens or enters, ← closes or goes up, Enter and
 * Space activate.
 *
 * @slot - The uai-nav-tree-item children.
 * @slot header-content - Content at the end of the row, before the chevron (a uai-badge with a count).
 * @part header - The row (a link with href).
 */
export class UaiNavTree {
    constructor() {
        this.itemsGroup = null;
        this.navTreeChild = false;
        this.numberElement = null;
        /** Kept from bds-nav-tree: how the group closes the others. Use collapse on uai-nav-tree-group; avoid relying on it here. */
        this.collapse = 'single';
        /** Whether the node is open (its children shown). Use to open it from the start; pair with uaiToogleChange. Avoid it on nodes without children. */
        this.isOpen = false;
        /** UAI icon name before the text (outline in every state, as in the Figma). Use to identify the section; avoid icons that repeat the text. */
        this.icon = null;
        /** Supporting text below the text. Use for a short detail; avoid long sentences. */
        this.secondaryText = null;
        /** Data test is the prop to specifically test the component action object. */
        this.dataTest = null;
        /** Loading state: a spinner in place of the icon, and clicks are ignored. Use while the node's content loads. */
        this.loading = false;
        /** Disabled state: dimmed, not focusable, clicks and keys ignored. Use for sections the user cannot reach. */
        this.disable = false;
        /** Marks the node as the current page (aria-current="page", the selected look). Use on the node of the page being shown. */
        this.selected = false;
        /** Address of the page: the row is a native link (Ctrl+click opens a tab). Pair with target; avoid it on parents with children. */
        this.href = null;
        /** Target of the link (with href). Use '_blank' for external pages. */
        this.target = null;
        /** Only the icon shows, with the text in a tooltip and the aria-label. Use in narrow rails; pair with icon. */
        this.iconOnly = false;
        /** A › chevron at the end, for a node that opens a subpanel. Use on nodes without children; avoid it with children. */
        this.hasSubpanel = false;
        /** The children finished opening: nothing is clipped any more (with reduced motion, at once). */
        this.settled = false;
        this.handler = () => {
            if (!this.loading && !this.disable) {
                this.isOpen = !this.isOpen;
            }
        };
        this.handleKeyDown = (event) => {
            var _a;
            // Only the keys of this treeitem: those of the nested nodes bubble through it.
            if (event.composedPath()[0] !== event.currentTarget || this.disable)
                return;
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                // A link follows its address with Enter; Space and the other rows toggle.
                if (this.href && event.key === 'Enter')
                    (_a = this.headerEl) === null || _a === void 0 ? void 0 : _a.click();
                else
                    this.handler();
                return;
            }
            if (handleTreeKey(event, this.element, this.navTreeChild, this.loading, (open) => (this.isOpen = open))) {
                event.preventDefault();
            }
        };
    }
    /** Opens or closes the node (not while disabled). */
    async toggle() {
        if (!this.disable) {
            this.isOpen = !this.isOpen;
        }
    }
    /** The position of the node in its group (the group calls it). */
    async reciveNumber(number) {
        this.numberElement = number;
    }
    /** Opens the node. */
    async open() {
        this.isOpen = true;
    }
    /** Closes the node. */
    async close() {
        this.isOpen = false;
    }
    isOpenChanged(value) {
        this.settled = Boolean(value) && prefersReducedMotion();
        this.uaiToogleChange.emit({ value: value, element: this.element });
        if (value && this.itemsGroup && this.itemsGroup.collapse == 'single') {
            this.itemsGroup.closeAll(this.numberElement);
        }
    }
    componentWillLoad() {
        this.itemsGroup =
            (isTag(this.element.parentElement, 'uai-nav-tree-group') &&
                this.element.parentElement) ||
                null;
        this.navTreeChild = this.element.querySelector('uai-nav-tree-item') !== null;
        // Born open: nothing to animate, nothing clipped (a tooltip inside would be cut).
        this.settled = Boolean(this.isOpen);
    }
    get compact() {
        var _a;
        return this.iconOnly || Boolean((_a = this.itemsGroup) === null || _a === void 0 ? void 0 : _a.iconOnly);
    }
    componentDidRender() {
        scheduleTabStops(this.element);
    }
    /**
     * Children or a header-content that arrive later (a section that loads): the node and its items re-render. Created
     * on every connection (a node moved in the DOM, as React reordering a keyed list, comes back watched).
     */
    connectedCallback() {
        if (this.observer)
            return;
        this.observer = watchChildren(this.element, () => {
            this.navTreeChild = this.element.querySelector('uai-nav-tree-item') !== null;
            forceUpdate(this.element);
            // The items' guide line depends on their siblings (single, first, middle, last).
            Array.from(this.element.children).forEach((child) => {
                if (child.matches('uai-nav-tree-item'))
                    forceUpdate(child);
            });
        });
    }
    disconnectedCallback() {
        var _a;
        (_a = this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.observer = undefined;
    }
    render() {
        const open = this.isOpen && this.navTreeChild;
        // Without a uai-nav-tree-group (the legacy use), the root node is the tree itself.
        const standalone = !this.itemsGroup;
        return (h(Host, { key: '4df05c0328c4da90d3f69baf688235ebc516eb58', role: standalone ? 'tree' : undefined, "aria-label": standalone ? this.text : undefined, class: { 'icon-only': this.compact } }, h(NavTreeNode, { key: '9a5815385f68c89826baf713a1a76d38bc027d4f', level: "tree", text: this.text, secondaryText: this.secondaryText, icon: this.icon, isOpen: this.isOpen, selected: this.selected, loading: this.loading, disable: this.disable, hasChildren: this.navTreeChild, hasSubpanel: this.hasSubpanel, iconOnly: this.compact, hasHeaderContent: Array.from(this.element.children).some((child) => child.getAttribute('slot') === 'header-content'), href: this.href, target: this.target, dataTest: this.dataTest, onActivate: this.handler, onKeyDown: this.handleKeyDown, onFocus: () => syncTabStops(this.element, this.element), headerRef: (element) => (this.headerEl = element) }, this.navTreeChild && (h("div", { key: 'c1fb4048a0319cd7d3d701fe2db19422fc805e77', class: {
                children: true,
                'children--open': open,
                'children--settled': open && this.settled,
                'children--disable': this.disable,
            }, role: "group", inert: !open, onTransitionEnd: (event) => {
                if (event.target === event.currentTarget && event.propertyName === 'grid-template-rows')
                    this.settled = open;
            } }, h("div", { key: '78c7073f6d30d5f36e6f5549af7dfc8caef8194b', class: "children__inner" }, h("slot", { key: '261f79dcf4683903503c374dbb91d3cc13fa18ab' })))))));
    }
    static get is() { return "uai-nav-tree"; }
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
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-nav-tree/uai-nav-tree.tsx",
                            "id": "src/components/uai-nav-tree/uai-nav-tree.tsx::UaiNavTreeCollapse"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Kept from bds-nav-tree: how the group closes the others. Use collapse on uai-nav-tree-group; avoid relying on it here."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "collapse",
                "defaultValue": "'single'"
            },
            "isOpen": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Whether the node is open (its children shown). Use to open it from the start; pair with uaiToogleChange. Avoid it on nodes without children."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "is-open",
                "defaultValue": "false"
            },
            "icon": {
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
                    "text": "UAI icon name before the text (outline in every state, as in the Figma). Use to identify the section; avoid icons that repeat the text."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "icon",
                "defaultValue": "null"
            },
            "text": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Text of the node. Use a short label; pair with secondaryText for details."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "text"
            },
            "secondaryText": {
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
                    "text": "Supporting text below the text. Use for a short detail; avoid long sentences."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "secondary-text",
                "defaultValue": "null"
            },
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
                    "text": "Data test is the prop to specifically test the component action object."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            },
            "loading": {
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
                    "text": "Loading state: a spinner in place of the icon, and clicks are ignored. Use while the node's content loads."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "loading",
                "defaultValue": "false"
            },
            "disable": {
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
                    "text": "Disabled state: dimmed, not focusable, clicks and keys ignored. Use for sections the user cannot reach."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "disable",
                "defaultValue": "false"
            },
            "selected": {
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
                    "text": "Marks the node as the current page (aria-current=\"page\", the selected look). Use on the node of the page being shown."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "selected",
                "defaultValue": "false"
            },
            "href": {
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
                    "text": "Address of the page: the row is a native link (Ctrl+click opens a tab). Pair with target; avoid it on parents with children."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "href",
                "defaultValue": "null"
            },
            "target": {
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
                    "text": "Target of the link (with href). Use '_blank' for external pages."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "target",
                "defaultValue": "null"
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
                    "text": "Only the icon shows, with the text in a tooltip and the aria-label. Use in narrow rails; pair with icon."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "icon-only",
                "defaultValue": "false"
            },
            "hasSubpanel": {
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
                    "text": "A \u203A chevron at the end, for a node that opens a subpanel. Use on nodes without children; avoid it with children."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "has-subpanel",
                "defaultValue": "false"
            }
        };
    }
    static get states() {
        return {
            "navTreeChild": {},
            "numberElement": {},
            "settled": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiToogleChange",
                "name": "uaiToogleChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "When the node opens or closes."
                },
                "complexType": {
                    "original": "{ value?: boolean; element: HTMLElement }",
                    "resolved": "{ value?: boolean; element: HTMLElement; }",
                    "references": {
                        "HTMLElement": {
                            "location": "global",
                            "id": "global::HTMLElement"
                        }
                    }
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
                    "text": "Opens or closes the node (not while disabled).",
                    "tags": []
                }
            },
            "reciveNumber": {
                "complexType": {
                    "signature": "(number: any) => Promise<void>",
                    "parameters": [{
                            "name": "number",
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
                    "text": "The position of the node in its group (the group calls it).",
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
                    "text": "Opens the node.",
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
                    "text": "Closes the node.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "element"; }
    static get watchers() {
        return [{
                "propName": "isOpen",
                "methodName": "isOpenChanged"
            }];
    }
}
