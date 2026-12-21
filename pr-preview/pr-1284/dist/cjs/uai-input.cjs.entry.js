'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-sR0KZkQo.js');
var escapeHtml = require('./escape-html-B45RAHsl.js');
var uaiFormControl = require('./uai-form-control-B_Rr3WRq.js');

const uaiInputCss = () => `:host{--input-height:var(--uai-control-height-medium, 2.5rem);--input-background:var(--uai-surface-paper, #ffffff);--input-border:var(--uai-border-input, #adb4b8);--input-content:var(--uai-content-primary, #242729);--input-label:var(--uai-content-primary, #242729);--input-message:var(--uai-content-secondary, #5f676d);--input-feedback:var(--input-content);--input-halo:color-mix(     in srgb,     var(--uai-border-ring, #242729) calc(var(--uai-opacity-focus-ring, 0.3) * 100%),     transparent   );display:block;width:var(--uai-input-width, 100%)}:host(.uai-input--size-short){--input-height:var(--uai-control-height-short, 2rem)}:host(.uai-input--danger){--input-border:var(--uai-feedback-error, #b91c1c);--input-label:var(--uai-feedback-error, #b91c1c);--input-message:var(--uai-feedback-error, #b91c1c);--input-feedback:var(--uai-feedback-error, #b91c1c)}:host(.uai-input--success){--input-border:var(--uai-feedback-success, #047857);--input-message:var(--uai-feedback-success, #047857);--input-feedback:var(--uai-feedback-success, #047857)}:host(.uai-input--disabled){--input-border:var(--uai-border-default, #e4e6e7);opacity:var(--uai-opacity-disabled, 0.5)}.input{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-2xs, 0.25rem)}.input__label,.input__message{--uai-typo-color:currentColor}.input__label{padding:0 var(--uai-spacing-xs, 0.5rem);color:var(--input-label)}.input__message{padding:0 var(--uai-spacing-xs, 0.5rem);color:var(--input-message)}.input__control{display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);height:var(--input-height);padding:0 var(--uai-spacing-xs, 0.5rem);border:var(--uai-border-width-default, 1px) solid var(--input-border);border-radius:var(--uai-radius-lg, 0.75rem);background-color:var(--input-background);color:var(--input-content);cursor:text;-webkit-transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.input__control{-webkit-transition:none;transition:none}}.input__control:focus-within{--input-border:var(--uai-border-ring, #242729);-webkit-box-shadow:0 0 0 var(--uai-border-width-thick, 2px) var(--input-halo);box-shadow:0 0 0 var(--uai-border-width-thick, 2px) var(--input-halo)}@media (forced-colors: active){.input__control:focus-within{-webkit-box-shadow:none;box-shadow:none;outline:var(--uai-border-width-thick, 2px) solid CanvasText}}:host(:not(.uai-input--disabled):not(.uai-input--readonly):not(.uai-input--danger):not(.uai-input--success)) .input__control:hover:not(:focus-within){--input-border:var(--uai-content-secondary, #5f676d)}:host(.uai-input--disabled) .input__control{cursor:not-allowed}.input__field{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);min-width:0;height:100%}.input__native{-ms-flex:1 1 auto;flex:1 1 auto;-webkit-box-sizing:border-box;box-sizing:border-box;min-width:0;height:100%;margin:0;padding:0;border:0;outline:none;background:transparent;color:inherit;font-family:var(--uai-font-family-sans, Figtree), sans-serif;font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-body-base-line-height, 1.375rem);text-overflow:ellipsis;-webkit-appearance:none;-moz-appearance:none;appearance:none}.input__native::-webkit-input-placeholder{color:var(--uai-content-placeholder, #adb4b8);opacity:1}.input__native::-moz-placeholder{color:var(--uai-content-placeholder, #adb4b8);opacity:1}.input__native:-ms-input-placeholder{color:var(--uai-content-placeholder, #adb4b8);opacity:1}.input__native::-ms-input-placeholder{color:var(--uai-content-placeholder, #adb4b8);opacity:1}.input__native::placeholder{color:var(--uai-content-placeholder, #adb4b8);opacity:1}.input__native:disabled{cursor:not-allowed;opacity:1;-webkit-text-fill-color:currentColor}.input__native[type=number]{-moz-appearance:textfield}.input__native::-webkit-inner-spin-button,.input__native::-webkit-outer-spin-button,.input__native::-webkit-search-cancel-button,.input__native::-webkit-search-decoration{margin:0;-webkit-appearance:none;appearance:none}.input__icon{-ms-flex:none;flex:none;color:var(--input-content)}.input__feedback{-ms-flex:none;flex:none;color:var(--input-feedback)}.input__counter{--uai-typo-color:currentColor;-ms-flex:none;flex:none;color:var(--uai-content-secondary, #5f676d)}.input__counter--warning{color:var(--uai-feedback-warning, #ea580c)}.input__counter--delete{color:var(--uai-feedback-error, #b91c1c)}`;

const TAG = 'uai-input';
const TYPES = ['text', 'email', 'number', 'search'];
const SIZES = ['short', 'medium'];
// Legacy types keep working with the native type until their specialized UAI component exists.
const LEGACY_TYPES = {
    password: { native: 'password', replacement: 'uai-input-password' },
    phonenumber: { native: 'tel', replacement: 'uai-input-phone' },
    date: { native: 'date', replacement: 'uai-input-date or uai-datepicker' },
};
// bds-input props with no place in the standard field: accepted, with a one-time warning (D-6).
const LEGACY_PROPS = [
    ['isTextarea', 'Use uai-textarea for multiline text.'],
    ['rows', 'Use uai-textarea for multiline text.'],
    ['cols', 'Use uai-textarea for multiline text.'],
    ['autoResize', 'Use uai-textarea for multiline text.'],
    ['resizable', 'Use uai-textarea for multiline text.'],
    ['minHeight', 'Use uai-textarea for multiline text.'],
    ['maxHeight', 'Use uai-textarea for multiline text.'],
    ['chips', 'Use uai-input-chips.'],
    ['iconSize', 'The icon size follows the field.'],
    ['debounceDelay', undefined],
];
const VALIDITY_FLAGS = [
    'valueMissing',
    'typeMismatch',
    'patternMismatch',
    'tooLong',
    'tooShort',
    'rangeUnderflow',
    'rangeOverflow',
    'stepMismatch',
    'badInput',
];
let instances = 0;
const UaiInput = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiChange = index.createEvent(this, "uaiChange");
        this.uaiInput = index.createEvent(this, "uaiInput");
        this.uaiOnBlur = index.createEvent(this, "uaiOnBlur");
        this.uaiFocus = index.createEvent(this, "uaiFocus");
        this.uaiSubmit = index.createEvent(this, "uaiSubmit");
        this.uaiPatternValidation = index.createEvent(this, "uaiPatternValidation");
        this.uaiKeyDownBackspace = index.createEvent(this, "uaiKeyDownBackspace");
        if (hostRef.$hostElement$["s-ei"]) {
            this.internals = hostRef.$hostElement$["s-ei"];
        }
        else {
            this.internals = hostRef.$hostElement$.attachInternals();
            hostRef.$hostElement$["s-ei"] = this.internals;
        }
        this.validationDanger = false;
        this.validationText = '';
        this.disabledByForm = false;
        this.defaultValue = '';
        /**
         * Not `id`: that is the native element property, and in the custom elements build the component class is the
         * element, so assigning it in the constructor writes an `id` attribute and `document.createElement` throws.
         */
        this.inputId = `uai-input-${++instances}`;
        /**
         * Name of the value in the submitted form data. Same as name, kept from bds-input.
         */
        this.inputName = '';
        /**
         * Kind of text. Can be one of: 'text' (default), 'email', 'number', 'search'.
         * 'password', 'phonenumber' and 'date' still work but are deprecated: use the specialized UAI inputs.
         */
        this.type = 'text';
        /**
         * Height of the field. Can be one of: 'short', 'medium' (default).
         */
        this.size = 'medium';
        /**
         * Label shown above the field. Without a visible label, set aria-label.
         */
        this.label = '';
        /**
         * Example of the expected text, shown while the field is empty. Do not use it as the label.
         */
        this.placeholder = '';
        /**
         * Automatic capitalization on virtual keyboards. Can be one of: 'off' (default), 'none', 'words', 'on', 'sentences', 'characters'.
         */
        this.autoCapitalize = 'off';
        /**
         * Browser autofill hint. Can be one of: 'off' (default), 'on', 'current-password', 'new-password', 'username'.
         */
        this.autoComplete = 'off';
        /**
         * If true, the value can be selected and copied but not edited. It looks like the default state.
         */
        this.readonly = false;
        /**
         * Message below the field that helps to fill it.
         */
        this.helperMessage = '';
        /**
         * Message below the field while danger is true.
         */
        this.errorMessage = '';
        /**
         * Message below the field while success is true.
         */
        this.successMessage = '';
        /**
         * UaiIcon name shown before the text, for example "search".
         */
        this.icon = '';
        /**
         * If true, the field cannot be focused or edited and is left out of the form data.
         */
        this.disabled = false;
        /**
         * If true, shows the error state and errorMessage. Has priority over success.
         */
        this.danger = false;
        /**
         * If true, shows the success state and successMessage.
         */
        this.success = false;
        /**
         * Current text of the field.
         */
        this.value = '';
        /**
         * If true, shows the number of characters typed and maxlength.
         */
        this.counterLength = false;
        /**
         * Ranges of remaining characters that color the counter: warning (feedback/warning) and delete (feedback/error).
         */
        this.counterLengthRule = null;
        /**
         * If true, Enter clears the field after emitting uaiSubmit and does not submit the form (for chat-like fields).
         */
        this.isSubmit = false;
        /**
         * If true, uaiChange emits the value with HTML special characters escaped.
         */
        this.encode = false;
        /**
         * Accessible name of the field when there is no visible label.
         */
        this.ariaLabel = null;
        /**
         * Data test id, set on the native input.
         */
        this.dataTest = null;
        this.onInput = (event) => {
            var _a;
            this.value = event.target.value;
            if (this.type === 'email' && ((_a = this.nativeInput.validity) === null || _a === void 0 ? void 0 : _a.typeMismatch))
                this.showValidation(true);
            this.uaiInput.emit(event);
        };
        this.onBlur = () => {
            if (this.pattern)
                this.uaiPatternValidation.emit(new RegExp(this.pattern).test(this.nativeInput.value));
            this.showValidation(true);
            this.uaiOnBlur.emit();
        };
        this.onFocus = () => {
            this.uaiFocus.emit();
        };
        this.onKeyDown = (event) => {
            var _a, _b;
            if (event.key === 'Enter') {
                if (event.isComposing)
                    return;
                this.uaiSubmit.emit({ event, value: this.value });
                if (this.isSubmit) {
                    event.preventDefault();
                    this.value = '';
                    return;
                }
                if (!event.defaultPrevented)
                    (_b = (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.form) === null || _b === void 0 ? void 0 : _b.requestSubmit();
            }
            else if (event.key === 'Backspace' || event.key === 'Delete') {
                this.uaiKeyDownBackspace.emit({ event, value: this.value });
            }
        };
        // Clicks on the field box (outside slotted content) focus the native input, as clicking a native field does.
        this.onControlClick = (event) => {
            var _a;
            if (!this.el.contains(event.target))
                (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.focus();
        };
    }
    /**
     * Moves the focus to the field.
     */
    async setFocus() {
        var _a;
        (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.focus();
    }
    /**
     * Removes the focus from the field.
     */
    async removeFocus() {
        var _a;
        (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.blur();
    }
    /**
     * Returns the native input element.
     */
    async getInputElement() {
        return this.nativeInput;
    }
    /**
     * Returns true when the value meets required, minlength, maxlength, min, max, step, pattern and type.
     */
    async isValid() {
        return this.nativeInput ? this.nativeInput.validity.valid : true;
    }
    /**
     * Clears the value.
     */
    async clear() {
        this.value = '';
    }
    // The browser reads the host name attribute for the form data; inputName fills it when name is not set.
    inputNameChanged() {
        if (!this.name && this.inputName)
            this.name = this.inputName;
    }
    valueChanged(newValue) {
        var _a;
        const value = newValue || '';
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.setValue(value);
        this.uaiChange.emit({ value: this.encode ? escapeHtml.escapeHtml(value) : value });
    }
    // Native form validation of the host (submit or checkValidity) shows the error state.
    onInvalid() {
        this.showValidation(true);
    }
    componentWillLoad() {
        var _a;
        this.defaultValue = this.value || '';
        this.inputNameChanged();
        // Real browsers only: the Stencil mock DOM attaches internals without the form API.
        if (typeof ((_a = this.internals) === null || _a === void 0 ? void 0 : _a.setFormValue) === 'function') {
            this.formControl = new uaiFormControl.UaiFormControl({
                internals: this.internals,
                defaultValue: () => this.defaultValue,
                onReset: (value) => {
                    this.validationDanger = false;
                    this.value = value;
                },
                onDisabledChange: (disabled) => {
                    queueMicrotask(() => {
                        var _a, _b;
                        const formDisabled = (_b = (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.disabled) !== null && _b !== void 0 ? _b : disabled;
                        if (!this.disabled && this.disabledByForm !== formDisabled)
                            this.disabledByForm = formDisabled;
                    });
                },
            });
        }
        this.warnLegacyUsage();
    }
    componentDidRender() {
        if (this.nativeInput && this.nativeInput.value !== (this.value || '')) {
            this.nativeInput.value = this.value || '';
        }
        this.syncValidity();
    }
    formResetCallback() {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.reset();
    }
    formDisabledCallback(disabled) {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.setDisabled(disabled);
    }
    formStateRestoreCallback(state) {
        if (typeof state === 'string')
            this.value = state;
    }
    warnLegacyUsage() {
        for (const [prop, hint] of LEGACY_PROPS) {
            const value = this[prop];
            if (value !== undefined && value !== null)
                deprecation.warnDeprecated(TAG, prop, hint);
        }
        const legacy = LEGACY_TYPES[this.type];
        if (legacy)
            deprecation.warnDeprecated(TAG, `type=${this.type}`, `Use ${legacy.replacement}.`);
        if (!this.label && !this.ariaLabel) {
            deprecation.warnOnce(TAG, 'accessible-name', 'Fields without a visible label require an aria-label.');
        }
    }
    get nativeType() {
        if (TYPES.includes(this.type))
            return this.type;
        const legacy = LEGACY_TYPES[this.type];
        if (legacy)
            return legacy.native;
        deprecation.warnLegacyValue(TAG, 'type', this.type, 'text');
        return 'text';
    }
    // The suggestions as a list: an array from JS, a JSON array from HTML. Anything else offers nothing.
    get suggestionList() {
        let list = this.suggestions;
        if (typeof list === 'string') {
            try {
                list = JSON.parse(list);
            }
            catch (_a) {
                deprecation.warnOnce(TAG, 'suggestions', 'suggestions must be an array or a JSON array of strings.');
                return [];
            }
        }
        return Array.isArray(list) ? list.filter((item) => item !== null && item !== undefined).map(String) : [];
    }
    get sizeValue() {
        if (SIZES.includes(this.size))
            return this.size;
        deprecation.warnLegacyValue(TAG, 'size', this.size, 'medium');
        return 'medium';
    }
    // Message for the first failing constraint: the contract prop or, without it, the browser message.
    messageFor(validity) {
        const native = this.nativeInput.validationMessage;
        if (validity.valueMissing)
            return this.requiredErrorMessage || native;
        if (validity.tooShort)
            return this.minlengthErrorMessage || native;
        if (validity.rangeUnderflow)
            return this.minErrorMessage || native;
        if (validity.rangeOverflow)
            return this.maxErrorMessage || native;
        if (validity.stepMismatch)
            return this.stepErrorMessage || native;
        if (validity.typeMismatch && this.type === 'email')
            return this.emailErrorMessage || native;
        if (validity.badInput && this.type === 'number')
            return this.numberErrorMessage || native;
        return native;
    }
    syncValidity() {
        if (!this.nativeInput || !this.formControl)
            return;
        const validity = this.nativeInput.validity;
        if (!validity)
            return;
        const flags = {};
        for (const flag of VALIDITY_FLAGS)
            if (validity[flag])
                flags[flag] = true;
        this.formControl.setValidity(flags, validity.valid ? '' : this.messageFor(validity), this.nativeInput);
        if (this.validationDanger)
            this.showValidation(!validity.valid);
    }
    showValidation(show) {
        var _a;
        const validity = (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.validity;
        const danger = show && !!validity && !validity.valid;
        const text = danger ? this.messageFor(validity) : '';
        if (danger !== this.validationDanger)
            this.validationDanger = danger;
        if (text !== this.validationText)
            this.validationText = text;
    }
    counterState(length) {
        const rule = this.counterLengthRule;
        if (!rule || !this.maxlength)
            return null;
        const remaining = this.maxlength - length;
        if (rule.delete && remaining <= rule.delete.max)
            return 'delete';
        if (rule.warning && remaining >= rule.warning.min && remaining <= rule.warning.max)
            return 'warning';
        return null;
    }
    render() {
        const disabled = this.disabled || this.disabledByForm;
        const invalid = this.danger || this.validationDanger;
        const success = this.success && !invalid;
        const message = this.danger
            ? this.errorMessage || this.validationText
            : this.validationDanger
                ? this.validationText
                : success
                    ? this.successMessage
                    : this.helperMessage;
        const length = (this.value || '').length;
        const counterState = this.counterState(length);
        // The native list only finds a datalist in the same tree: it lives in the shadow root, next to the input.
        const suggestions = this.suggestionList;
        const listId = suggestions.length ? `${this.inputId}-suggestions` : null;
        const describedBy = [message && `${this.inputId}-message`, this.counterLength && `${this.inputId}-counter`]
            .filter(Boolean)
            .join(' ');
        return (index.h(index.Host, { key: '777c823a4f061e93f312b0097a56feca3f3608bf', "aria-disabled": disabled ? 'true' : null, class: {
                [`uai-input--size-${this.sizeValue}`]: true,
                'uai-input--danger': invalid,
                'uai-input--success': success,
                'uai-input--disabled': disabled,
                'uai-input--readonly': this.readonly && !disabled,
            } }, index.h("div", { key: '987d48e028df26a51cfa9b3d82309bcdcb5c2412', class: "input" }, this.label && (index.h("label", { key: '617e234de7c5ad612543a6328c70ad0bf828dd1f', class: "input__label", for: this.inputId }, index.h("uai-typo", { key: 'f6967d7352dda0ecf80c199e174aa0c8237ec8bd', variant: "caption", bold: "semibold", tag: "span", margin: false }, this.label))), index.h("div", { key: 'e4b2e913c8348ae4d86e09c2b41dd6b376c7a9c3', class: "input__control", part: "input-container", onClick: this.onControlClick }, this.icon && index.h("uai-icon", { key: '6245dcd14e0509e14784cbc8b72a1b623f007721', class: "input__icon", name: this.icon, size: "medium" }), index.h("slot", { key: '6a2afb60cedd4e185e1c8daf76464b08a79b5e54', name: "input-left" }), index.h("div", { key: 'a0eac4abbcb647a807ac56b81eba4c811a8ced63', class: "input__field" }, index.h("slot", { key: 'f1af4376834595f4464fd982d4f31d65046337fb', name: "inside-input-left" }), index.h("input", { key: 'd6a17ee709ce9541623c7bf95a6f710ba09ae806', id: this.inputId, ref: (input) => (this.nativeInput = input), class: "input__native", part: "input", type: this.nativeType, min: this.min, max: this.max, step: this.step, list: listId, minLength: this.minlength, maxLength: this.maxlength, pattern: this.pattern, value: this.value || '', placeholder: this.placeholder, autocapitalize: this.autoCapitalize, autocomplete: this.autoComplete, required: this.required, readOnly: this.readonly, disabled: disabled, "aria-label": this.label ? null : this.ariaLabel, "aria-invalid": invalid ? 'true' : null, "aria-describedby": describedBy || null, "data-test": this.dataTest, onInput: this.onInput, onBlur: this.onBlur, onFocus: this.onFocus, onKeyDown: this.onKeyDown }), listId && (index.h("datalist", { key: '900409d70984758bc692d71290d8f394d0cc514d', id: listId }, suggestions.map((suggestion) => (index.h("option", { value: suggestion })))))), this.counterLength && (index.h("uai-typo", { key: 'd34c08669a12dc98dd76bd1d7554c8932ab79b30', id: `${this.inputId}-counter`, class: { input__counter: true, [`input__counter--${counterState}`]: !!counterState }, variant: "caption", tag: "span", margin: false }, this.maxlength ? `${length}/${this.maxlength}` : `${length}`)), invalid && index.h("uai-icon", { key: '34ca0e42c268b93ecc1ce1fcc098da7c50ab89cd', class: "input__feedback", name: "error", theme: "outline", size: "medium" }), success && index.h("uai-icon", { key: 'afb531704689e64293f05f410681bfbfba238d03', class: "input__feedback", name: "checkball", theme: "solid", size: "medium" }), index.h("slot", { key: '3fc0a8648fc0a26951c6430fbaf9b93ea8908578', name: "input-right" })), message && (index.h("div", { key: 'ebb7265241a05d601ddb9043c417b06efc777724', id: `${this.inputId}-message`, class: "input__message", part: "input__message" }, index.h("uai-typo", { key: '97be4ff8ccf629fab1240d5d7b3feb6350e4f33c', variant: "caption", tag: "span", margin: false }, message))))));
    }
    static get delegatesFocus() { return true; }
    static get formAssociated() { return true; }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "inputName": [{
                "inputNameChanged": 0
            }],
        "value": [{
                "valueChanged": 0
            }]
    }; }
};
UaiInput.style = uaiInputCss();

exports.uai_input = UaiInput;
