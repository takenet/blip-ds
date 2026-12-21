'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-eG43KjSD.js');

const uaiActionBarCss = () => `:host{position:relative;display:block;width:100%}.action-bar{-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-md, 1rem);width:100%;max-width:var(--uai-width-content, 69.5rem);font-family:var(--uai-font-family-sans, Figtree), sans-serif;font-size:var(--uai-body-base-font-size, 0.875rem);line-height:var(--uai-body-base-line-height, 1.375rem);-webkit-transition:-webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:-webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.action-bar{-webkit-transition:none;transition:none}}.action-bar--floating{position:fixed;bottom:var(--uai-spacing-md, 1rem);z-index:var(--uai-layer-navigation-overlay, 300);padding:var(--uai-spacing-lg, 1.5rem);border:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-radius:var(--uai-radius-xl, 1rem);background-color:var(--uai-surface-paper, #ffffff);-webkit-box-shadow:var(--uai-elevation-dialog, 0px 32px 32px -20px rgba(0, 0, 0, 0.1));box-shadow:var(--uai-elevation-dialog, 0px 32px 32px -20px rgba(0, 0, 0, 0.1))}.action-bar--docked{position:relative;padding:var(--uai-spacing-md, 1rem) var(--uai-spacing-lg, 1.5rem);border:var(--uai-border-width-none, 0px) solid transparent;border-radius:var(--uai-radius-none, 0rem);background-color:transparent;-webkit-box-shadow:none;box-shadow:none}.action-bar--shake{-webkit-animation:uai-action-bar-shake calc(var(--uai-duration-moderate, 200ms) * 2) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));animation:uai-action-bar-shake calc(var(--uai-duration-moderate, 200ms) * 2) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.action-bar--shake{-webkit-animation:none;animation:none}}.action-bar__left{display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-md, 1rem);min-width:0}.action-bar__live{position:absolute;width:var(--uai-sizing-2xs, 0.5rem);height:var(--uai-sizing-2xs, 0.5rem);padding:0;margin:0;overflow:hidden;-webkit-clip-path:inset(50%);clip-path:inset(50%);white-space:nowrap;border:0;pointer-events:none}.action-bar__requirement{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);color:var(--uai-feedback-error, #b91c1c);white-space:nowrap}.action-bar__meta,.action-bar__saving{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);color:var(--uai-content-secondary, #5f676d);white-space:nowrap}.action-bar__spinner{-webkit-box-sizing:border-box;box-sizing:border-box;width:var(--uai-sizing-sm, 1rem);height:var(--uai-sizing-sm, 1rem);border:var(--uai-border-width-thick, 2px) solid var(--uai-border-default, #e4e6e7);border-top-color:var(--uai-content-primary, #242729);border-radius:var(--uai-radius-full, 624.9375rem);-webkit-animation:uai-action-bar-spin var(--uai-duration-loop, 800ms) linear infinite;animation:uai-action-bar-spin var(--uai-duration-loop, 800ms) linear infinite}@media (prefers-reduced-motion: reduce){.action-bar__spinner{-webkit-animation:none;animation:none}}.action-bar__actions{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}@-webkit-keyframes uai-action-bar-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-action-bar-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@-webkit-keyframes uai-action-bar-shake{10%,90%{-webkit-transform:translateX(calc(var(--uai-border-width-default, 1px) * -1));transform:translateX(calc(var(--uai-border-width-default, 1px) * -1))}20%,80%{-webkit-transform:translateX(var(--uai-border-width-thick, 2px));transform:translateX(var(--uai-border-width-thick, 2px))}30%,50%,70%{-webkit-transform:translateX(calc(var(--uai-spacing-2xs, 0.25rem) * -1));transform:translateX(calc(var(--uai-spacing-2xs, 0.25rem) * -1))}40%,60%{-webkit-transform:translateX(var(--uai-spacing-2xs, 0.25rem));transform:translateX(var(--uai-spacing-2xs, 0.25rem))}}@keyframes uai-action-bar-shake{10%,90%{-webkit-transform:translateX(calc(var(--uai-border-width-default, 1px) * -1));transform:translateX(calc(var(--uai-border-width-default, 1px) * -1))}20%,80%{-webkit-transform:translateX(var(--uai-border-width-thick, 2px));transform:translateX(var(--uai-border-width-thick, 2px))}30%,50%,70%{-webkit-transform:translateX(calc(var(--uai-spacing-2xs, 0.25rem) * -1));transform:translateX(calc(var(--uai-spacing-2xs, 0.25rem) * -1))}40%,60%{-webkit-transform:translateX(var(--uai-spacing-2xs, 0.25rem));transform:translateX(var(--uai-spacing-2xs, 0.25rem))}}@media (max-width: 40rem){.action-bar{-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-pack:start;justify-content:flex-start}.action-bar__actions{-ms-flex:1 0 100%;flex:1 0 100%;-ms-flex-pack:end;justify-content:flex-end}}@media (forced-colors: active){.action-bar--floating{border-color:CanvasText}}`;

const TAG = 'uai-action-bar';
const POSITIONS = ['floating', 'docked'];
const UaiActionBar = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiCancel = index.createEvent(this, "uaiCancel");
        this.uaiSecondaryAction = index.createEvent(this, "uaiSecondaryAction");
        this.uaiPrimaryAction = index.createEvent(this, "uaiPrimaryAction");
        this.autoPosition = 'floating';
        this.fixedBounds = null;
        this.shaking = false;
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
    scrollContainerChanged() {
        this.attachScrollListeners();
        this.syncScrollState();
    }
    requirementTextChanged(newValue, oldValue) {
        if (newValue && newValue !== oldValue) {
            void this.shake();
        }
    }
    /** Triggers a brief horizontal shake animation on the action bar to draw attention to missing requirements. */
    async shake() {
        if (this.barEl) {
            this.barEl.classList.remove('action-bar--shake');
            this.barEl.classList.add('action-bar--shake');
        }
        this.shaking = true;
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
            deprecation.warnLegacyValue(TAG, 'position', this.position, 'floating');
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
        return (index.h(index.Host, { key: '58d3f14df0c3c94282571c5752872609c3247598' }, index.h("div", { key: '888cd78a49d0d60e720a7c6652c15580e8acc4bb', ref: (el) => (this.barEl = el), part: "bar", class: {
                'action-bar': true,
                'action-bar--floating': isFloating,
                'action-bar--docked': !isFloating,
                'action-bar--shake': this.shaking,
            }, style: inlineStyle, "data-test": this.dataTest, onAnimationEnd: () => {
                this.shaking = false;
            } }, index.h("div", { key: 'e6abf51bed1ae679cf05e7ebc35be68a45cccfc2', class: "action-bar__left" }, this.showCancel && (index.h("uai-button", { key: 'c53a78467a09d58838c22ccf52caf4a66427cae0', variant: "text", size: "medium", onUaiClick: () => this.uaiCancel.emit() }, this.cancelLabel)), index.h("span", { key: 'e59d41286b641d16c77c3afd6300b68b22fdc2ac', class: "action-bar__live", role: "status", "aria-live": "polite" }, [this.requirementText, this.saving ? this.savingText : ''].filter(Boolean).join('. ')), index.h("slot", { key: 'e8ac451fbc0765799c412e81cd5b870131ec9d58', name: "status" }, this.requirementText && (index.h("span", { key: 'e5f1d64f6a56de387266b4c708611f1cd6d03f0e', class: "action-bar__requirement" }, index.h("uai-icon", { key: '74d77405eb362883e44f2620eb707e6859570dae', name: "warning", size: "medium", "aria-hidden": "true" }), index.h("span", { key: '76fd9f813d974ce0e53261665a1b6760592e0cce' }, this.requirementText))), this.updatedText && index.h("span", { key: '81c9c90f0191d31753ceac887a1ad1d0aca4e724', class: "action-bar__meta" }, this.updatedText), this.saving && (index.h("span", { key: 'f7fce99b9b326f654210ba21296f7e30d3ba796a', class: "action-bar__saving" }, index.h("span", { key: '929e08e6fd1a1a4c02d9f86d64bf70f07bf8bc07', class: "action-bar__spinner", "aria-hidden": "true" }), index.h("span", { key: 'bd33079a6973f91e17d2cfc45d1c81aebabd3421' }, this.savingText))))), index.h("div", { key: '6d0da5f24352ff74cf7f2a4901684fb99d86e262', class: "action-bar__actions", part: "actions" }, index.h("slot", { key: '169d9e2090e857c917ed632316e0aabf6b3bcb7d', name: "actions" }, this.showSecondaryAction && (index.h("uai-button", { key: 'b391a551c6352421bbe2838abce93e24db8e1156', variant: "outline", size: "medium", onUaiClick: () => this.uaiSecondaryAction.emit() }, this.secondaryLabel)), index.h("uai-button", { key: '667fb73c60511b511906c8a136e05c4638742d14', variant: "solid", size: "medium", disabled: this.primaryDisabled, onUaiClick: () => {
                if (this.requirementText)
                    void this.shake();
                this.uaiPrimaryAction.emit();
            } }, this.primaryLabel))))));
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "position": [{
                "positionChanged": 0
            }],
        "scrollContainer": [{
                "scrollContainerChanged": 0
            }],
        "requirementText": [{
                "requirementTextChanged": 0
            }]
    }; }
};
UaiActionBar.style = uaiActionBarCss();

exports.uai_action_bar = UaiActionBar;
