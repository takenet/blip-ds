'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiActionBarCss = () => `:host{position:relative;display:block;width:100%}.action-bar{-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-md, 1rem);width:100%;max-width:var(--uai-width-content, 69.5rem);font-family:var(--uai-font-family-sans, Figtree), sans-serif;font-size:var(--uai-body-base-font-size, 0.875rem);line-height:var(--uai-body-base-line-height, 1.375rem);-webkit-transition:-webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:-webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.action-bar{-webkit-transition:none;transition:none}}.action-bar--floating{position:fixed;bottom:var(--uai-spacing-md, 1rem);z-index:var(--uai-layer-navigation-overlay, 300);padding:var(--uai-spacing-lg, 1.5rem);border:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-radius:var(--uai-radius-xl, 1rem);background-color:var(--uai-surface-paper, #ffffff);-webkit-box-shadow:var(--uai-elevation-dialog, 0px 32px 32px -20px rgba(0, 0, 0, 0.1));box-shadow:var(--uai-elevation-dialog, 0px 32px 32px -20px rgba(0, 0, 0, 0.1))}.action-bar--docked{position:relative;padding:var(--uai-spacing-md, 1rem) var(--uai-spacing-lg, 1.5rem);border:var(--uai-border-width-none, 0px) solid transparent;border-radius:var(--uai-radius-none, 0rem);background-color:transparent;-webkit-box-shadow:none;box-shadow:none}.action-bar__left{display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-md, 1rem);min-width:0}.action-bar__requirement{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);color:var(--uai-feedback-error, #b91c1c);white-space:nowrap}.action-bar__meta,.action-bar__saving{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);color:var(--uai-content-secondary, #5f676d);white-space:nowrap}.action-bar__spinner{-webkit-box-sizing:border-box;box-sizing:border-box;width:var(--uai-sizing-sm, 1rem);height:var(--uai-sizing-sm, 1rem);border:var(--uai-border-width-thick, 2px) solid var(--uai-border-default, #e4e6e7);border-top-color:var(--uai-content-primary, #242729);border-radius:var(--uai-radius-full, 624.9375rem);-webkit-animation:uai-action-bar-spin var(--uai-duration-loop, 800ms) linear infinite;animation:uai-action-bar-spin var(--uai-duration-loop, 800ms) linear infinite}@media (prefers-reduced-motion: reduce){.action-bar__spinner{-webkit-animation:none;animation:none}}.action-bar__actions{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}@-webkit-keyframes uai-action-bar-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-action-bar-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@media (max-width: 40rem){.action-bar{-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-pack:start;justify-content:flex-start}.action-bar__actions{-ms-flex:1 0 100%;flex:1 0 100%;-ms-flex-pack:end;justify-content:flex-end}}@media (forced-colors: active){.action-bar--floating{border-color:CanvasText}}`;

const POSITIONS = ['floating', 'docked'];
const UaiActionBar = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiCancel = index.createEvent(this, "uaiCancel");
        this.uaiSecondaryAction = index.createEvent(this, "uaiSecondaryAction");
        this.uaiPrimaryAction = index.createEvent(this, "uaiPrimaryAction");
        this.autoPosition = 'floating';
        this.fixedBounds = null;
        /** Shows the leading ghost cancel button. */
        this.showCancel = true;
        /** Label of the leading cancel button. */
        this.cancelLabel = 'Cancelar';
        /** Warning text shown in feedback/error color when required fields are missing. */
        this.requirementText = null;
        /** Secondary metadata text such as last updated date. */
        this.updatedText = null;
        /** Shows the saving spinner and savingText in a polite live region. */
        this.saving = false;
        /** Label shown alongside the spinner while saving is true. */
        this.savingText = 'Salvando alterações';
        /** Shows the secondary outline button before the primary action. */
        this.showSecondaryAction = true;
        /** Label of the secondary outline button. */
        this.secondaryLabel = 'Voltar';
        /** Label of the primary solid button. */
        this.primaryLabel = 'Avançar';
        /** Disables the primary action button. */
        this.primaryDisabled = false;
        /** CSS selector of the scroll container to observe when docking automatically. Defaults to window. */
        this.scrollContainer = null;
        /** Test selector applied to the action bar surface. */
        this.dataTest = null;
        this.syncScrollState = () => {
            const hostRect = this.el.getBoundingClientRect();
            if (this.barEl) {
                const height = this.barEl.offsetHeight;
                if (height > 0)
                    this.el.style.minHeight = `${height}px`;
            }
            if (this.position !== undefined && this.position !== null) {
                this.fixedBounds = null;
                return;
            }
            const viewportBottom = this.scrollTarget && this.scrollTarget !== window
                ? this.scrollTarget.getBoundingClientRect().bottom
                : window.innerHeight;
            const shouldDock = viewportBottom >= hostRect.bottom - 4;
            this.autoPosition = shouldDock ? 'docked' : 'floating';
            this.fixedBounds = shouldDock || hostRect.width <= 0 ? null : { left: hostRect.left, width: hostRect.width };
        };
    }
    positionChanged() {
        this.syncScrollState();
    }
    componentDidLoad() {
        this.attachScrollListeners();
        this.syncScrollState();
    }
    disconnectedCallback() {
        this.detachScrollListeners();
    }
    get effectivePosition() {
        if (this.position !== undefined && this.position !== null) {
            if (POSITIONS.includes(this.position))
                return this.position;
            return 'floating';
        }
        return this.autoPosition;
    }
    attachScrollListeners() {
        this.detachScrollListeners();
        const custom = this.scrollContainer ? document.querySelector(this.scrollContainer) : null;
        this.scrollTarget = custom || window;
        this.scrollTarget.addEventListener('scroll', this.syncScrollState, { passive: true });
        window.addEventListener('resize', this.syncScrollState, { passive: true });
        if (typeof ResizeObserver !== 'undefined') {
            this.resizeObserver = new ResizeObserver(() => this.syncScrollState());
            this.resizeObserver.observe(this.el);
            if (this.barEl)
                this.resizeObserver.observe(this.barEl);
        }
    }
    detachScrollListeners() {
        var _a, _b;
        (_a = this.scrollTarget) === null || _a === void 0 ? void 0 : _a.removeEventListener('scroll', this.syncScrollState);
        window.removeEventListener('resize', this.syncScrollState);
        (_b = this.resizeObserver) === null || _b === void 0 ? void 0 : _b.disconnect();
        this.resizeObserver = undefined;
    }
    render() {
        const pos = this.effectivePosition;
        const isFloating = pos === 'floating';
        const inlineStyle = isFloating && this.fixedBounds
            ? { left: `${this.fixedBounds.left}px`, width: `${this.fixedBounds.width}px` }
            : undefined;
        return (index.h(index.Host, { key: 'cc6b323677e9ecfd6ce9b6781b6c564b884dd705' }, index.h("div", { key: 'c65733bd34282168037ce7c156a0fb70188b846a', ref: (el) => (this.barEl = el), part: "bar", class: {
                'action-bar': true,
                'action-bar--floating': isFloating,
                'action-bar--docked': !isFloating,
            }, style: inlineStyle, "data-test": this.dataTest }, index.h("div", { key: 'fa492e15cb76f1552cda9315917bf032646c4a0e', class: "action-bar__left" }, this.showCancel && (index.h("uai-button", { key: '967768838faab2b32bfab133a9bc6edb935ef5db', variant: "text", size: "medium", onUaiClick: () => this.uaiCancel.emit() }, this.cancelLabel)), index.h("slot", { key: '15bb9f14de786d62f15704ff25386c00ee9365f1', name: "status" }, this.requirementText && (index.h("span", { key: '8f94ec866fc5295ecb0c67dcd5330ee4165eb1fc', class: "action-bar__requirement", role: "status", "aria-live": "polite" }, index.h("uai-icon", { key: 'dfe4d11b07c698307f365434c0f0abb7ca7d0e96', name: "warning", size: "medium", "aria-hidden": "true" }), index.h("span", { key: 'cd2dc02fe1d0815e98b178f4b89e2a1e88d82a35' }, this.requirementText))), this.updatedText && index.h("span", { key: '4246aaaab94a648eb4d8ee16883a086f06aedabf', class: "action-bar__meta" }, this.updatedText), this.saving && (index.h("span", { key: '750bf345fb99e658e389b4326bc076db17d0f5d1', class: "action-bar__saving", role: "status", "aria-live": "polite" }, index.h("span", { key: 'de84ad690f1aa32fde67cff5a2b51253520fc642', class: "action-bar__spinner", "aria-hidden": "true" }), index.h("span", { key: '53799381ae7f35a590f2e1dd0838bca2fa2d4bdc' }, this.savingText))))), index.h("div", { key: '6411da2baea9b33390b126a301b438525ee47e3c', class: "action-bar__actions", part: "actions" }, index.h("slot", { key: 'cd514ec9edee8f78aebf21ac3a321dba6276f481', name: "actions" }, this.showSecondaryAction && (index.h("uai-button", { key: '4f1cb1d40a63026e2293ba777784ee61969100f4', variant: "outline", size: "medium", onUaiClick: () => this.uaiSecondaryAction.emit() }, this.secondaryLabel)), index.h("uai-button", { key: '6971f37ed666dd6c5d89b0892a2a3c0605b71bc7', variant: "solid", size: "medium", disabled: this.primaryDisabled, onUaiClick: () => this.uaiPrimaryAction.emit() }, this.primaryLabel))))));
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "position": [{
                "positionChanged": 0
            }]
    }; }
};
UaiActionBar.style = uaiActionBarCss();

exports.uai_action_bar = UaiActionBar;
