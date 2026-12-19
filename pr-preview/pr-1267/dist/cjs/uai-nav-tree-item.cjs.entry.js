'use strict';

var index = require('./index-JW9Yq-qX.js');
var tagName = require('./tag-name-Iv4NZpK2.js');
var uaiNavTreeKeyboard = require('./uai-nav-tree-keyboard-G3--1Mu2.js');

const uaiNavTreeCss = () => `:host{display:block;-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;min-width:0}:host(.icon-only){width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}:host([hidden]){display:none}.node{outline:none}.node:focus-visible .header{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem);outline-offset:calc(-1 * var(--uai-spacing-3xs, 0.125rem))}.node--icon-only{width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}.header{position:relative;display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-sm, 0.75rem);width:100%;padding:var(--uai-spacing-sm, 0.75rem);border-radius:var(--uai-radius-lg, 0.75rem);color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree), sans-serif;text-decoration:none;cursor:pointer;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header{-webkit-transition:none;transition:none}}.header:hover{background-color:var(--uai-action-outline-hover, #f2f3f3)}.header--selected,.header--selected:hover{background-color:var(--uai-action-outline-pressed, #e4e6e7)}.header--item{padding:var(--uai-spacing-xs, 0.5rem) var(--uai-spacing-sm, 0.75rem)}.header--loading{cursor:progress}.header--disable{opacity:var(--uai-opacity-disabled, 0.5);color:var(--uai-content-secondary, #5f676d);cursor:not-allowed}.header--disable .header__icon,.header--disable .header__chevron{color:var(--uai-content-disabled, #848e94)}.header--disable:hover{background-color:transparent}.header--disable.header--selected:hover{background-color:var(--uai-action-outline-pressed, #e4e6e7)}.header--icon-only{-ms-flex-pack:center;justify-content:center;width:auto;padding:var(--uai-spacing-xs, 0.5rem)}.header__icon{--uai-icon-size:var(--uai-sizing-lg, 1.5rem);-ms-flex-negative:0;flex-shrink:0;color:inherit}.header__text{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-3xs, 0.125rem);-ms-flex-pack:center;justify-content:center;min-height:var(--uai-sizing-lg, 1.5rem);min-width:0}.header__title,.header__subtitle{overflow:hidden;color:inherit;text-overflow:ellipsis;white-space:nowrap}.header__subtitle{color:var(--uai-content-secondary, #5f676d)}.header__content{display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center}.header__chevron{color:var(--uai-content-primary, #242729);-webkit-transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header__chevron{-webkit-transition:none;transition:none}}.header--open .header__chevron{-webkit-transform:rotate(180deg);transform:rotate(180deg)}.header__chevron{--uai-icon-size:var(--uai-sizing-sm, 1rem);-ms-flex-negative:0;flex-shrink:0}.header__spinner{-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-negative:0;flex-shrink:0;width:var(--uai-sizing-lg, 1.5rem);height:var(--uai-sizing-lg, 1.5rem);border:var(--uai-border-width-thick, 2px) solid currentColor;border-right-color:transparent;border-radius:var(--uai-radius-full, 624.9375rem);-webkit-animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite;animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite}@media (prefers-reduced-motion: reduce){.header__spinner{-webkit-animation-duration:calc(var(--uai-duration-loop, 800ms) * 4);animation-duration:calc(var(--uai-duration-loop, 800ms) * 4)}}@-webkit-keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}.children{display:grid;grid-template-columns:minmax(0, 1fr);grid-template-rows:0fr;opacity:0;-webkit-transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-margin-before var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-margin-before var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), margin-block-start var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), margin-block-start var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -ms-grid-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-margin-before var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.children{-webkit-transition:none;transition:none}}.children--open{grid-template-rows:1fr;opacity:1}.children--disable{opacity:var(--uai-opacity-disabled, 0.5);pointer-events:none}.children__inner{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;min-height:0;min-width:0;overflow:hidden}.children--settled .children__inner{overflow:visible}:host([data-guide]){display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;-ms-flex-align:stretch;align-items:stretch;-webkit-padding-start:var(--uai-spacing-sm, 0.75rem);padding-inline-start:var(--uai-spacing-sm, 0.75rem)}.guide-wrap{display:-ms-flexbox;display:flex;-ms-flex:none;flex:none;-ms-flex-direction:column;flex-direction:column;-ms-flex-align:center;align-items:center;-webkit-box-sizing:border-box;box-sizing:border-box;width:var(--uai-sizing-lg, 1.5rem)}.guide{-ms-flex:1 1 auto;flex:1 1 auto;-webkit-border-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-inline-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}:host([data-guide=single]) .guide-wrap{padding-block:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide=first]) .guide-wrap{-webkit-padding-before:var(--uai-spacing-3xs, 0.125rem);padding-block-start:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide=last]) .guide-wrap{-webkit-padding-after:var(--uai-spacing-3xs, 0.125rem);padding-block-end:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide]) .node{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;min-width:0;padding:var(--uai-spacing-3xs, 0.125rem) 0 var(--uai-spacing-3xs, 0.125rem) var(--uai-spacing-sm, 0.75rem)}.group{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-3xs, 0.125rem)}:host(:not([data-guide])) .children--open{-webkit-margin-before:var(--uai-spacing-3xs, 0.125rem);margin-block-start:var(--uai-spacing-3xs, 0.125rem)}.header__chevron--subpanel{color:var(--uai-content-secondary, #5f676d)}`;

const UaiNavTreeItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiToogleChange = index.createEvent(this, "uaiToogleChange");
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
            if (uaiNavTreeKeyboard.handleTreeKey(event, this.element, this.navTreeChild, this.loading, (open) => (this.isOpen = open))) {
                event.preventDefault();
            }
        };
    }
    /** Opens or closes the item. */
    async toggle() {
        this.isOpen = !this.isOpen;
    }
    isOpenChanged(value) {
        this.settled = Boolean(value) && uaiNavTreeKeyboard.prefersReducedMotion();
        this.uaiToogleChange.emit({ value: value, element: this.element });
    }
    componentWillLoad() {
        this.navTreeParent =
            (tagName.isTag(this.element.parentElement, 'uai-nav-tree') && this.element.parentElement) ||
                (tagName.isTag(this.element.parentElement, 'uai-nav-tree-item') &&
                    this.element.parentElement) ||
                null;
        this.navTreeChild = this.element.querySelector(`${index.transformTag("uai-nav-tree-item")}`) !== null;
        // Born open: nothing to animate, nothing clipped (a tooltip inside would be cut).
        this.settled = Boolean(this.isOpen);
    }
    componentWillRender() {
        if (this.navTreeParent) {
            this.itensElement = this.navTreeParent.querySelectorAll(`${index.transformTag("uai-nav-tree-item")}`);
        }
    }
    get compact() {
        var _a;
        return this.iconOnly || Boolean((_a = this.element.closest(`${index.transformTag("uai-nav-tree-group")}`)) === null || _a === void 0 ? void 0 : _a.iconOnly);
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
    /** Where the item is among its sibling items (single, first, middle or last): the piece of guide line it draws. */
    get guide() {
        var _a, _b;
        const siblings = Array.from((_b = (_a = this.element.parentElement) === null || _a === void 0 ? void 0 : _a.children) !== null && _b !== void 0 ? _b : []).filter((child) => tagName.isTag(child, 'uai-nav-tree-item'));
        const index = siblings.indexOf(this.element);
        if (siblings.length <= 1)
            return 'single';
        if (index === 0)
            return 'first';
        return index === siblings.length - 1 ? 'last' : 'middle';
    }
    render() {
        return (index.h(index.Host, { key: '9f7f1d09d3123df347e702fcf73ad4408ef45379', "data-guide": this.guide, class: { 'icon-only': this.compact } }, index.h("span", { key: '23ce7c249c6249c8ec21ccc29a008ab1c157dfb4', class: "guide-wrap", "aria-hidden": "true" }, index.h("span", { key: '287d32af8ba8fced84b94ec5a067dd122164b1b5', class: "guide" })), index.h(uaiNavTreeKeyboard.NavTreeNode, { key: 'b2aaae0f9924cf855bc0320fb73a57be6e455f6e', level: "item", text: this.text, secondaryText: this.secondaryText, icon: this.icon, isOpen: this.isOpen && this.navTreeChild, selected: this.selected, highlighted: this.isOpen && !this.navTreeChild, loading: this.loading, disable: this.disable, hasChildren: this.navTreeChild, hasSubpanel: this.hasSubpanel, iconOnly: this.compact, hasHeaderContent: Array.from(this.element.children).some((child) => child.getAttribute('slot') === 'header-content'), href: this.href, target: this.target, dataTest: this.dataTest, onActivate: this.handler, onKeyDown: this.handleKeyDown, onFocus: () => uaiNavTreeKeyboard.syncTabStops(this.element, this.element), headerRef: (element) => (this.headerEl = element) }, this.navTreeChild && (index.h("div", { key: 'd19063d568876caa9225082b37b7e9e5c9e169a4', class: {
                children: true,
                'children--open': this.isOpen,
                'children--settled': this.isOpen && this.settled,
            }, role: "group", inert: !this.isOpen, onTransitionEnd: (event) => {
                if (event.target === event.currentTarget && event.propertyName === 'grid-template-rows')
                    this.settled = this.isOpen;
            } }, index.h("div", { key: 'dd1af1849bb19227b37be7cc257969e6695e6080', class: "children__inner" }, index.h("slot", { key: '3392f494b8f67765e5439a17d49bc2187fc138dc' })))))));
    }
    get element() { return index.getElement(this); }
    static get watchers() { return {
        "isOpen": [{
                "isOpenChanged": 0
            }]
    }; }
};
UaiNavTreeItem.style = uaiNavTreeCss();

exports.uai_nav_tree_item = UaiNavTreeItem;
