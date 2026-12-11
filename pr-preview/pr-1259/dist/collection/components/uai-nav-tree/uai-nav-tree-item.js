import { Host, h, forceUpdate, } from "@stencil/core";
import { isTag } from "../../utils/tag-name";
import { NavTreeNode } from "./uai-nav-tree-header";
import { handleTreeKey, prefersReducedMotion, scheduleTabStops, syncTabStops, watchChildren, } from "./uai-nav-tree-keyboard";
/**
 * A node inside a uai-nav-tree (the 1:1 migration of bds-nav-tree-item), indented with a guide line (border-width/default, border/default) aligned with
 * the parent's icon. It can hold its own uai-nav-tree-item children. Use for the pages of a section; pair with
 * selected and href for the current page; avoid it outside a uai-nav-tree.
 *
 * @slot - The nested uai-nav-tree-item children.
 * @slot header-content - Content at the end of the row, before the chevron (a uai-badge with a count).
 * @part header - The row (a link with href).
 */
export class UaiNavTreeItem {
    constructor() {
        this.navTreeParent = null;
        this.itensElement = null;
        this.navTreeChild = false;
        /** Kept from bds-nav-tree-item: how the children of this item close each other ('single' closes the siblings). */
        this.collapse = 'single';
        /** UAI icon name before the text. Use sparingly in items; avoid icons that repeat the text. */
        this.icon = null;
        /** Supporting text below the text. */
        this.secondaryText = null;
        /** Whether the item is open (its children shown) or, without children, highlighted as in bds-nav-tree-item. */
        this.isOpen = false;
        /** Loading state: a spinner in place of the icon, and clicks are ignored. */
        this.loading = false;
        /** Disabled state: dimmed, not focusable, clicks and keys ignored. */
        this.disable = false;
        /** Data test is the prop to specifically test the component action object. */
        this.dataTest = null;
        /** Marks the item as the current page (aria-current="page", the selected look). */
        this.selected = false;
        /** Address of the page: the row is a native link (Ctrl+click opens a tab). Pair with target. */
        this.href = null;
        /** Target of the link (with href). */
        this.target = null;
        /** Only the icon shows, with the text in a tooltip. Use with icon, in narrow rails. */
        this.iconOnly = false;
        /** A › chevron at the end, for an item that opens a subpanel. Avoid it with children. */
        this.hasSubpanel = false;
        /** The children finished opening: nothing is clipped any more (with reduced motion, at once). */
        this.settled = false;
        this.handler = () => {
            if (!this.loading && !this.disable) {
                if (this.navTreeParent && this.navTreeParent.collapse == 'single' && this.itensElement) {
                    for (let i = 0; i < this.itensElement.length; i++) {
                        if (this.itensElement[i] != this.element)
                            this.itensElement[i].isOpen = false;
                    }
                }
                this.toggle();
            }
        };
        this.handleKeyDown = (event) => {
            var _a;
            if (event.composedPath()[0] !== event.currentTarget || this.disable)
                return;
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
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
    /** Opens or closes the item. */
    async toggle() {
        this.isOpen = !this.isOpen;
    }
    isOpenChanged(value) {
        this.settled = Boolean(value) && prefersReducedMotion();
        this.uaiToogleChange.emit({ value: value, element: this.element });
    }
    componentWillLoad() {
        this.navTreeParent =
            (isTag(this.element.parentElement, 'uai-nav-tree') && this.element.parentElement) ||
                (isTag(this.element.parentElement, 'uai-nav-tree-item') &&
                    this.element.parentElement) ||
                null;
        this.navTreeChild = this.element.querySelector('uai-nav-tree-item') !== null;
        // Born open: nothing to animate, nothing clipped (a tooltip inside would be cut).
        this.settled = Boolean(this.isOpen);
    }
    componentWillRender() {
        if (this.navTreeParent) {
            this.itensElement = this.navTreeParent.querySelectorAll('uai-nav-tree-item');
        }
    }
    get compact() {
        var _a;
        return this.iconOnly || Boolean((_a = this.element.closest('uai-nav-tree-group')) === null || _a === void 0 ? void 0 : _a.iconOnly);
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
    /** Where the item is among its sibling items (single, first, middle or last): the piece of guide line it draws. */
    get guide() {
        var _a, _b;
        const siblings = Array.from((_b = (_a = this.element.parentElement) === null || _a === void 0 ? void 0 : _a.children) !== null && _b !== void 0 ? _b : []).filter((child) => isTag(child, 'uai-nav-tree-item'));
        const index = siblings.indexOf(this.element);
        if (siblings.length <= 1)
            return 'single';
        if (index === 0)
            return 'first';
        return index === siblings.length - 1 ? 'last' : 'middle';
    }
    render() {
        return (h(Host, { key: '642417ca3590042ac0c63be3d6180abac8b5e703', "data-guide": this.guide, class: { 'icon-only': this.compact } }, h("span", { key: 'da4dec59326ad1e7462c49ff5ff13c8616bfc049', class: "guide-wrap", "aria-hidden": "true" }, h("span", { key: '86fa96390d3eff33509c8f4b38b420ac0e5dc933', class: "guide" })), h(NavTreeNode, { key: '9999ee8db1382d86cbd1100e35311fc918fa3a2d', level: "item", text: this.text, secondaryText: this.secondaryText, icon: this.icon, isOpen: this.isOpen && this.navTreeChild, selected: this.selected, highlighted: this.isOpen && !this.navTreeChild, loading: this.loading, disable: this.disable, hasChildren: this.navTreeChild, hasSubpanel: this.hasSubpanel, iconOnly: this.compact, hasHeaderContent: Array.from(this.element.children).some((child) => child.getAttribute('slot') === 'header-content'), href: this.href, target: this.target, dataTest: this.dataTest, onActivate: this.handler, onKeyDown: this.handleKeyDown, onFocus: () => syncTabStops(this.element, this.element), headerRef: (element) => (this.headerEl = element) }, this.navTreeChild && (h("div", { key: 'ed2f4c91bb53d0f01783e3e6d81bdc7719db0a19', class: {
                children: true,
                'children--open': this.isOpen,
                'children--settled': this.isOpen && this.settled,
            }, role: "group", inert: !this.isOpen, onTransitionEnd: (event) => {
                if (event.target === event.currentTarget && event.propertyName === 'grid-template-rows')
                    this.settled = this.isOpen;
            } }, h("div", { key: '5d24030366ff876b2d4c8fd42201d8793440e3fb', class: "children__inner" }, h("slot", { key: 'e89189ab228b0b0d4fe97c8509989cbaf758dd89' })))))));
    }
    static get is() { return "uai-nav-tree-item"; }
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
                    "text": "Kept from bds-nav-tree-item: how the children of this item close each other ('single' closes the siblings)."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "collapse",
                "defaultValue": "'single'"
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
                    "text": "UAI icon name before the text. Use sparingly in items; avoid icons that repeat the text."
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
                    "text": "Text of the item. Use a short label."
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
                    "text": "Supporting text below the text."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "secondary-text",
                "defaultValue": "null"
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
                    "text": "Whether the item is open (its children shown) or, without children, highlighted as in bds-nav-tree-item."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "is-open",
                "defaultValue": "false"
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
                    "text": "Loading state: a spinner in place of the icon, and clicks are ignored."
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
                    "text": "Disabled state: dimmed, not focusable, clicks and keys ignored."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "disable",
                "defaultValue": "false"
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
                    "text": "Marks the item as the current page (aria-current=\"page\", the selected look)."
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
                    "text": "Address of the page: the row is a native link (Ctrl+click opens a tab). Pair with target."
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
                    "text": "Target of the link (with href)."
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
                    "text": "Only the icon shows, with the text in a tooltip. Use with icon, in narrow rails."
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
                    "text": "A \u203A chevron at the end, for an item that opens a subpanel. Avoid it with children."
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
                    "text": "When the item opens or closes (or, without children, is highlighted)."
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
                    "text": "Opens or closes the item.",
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
