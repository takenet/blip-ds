import { Host, h } from "@stencil/core";
import { isTag } from "../../utils/tag-name";
import { NavTreeNode } from "./uai-nav-tree-header";
import { handleTreeKey, prefersReducedMotion, syncTabStops } from "./uai-nav-tree-keyboard";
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
        syncTabStops(this.element);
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
        return (h(Host, { key: 'bc05733bad033516c8c8834c24534173dfa5675c', "data-guide": this.guide, class: { 'icon-only': this.compact } }, h("span", { key: 'ec60f28411f8fe8e413275d0c197dbcc246b9f3f', class: "guide-wrap", "aria-hidden": "true" }, h("span", { key: '7b93a09787edee0ba5d3d540adcea70d52443135', class: "guide" })), h(NavTreeNode, { key: '20a5f0158e3b758af752c1436c941cfa498eea3b', level: "item", text: this.text, secondaryText: this.secondaryText, icon: this.icon, isOpen: this.isOpen && this.navTreeChild, selected: this.selected, highlighted: this.isOpen && !this.navTreeChild, loading: this.loading, disable: this.disable, hasChildren: this.navTreeChild, hasSubpanel: this.hasSubpanel, iconOnly: this.compact, hasHeaderContent: Array.from(this.element.children).some((child) => child.getAttribute('slot') === 'header-content'), href: this.href, target: this.target, dataTest: this.dataTest, onActivate: this.handler, onKeyDown: this.handleKeyDown, onFocus: () => syncTabStops(this.element, this.element), headerRef: (element) => (this.headerEl = element) }, this.navTreeChild && (h("div", { key: '83533d0373a6f6717d1948c698be77759890507b', class: {
                children: true,
                'children--open': this.isOpen,
                'children--settled': this.isOpen && this.settled,
            }, role: "group", inert: !this.isOpen, onTransitionEnd: (event) => {
                if (event.target === event.currentTarget && event.propertyName === 'grid-template-rows')
                    this.settled = this.isOpen;
            } }, h("div", { key: '5bece8b7157db321a9414ddf70ccdbce2c55a372', class: "children__inner" }, h("slot", { key: '036002d8f7316c47f90a044340a284030797e4df' })))))));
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
