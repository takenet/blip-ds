'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTextareaChatCss = () => `:host{display:block;width:100%}.textarea-chat{--textarea-chat-border:var(--uai-border-input, #adb4b8);--textarea-chat-halo:color-mix(     in srgb,     var(--uai-border-ring, #242729) calc(var(--uai-opacity-focus-ring, 0.3) * 100%),     transparent   );display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-2xs, 0.25rem);font-family:var(--uai-font-family-sans, Figtree), sans-serif}.textarea-chat__label{padding-left:var(--uai-spacing-xs, 0.5rem);color:var(--uai-content-primary, #242729);font-size:var(--uai-caption-font-size, 0.75rem);font-weight:var(--uai-font-weight-medium, 500);line-height:var(--uai-caption-line-height, 1.25rem)}.textarea-chat__container{-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-sm, 0.75rem);width:100%;padding:var(--uai-spacing-md, 1rem);border:var(--uai-border-width-default, 1px) solid var(--textarea-chat-border);border-radius:var(--uai-radius-xl, 1rem);background-color:var(--uai-surface-paper, #ffffff);-webkit-transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.textarea-chat__container{-webkit-transition:none;transition:none}}.textarea-chat__container:hover:not(:focus-within){--textarea-chat-border:var(--uai-content-secondary, #5f676d)}.textarea-chat__container:focus-within{--textarea-chat-border:var(--uai-border-ring, #242729);-webkit-box-shadow:0 0 0 var(--uai-border-width-thick, 2px) var(--textarea-chat-halo);box-shadow:0 0 0 var(--uai-border-width-thick, 2px) var(--textarea-chat-halo)}@media (forced-colors: active){.textarea-chat__container:focus-within{-webkit-box-shadow:none;box-shadow:none;outline:var(--uai-border-width-thick, 2px) solid CanvasText}}.textarea-chat__input{width:100%;padding:var(--uai-spacing-none, 0rem);border:var(--uai-border-width-none, 0px);background:transparent;color:var(--uai-content-primary, #242729);font-family:inherit;font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-body-base-line-height, 1.375rem);outline:none;resize:none}.textarea-chat__input::-webkit-input-placeholder{color:var(--uai-content-placeholder, #adb4b8)}.textarea-chat__input::-moz-placeholder{color:var(--uai-content-placeholder, #adb4b8)}.textarea-chat__input:-ms-input-placeholder{color:var(--uai-content-placeholder, #adb4b8)}.textarea-chat__input::-ms-input-placeholder{color:var(--uai-content-placeholder, #adb4b8)}.textarea-chat__input::placeholder{color:var(--uai-content-placeholder, #adb4b8)}.textarea-chat__actions{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-sm, 0.75rem);width:100%}.textarea-chat__actions-left{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}.textarea-chat__message{padding-left:var(--uai-spacing-xs, 0.5rem);color:var(--uai-content-secondary, #5f676d);font-size:var(--uai-caption-font-size, 0.75rem);line-height:var(--uai-caption-line-height, 1.25rem)}.textarea-chat--error{--textarea-chat-border:var(--uai-feedback-error, #b91c1c);--textarea-chat-halo:color-mix(     in srgb,     var(--uai-feedback-error, #b91c1c)       calc(var(--uai-opacity-focus-ring, 0.3) * 100%),     transparent   )}.textarea-chat--error .textarea-chat__label,.textarea-chat--error .textarea-chat__message{color:var(--uai-feedback-error, #b91c1c)}.textarea-chat--error .textarea-chat__container:hover:not(:focus-within),.textarea-chat--error .textarea-chat__container:focus-within{--textarea-chat-border:var(--uai-feedback-error, #b91c1c)}.textarea-chat--disabled{--textarea-chat-border:var(--uai-border-default, #e4e6e7)}.textarea-chat--disabled .textarea-chat__input::-webkit-input-placeholder{color:var(--uai-content-disabled, #848e94)}.textarea-chat--disabled .textarea-chat__input::-moz-placeholder{color:var(--uai-content-disabled, #848e94)}.textarea-chat--disabled .textarea-chat__input:-ms-input-placeholder{color:var(--uai-content-disabled, #848e94)}.textarea-chat--disabled .textarea-chat__input::-ms-input-placeholder{color:var(--uai-content-disabled, #848e94)}.textarea-chat--disabled .textarea-chat__label,.textarea-chat--disabled .textarea-chat__message,.textarea-chat--disabled .textarea-chat__input,.textarea-chat--disabled .textarea-chat__input::placeholder{color:var(--uai-content-disabled, #848e94)}.textarea-chat--disabled .textarea-chat__container,.textarea-chat--disabled .textarea-chat__container:hover:not(:focus-within){--textarea-chat-border:var(--uai-border-default, #e4e6e7);background-color:var(--uai-surface-muted, #f2f3f3)}.textarea-chat--disabled .textarea-chat__actions-left{opacity:var(--uai-opacity-disabled, 0.5);pointer-events:none}`;

let instances = 0;
const UaiTextareaChat = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiInput = index.createEvent(this, "uaiInput");
        this.uaiSubmit = index.createEvent(this, "uaiSubmit");
        this.textareaId = `uai-textarea-chat-${++instances}`;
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
        return (index.h(index.Host, { key: 'f7b47b2385a62313133ea945093ad3dcdee8baf4' }, index.h("div", { key: '0be2c798b79f31893e7775a0aeea02e43d7d6246', class: {
                'textarea-chat': true,
                'textarea-chat--focused': this.focused,
                'textarea-chat--filled': canSend,
                'textarea-chat--error': this.danger,
                'textarea-chat--disabled': this.disabled,
            } }, this.label && (index.h("label", { key: '65d955fe4dcc3313c3b7bf9dbb14ef59dca96c34', class: "textarea-chat__label", htmlFor: this.textareaId }, this.label)), index.h("div", { key: '6c82e6ceaeffadf97a4a8b9c1c1aa4b38e0ad273', class: "textarea-chat__container", part: "container" }, index.h("textarea", { key: 'd02d4241763bb0c709706ea2e77efec9754b556d', ref: (el) => (this.nativeTextarea = el), id: this.textareaId, part: "textarea", class: "textarea-chat__input", rows: this.rows, value: this.value, placeholder: this.placeholder, disabled: this.disabled, "aria-label": !this.label ? this.ariaLabel : undefined, "aria-invalid": this.danger ? 'true' : undefined, "aria-describedby": messageId, "data-test": this.dataTest, onInput: this.handleInput, onKeyDown: this.handleKeyDown, onFocus: () => (this.focused = true), onBlur: () => (this.focused = false) }), index.h("div", { key: '342dc2bd4935b2a10e0b3a2ed6db22b19b96650e', class: "textarea-chat__actions", part: "actions" }, index.h("div", { key: '4ade9056658ac6dd5b3a51273b57d8ac23b5f478', class: "textarea-chat__actions-left" }, index.h("slot", { key: 'a9829fa2b7c9cc335ecd8e1abf7793a759f6064f', name: "actions-left" })), this.showSend && (index.h("uai-icon-button", { key: 'c613af46891720a8fa3a5d480683b18142c0870b', class: "textarea-chat__send", icon: "send", size: "short", variant: canSend ? 'solid' : 'outline', disabled: !canSend, "aria-label": this.sendLabel, onUaiClick: this.submit })))), message && (index.h("span", { key: '6be699346476e52a8b77bc27c05a81d1393f5e85', id: messageId, part: "message", class: "textarea-chat__message" }, message)))));
    }
    static get delegatesFocus() { return true; }
};
UaiTextareaChat.style = uaiTextareaChatCss();

exports.uai_textarea_chat = UaiTextareaChat;
