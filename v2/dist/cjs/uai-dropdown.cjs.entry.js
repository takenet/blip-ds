'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-sR0KZkQo.js');
var uaiOverlay = require('./uai-overlay-BrJPYq2J.js');
var tagName = require('./tag-name-Iv4NZpK2.js');

const uaiDropdownCss = () => `:host{display:inline-block}.dropdown__activator{display:-ms-inline-flexbox;display:inline-flex}.dropdown__panel{--uai-overlay-gap:var(--uai-spacing-2xs, 0.25rem);--uai-overlay-margin:var(--uai-spacing-xs, 0.5rem);position:fixed;inset:auto;-webkit-box-sizing:border-box;box-sizing:border-box;margin:0;padding:0;border:0;overflow:auto;background:transparent;color:inherit;opacity:0;-webkit-transition:opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), display var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete, overlay var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete;transition:opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), display var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete, overlay var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete}.dropdown__panel:not(.uai-overlay--open){display:none}.dropdown__panel.uai-overlay--open{opacity:1}@starting-style{.dropdown__panel.uai-overlay--open{opacity:0}}@media (prefers-reduced-motion: reduce){.dropdown__panel{-webkit-transition:none;transition:none}}.dropdown__panel{--dropdown-default-width:calc(     var(--uai-width-panel, 18rem) + var(--uai-sizing-3xl, 3rem)   );-ms-flex-direction:column;flex-direction:column;width:var(--dropdown-width, var(--dropdown-default-width));overflow:hidden;border:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-radius:var(--uai-radius-xl, 1rem);background:var(--uai-surface-paper, #ffffff);color:var(--uai-content-primary, #242729);-webkit-box-shadow:var(--uai-elevation-2, 0px 6px 16px -4px rgba(0, 0, 0, 0.16));box-shadow:var(--uai-elevation-2, 0px 6px 16px -4px rgba(0, 0, 0, 0.16))}.dropdown__panel.uai-overlay--open{display:-ms-flexbox;display:flex}.dropdown__panel:focus{outline:none}.dropdown__header,.dropdown__footer{display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0;padding:var(--uai-spacing-md, 1rem)}.dropdown__header--empty,.dropdown__footer--empty{display:none}.dropdown__header{-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-md, 1rem);border-bottom:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}.dropdown__body{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-xs, 0.5rem);min-height:0;overflow-y:auto;padding:var(--uai-spacing-md, 1rem)}.dropdown__footer{-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-xs, 0.5rem);border-top:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}`;

// `left` aligns the panel to the start of the activator and `right` to its end, as in bds-dropdown.
// The `*-center` values of bds-dropdown keep their side and let the alignment follow the room available.
const PLACEMENTS = {
    auto: {},
    'top-left': { side: 'top', align: 'start' },
    'top-right': { side: 'top', align: 'end' },
    'bottom-left': { side: 'bottom', align: 'start' },
    'bottom-right': { side: 'bottom', align: 'end' },
    'top-center': { side: 'top' },
    'bottom-center': { side: 'bottom' },
};
const UaiDropdown = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiToggle = index.createEvent(this, "uaiToggle");
        /** Opens or closes the panel. Use for declarative control; pair with uaiToggle. Avoid toggling it on every render. */
        this.open = false;
        /**
         * Where the panel opens: 'auto' picks the side and alignment with the room available; the others fix the side
         * (top or bottom) and the alignment with the activator (left aligns to its start, right to its end). The panel
         * still flips or moves when it would leave the screen. 'top-center' and 'bottom-center' come from bds-dropdown: they
         * fix the side and leave the alignment automatic. Use 'auto' unless the layout needs a fixed side.
         */
        this.position = 'auto';
        /**
         * How the activator opens the panel. Only 'click' is supported; 'hover' is kept for compatibility and behaves as
         * 'click'.
         * @deprecated The panel opens on click only.
         */
        this.activeMode = 'click';
        /** Test selector on the panel. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dataTest = null;
        /** Whether something is slotted into `header` and `footer`. The wrappers stay hidden while empty. */
        this.hasHeader = false;
        this.hasFooter = false;
        this.warnLegacySlots = () => {
            if (this.hasSlotted('dropdown-activator')) {
                deprecation.warnDeprecated('uai-dropdown', 'slot="dropdown-activator"', 'Use slot="activator".');
            }
            if (this.hasSlotted('dropdown-content')) {
                deprecation.warnDeprecated('uai-dropdown', 'slot="dropdown-content"', 'Put the panel content in the default slot.');
            }
        };
        // An activator slotted after the first render announces the popup right away, not only after the next render.
        this.onActivatorSlotChange = () => {
            this.warnLegacySlots();
            this.syncActivatorAria();
        };
        this.onOverlayClose = (reason) => {
            if (this.open)
                this.open = false;
            if (reason === 'escape')
                this.focusActivator();
        };
        // Tabbing out of the dropdown (to anything that is not the activator or the panel) closes it.
        this.onFocusout = (event) => {
            const next = event.relatedTarget;
            if (this.open && next && !this.el.contains(next))
                this.open = false;
        };
        this.onSlotChange = (name) => (event) => {
            const slot = event.target;
            const filled = typeof slot.assignedElements === 'function' ? slot.assignedElements().length > 0 : this.hasSlotted(name);
            if (name === 'header')
                this.hasHeader = filled;
            else
                this.hasFooter = filled;
        };
    }
    /** Opens the panel when closed and closes it when open. Use for imperative control; pair with uaiToggle. */
    async toggle() {
        this.open = !this.open;
    }
    /** Opens the panel. Use when opening from code, for example after an async load. */
    async setOpen() {
        this.open = true;
    }
    /** Closes the panel. Use to close it from an action inside the panel, such as Save. */
    async setClose() {
        this.open = false;
    }
    openChanged(open) {
        this.uaiToggle.emit({ value: open });
    }
    positionChanged() {
        var _a;
        (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.setPlacement(this.placement());
    }
    componentWillLoad() {
        if (this.activeMode === 'hover') {
            deprecation.warnDeprecated('uai-dropdown', 'activeMode', 'The panel opens on click; hover is not supported.');
        }
        this.warnLegacySlots();
        this.hasHeader = this.hasSlotted('header');
        this.hasFooter = this.hasSlotted('footer');
    }
    componentDidLoad() {
        this.createOverlay();
        // The first render happens before the overlay exists, so a dropdown that starts open is opened here, without
        // taking the focus away from the page.
        this.syncOverlay(false);
    }
    // Moving the element in the DOM (a keyed list in React, for example) disconnects and reconnects it: the overlay is
    // destroyed on disconnect, so it is created again here.
    connectedCallback() {
        if (this.overlay || !this.activatorEl || !this.panelEl)
            return;
        this.createOverlay();
        this.syncOverlay(false);
    }
    componentDidRender() {
        this.syncOverlay();
        this.syncActivatorAria();
        if (!this.accessibleName()) {
            deprecation.warnOnce('uai-dropdown', 'accessible-name', 'The panel has no accessible name. Set label or slot a heading into the header.');
        }
    }
    disconnectedCallback() {
        var _a;
        (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.destroy();
        this.overlay = undefined;
    }
    createOverlay() {
        if (!this.activatorEl || !this.panelEl)
            return;
        this.overlay = new uaiOverlay.UaiOverlay(Object.assign({ trigger: this.activatorEl, panel: this.panelEl, onClose: this.onOverlayClose }, this.placement()));
    }
    placement() {
        const placement = PLACEMENTS[this.position];
        if (placement)
            return placement;
        deprecation.warnLegacyValue('uai-dropdown', 'position', this.position, 'auto');
        return {};
    }
    hasSlotted(name) {
        return Array.from(this.el.children).some((child) => child.getAttribute('slot') === name);
    }
    // A heading slotted into the header names the panel when there is no label. aria-labelledby cannot point from the
    // Shadow DOM to an element in the page, so the heading text is used as the aria-label.
    accessibleName() {
        var _a;
        if (this.label)
            return this.label;
        const heading = Array.from(this.el.children).find((child) => child.getAttribute('slot') === 'header' &&
            (/^H[1-6]$/.test(child.tagName) ||
                child.getAttribute('role') === 'heading' ||
                (tagName.isTag(child, 'uai-typo') && /^h[1-6]$/.test(child.getAttribute('tag') || ''))));
        const text = (_a = heading === null || heading === void 0 ? void 0 : heading.textContent) === null || _a === void 0 ? void 0 : _a.trim();
        return text || undefined;
    }
    // The legacy `dropdown-activator` slot of bds-dropdown takes a wrapper whose first child is the activator; an element
    // that takes the focus itself (a button, a uai-button) is used as is.
    activator() {
        const children = Array.from(this.el.children);
        const current = children.find((child) => child.getAttribute('slot') === 'activator');
        if (current)
            return current;
        const legacy = children.find((child) => child.getAttribute('slot') === 'dropdown-activator');
        if (!legacy)
            return undefined;
        const wrapper = /^(DIV|SPAN)$/.test(legacy.tagName) && !legacy.hasAttribute('tabindex');
        return wrapper && legacy.firstElementChild ? legacy.firstElementChild : legacy;
    }
    // Opens and closes the floating panel to match `open`. Closing from the outside (Escape, a click elsewhere, the
    // activator leaving the screen) comes back through onOverlayClose.
    // `focus` moves the focus into the panel so Tab starts inside it; it is off when the dropdown starts open.
    syncOverlay(focus = true) {
        var _a;
        const overlay = this.overlay;
        if (!overlay)
            return;
        if (this.open && !overlay.isOpen) {
            overlay.open();
            if (focus)
                (_a = this.panelEl) === null || _a === void 0 ? void 0 : _a.focus({ preventScroll: true });
        }
        else if (!this.open && overlay.isOpen) {
            overlay.close('api');
        }
        if (this.open)
            overlay.update();
    }
    syncActivatorAria() {
        const activator = this.activator();
        if (!activator)
            return;
        activator.setAttribute('aria-haspopup', 'dialog');
        activator.setAttribute('aria-expanded', this.open ? 'true' : 'false');
    }
    // A uai-button keeps its native button in the Shadow DOM and exposes setFocus(); other activators take the focus
    // themselves.
    focusActivator() {
        const activator = this.activator();
        if (!activator)
            return;
        if (typeof activator.setFocus === 'function')
            void activator.setFocus();
        else
            activator.focus({ preventScroll: true });
    }
    render() {
        const width = Number(this.width);
        const panelWidth = this.width != null && Number.isFinite(width) && width > 0 ? width : undefined;
        return (index.h(index.Host, { key: '7338ea4cbe7450e5e4cf36cbda5c0b136b77f195', onFocusout: this.onFocusout }, index.h("div", { key: '1d0f05a28ac0d59f8f7ae4e949a472fd585e9e78', class: "dropdown__activator", ref: (el) => (this.activatorEl = el), onClick: () => this.toggle() }, index.h("slot", { key: '0e48739bd21719cd840d49d0bd5407d708cb5e9f', name: "activator", onSlotchange: this.onActivatorSlotChange }), index.h("slot", { key: '038c6717d952cff9daa8031e752e1b20ddde6d71', name: "dropdown-activator", onSlotchange: this.onActivatorSlotChange })), index.h("div", { key: '2bc556d726da786b6e0013fa581655c82f0456e9', class: "dropdown__panel", part: "panel", role: "dialog", tabindex: "-1", "aria-label": this.accessibleName(), "data-test": this.dataTest, style: panelWidth ? { '--dropdown-width': `${panelWidth}rem` } : undefined, ref: (el) => (this.panelEl = el) }, index.h("div", { key: 'ea8dab092ef6314eba1612bc9098e9af0fb5a094', class: { dropdown__header: true, 'dropdown__header--empty': !this.hasHeader }, part: "header" }, index.h("slot", { key: '6f7974e77bb38d1e07fac3c19d9861ff4bc38fd1', name: "header", onSlotchange: this.onSlotChange('header') })), index.h("div", { key: '60e5488fe2328a109b1e5905abca6c4dda3d5c35', class: "dropdown__body", part: "body" }, index.h("slot", { key: '219326866058607d544096aaba10861971590f89' }), index.h("slot", { key: 'b1ef369a5c7f8673ccba2435eee8028ef75b443f', name: "dropdown-content", onSlotchange: this.warnLegacySlots })), index.h("div", { key: 'd3367b46e57d27aa504fa84d3932abbb7e27d3d8', class: { dropdown__footer: true, 'dropdown__footer--empty': !this.hasFooter }, part: "footer" }, index.h("slot", { key: '80169e9b5ad47b552211b87a2c40a9b64435ccbc', name: "footer", onSlotchange: this.onSlotChange('footer') })))));
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "open": [{
                "openChanged": 0
            }],
        "position": [{
                "positionChanged": 0
            }]
    }; }
};
UaiDropdown.style = uaiDropdownCss();

exports.uai_dropdown = UaiDropdown;
