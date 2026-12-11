'use strict';

var index = require('./index-JW9Yq-qX.js');
var scrollLock = require('./scroll-lock-DvKIxA4D.js');

const uaiDialogCss = () => `:host{display:contents}.dialog__backdrop{position:fixed;inset:0;-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;color:inherit;overflow:visible;display:none;opacity:0;-webkit-transition:opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), display var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete, overlay var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete;transition:opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), display var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete, overlay var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete}@media (prefers-reduced-motion: reduce){.dialog__backdrop{-webkit-transition:none;transition:none}}.dialog__backdrop .outzone{position:fixed;inset:0;background-color:var(--uai-overlay-default, rgba(0, 0, 0, 0.72));-webkit-backdrop-filter:blur(var(--uai-spacing-2xs, 0.25rem));backdrop-filter:blur(var(--uai-spacing-2xs, 0.25rem))}.dialog__backdrop--open{display:-ms-flexbox;display:flex;opacity:1}@starting-style{.dialog__backdrop--open{opacity:0}}.dialog__backdrop--open .dialog{opacity:1;-webkit-transform:none;transform:none}@starting-style{.dialog__backdrop--open .dialog{opacity:0;-webkit-transform:translateY(var(--uai-spacing-md, 1rem));transform:translateY(var(--uai-spacing-md, 1rem))}}.dialog{position:relative;-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;margin:auto;width:var(--uai-width-dialog, 26.5rem);max-width:calc(100% - var(--uai-sizing-xl, 2rem));max-height:calc(100% - var(--uai-sizing-xl, 2rem));overflow:hidden;border:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-radius:var(--uai-radius-xl, 1rem);background:var(--uai-surface-paper, #ffffff);color:var(--uai-content-primary, #242729);-webkit-box-shadow:var(--uai-elevation-dialog, 0px 32px 32px -20px rgba(0, 0, 0, 0.1));box-shadow:var(--uai-elevation-dialog, 0px 32px 32px -20px rgba(0, 0, 0, 0.1));opacity:0;-webkit-transform:translateY(var(--uai-spacing-md, 1rem));transform:translateY(var(--uai-spacing-md, 1rem));-webkit-transition:opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.dialog{-webkit-transition:none;transition:none}}.dialog__header{--dialog-header-bg:var(--uai-action-primary-default, #242729);--dialog-header-fg:var(--uai-action-primary-foreground, #ffffff);display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);padding:var(--uai-spacing-md, 1rem);background:var(--dialog-header-bg);color:var(--dialog-header-fg)}.dialog__header--system{--dialog-header-bg:var(--uai-action-primary-default, #242729);--dialog-header-fg:var(--uai-action-primary-foreground, #ffffff)}.dialog__header--info{--dialog-header-bg:var(--uai-feedback-info-subtle, #dbeafe);--dialog-header-fg:var(--uai-content-primary, #242729)}.dialog__header--success{--dialog-header-bg:var(--uai-feedback-success-subtle, #d1fae5);--dialog-header-fg:var(--uai-content-primary, #242729)}.dialog__header--warning{--dialog-header-bg:var(--uai-feedback-warning-subtle, #ffedd5);--dialog-header-fg:var(--uai-content-primary, #242729)}.dialog__header--error{--dialog-header-bg:var(--uai-feedback-error-subtle, #fee2e2);--dialog-header-fg:var(--uai-content-primary, #242729)}.dialog__icon{--uai-icon-size:var(--uai-sizing-xl, 2rem);-ms-flex-negative:0;flex-shrink:0;color:var(--dialog-header-fg)}.dialog__title{--uai-typo-color:var(--dialog-header-fg);-ms-flex:1 1 0px;flex:1 1 0;min-width:0;overflow-wrap:anywhere}.dialog__body{-ms-flex:1 1 auto;flex:1 1 auto;min-height:0;overflow-y:auto;padding:var(--uai-spacing-md, 1rem)}.dialog__message{--uai-typo-color:var(--uai-content-primary, #242729);display:block}.dialog__actions{display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem);padding:var(--uai-spacing-md, 1rem)}.dialog__actions--empty{display:none}`;

const VARIANTS = ['system', 'info', 'success', 'warning', 'error'];
const ICONS = {
    system: 'message-ballon',
    info: 'info',
    success: 'checkball',
    warning: 'warning',
    error: 'error',
};
const UaiDialog = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiDialogChanged = index.createEvent(this, "uaiDialogChanged");
        /** Semantic variant of the header: system, info, success, warning or error. Use the one that matches the consequence; avoid color alone to convey meaning. */
        this.variant = 'system';
        /** Opens or closes the dialog. Use for declarative control; pair with uaiDialogChanged; avoid toggling it on every render. */
        this.open = false;
        /** Closes the dialog when the backdrop is clicked. Use false when the person must pick an explicit action. */
        this.outzoneClose = true;
        /** Closes the dialog when Escape is pressed. Use false only for mandatory choices; pair with outzoneClose false. */
        this.escapeClose = true;
        /** Test selector on the dialog panel. Use for automation; pair with semantic queries; avoid styling by it. */
        this.dataTest = null;
        /** Test selector on the backdrop. Use for automation; pair with semantic queries; avoid styling by it. */
        this.dtOutzone = null;
        /** Tracks whether the actions slot has content so the footer collapses cleanly when empty. */
        this.hasActions = false;
        this.scrollLocked = false;
        this.onActionsSlotChange = (event) => {
            const slot = event.target;
            this.hasActions =
                typeof slot.assignedElements === 'function' ? slot.assignedElements().length > 0 : this.hasActionsInLightDom();
        };
        this.onCancel = (event) => {
            event.preventDefault();
            if (this.escapeClose)
                this.setOpen(false);
        };
        this.onNativeClose = () => {
            if (this.open)
                this.setOpen(false);
        };
        this.onOutzoneClick = () => {
            if (this.outzoneClose === true)
                this.setOpen(false);
        };
    }
    /** Opens the dialog when closed and closes it when open. Use for imperative control; pair with uaiDialogChanged. */
    async toggle() {
        this.setOpen(!this.open);
    }
    openChanged() {
        this.syncScrollLock();
    }
    variantChanged() {
        this.warnVariant();
    }
    connectedCallback() {
        this.syncScrollLock();
    }
    componentWillLoad() {
        this.warnVariant();
        this.hasActions = this.hasActionsInLightDom();
    }
    componentDidRender() {
        this.syncNativeDialog();
    }
    disconnectedCallback() {
        this.releaseScrollLock();
    }
    warnVariant() {
    }
    syncScrollLock() {
        if (this.open && !this.scrollLocked) {
            this.scrollLocked = true;
            scrollLock.lockScroll();
        }
        else if (!this.open && this.scrollLocked) {
            this.releaseScrollLock();
        }
    }
    releaseScrollLock() {
        if (!this.scrollLocked)
            return;
        this.scrollLocked = false;
        scrollLock.unlockScroll();
    }
    setOpen(next) {
        this.open = next;
        this.uaiDialogChanged.emit({ dialogStatus: next ? 'opened' : 'closed' });
    }
    syncNativeDialog() {
        const dialog = this.dialogEl;
        if (!dialog || typeof dialog.showModal !== 'function')
            return;
        if (this.open && !dialog.open)
            dialog.showModal();
        else if (!this.open && dialog.open)
            dialog.close();
    }
    hasActionsInLightDom() {
        return Array.from(this.el.children).some((child) => child.getAttribute('slot') === 'actions');
    }
    render() {
        const variant = VARIANTS.includes(this.variant) ? this.variant : 'system';
        const iconName = this.icon || ICONS[variant];
        const urgent = variant === 'warning' || variant === 'error';
        return (index.h(index.Host, { key: '858de69f9de791d11b53769bb2e6c5dd096c024f' }, index.h("dialog", { key: '75abb8e6a219c7314d30c4f7d767809a9ff8970f', ref: (el) => (this.dialogEl = el), class: {
                dialog__backdrop: true,
                'dialog__backdrop--open': this.open,
            }, part: "dialog", role: urgent ? 'alertdialog' : undefined, "aria-label": this.heading ? undefined : this.label, "aria-labelledby": this.heading ? 'dialog-title' : undefined, "aria-describedby": "dialog-message", onCancel: this.onCancel, onClose: this.onNativeClose }, index.h("div", { key: 'b17b8372fe138341c743c1357416d99dfbf77b7c', class: "outzone", onClick: this.onOutzoneClick, "data-test": this.dtOutzone }), index.h("div", { key: '433905b773145e28bca308c36fc54e074e82c60f', class: "dialog", part: "panel", "data-test": this.dataTest }, index.h("div", { key: 'cb2c6bad3b8afcb6dd31c05f408b14a9b72e8463', class: { dialog__header: true, [`dialog__header--${variant}`]: true }, part: "header" }, index.h("uai-icon", { key: 'c47e25b1dc8c7ce7a39e70919c87f2120bb73191', class: "dialog__icon", part: "icon", name: iconName, size: "medium", "aria-hidden": "true" }), this.heading && (index.h("uai-typo", { key: 'd4ab5d82dd3e6f72ba5a52ed57b501bb0a40e8cf', id: "dialog-title", class: "dialog__title", part: "title", tag: "h2", variant: "title-md", bold: "semibold", margin: false }, this.heading))), index.h("div", { key: 'abfc2edec6198103d4ee71c4142947310535d6cb', id: "dialog-message", class: "dialog__body", part: "body" }, index.h("uai-typo", { key: 'fad872a055b619975f9e8ef3004c557fd46b22c0', class: "dialog__message", tag: "p", variant: "body-base", margin: false }, index.h("slot", { key: 'fde91aa729cf3df174e2a0008ee2c48b307fc8bd' }, this.message))), index.h("div", { key: '08b49d362f1adf6e285f4c9616b07a7cb8827489', class: { dialog__actions: true, 'dialog__actions--empty': !this.hasActions }, part: "actions" }, index.h("slot", { key: 'a8c7d6c303a60a711aab9d0a7848e58f6ac924bc', name: "actions", onSlotchange: this.onActionsSlotChange }))))));
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "open": [{
                "openChanged": 0
            }],
        "variant": [{
                "variantChanged": 0
            }]
    }; }
};
UaiDialog.style = uaiDialogCss();

exports.uai_dialog = UaiDialog;
