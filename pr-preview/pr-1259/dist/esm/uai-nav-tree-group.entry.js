import { r as registerInstance, c as createEvent, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';

const uaiNavTreeCss = () => `:host{display:block;width:100%}:host([hidden]){display:none}.header{position:relative;display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);width:100%;min-height:var(--uai-sizing-2xl, 2.5rem);padding:var(--uai-spacing-2xs, 0.25rem) var(--uai-spacing-sm, 0.75rem);border-radius:var(--uai-radius-md, 0.5rem);color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree), sans-serif;text-decoration:none;cursor:pointer;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header{-webkit-transition:none;transition:none}}.header:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}.header:hover{background-color:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08))}.header:active{background-color:var(--uai-overlay-pressed, rgba(0, 0, 0, 0.16))}.header--selected{background-color:var(--uai-surface-muted, #f2f3f3);color:var(--uai-content-primary, #242729)}.header--loading{cursor:progress}.header--disable{color:var(--uai-content-disabled, #848e94);cursor:not-allowed}.header--disable:hover,.header--disable:active{background-color:transparent}.header--icon-only{-ms-flex-pack:center;justify-content:center;width:var(--uai-sizing-2xl, 2.5rem);padding:0}.header__icon{--uai-icon-size:var(--uai-sizing-md, 1.25rem);-ms-flex-negative:0;flex-shrink:0;color:inherit}.header__text{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;min-width:0}.header__title,.header__subtitle{overflow:hidden;color:inherit;text-overflow:ellipsis;white-space:nowrap}.header__subtitle{color:var(--uai-content-secondary, #5f676d)}.header__content{display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center}.header__chevron{--uai-icon-size:var(--uai-sizing-md, 1.25rem);-ms-flex-negative:0;flex-shrink:0;color:var(--uai-content-secondary, #5f676d)}.header__spinner{-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-negative:0;flex-shrink:0;width:var(--uai-sizing-md, 1.25rem);height:var(--uai-sizing-md, 1.25rem);border:var(--uai-border-width-thick, 2px) solid currentColor;border-right-color:transparent;border-radius:var(--uai-radius-full, 624.9375rem);-webkit-animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite;animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite}@media (prefers-reduced-motion: reduce){.header__spinner{-webkit-animation-duration:calc(var(--uai-duration-loop, 800ms) * 4);animation-duration:calc(var(--uai-duration-loop, 800ms) * 4)}}@-webkit-keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}.children{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-3xs, 0.125rem);-webkit-margin-start:calc(var(--uai-spacing-sm, 0.75rem) + var(--uai-sizing-md, 1.25rem) / 2);margin-inline-start:calc(var(--uai-spacing-sm, 0.75rem) + var(--uai-sizing-md, 1.25rem) / 2);-webkit-padding-start:calc(var(--uai-spacing-sm, 0.75rem) + var(--uai-sizing-md, 1.25rem) / 2 - var(--uai-spacing-3xs, 0.125rem));padding-inline-start:calc(var(--uai-spacing-sm, 0.75rem) + var(--uai-sizing-md, 1.25rem) / 2 - var(--uai-spacing-3xs, 0.125rem));-webkit-border-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-inline-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}.children[hidden]{display:none}.children--disable{pointer-events:none}`;

const UaiNavTreeGroup = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.uaiNavTreeGroupCloseAll = createEvent(this, "uaiNavTreeGroupCloseAll");
        this.uaiNavTreeGroupOpenAll = createEvent(this, "uaiNavTreeGroupOpenAll");
        this.itemsElement = null;
        /** Interaction of the nodes: 'single' closes the others when one opens, 'multiple' keeps several open. */
        this.collapse = 'single';
        /** Only the icons show (40×40 each), with the text in tooltips. Use in narrow rails; the app decides when. */
        this.iconOnly = false;
        /** Accessible name of the tree. Use the name of the navigation ("Menu da solução"). */
        this.treeLabel = null;
    }
    componentWillRender() {
        this.itemsElement = this.element.getElementsByTagName('uai-nav-tree');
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
        return (h(Host, { key: 'fdb4904c1ec4731a294fce26d555ed523ab8b5e2', role: "tree", "aria-label": this.treeLabel }, h("slot", { key: 'f6ae2e65a0345cf29b1ff369c5feb27789a81976' })));
    }
    get element() { return getElement(this); }
};
UaiNavTreeGroup.style = uaiNavTreeCss();

export { UaiNavTreeGroup as uai_nav_tree_group };
