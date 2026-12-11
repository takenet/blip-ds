'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTextareaAiCss = () => `:host{display:block;width:100%}.textarea-ai{--textarea-ai-border:var(--uai-border-input, #adb4b8);--textarea-ai-halo:color-mix(     in srgb,     var(--uai-border-ring, #242729) calc(var(--uai-opacity-focus-ring, 0.3) * 100%),     transparent   );display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-2xs, 0.25rem);font-family:var(--uai-font-family-sans, Figtree), sans-serif}.textarea-ai__label{padding-left:var(--uai-spacing-xs, 0.5rem);color:var(--uai-content-primary, #242729);font-size:var(--uai-caption-font-size, 0.75rem);font-weight:var(--uai-font-weight-medium, 500);line-height:var(--uai-caption-line-height, 1.25rem)}.textarea-ai__container{-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-sm, 0.75rem);width:100%;padding:var(--uai-spacing-md, 1rem);border:var(--uai-border-width-default, 1px) solid var(--textarea-ai-border);border-radius:var(--uai-radius-xl, 1rem);background-color:var(--uai-surface-paper, #ffffff);-webkit-transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.textarea-ai__container{-webkit-transition:none;transition:none}}.textarea-ai__container:hover:not(:focus-within){--textarea-ai-border:var(--uai-content-secondary, #5f676d)}.textarea-ai__container:focus-within{--textarea-ai-border:var(--uai-border-ring, #242729);-webkit-box-shadow:0 0 0 var(--uai-border-width-thick, 2px) var(--textarea-ai-halo);box-shadow:0 0 0 var(--uai-border-width-thick, 2px) var(--textarea-ai-halo)}@media (forced-colors: active){.textarea-ai__container:focus-within{-webkit-box-shadow:none;box-shadow:none;outline:var(--uai-border-width-thick, 2px) solid CanvasText}}.textarea-ai__input{width:100%;padding:var(--uai-spacing-none, 0rem);border:var(--uai-border-width-none, 0px);background:transparent;color:var(--uai-content-primary, #242729);font-family:inherit;font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-body-base-line-height, 1.375rem);outline:none;resize:none}.textarea-ai__input::-webkit-input-placeholder{color:var(--uai-content-placeholder, #adb4b8)}.textarea-ai__input::-moz-placeholder{color:var(--uai-content-placeholder, #adb4b8)}.textarea-ai__input:-ms-input-placeholder{color:var(--uai-content-placeholder, #adb4b8)}.textarea-ai__input::-ms-input-placeholder{color:var(--uai-content-placeholder, #adb4b8)}.textarea-ai__input::placeholder{color:var(--uai-content-placeholder, #adb4b8)}.textarea-ai__actions{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-sm, 0.75rem);width:100%}.textarea-ai__actions-left{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}.textarea-ai__message{padding-left:var(--uai-spacing-xs, 0.5rem);color:var(--uai-content-secondary, #5f676d);font-size:var(--uai-caption-font-size, 0.75rem);line-height:var(--uai-caption-line-height, 1.25rem)}.textarea-ai--error{--textarea-ai-border:var(--uai-feedback-error, #b91c1c);--textarea-ai-halo:color-mix(     in srgb,     var(--uai-feedback-error, #b91c1c)       calc(var(--uai-opacity-focus-ring, 0.3) * 100%),     transparent   )}.textarea-ai--error .textarea-ai__label,.textarea-ai--error .textarea-ai__message{color:var(--uai-feedback-error, #b91c1c)}.textarea-ai--error .textarea-ai__container:hover:not(:focus-within),.textarea-ai--error .textarea-ai__container:focus-within{--textarea-ai-border:var(--uai-feedback-error, #b91c1c)}.textarea-ai--disabled{--textarea-ai-border:var(--uai-border-default, #e4e6e7)}.textarea-ai--disabled .textarea-ai__input::-webkit-input-placeholder{color:var(--uai-content-disabled, #848e94)}.textarea-ai--disabled .textarea-ai__input::-moz-placeholder{color:var(--uai-content-disabled, #848e94)}.textarea-ai--disabled .textarea-ai__input:-ms-input-placeholder{color:var(--uai-content-disabled, #848e94)}.textarea-ai--disabled .textarea-ai__input::-ms-input-placeholder{color:var(--uai-content-disabled, #848e94)}.textarea-ai--disabled .textarea-ai__label,.textarea-ai--disabled .textarea-ai__message,.textarea-ai--disabled .textarea-ai__input,.textarea-ai--disabled .textarea-ai__input::placeholder{color:var(--uai-content-disabled, #848e94)}.textarea-ai--disabled .textarea-ai__container,.textarea-ai--disabled .textarea-ai__container:hover:not(:focus-within){--textarea-ai-border:var(--uai-border-default, #e4e6e7);background-color:var(--uai-surface-muted, #f2f3f3)}.textarea-ai--disabled .textarea-ai__actions-left{opacity:var(--uai-opacity-disabled, 0.5);pointer-events:none}`;

let instances = 0;
const UaiTextareaAi = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiInput = index.createEvent(this, "uaiInput");
        this.uaiSubmit = index.createEvent(this, "uaiSubmit");
        this.textareaId = `uai-textarea-ai-${++instances}`;
        this.focused = false;
        /** Optional visible label above the composer. When omitted in chat, provide ariaLabel. */
        this.label = '';
        /** Placeholder shown while empty. */
        this.placeholder = 'Converse com o Brain';
        /** Current text value. */
        this.value = '';
        /** Helper or privacy caption shown below the composer when danger is false. */
        this.helperMessage = '';
        /** Error message shown below the composer when danger is true. */
        this.errorMessage = '';
        /** Enables error styling and displays errorMessage. */
        this.danger = false;
        /** Disables the textarea and internal actions. */
        this.disabled = false;
        /** Number of initial visible rows. */
        this.rows = 2;
        /** Shows the trailing send icon button. */
        this.showSend = true;
        /** Accessible label for the send button. */
        this.sendLabel = 'Enviar mensagem';
        /** Accessible label for the textarea when label is omitted. */
        this.ariaLabel = 'Converse com o Brain';
        /** Test selector applied to the native textarea. */
        this.dataTest = null;
        this.handleInput = (event) => {
            const target = event.target;
            this.value = target.value;
            this.uaiInput.emit({ value: this.value });
        };
        this.handleKeyDown = (event) => {
            if (event.isComposing || event.keyCode === 229)
                return;
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                this.submit();
            }
        };
        this.submit = () => {
            if (!this.canSend)
                return;
            this.uaiSubmit.emit({ value: (this.value || '').trim() });
        };
    }
    /** Focuses the internal textarea. */
    async setFocus() {
        var _a;
        (_a = this.nativeTextarea) === null || _a === void 0 ? void 0 : _a.focus();
    }
    get canSend() {
        return !this.disabled && Boolean((this.value || '').trim().length > 0);
    }
    render() {
        const canSend = this.canSend;
        const message = this.danger ? this.errorMessage : this.helperMessage;
        const messageId = message ? `${this.textareaId}-msg` : undefined;
        return (index.h(index.Host, { key: '9c66aa9d9ef8235cc71599c9502150c5486714cd' }, index.h("div", { key: '267bbbab86af616a44a3e4696260b9af14b6eb27', class: {
                'textarea-ai': true,
                'textarea-ai--focused': this.focused,
                'textarea-ai--filled': canSend,
                'textarea-ai--error': this.danger,
                'textarea-ai--disabled': this.disabled,
            } }, this.label && (index.h("label", { key: '2d1f99cfeaf8743cbf49c0bf70e3f9f69b2416fe', class: "textarea-ai__label", htmlFor: this.textareaId }, this.label)), index.h("div", { key: '9f1883191241a89544dcda9e1f273229bd556b98', class: "textarea-ai__container", part: "container" }, index.h("textarea", { key: 'd34677cab8ef026159d80446fd97e0cfb2e2bb88', ref: (el) => (this.nativeTextarea = el), id: this.textareaId, part: "textarea", class: "textarea-ai__input", rows: this.rows, value: this.value, placeholder: this.placeholder, disabled: this.disabled, "aria-label": !this.label ? this.ariaLabel : undefined, "aria-invalid": this.danger ? 'true' : undefined, "aria-describedby": messageId, "data-test": this.dataTest, onInput: this.handleInput, onKeyDown: this.handleKeyDown, onFocus: () => (this.focused = true), onBlur: () => (this.focused = false) }), index.h("div", { key: 'ba35d3c1fbee787422c1cf9c6b0b2578381393d5', class: "textarea-ai__actions", part: "actions" }, index.h("div", { key: '74c857931033e07bb279729aa80b2502d80fc3e0', class: "textarea-ai__actions-left" }, index.h("slot", { key: '74dd91d7928987f628c131d1563bd82b2e601a89', name: "actions-left" })), this.showSend && (index.h("uai-icon-button", { key: '190a299aa1c79eb5989748053d2abf874a12d3d5', class: "textarea-ai__send", icon: "send", size: "short", variant: canSend ? 'solid' : 'outline', disabled: !canSend, "aria-label": this.sendLabel, onUaiClick: this.submit })))), message && (index.h("span", { key: '9b4d1e5b4fc62a6c5ed26e24851912f9da357376', id: messageId, part: "message", class: "textarea-ai__message" }, message)))));
    }
    static get delegatesFocus() { return true; }
};
UaiTextareaAi.style = uaiTextareaAiCss();

exports.uai_textarea_ai = UaiTextareaAi;
