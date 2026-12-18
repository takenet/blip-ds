import { r as registerInstance, c as createEvent, t as transformTag, f as forceUpdate, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';

const uaiNavTreeCss = () => `:host{display:block;-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;min-width:0}:host(.icon-only){width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}:host([hidden]){display:none}.node{outline:none}.node:focus-visible .header{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem);outline-offset:calc(-1 * var(--uai-spacing-3xs, 0.125rem))}.node--icon-only{width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}.header{position:relative;display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-sm, 0.75rem);width:100%;padding:var(--uai-spacing-sm, 0.75rem);border-radius:var(--uai-radius-lg, 0.75rem);color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree), sans-serif;text-decoration:none;cursor:pointer;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header{-webkit-transition:none;transition:none}}.header:hover{background-color:var(--uai-action-outline-hover, #f2f3f3)}.header--selected,.header--selected:hover{background-color:var(--uai-action-outline-pressed, #e4e6e7)}.header--item{padding:var(--uai-spacing-xs, 0.5rem) var(--uai-spacing-sm, 0.75rem)}.header--loading{cursor:progress}.header--disable{opacity:var(--uai-opacity-disabled, 0.5);color:var(--uai-content-secondary, #5f676d);cursor:not-allowed}.header--disable .header__icon,.header--disable .header__chevron{color:var(--uai-content-disabled, #848e94)}.header--disable:hover{background-color:transparent}.header--disable.header--selected:hover{background-color:var(--uai-action-outline-pressed, #e4e6e7)}.header--icon-only{-ms-flex-pack:center;justify-content:center;width:auto;padding:var(--uai-spacing-xs, 0.5rem)}.header__icon{--uai-icon-size:var(--uai-sizing-lg, 1.5rem);-ms-flex-negative:0;flex-shrink:0;color:inherit}.header__text{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-3xs, 0.125rem);-ms-flex-pack:center;justify-content:center;min-height:var(--uai-sizing-lg, 1.5rem);min-width:0}.header__title,.header__subtitle{overflow:hidden;color:inherit;text-overflow:ellipsis;white-space:nowrap}.header__subtitle{color:var(--uai-content-secondary, #5f676d)}.header__content{display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center}.header__chevron{color:var(--uai-content-primary, #242729);-webkit-transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.header__chevron{-webkit-transition:none;transition:none}}.header--open .header__chevron{-webkit-transform:rotate(180deg);transform:rotate(180deg)}.header__chevron{--uai-icon-size:var(--uai-sizing-sm, 1rem);-ms-flex-negative:0;flex-shrink:0}.header__spinner{-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-negative:0;flex-shrink:0;width:var(--uai-sizing-lg, 1.5rem);height:var(--uai-sizing-lg, 1.5rem);border:var(--uai-border-width-thick, 2px) solid currentColor;border-right-color:transparent;border-radius:var(--uai-radius-full, 624.9375rem);-webkit-animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite;animation:uai-nav-tree-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite}@media (prefers-reduced-motion: reduce){.header__spinner{-webkit-animation-duration:calc(var(--uai-duration-loop, 800ms) * 4);animation-duration:calc(var(--uai-duration-loop, 800ms) * 4)}}@-webkit-keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-nav-tree-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}.children{display:grid;grid-template-columns:minmax(0, 1fr);grid-template-rows:0fr;opacity:0;-webkit-transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-margin-before var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-margin-before var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), margin-block-start var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:grid-template-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), margin-block-start var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -ms-grid-rows var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-margin-before var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.children{-webkit-transition:none;transition:none}}.children--open{grid-template-rows:1fr;opacity:1}.children--disable{opacity:var(--uai-opacity-disabled, 0.5);pointer-events:none}.children__inner{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;min-height:0;min-width:0;overflow:hidden}.children--settled .children__inner{overflow:visible}:host([data-guide]){display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;-ms-flex-align:stretch;align-items:stretch;-webkit-padding-start:var(--uai-spacing-sm, 0.75rem);padding-inline-start:var(--uai-spacing-sm, 0.75rem)}.guide-wrap{display:-ms-flexbox;display:flex;-ms-flex:none;flex:none;-ms-flex-direction:column;flex-direction:column;-ms-flex-align:center;align-items:center;-webkit-box-sizing:border-box;box-sizing:border-box;width:var(--uai-sizing-lg, 1.5rem)}.guide{-ms-flex:1 1 auto;flex:1 1 auto;-webkit-border-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-inline-start:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}:host([data-guide=single]) .guide-wrap{padding-block:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide=first]) .guide-wrap{-webkit-padding-before:var(--uai-spacing-3xs, 0.125rem);padding-block-start:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide=last]) .guide-wrap{-webkit-padding-after:var(--uai-spacing-3xs, 0.125rem);padding-block-end:var(--uai-spacing-3xs, 0.125rem)}:host([data-guide]) .node{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;min-width:0;padding:var(--uai-spacing-3xs, 0.125rem) 0 var(--uai-spacing-3xs, 0.125rem) var(--uai-spacing-sm, 0.75rem)}.group{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-3xs, 0.125rem)}:host(:not([data-guide])) .children--open{-webkit-margin-before:var(--uai-spacing-3xs, 0.125rem);margin-block-start:var(--uai-spacing-3xs, 0.125rem)}.header__chevron--subpanel{color:var(--uai-content-secondary, #5f676d)}`;

const UaiNavTreeGroup = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.uaiNavTreeGroupCloseAll = createEvent(this, "uaiNavTreeGroupCloseAll");
        this.uaiNavTreeGroupOpenAll = createEvent(this, "uaiNavTreeGroupOpenAll");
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
        this.element.querySelectorAll(`${transformTag("uai-nav-tree")}, ${transformTag("uai-nav-tree-item")}`).forEach((node) => forceUpdate(node));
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
        return (h(Host, { key: 'd4ac8f30c037f313996ea3d7a0eada7f4ae449c0', role: "tree", "aria-label": this.treeLabel }, h("div", { key: '748684589ed1aca2218387cfb21f62550fb7ba63', class: "group" }, h("slot", { key: '0050bfb9960d549a029a7df31c09a4bd61ca4af2' }))));
    }
    get element() { return getElement(this); }
    static get watchers() { return {
        "iconOnly": [{
                "iconOnlyChanged": 0
            }]
    }; }
};
UaiNavTreeGroup.style = uaiNavTreeCss();

export { UaiNavTreeGroup as uai_nav_tree_group };
