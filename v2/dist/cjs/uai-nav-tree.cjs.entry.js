'use strict';

var index = require('./index-JW9Yq-qX.js');
var tagName = require('./tag-name-Iv4NZpK2.js');
var uaiNavTreeKeyboard = require('./uai-nav-tree-keyboard-G3--1Mu2.js');

const uaiNavTreeCss = () => `:host{display:block;-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;min-width:0}:host(.icon-only){width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}:host([hidden]){display:none}.node{outline:none}.node:focus-visible .header{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem);outline-offset:calc(-1 * var(--uai-spacing-3xs, 0.125rem))}.node--icon-only{width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}.header{position:relative;display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-sm, 0.75rem);width:100%;padding:var(--uai-spacing-sm, 0.75rem);border-radius:var(--uai-radius-lg, 0.75rem);color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree), sans-serif;text-decoration:none;cursor:pointer;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header{-webkit-transition:none;transition:none}}.header:hover{background-color:var(--uai-action-outline-hover, #f2f3f3)}.header--selected,.header--selected:hover{background-color:var(--uai-action-outline-pressed, #e4e6e7)}.header--item{padding:var(--uai-spacing-xs, 0.5rem) var(--uai-spacing-sm, 0.75rem)}.header--loading{cursor:progress}.header--disable{opacity:var(--uai-opacity-disabled, 0.5);color:var(--uai-content-secondary, #5f676d);cursor:not-allowed}.header--disable .header__icon,.header--disable .header__chevron{color:var(--uai-content-disabled, #848e94)}.header--disable:hover{background-color:transparent}.header--disable.header--selected:hover{background-color:var(--uai-action-outline-pressed, #e4e6e7)}.header--icon-only{-ms-flex-pack:center;justify-content:center;width:auto;padding:var(--uai-spacing-xs, 0.5rem)}.header__icon{--uai-icon-size:var(--uai-sizing-lg, 1.5rem);-ms-flex-negative:0;flex-shrink:0;color:inherit}.header__text{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-3xs, 0.125rem);-ms-flex-pack:center;justify-content:center;min-height:var(--uai-sizing-lg, 1.5rem);min-width:0}.header__title,.header__subtitle{overflow:hidden;color:inherit;text-overflow:ellipsis;white-space:nowrap}.header__subtitle{color:var(--uai-content-secondary, #5f676d)}.header__content{display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center}.header__chevron{color:var(--uai-content-primary, #242729);-webkit-transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header__chevron{-webkit-transition:none;transition:none}}.header--open .header__chevron{-webkit-transform:rotate(180deg);transform:rotate(180deg)}.header__chevron{--uai-icon-size:var(--uai-sizing-sm, 1rem);-ms-flex-negative:0;flex-shrink:0}.header__spinner{-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-negative:0;flex-shrink:0;width:var(--uai-sizing-lg, 1.5rem);height:var(--uai-sizing-lg, 1.5rem);border:var(--uai-border-width-thick, 2px) solid currentColor;border-right-color:transparent;border-radius:var(--uai-radius-full, 624.9375rem);-webkit-animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite;animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite}@media (prefers-reduced-motion: reduce){.header__spinner{-webkit-animation-duration:calc(var(--uai-duration-loop, 800ms) * 4);animation-duration:calc(var(--uai-duration-loop, 800ms) * 4)}}@-webkit-keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}.children{display:grid;grid-template-columns:minmax(0, 1fr);grid-template-rows:0fr;opacity:0;-webkit-transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-margin-before var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-margin-before var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), margin-block-start var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), margin-block-start var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -ms-grid-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-margin-before var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.children{-webkit-transition:none;transition:none}}.children--open{grid-template-rows:1fr;opacity:1}.children--disable{opacity:var(--uai-opacity-disabled, 0.5);pointer-events:none}.children__inner{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;min-height:0;min-width:0;overflow:hidden}.children--settled .children__inner{overflow:visible}:host([data-guide]){display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;-ms-flex-align:stretch;align-items:stretch;-webkit-padding-start:var(--uai-spacing-sm, 0.75rem);padding-inline-start:var(--uai-spacing-sm, 0.75rem)}.guide-wrap{display:-ms-flexbox;display:flex;-ms-flex:none;flex:none;-ms-flex-direction:column;flex-direction:column;-ms-flex-align:center;align-items:center;-webkit-box-sizing:border-box;box-sizing:border-box;width:var(--uai-sizing-lg, 1.5rem)}.guide{-ms-flex:1 1 auto;flex:1 1 auto;-webkit-border-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-inline-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}:host([data-guide=single]) .guide-wrap{padding-block:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide=first]) .guide-wrap{-webkit-padding-before:var(--uai-spacing-3xs, 0.125rem);padding-block-start:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide=last]) .guide-wrap{-webkit-padding-after:var(--uai-spacing-3xs, 0.125rem);padding-block-end:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide]) .node{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;min-width:0;padding:var(--uai-spacing-3xs, 0.125rem) 0 var(--uai-spacing-3xs, 0.125rem) var(--uai-spacing-sm, 0.75rem)}.group{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-3xs, 0.125rem)}:host(:not([data-guide])) .children--open{-webkit-margin-before:var(--uai-spacing-3xs, 0.125rem);margin-block-start:var(--uai-spacing-3xs, 0.125rem)}.header__chevron--subpanel{color:var(--uai-content-secondary, #5f676d)}`;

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
        this.settled = Boolean(value) && uaiNavTreeKeyboard.prefersReducedMotion();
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
        // Born open: nothing to animate, nothing clipped (a tooltip inside would be cut).
        this.settled = Boolean(this.isOpen);
    }
    get compact() {
        var _a;
        return this.iconOnly || Boolean((_a = this.itemsGroup) === null || _a === void 0 ? void 0 : _a.iconOnly);
    }
    componentDidRender() {
        uaiNavTreeKeyboard.scheduleTabStops(this.element);
    }
    /**
     * Children or a header-content that arrive later (a section that loads): the node and its items re-render. Created
     * on every connection (a node moved in the DOM, as React reordering a keyed list, comes back watched).
     */
    connectedCallback() {
        if (this.observer)
            return;
        this.observer = uaiNavTreeKeyboard.watchChildren(this.element, () => {
            this.navTreeChild = this.element.querySelector(`${index.transformTag("uai-nav-tree-item")}`) !== null;
            index.forceUpdate(this.element);
            // The items' guide line depends on their siblings (single, first, middle, last).
            Array.from(this.element.children).forEach((child) => {
                if (tagName.isTag(child, 'uai-nav-tree-item'))
                    index.forceUpdate(child);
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
        return (index.h(index.Host, { key: 'd3b6c4d9bde2324fa53504e8c87f05f07a2c2829', role: standalone ? 'tree' : undefined, "aria-label": standalone ? this.text : undefined, class: { 'icon-only': this.compact } }, index.h(uaiNavTreeKeyboard.NavTreeNode, { key: 'b43315135ecfcee80233ebb972cf403af1a9db78', level: "tree", text: this.text, secondaryText: this.secondaryText, icon: this.icon, isOpen: this.isOpen, selected: this.selected, loading: this.loading, disable: this.disable, hasChildren: this.navTreeChild, hasSubpanel: this.hasSubpanel, iconOnly: this.compact, hasHeaderContent: Array.from(this.element.children).some((child) => child.getAttribute('slot') === 'header-content'), href: this.href, target: this.target, dataTest: this.dataTest, onActivate: this.handler, onKeyDown: this.handleKeyDown, onFocus: () => uaiNavTreeKeyboard.syncTabStops(this.element, this.element), headerRef: (element) => (this.headerEl = element) }, this.navTreeChild && (index.h("div", { key: '5d07751ec5dfb3f29ce1a07cd4af37bb3a0084d5', class: {
                children: true,
                'children--open': open,
                'children--settled': open && this.settled,
                'children--disable': this.disable,
            }, role: "group", inert: !open, onTransitionEnd: (event) => {
                if (event.target === event.currentTarget && event.propertyName === 'grid-template-rows')
                    this.settled = open;
            } }, index.h("div", { key: 'b356eda0c91aadbef112a72d85f23e95fb604d1a', class: "children__inner" }, index.h("slot", { key: '42c81414440ee16af8ac6dab0660e665dc180393' })))))));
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
