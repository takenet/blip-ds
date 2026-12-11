'use strict';

var index = require('./index-JW9Yq-qX.js');
var tagName = require('./tag-name-Iv4NZpK2.js');
var uaiNavTreeKeyboard = require('./uai-nav-tree-keyboard-UR62xxM6.js');

const uaiNavTreeCss = () => `:host{display:block;width:100%}:host([hidden]){display:none}.header{position:relative;display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-xs, 0.5rem);width:100%;padding:var(--uai-spacing-xs, 0.5rem) var(--uai-spacing-sm, 0.75rem);border-radius:var(--uai-radius-md, 0.5rem);color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree), sans-serif;text-decoration:none;cursor:pointer;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header{-webkit-transition:none;transition:none}}.header:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem);outline-offset:calc(-1 * var(--uai-spacing-3xs, 0.125rem))}.header:hover{background-color:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08))}.header:active{background-color:var(--uai-overlay-pressed, rgba(0, 0, 0, 0.16))}.header--open,.header--selected{background-color:var(--uai-surface-contrast, #e4e6e7)}.header--loading{cursor:progress}.header--disable{opacity:var(--uai-opacity-disabled, 0.5);cursor:not-allowed}.header--disable:hover,.header--disable:active{background-color:transparent}.header--disable.header--open:hover,.header--disable.header--open:active,.header--disable.header--selected:hover,.header--disable.header--selected:active{background-color:var(--uai-surface-contrast, #e4e6e7)}.header--icon-only{-ms-flex-pack:center;justify-content:center;width:auto;padding:var(--uai-spacing-xs, 0.5rem)}.header__icon{--uai-icon-size:var(--uai-sizing-lg, 1.5rem);-ms-flex-negative:0;flex-shrink:0;color:inherit}.header__text{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;min-width:0}.header__title,.header__subtitle{overflow:hidden;color:inherit;text-overflow:ellipsis;white-space:nowrap}.header__subtitle{color:var(--uai-content-secondary, #5f676d)}.header__content{display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center}.header__chevron{--uai-icon-size:var(--uai-sizing-lg, 1.5rem);-ms-flex-negative:0;flex-shrink:0;color:var(--uai-content-secondary, #5f676d)}.header__spinner{-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-negative:0;flex-shrink:0;width:var(--uai-sizing-lg, 1.5rem);height:var(--uai-sizing-lg, 1.5rem);border:var(--uai-border-width-thick, 2px) solid currentColor;border-right-color:transparent;border-radius:var(--uai-radius-full, 624.9375rem);-webkit-animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite;animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite}@media (prefers-reduced-motion: reduce){.header__spinner{-webkit-animation-duration:calc(var(--uai-duration-loop, 800ms) * 4);animation-duration:calc(var(--uai-duration-loop, 800ms) * 4)}}@-webkit-keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}.children{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-3xs, 0.125rem);-webkit-margin-start:calc(var(--uai-spacing-sm, 0.75rem) + var(--uai-sizing-lg, 1.5rem) / 2);margin-inline-start:calc(var(--uai-spacing-sm, 0.75rem) + var(--uai-sizing-lg, 1.5rem) / 2);-webkit-padding-start:calc(var(--uai-spacing-sm, 0.75rem) + var(--uai-sizing-lg, 1.5rem) / 2 - var(--uai-spacing-3xs, 0.125rem));padding-inline-start:calc(var(--uai-spacing-sm, 0.75rem) + var(--uai-sizing-lg, 1.5rem) / 2 - var(--uai-spacing-3xs, 0.125rem));-webkit-border-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-inline-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}.children[hidden]{display:none}.children--disable{opacity:var(--uai-opacity-disabled, 0.5);pointer-events:none}`;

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
            if (this.disable)
                return;
            if (event.key === 'Enter' || event.key === ' ') {
                if (this.href && event.key === 'Enter')
                    return;
                event.preventDefault();
                this.handler();
                return;
            }
            if (uaiNavTreeKeyboard.handleTreeKey(event, this.element, this.navTreeChild, (open) => (this.isOpen = open))) {
                event.preventDefault();
            }
        };
    }
    /** Opens or closes the item. */
    async toggle() {
        this.isOpen = !this.isOpen;
    }
    isOpenChanged(value) {
        this.uaiToogleChange.emit({ value: value, element: this.element });
    }
    componentWillLoad() {
        this.navTreeParent =
            (tagName.isTag(this.element.parentElement, 'uai-nav-tree') && this.element.parentElement) ||
                (tagName.isTag(this.element.parentElement, 'uai-nav-tree-item') &&
                    this.element.parentElement) ||
                null;
        this.navTreeChild = this.element.querySelector(`${index.transformTag("uai-nav-tree-item")}`) !== null;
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
    render() {
        return (index.h(index.Host, { key: '4871b25221533ae3144a3dac0b9d610ee9387dd7' }, index.h(uaiNavTreeKeyboard.NavTreeHeader, { key: '19915427633550e39f35d6e6e5e1c3ad90bf2e29', level: "item", text: this.text, secondaryText: this.secondaryText, icon: this.icon, isOpen: this.isOpen && this.navTreeChild, selected: this.selected || (this.isOpen && !this.navTreeChild), loading: this.loading, disable: this.disable, hasChildren: this.navTreeChild, hasSubpanel: this.hasSubpanel, iconOnly: this.compact, href: this.href, target: this.target, dataTest: this.dataTest, onActivate: this.handler, onKeyDown: this.handleKeyDown }), this.navTreeChild && (index.h("div", { key: '06e3914ca49b6d0ab516eb0238f1cb4632587916', class: { children: true, 'children--open': this.isOpen }, role: "group", hidden: !this.isOpen }, index.h("slot", { key: 'ff455c610ba7fa6abc60ab4e08dfab5a2c45e764' })))));
    }
    static get delegatesFocus() { return true; }
    get element() { return index.getElement(this); }
    static get watchers() { return {
        "isOpen": [{
                "isOpenChanged": 0
            }]
    }; }
};
UaiNavTreeItem.style = uaiNavTreeCss();

exports.uai_nav_tree_item = UaiNavTreeItem;
