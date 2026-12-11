'use strict';

var index = require('./index-JW9Yq-qX.js');
var tagName = require('./tag-name-Iv4NZpK2.js');
var uaiNavTreeKeyboard = require('./uai-nav-tree-keyboard-BKXf9Sb-.js');

const uaiNavTreeCss = () => `:host{display:block;width:100%}:host([hidden]){display:none}.node{outline:none}.node:focus-visible .header{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem);outline-offset:calc(-1 * var(--uai-spacing-3xs, 0.125rem))}.node--icon-only{width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}.header{position:relative;display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-sm, 0.75rem);width:100%;padding:var(--uai-spacing-sm, 0.75rem);border-radius:var(--uai-radius-lg, 0.75rem);color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree), sans-serif;text-decoration:none;cursor:pointer;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header{-webkit-transition:none;transition:none}}.header:hover{background-color:var(--uai-action-outline-hover, #f2f3f3)}.header--selected,.header--selected:hover{background-color:var(--uai-action-outline-pressed, #e4e6e7)}.header--item{padding:var(--uai-spacing-xs, 0.5rem) var(--uai-spacing-sm, 0.75rem)}.header--loading{cursor:progress}.header--disable{opacity:var(--uai-opacity-disabled, 0.5);cursor:not-allowed}.header--disable:hover{background-color:transparent}.header--disable.header--selected:hover{background-color:var(--uai-action-outline-pressed, #e4e6e7)}.header--icon-only{-ms-flex-pack:center;justify-content:center;width:auto;padding:var(--uai-spacing-xs, 0.5rem)}.header__icon{--uai-icon-size:var(--uai-sizing-lg, 1.5rem);-ms-flex-negative:0;flex-shrink:0;color:inherit}.header__text{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;min-width:0}.header__title,.header__subtitle{overflow:hidden;color:inherit;text-overflow:ellipsis;white-space:nowrap}.header__subtitle{color:var(--uai-content-secondary, #5f676d)}.header__content{display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center}.header__chevron{--uai-icon-size:var(--uai-sizing-sm, 1rem);-ms-flex-negative:0;flex-shrink:0;color:var(--uai-content-secondary, #5f676d)}.header__spinner{-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-negative:0;flex-shrink:0;width:var(--uai-sizing-lg, 1.5rem);height:var(--uai-sizing-lg, 1.5rem);border:var(--uai-border-width-thick, 2px) solid currentColor;border-right-color:transparent;border-radius:var(--uai-radius-full, 624.9375rem);-webkit-animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite;animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite}@media (prefers-reduced-motion: reduce){.header__spinner{-webkit-animation-duration:calc(var(--uai-duration-loop, 800ms) * 4);animation-duration:calc(var(--uai-duration-loop, 800ms) * 4)}}@-webkit-keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}.children{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-webkit-margin-start:calc(var(--uai-spacing-sm, 0.75rem) + var(--uai-sizing-lg, 1.5rem) / 2);margin-inline-start:calc(var(--uai-spacing-sm, 0.75rem) + var(--uai-sizing-lg, 1.5rem) / 2);-webkit-padding-start:var(--uai-spacing-sm, 0.75rem);padding-inline-start:var(--uai-spacing-sm, 0.75rem)}.children[hidden]{display:none}.children--disable{opacity:var(--uai-opacity-disabled, 0.5);pointer-events:none}:host([data-guide]){position:relative;padding-block:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide])::before{position:absolute;inset-block:0;inset-inline-start:calc(-1 * var(--uai-spacing-sm, 0.75rem));-webkit-border-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-inline-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);content:"";pointer-events:none}:host([data-guide=first])::before,:host([data-guide=single])::before{inset-block-start:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide=last])::before,:host([data-guide=single])::before{inset-block-end:var(--uai-spacing-3xs, 0.125rem)}`;

const UaiNavTree = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiToogleChange = index.createEvent(this, "uaiToogleChange");
        this.itemsGroup = null;
        this.navTreeChild = false;
        this.numberElement = null;
        /** Kept from bds-nav-tree: how the group closes the others. Use collapse on uai-nav-tree-group; avoid relying on it here. */
        this.collapse = 'single';
        /** Whether the node is open (its children shown). Use to open it from the start; pair with uaiToogleChange. Avoid it on nodes without children. */
        this.isOpen = false;
        /** UAI icon name before the text (solid when open or selected). Use to identify the section; avoid icons that repeat the text. */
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
            if (uaiNavTreeKeyboard.handleTreeKey(event, this.element, this.navTreeChild, this.loading, (open) => (this.isOpen = open))) {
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
        this.uaiToogleChange.emit({ value: value, element: this.element });
        if (value && this.itemsGroup && this.itemsGroup.collapse == 'single') {
            this.itemsGroup.closeAll(this.numberElement);
        }
    }
    componentWillLoad() {
        this.itemsGroup =
            (tagName.isTag(this.element.parentElement, 'uai-nav-tree-group') &&
                this.element.parentElement) ||
                null;
        this.navTreeChild = this.element.querySelector(`${index.transformTag("uai-nav-tree-item")}`) !== null;
    }
    get compact() {
        var _a;
        return this.iconOnly || Boolean((_a = this.itemsGroup) === null || _a === void 0 ? void 0 : _a.iconOnly);
    }
    componentDidRender() {
        uaiNavTreeKeyboard.syncTabStops(this.element);
    }
    render() {
        const open = this.isOpen && this.navTreeChild;
        // Without a uai-nav-tree-group (the legacy use), the root node is the tree itself.
        const standalone = !this.itemsGroup;
        return (index.h(index.Host, { key: '3f66d6bd14b9de3a7a8cd810f746d3c8fffea171', role: standalone ? 'tree' : undefined, "aria-label": standalone ? this.text : undefined }, index.h(uaiNavTreeKeyboard.NavTreeNode, { key: '95cc4257faac73c186db7c9e6c80a8a10743c795', level: "tree", text: this.text, secondaryText: this.secondaryText, icon: this.icon, isOpen: this.isOpen, selected: this.selected, loading: this.loading, disable: this.disable, hasChildren: this.navTreeChild, hasSubpanel: this.hasSubpanel, iconOnly: this.compact, href: this.href, target: this.target, dataTest: this.dataTest, onActivate: this.handler, onKeyDown: this.handleKeyDown, onFocus: () => uaiNavTreeKeyboard.syncTabStops(this.element, this.element), headerRef: (element) => (this.headerEl = element) }, this.navTreeChild && (index.h("div", { key: '23c86676a89a15bfd336c48092eeda6ba5165da3', class: { children: true, 'children--open': open, 'children--disable': this.disable }, role: "group", hidden: !open }, index.h("slot", { key: 'd69d366a4cf381424731e15c35be187d92c41ba5' }))))));
    }
    get element() { return index.getElement(this); }
    static get watchers() { return {
        "isOpen": [{
                "isOpenChanged": 0
            }]
    }; }
};
UaiNavTree.style = uaiNavTreeCss();

exports.uai_nav_tree = UaiNavTree;
