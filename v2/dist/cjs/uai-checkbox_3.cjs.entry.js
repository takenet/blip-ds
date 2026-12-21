'use strict';

var index = require('./index-JW9Yq-qX.js');
var uaiFormControl = require('./uai-form-control-B_Rr3WRq.js');
var deprecation = require('./deprecation-sR0KZkQo.js');

const uaiCheckboxCss = () => `:host{display:-ms-inline-flexbox;display:inline-flex;color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree), sans-serif}.checkbox{display:-ms-inline-flexbox;display:inline-flex;min-height:var(--uai-control-height-short, 2rem);-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}.checkbox__box{position:relative;display:-ms-inline-flexbox;display:inline-flex;-ms-flex:none;flex:none;width:var(--uai-sizing-md, 1.25rem);height:var(--uai-sizing-md, 1.25rem)}.checkbox__control{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:inherit;z-index:1}.checkbox__indicator{position:relative;-webkit-box-sizing:border-box;box-sizing:border-box;display:grid;place-content:center;width:100%;height:100%;pointer-events:none;border:var(--uai-border-width-default, 1px) solid var(--uai-border-input, #adb4b8);border-radius:var(--uai-radius-md, 0.5rem);background:var(--uai-surface-paper, #ffffff);color:var(--uai-action-primary-foreground, #ffffff);cursor:inherit;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.checkbox__indicator{-webkit-transition:none;transition:none}}.checkbox__indicator::before{position:absolute;inset:calc(var(--uai-spacing-3xs, 0.125rem) - var(--uai-spacing-xs, 0.5rem) - var(--uai-border-width-default, 1px));border-radius:var(--uai-radius-full, 624.9375rem);background:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));content:"";opacity:0;pointer-events:none;-webkit-transform:scale(0.75);transform:scale(0.75);-webkit-transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.checkbox__indicator::before{-webkit-transition:none;transition:none}}.checkbox__indicator::after{-webkit-box-sizing:border-box;box-sizing:border-box;width:calc(var(--uai-sizing-md, 1.25rem) / 2);height:calc(var(--uai-sizing-md, 1.25rem) * 0.35);border:0 solid currentColor;border-left-width:var(--uai-border-width-thick, 2px);border-bottom-width:var(--uai-border-width-thick, 2px);content:"";-webkit-transform:translateY(calc(-1 * var(--uai-border-width-default, 1px))) rotate(-45deg);transform:translateY(calc(-1 * var(--uai-border-width-default, 1px))) rotate(-45deg);visibility:hidden}.checkbox__control:checked+.checkbox__indicator,.checkbox__control:indeterminate+.checkbox__indicator{border-width:var(--uai-border-width-thick, 2px);background:var(--uai-action-primary-default, #242729)}.checkbox__control:checked+.checkbox__indicator::before,.checkbox__control:indeterminate+.checkbox__indicator::before{inset:calc(var(--uai-spacing-3xs, 0.125rem) - var(--uai-spacing-xs, 0.5rem) - var(--uai-border-width-thick, 2px))}.checkbox__control:checked+.checkbox__indicator::after,.checkbox__control:indeterminate+.checkbox__indicator::after{visibility:visible}.checkbox__control:indeterminate+.checkbox__indicator::after{width:var(--uai-sizing-xs, 0.75rem);height:calc(var(--uai-sizing-md, 1.25rem) / 10);border:0;background:currentColor;-webkit-transform:none;transform:none}.checkbox__control:hover:not(:disabled)+.checkbox__indicator{border-color:var(--uai-action-primary-hover, #181a1b)}.checkbox__control:checked:hover:not(:disabled)+.checkbox__indicator,.checkbox__control:indeterminate:hover:not(:disabled)+.checkbox__indicator{border-color:var(--uai-action-primary-hover, #181a1b);background:var(--uai-action-primary-hover, #181a1b)}.checkbox__control:focus-visible+.checkbox__indicator{border-color:var(--uai-border-ring, #242729)}.checkbox__control:disabled+.checkbox__indicator{border-color:var(--uai-border-input, #adb4b8);background:var(--uai-surface-muted, #f2f3f3);color:var(--uai-content-disabled, #848e94);cursor:not-allowed}.checkbox__control:checked:disabled+.checkbox__indicator,.checkbox__control:indeterminate:disabled+.checkbox__indicator{border-color:var(--uai-border-input, #adb4b8);background:var(--uai-content-disabled, #848e94);color:var(--uai-surface-paper, #ffffff)}@media (forced-colors: active){.checkbox__control:checked+.checkbox__indicator,.checkbox__control:indeterminate+.checkbox__indicator{forced-color-adjust:none;border-color:SelectedItem;background:SelectedItem;color:SelectedItemText}.checkbox__control:disabled+.checkbox__indicator{border-color:GrayText;color:GrayText}}.checkbox:hover .checkbox__control:not(:disabled)+.checkbox__indicator::before,.checkbox__control:focus-visible:not(:disabled)+.checkbox__indicator::before{opacity:1;-webkit-transform:scale(1);transform:scale(1)}:host(.uai-checkbox--short) .checkbox__box{width:var(--uai-sizing-sm, 1rem);height:var(--uai-sizing-sm, 1rem)}:host(.uai-checkbox--short) .checkbox__indicator::after{width:calc(var(--uai-sizing-sm, 1rem) / 2);height:calc(var(--uai-sizing-sm, 1rem) * 0.35)}:host(.uai-checkbox--short) .checkbox__control:indeterminate+.checkbox__indicator::after{width:calc(var(--uai-sizing-sm, 1rem) * 0.6);height:calc(var(--uai-sizing-sm, 1rem) / 10)}:host(.uai-checkbox--short) .checkbox__indicator{border-radius:var(--uai-radius-sm, 0.25rem)}:host(.uai-checkbox--tall) .checkbox__box{width:var(--uai-sizing-lg, 1.5rem);height:var(--uai-sizing-lg, 1.5rem)}:host(.uai-checkbox--tall) .checkbox__indicator::after{width:calc(var(--uai-sizing-lg, 1.5rem) / 2);height:calc(var(--uai-sizing-lg, 1.5rem) * 0.35)}:host(.uai-checkbox--tall) .checkbox__control:indeterminate+.checkbox__indicator::after{width:calc(var(--uai-sizing-lg, 1.5rem) * 0.6);height:calc(var(--uai-sizing-lg, 1.5rem) / 10)}.checkbox__text{color:inherit;font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-body-base-line-height, 1.375rem)}:host(.uai-checkbox--disabled) .checkbox{cursor:not-allowed}:host(.uai-checkbox--disabled) .checkbox__text{color:var(--uai-content-disabled, #848e94)}.checkbox:hover .checkbox__control:not(:disabled)+.checkbox__indicator{border-color:var(--uai-action-primary-hover, #181a1b)}.checkbox:hover .checkbox__control:checked:not(:disabled)+.checkbox__indicator,.checkbox:hover .checkbox__control:indeterminate:not(:disabled)+.checkbox__indicator{border-color:var(--uai-action-primary-hover, #181a1b);background:var(--uai-action-primary-hover, #181a1b)}`;

let checkboxIds = 0;
const UaiCheckbox = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiChange = index.createEvent(this, "uaiChange");
        this.uaiInput = index.createEvent(this, "uaiInput");
        if (hostRef.$hostElement$["s-ei"]) {
            this.internals = hostRef.$hostElement$["s-ei"];
        }
        else {
            this.internals = hostRef.$hostElement$.attachInternals();
            hostRef.$hostElement$["s-ei"] = this.internals;
        }
        this.disabledByForm = false;
        this.invalid = false;
        this.defaultChecked = false;
        this.defaultIndeterminate = false;
        this.generatedId = `uai-checkbox-${++checkboxIds}`;
        /**
         * Control size. Use standard by default; pair with equally sized selection controls.
         * Avoid changing label typography to compensate for the control size.
         */
        this.size = 'standard';
        /**
         * If true, the checkbox is selected.
         */
        this.checked = false;
        /**
         * If true, the checkbox represents a partially selected set of child options.
         */
        this.indeterminate = false;
        /**
         * Value submitted when the checkbox is selected.
         */
        this.value = 'on';
        /**
         * If true, an unchecked checkbox blocks form submission.
         */
        this.required = false;
        /**
         * If true, the user cannot interact with the checkbox.
         */
        this.disabled = false;
        /**
         * Accessible name used when no visible label is provided.
         */
        this.ariaLabel = null;
        /**
         * Value of the data-test attribute on the native checkbox.
         */
        this.dataTest = null;
        this.onChange = (event) => {
            const input = event.currentTarget;
            this.setFromUser(this.indeterminate || input.checked);
        };
        this.onKeyDown = (event) => {
            if (event.key !== 'Enter' || event.isComposing || this.effectiveDisabled)
                return;
            event.preventDefault();
            void this.toggle();
        };
    }
    /**
     * Returns the native checkbox input.
     */
    async getInputElement() {
        return this.nativeInput;
    }
    /**
     * Returns whether the checkbox is selected.
     */
    async getValue() {
        return this.nativeInput ? this.nativeInput.checked : this.checked;
    }
    /**
     * Toggles the checkbox. When indeterminate, the next state is checked.
     */
    async toggle() {
        if (this.effectiveDisabled)
            return;
        this.setFromUser(this.indeterminate || !this.checked);
    }
    checkedChanged() {
        this.syncFormValue();
        this.syncValidity();
    }
    indeterminateChanged() {
        this.syncNativeState();
    }
    valueChanged() {
        this.syncFormValue();
    }
    requiredChanged() {
        this.syncValidity();
    }
    disabledChanged() {
        this.syncValidity();
    }
    onInvalid() {
        this.invalid = true;
    }
    componentWillLoad() {
        var _a;
        this.defaultChecked = this.checked;
        this.defaultIndeterminate = this.indeterminate;
        if (typeof ((_a = this.internals) === null || _a === void 0 ? void 0 : _a.setFormValue) === 'function') {
            this.formControl = new uaiFormControl.UaiFormControl({
                internals: this.internals,
                defaultValue: () => (this.defaultChecked ? this.value : null),
                onReset: (value) => {
                    this.checked = value !== null;
                    this.indeterminate = this.defaultIndeterminate;
                    this.invalid = false;
                },
                onDisabledChange: (disabled) => {
                    this.disabledByForm = disabled;
                    this.syncValidity();
                },
            });
        }
        if (!this.label && !this.ariaLabel) {
            deprecation.warnOnce('uai-checkbox', 'accessible-name', 'Checkbox without a visible label requires an aria-label.');
        }
    }
    componentDidRender() {
        this.syncNativeState();
        this.syncFormValue();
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
        this.checked = state !== null;
        this.indeterminate = false;
    }
    get effectiveDisabled() {
        return this.disabled || this.disabledByForm;
    }
    get inputId() {
        return this.refer || this.generatedId;
    }
    syncNativeState() {
        if (!this.nativeInput)
            return;
        this.nativeInput.indeterminate = this.indeterminate;
        this.nativeInput.checked = this.checked;
        this.nativeInput.disabled = this.effectiveDisabled;
    }
    syncFormValue() {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.setValue(this.checked ? this.value : null);
    }
    syncValidity() {
        const input = this.nativeInput;
        if (!input || !this.formControl)
            return;
        const invalid = this.required && !this.checked && !this.effectiveDisabled;
        const message = this.requiredErrorMessage || input.validationMessage;
        this.formControl.setValidity({ valueMissing: invalid }, invalid ? message : '', input);
        if (!invalid)
            this.invalid = false;
    }
    setFromUser(checked) {
        if (this.effectiveDisabled)
            return;
        this.checked = checked;
        this.indeterminate = false;
        this.invalid = false;
        this.syncNativeState();
        this.uaiChange.emit({ checked: this.checked, indeterminate: this.indeterminate });
    }
    render() {
        const disabled = this.effectiveDisabled;
        return (index.h(index.Host, { key: 'bfe834d85a522269cf215e9b4de62d54496056f2', "aria-disabled": disabled ? 'true' : null, "aria-invalid": this.invalid ? 'true' : null, class: {
                'uai-checkbox--disabled': disabled,
                'uai-checkbox--short': this.size === 'short',
                'uai-checkbox--tall': this.size === 'tall',
            } }, index.h("label", { key: 'ae5f76801b59250efef120ce5c9f263737f8f99a', class: "checkbox", part: "label" }, index.h("span", { key: '6941ca38f61299d47a520dc37560f2f03fb3a1ca', class: "checkbox__box" }, index.h("input", { key: 'd8bffd6d5d3cfa1ff5a83cd5021a04902cbcd009', id: this.inputId, class: "checkbox__control", part: "control", type: "checkbox", name: this.name, value: this.value, checked: this.checked, disabled: disabled, required: this.required, "aria-checked": this.indeterminate ? 'mixed' : String(this.checked), "aria-required": this.required ? 'true' : null, "aria-label": this.label ? null : this.ariaLabel, "data-test": this.dataTest, onChange: this.onChange, onKeyDown: this.onKeyDown, ref: (input) => (this.nativeInput = input) }), index.h("span", { key: '7f89050fd26bf7eaba090bd319023f152fb181f3', class: "checkbox__indicator", part: "indicator", "aria-hidden": "true" })), this.label && index.h("span", { key: '4610661e6f685aeac963864b7e41d695c79802a9', class: "checkbox__text" }, this.label))));
    }
    static get delegatesFocus() { return true; }
    static get formAssociated() { return true; }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "checked": [{
                "checkedChanged": 0
            }],
        "indeterminate": [{
                "indeterminateChanged": 0
            }],
        "value": [{
                "valueChanged": 0
            }],
        "required": [{
                "requiredChanged": 0
            }],
        "disabled": [{
                "disabledChanged": 0
            }]
    }; }
};
UaiCheckbox.style = uaiCheckboxCss();

const uaiRadioCss = () => `:host{display:-ms-inline-flexbox;display:inline-flex;color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree), sans-serif}.radio{display:-ms-inline-flexbox;display:inline-flex;min-height:var(--uai-control-height-short, 2rem);-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}.radio__control{position:relative;display:grid;-ms-flex:none;flex:none;width:var(--uai-sizing-md, 1.25rem);height:var(--uai-sizing-md, 1.25rem);place-items:center}.radio__control::before{position:absolute;inset:calc(var(--uai-spacing-3xs, 0.125rem) - var(--uai-spacing-xs, 0.5rem));border-radius:var(--uai-radius-full, 624.9375rem);background:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));content:"";opacity:0;pointer-events:none;-webkit-transform:scale(0.75);transform:scale(0.75);-webkit-transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.radio__control::before{-webkit-transition:none;transition:none}}.radio__input{position:relative;z-index:1;-webkit-box-sizing:border-box;box-sizing:border-box;display:grid;width:100%;height:100%;margin:0;border:var(--uai-border-width-default, 1px) solid var(--uai-border-input, #adb4b8);border-radius:50%;-webkit-appearance:none;-moz-appearance:none;appearance:none;background:var(--uai-surface-paper, #ffffff);cursor:inherit;place-content:center;-webkit-transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.radio__input{-webkit-transition:none;transition:none}}.radio__input:checked{border-width:var(--uai-border-width-thick, 2px);border-color:var(--uai-action-primary-default, #242729)}.radio__input:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-2xs, 0.25rem)}.radio__input:disabled{border-color:var(--uai-content-disabled, #848e94);background:var(--uai-surface-paper, #ffffff);cursor:not-allowed}.radio__input:checked:disabled{border-color:var(--uai-content-disabled, #848e94)}.radio__dot{position:absolute;z-index:2;width:50%;height:50%;border-radius:50%;background:var(--uai-action-primary-default, #242729);opacity:0;pointer-events:none;-webkit-transform:scale(0);transform:scale(0);-webkit-transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.radio__dot{-webkit-transition:none;transition:none}}:host(.uai-radio--short) .radio__control{width:var(--uai-sizing-sm, 1rem);height:var(--uai-sizing-sm, 1rem)}:host(.uai-radio--tall) .radio__control{width:var(--uai-sizing-lg, 1.5rem);height:var(--uai-sizing-lg, 1.5rem)}.radio__input:checked+.radio__dot{opacity:1;-webkit-transform:scale(1);transform:scale(1)}.radio__input:disabled:checked+.radio__dot{background:var(--uai-content-disabled, #848e94)}.radio__text{color:inherit;font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-body-base-line-height, 1.375rem)}:host(:not(.uai-radio--disabled):hover) .radio__control::before,.radio__control:has(.radio__input:focus-visible:not(:disabled))::before{opacity:1;-webkit-transform:scale(1);transform:scale(1)}:host(.uai-radio--disabled) .radio{cursor:not-allowed}:host(.uai-radio--disabled) .radio__text{color:var(--uai-content-disabled, #848e94)}@media (forced-colors: active){.radio__input:checked{border-color:SelectedItem;background:SelectedItem}.radio__input:checked+.radio__dot{background:SelectedItemText}.radio__input:disabled{border-color:GrayText}}`;

let radioIds = 0;
const UaiRadio = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiChange = index.createEvent(this, "uaiChange");
        this.uaiClickChange = index.createEvent(this, "uaiClickChange");
        if (hostRef.$hostElement$["s-ei"]) {
            this.internals = hostRef.$hostElement$["s-ei"];
        }
        else {
            this.internals = hostRef.$hostElement$.attachInternals();
            hostRef.$hostElement$["s-ei"] = this.internals;
        }
        this.groupTabIndex = 0;
        this.groupDisabled = false;
        this.disabledByForm = false;
        this.defaultValue = null;
        this.generatedId = `uai-radio-${++radioIds}`;
        /**
         * Control size. Use standard by default; pair with equally sized selection controls.
         * Avoid changing label typography to compensate for the control size.
         */
        this.size = 'standard';
        /**
         * If true, the radio is selected.
         */
        this.checked = false;
        /**
         * If true, the user cannot interact with the radio.
         */
        this.disabled = false;
        /**
         * Accessible name used when no visible label or slotted content is provided.
         */
        this.ariaLabel = null;
        /**
         * Value of the data-test attribute on the native radio.
         */
        this.dataTest = null;
        this.onClick = (event) => {
            if (this.effectiveDisabled)
                return;
            event.stopPropagation();
            void this.activate();
        };
        this.onKeyDown = (event) => {
            if (event.key !== 'Enter' || event.isComposing || this.effectiveDisabled)
                return;
            event.preventDefault();
            void this.activate();
        };
    }
    /**
     * Returns the native radio input.
     */
    async getInputElement() {
        return this.nativeInput;
    }
    /**
     * Returns whether the radio is selected.
     */
    async getValue() {
        return this.nativeInput ? this.nativeInput.checked : this.checked;
    }
    /**
     * Moves focus to the native radio input.
     */
    async setFocus() {
        var _a;
        (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.focus();
    }
    /**
     * Sets this option's position in the group's tab sequence.
     */
    async setTabIndex(value) {
        this.groupTabIndex = value;
    }
    /**
     * Applies the disabled state inherited from a UaiRadioGroup.
     */
    async setGroupDisabled(value) {
        this.groupDisabled = value;
    }
    /**
     * Selects this option from a user-driven group action.
     */
    async activate() {
        if (this.effectiveDisabled)
            return;
        this.checked = true;
        this.uaiClickChange.emit({ checked: true });
    }
    checkedChanged(value) {
        if (value)
            this.deselectStandalonePeers();
        this.syncFormValue();
        this.uaiChange.emit({ checked: value });
    }
    valueChanged() {
        this.syncFormValue();
    }
    componentWillLoad() {
        var _a, _b;
        this.defaultValue = this.checked && !this.isGrouped ? this.value : null;
        if (typeof ((_a = this.internals) === null || _a === void 0 ? void 0 : _a.setFormValue) === 'function') {
            this.formControl = new uaiFormControl.UaiFormControl({
                internals: this.internals,
                defaultValue: () => this.defaultValue,
                onReset: (value) => {
                    if (!this.isGrouped)
                        this.checked = value !== null;
                },
                onDisabledChange: (disabled) => {
                    this.disabledByForm = disabled;
                },
            });
        }
        if (!this.label && !this.ariaLabel && !((_b = this.el.textContent) === null || _b === void 0 ? void 0 : _b.trim())) {
            deprecation.warnOnce('uai-radio', 'accessible-name', 'Radio without visible label content requires an aria-label.');
        }
    }
    componentDidRender() {
        if (this.checked)
            this.deselectStandalonePeers();
        this.syncNativeState();
        this.syncFormValue();
    }
    formResetCallback() {
        var _a;
        if (!this.isGrouped)
            (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.reset();
    }
    formDisabledCallback(disabled) {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.setDisabled(disabled);
    }
    formStateRestoreCallback(state) {
        if (!this.isGrouped)
            this.checked = state !== null;
    }
    get effectiveDisabled() {
        const group = this.el.closest(`${index.transformTag("uai-radio-group")}`);
        return this.disabled || this.groupDisabled || this.disabledByForm || !!(group === null || group === void 0 ? void 0 : group.disabled);
    }
    get isGrouped() {
        return !!this.el.closest(`${index.transformTag("uai-radio-group")}`);
    }
    get inputId() {
        return this.refer || this.generatedId;
    }
    get formOwner() {
        const formId = this.el.getAttribute('form');
        const form = formId ? this.el.ownerDocument.getElementById(formId) : this.el.closest('form');
        return form instanceof HTMLFormElement ? form : null;
    }
    deselectStandalonePeers() {
        if (!this.name || this.isGrouped)
            return;
        const root = this.el.getRootNode();
        if (!(root instanceof Document || root instanceof ShadowRoot))
            return;
        for (const radio of Array.from(root.querySelectorAll(`${index.transformTag("uai-radio")}`))) {
            const formId = radio.getAttribute('form');
            const form = formId ? radio.ownerDocument.getElementById(formId) : radio.closest('form');
            if (radio !== this.el &&
                !radio.closest(`${index.transformTag("uai-radio-group")}`) &&
                radio.name === this.name &&
                form === this.formOwner) {
                radio.checked = false;
            }
        }
    }
    syncNativeState() {
        if (!this.nativeInput)
            return;
        this.nativeInput.checked = this.checked;
        this.nativeInput.disabled = this.effectiveDisabled;
        this.nativeInput.tabIndex = this.groupTabIndex;
    }
    syncFormValue() {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.setValue(this.checked && !this.isGrouped ? this.value : null);
    }
    render() {
        var _a;
        const disabled = this.effectiveDisabled;
        const hasVisibleName = !!(this.label || ((_a = this.el.textContent) === null || _a === void 0 ? void 0 : _a.trim()));
        return (index.h(index.Host, { key: '4052115d387ad36bc3c6b296806914962875b4fd', "aria-disabled": disabled ? 'true' : null, class: {
                'uai-radio--disabled': disabled,
                'uai-radio--checked': this.checked,
                'uai-radio--short': this.size === 'short',
                'uai-radio--tall': this.size === 'tall',
            } }, index.h("label", { key: 'b59dfbd6c70ff6d2fbe02ac23cf2730e7feda15b', class: "radio", part: "label" }, index.h("span", { key: '6e1eb32ae7cd088d7c8cbf1c16735a98c867d312', class: "radio__control", part: "control" }, index.h("input", { key: 'ab363193a183e6cf4245872625ec69e48e1353ad', id: this.inputId, class: "radio__input", part: "input", type: "radio", value: this.value, name: this.isGrouped ? undefined : this.name, checked: this.checked, disabled: disabled, tabIndex: this.groupTabIndex, "aria-label": hasVisibleName ? null : this.ariaLabel, "data-test": this.dataTest, onClick: this.onClick, onKeyDown: this.onKeyDown, ref: (input) => (this.nativeInput = input) }), index.h("span", { key: '3db0b3845a3707726cfb449b5a4020feb4bdcd01', class: "radio__dot", "aria-hidden": "true" })), index.h("span", { key: '249347087a596273a60db087bdb2a4078696fed9', class: "radio__text" }, this.label, index.h("slot", { key: '33ddf0728d4f263e1e85ddddf32226de2e0c94fa' })))));
    }
    static get delegatesFocus() { return true; }
    static get formAssociated() { return true; }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "checked": [{
                "checkedChanged": 0
            }],
        "value": [{
                "valueChanged": 0
            }]
    }; }
};
UaiRadio.style = uaiRadioCss();

const uaiSwitchCss = () => `:host{display:-ms-inline-flexbox;display:inline-flex;vertical-align:middle}.switch__label{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree), sans-serif;cursor:pointer;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}.switch__text{font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-body-base-line-height, 1.375rem)}:host([aria-disabled=true]) .switch__label{color:var(--uai-content-disabled, #848e94);cursor:not-allowed}.switch{position:relative;display:-ms-inline-flexbox;display:inline-flex;width:var(--uai-sizing-2xl, 2.5rem);height:var(--uai-sizing-md, 1.25rem);cursor:pointer;-ms-flex:none;flex:none}.switch--short{width:var(--uai-sizing-xl, 2rem);height:var(--uai-sizing-sm, 1rem)}.switch--tall{width:var(--uai-sizing-3xl, 3rem);height:var(--uai-sizing-lg, 1.5rem)}.switch__input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:inherit}.switch__track{-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;height:100%;padding:var(--uai-spacing-3xs, 0.125rem);border-radius:var(--uai-radius-full, 624.9375rem);background:var(--uai-border-input, #adb4b8);pointer-events:none;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.switch__track{-webkit-transition:none;transition:none}}.switch__handle{position:relative;width:var(--uai-sizing-sm, 1rem);height:100%;border-radius:var(--uai-radius-full, 624.9375rem);background:var(--uai-action-primary-foreground, #ffffff);-webkit-transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.switch__handle{-webkit-transition:none;transition:none}}.switch__handle::before{position:absolute;inset:0;border-radius:var(--uai-radius-full, 624.9375rem);-webkit-box-shadow:0 0 0 calc(4 * var(--uai-border-width-thick, 2px)) var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));box-shadow:0 0 0 calc(4 * var(--uai-border-width-thick, 2px)) var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));content:"";opacity:0;pointer-events:none;-webkit-transform:scale(0.75);transform:scale(0.75);-webkit-transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.switch__handle::before{-webkit-transition:none;transition:none}}.switch--short .switch__handle{width:var(--uai-sizing-xs, 0.75rem)}.switch--tall .switch__handle{width:var(--uai-sizing-md, 1.25rem)}.switch__input:checked+.switch__track{background:var(--uai-action-primary-default, #242729)}.switch__input:checked+.switch__track .switch__handle{-webkit-transform:translateX(calc(var(--uai-sizing-md, 1.25rem)));transform:translateX(calc(var(--uai-sizing-md, 1.25rem)))}.switch--short .switch__input:checked+.switch__track .switch__handle{-webkit-transform:translateX(var(--uai-sizing-sm, 1rem));transform:translateX(var(--uai-sizing-sm, 1rem))}.switch--tall .switch__input:checked+.switch__track .switch__handle{-webkit-transform:translateX(var(--uai-sizing-lg, 1.5rem));transform:translateX(var(--uai-sizing-lg, 1.5rem))}.switch__input:focus-visible+.switch__track{outline:var(--uai-border-width-default, 1px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}.switch__label:hover .switch__input:not(:disabled)+.switch__track .switch__handle::before,.switch__input:focus-visible:not(:disabled)+.switch__track .switch__handle::before{opacity:1;-webkit-transform:scale(1);transform:scale(1)}.switch__input:disabled{cursor:not-allowed}.switch__input:disabled+.switch__track{background:var(--uai-content-disabled, #848e94)}@media (forced-colors: active){.switch__track{border:var(--uai-border-width-default, 1px) solid ButtonText;background:Canvas;forced-color-adjust:none}.switch__handle{background:ButtonText}.switch__input:checked+.switch__track{background:Highlight}.switch__input:checked+.switch__track .switch__handle{background:HighlightText}.switch__input:disabled+.switch__track{border-color:GrayText;background:Canvas}.switch__input:disabled+.switch__track .switch__handle{background:GrayText}}`;

let switchIds = 0;
const UaiSwitch = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiChange = index.createEvent(this, "uaiChange");
        if (hostRef.$hostElement$["s-ei"]) {
            this.internals = hostRef.$hostElement$["s-ei"];
        }
        else {
            this.internals = hostRef.$hostElement$.attachInternals();
            hostRef.$hostElement$["s-ei"] = this.internals;
        }
        this.disabledByForm = false;
        this.defaultChecked = false;
        this.generatedId = `uai-switch-${++switchIds}`;
        /** Relative control size. Use standard by default; pair with adjacent controls. Avoid custom dimensions. */
        this.size = 'standard';
        /** Current on/off state. Use for controlled settings; pair with uaiChange. Avoid treating it as an action. */
        this.checked = false;
        /** Prevents interaction. Use for unavailable settings; pair with explanatory text. Avoid hiding restrictions. */
        this.disabled = false;
        /** Submitted value when on. Use with name; pair with form association. Avoid depending on unchecked submission. */
        this.value = 'on';
        /** Accessible setting name when no visible label is provided. Avoid unnamed switches. */
        this.ariaLabel = null;
        /** Test selector on the native input. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dataTest = null;
        this.onChange = () => {
            if (!this.effectiveDisabled)
                this.checked = this.nativeInput.checked;
        };
        this.onKeyDown = (event) => {
            if (event.key !== 'Enter' || event.repeat || event.isComposing || this.effectiveDisabled)
                return;
            event.preventDefault();
            this.checked = !this.checked;
        };
    }
    /** Returns the native input. Use for focus; pair with accessible naming. Avoid modifying its visual styles. */
    async getInputElement() {
        return this.nativeInput;
    }
    /** Returns the on/off state. Use for imperative consumers; pair with uaiChange. Avoid polling. */
    async getValue() {
        return this.checked;
    }
    checkedChanged() {
        this.syncFormValue();
        this.uaiChange.emit({ checked: this.checked });
    }
    valueChanged() {
        this.syncFormValue();
    }
    componentWillLoad() {
        var _a;
        this.defaultChecked = this.checked;
        if (typeof ((_a = this.internals) === null || _a === void 0 ? void 0 : _a.setFormValue) === 'function') {
            this.formControl = new uaiFormControl.UaiFormControl({
                internals: this.internals,
                defaultValue: () => (this.defaultChecked ? this.value : null),
                onReset: (value) => {
                    this.checked = value !== null;
                },
                onDisabledChange: (disabled) => {
                    this.disabledByForm = disabled;
                },
            });
        }
        if (!this.label && !this.ariaLabel) {
            deprecation.warnOnce('uai-switch', 'accessible-name', 'Switch requires a label or aria-label describing the setting.');
        }
    }
    componentDidRender() {
        this.syncFormValue();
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
        this.checked = state !== null;
    }
    syncFormValue() {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.setValue(this.checked ? this.value : null);
    }
    get effectiveDisabled() {
        return this.disabled || this.disabledByForm;
    }
    render() {
        const size = ['short', 'standard', 'tall'].includes(this.size) ? this.size : 'standard';
        if (size !== this.size) {
            deprecation.warnOnce('uai-switch', 'size', `Unknown size "${this.size}". Use short, standard or tall; falling back to standard.`);
        }
        return (index.h(index.Host, { key: '591d7023f345afe201464cf520515ec688c52f25', "aria-disabled": this.effectiveDisabled ? 'true' : null }, index.h("label", { key: '9cb0b5e3830579c8f6e3b3009789b4819c07b6c9', class: "switch__label", part: "label" }, index.h("span", { key: 'cb2578578f8ede07a0dad7ed01793af0a0d055fb', class: `switch switch--${size}` }, index.h("input", { key: '851a2c06238c8d4f200ef01ca7c242e6b1a10657', ref: (input) => (this.nativeInput = input), id: this.refer || this.generatedId, class: "switch__input", part: "control", type: "checkbox", name: this.name, value: this.value, role: "switch", checked: this.checked, disabled: this.effectiveDisabled, "aria-checked": String(this.checked), "aria-label": this.ariaLabel, "data-test": this.dataTest, onChange: this.onChange, onKeyDown: this.onKeyDown }), index.h("span", { key: 'bccaead00927621ad43af4be51ac7e29b4d37131', class: "switch__track", part: "track", "aria-hidden": "true" }, index.h("span", { key: '54d213bd505ee1cc8605fda00123a3ec28f4019b', class: "switch__handle", part: "handle" }))), this.label && index.h("span", { key: '9a38435525e9c37c1865795d602dc73585b9c8de', class: "switch__text" }, this.label))));
    }
    static get delegatesFocus() { return true; }
    static get formAssociated() { return true; }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "checked": [{
                "checkedChanged": 0
            }],
        "value": [{
                "valueChanged": 0
            }]
    }; }
};
UaiSwitch.style = uaiSwitchCss();

exports.uai_checkbox = UaiCheckbox;
exports.uai_radio = UaiRadio;
exports.uai_switch = UaiSwitch;
