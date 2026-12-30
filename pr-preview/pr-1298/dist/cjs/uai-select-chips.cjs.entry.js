'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-sR0KZkQo.js');
var validations = require('./validations-CfqvGsS0.js');
var uaiFormControl = require('./uai-form-control-B_Rr3WRq.js');
var uaiOverlay = require('./uai-overlay-BrJPYq2J.js');

const uaiSelectChipsCss = () => `:host{--input-height:var(--uai-control-height-medium, 2.5rem);--input-background:var(--uai-surface-paper, #ffffff);--input-border:var(--uai-border-input, #adb4b8);--input-content:var(--uai-content-primary, #242729);--input-label:var(--uai-content-primary, #242729);--input-message:var(--uai-content-secondary, #5f676d);--input-feedback:var(--input-content);--input-halo:color-mix(     in srgb,     var(--uai-border-ring, #242729) calc(var(--uai-opacity-focus-ring, 0.3) * 100%),     transparent   );display:block;-webkit-box-sizing:border-box;box-sizing:border-box;width:var(--uai-select-chips-width, 100%);max-width:100%;min-width:0}:host(.uai-select-chips--size-short){--input-height:var(--uai-control-height-short, 2rem)}:host(.uai-select-chips--danger){--input-border:var(--uai-feedback-error, #b91c1c);--input-label:var(--uai-feedback-error, #b91c1c);--input-message:var(--uai-feedback-error, #b91c1c);--input-feedback:var(--uai-feedback-error, #b91c1c);--input-halo:color-mix(     in srgb,     var(--uai-feedback-error, #b91c1c) calc(var(--uai-opacity-focus-ring, 0.3) * 100%),     transparent   )}:host(.uai-select-chips--success){--input-border:var(--uai-feedback-success, #047857);--input-message:var(--uai-feedback-success, #047857);--input-feedback:var(--uai-feedback-success, #047857)}:host(.uai-select-chips--disabled){--input-border:var(--uai-border-default, #e4e6e7);opacity:var(--uai-opacity-disabled, 0.5)}.select{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-2xs, 0.25rem)}.select__label,.select__message,.option{--uai-typo-color:currentColor}.select__label{padding:0 var(--uai-spacing-xs, 0.5rem);color:var(--input-label)}.select__message{padding:0 var(--uai-spacing-xs, 0.5rem);color:var(--input-message)}.select__control{display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);min-height:var(--input-height);padding:var(--uai-spacing-2xs, 0.25rem) var(--uai-spacing-xs, 0.5rem);border:var(--uai-border-width-default, 1px) solid var(--input-border);border-radius:var(--uai-radius-lg, 0.75rem);background-color:var(--input-background);color:var(--input-content);cursor:text;-webkit-transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.select__control{-webkit-transition:none;transition:none}}.select__control:focus-within,:host(.uai-select-chips--open) .select__control{--input-border:var(--uai-border-ring, #242729);-webkit-box-shadow:0 0 0 var(--uai-border-width-thick, 2px) var(--input-halo);box-shadow:0 0 0 var(--uai-border-width-thick, 2px) var(--input-halo)}@media (forced-colors: active){.select__control:focus-within{-webkit-box-shadow:none;box-shadow:none;outline:var(--uai-border-width-thick, 2px) solid CanvasText}}:host(.uai-select-chips--danger) .select__control:focus-within,:host(.uai-select-chips--danger.uai-select-chips--open) .select__control{--input-border:var(--uai-feedback-error, #b91c1c)}:host(:not(.uai-select-chips--disabled):not(.uai-select-chips--danger):not(.uai-select-chips--success)) .select__control:hover:not(:focus-within){--input-border:var(--uai-content-secondary, #5f676d)}:host(.uai-select-chips--disabled) .select__control{cursor:not-allowed}.select__icon,.select__feedback,.select__toggle,.select__arrow{-ms-flex:none;flex:none}.select__icon{color:var(--input-content)}.select__feedback{color:var(--input-feedback)}.select__field{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-2xs, 0.25rem);min-width:0;max-height:calc(3 * var(--uai-control-height-medium, 2.5rem));overflow-y:auto}.select__input{-ms-flex:1 1 0px;flex:1 1 0;-webkit-box-sizing:border-box;box-sizing:border-box;min-width:var(--uai-sizing-xl, 2rem);margin:0;padding:0;border:0;outline:none;background:transparent;color:inherit;font-family:var(--uai-font-family-sans, Figtree), sans-serif;font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-body-base-line-height, 1.375rem);text-overflow:ellipsis;-webkit-appearance:none;-moz-appearance:none;appearance:none}.select__input::-webkit-input-placeholder{color:var(--uai-content-placeholder, #adb4b8);opacity:1}.select__input::-moz-placeholder{color:var(--uai-content-placeholder, #adb4b8);opacity:1}.select__input:-ms-input-placeholder{color:var(--uai-content-placeholder, #adb4b8);opacity:1}.select__input::-ms-input-placeholder{color:var(--uai-content-placeholder, #adb4b8);opacity:1}.select__input::placeholder{color:var(--uai-content-placeholder, #adb4b8);opacity:1}.select__input:disabled{cursor:not-allowed;opacity:1;-webkit-text-fill-color:currentColor}.select__toggle{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;margin:0;padding:0;border:0;background:transparent;color:var(--uai-content-secondary, #5f676d);cursor:pointer}.select__toggle:disabled{cursor:not-allowed}.select__arrow{-webkit-transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:-webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.select__arrow{-webkit-transition:none;transition:none}}:host(.uai-select-chips--open) .select__arrow{-webkit-transform:rotate(180deg);transform:rotate(180deg)}.chips{display:contents;margin:0;padding:0;list-style:none}.chip{display:-ms-inline-flexbox;display:inline-flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-2xs, 0.25rem);max-width:100%;padding:var(--uai-spacing-3xs, 0.125rem) var(--uai-spacing-3xs, 0.125rem) var(--uai-spacing-3xs, 0.125rem) var(--uai-spacing-xs, 0.5rem);border:var(--uai-border-width-default, 1px) solid transparent;border-radius:var(--uai-radius-full, 624.9375rem);background:var(--uai-surface-muted, #f2f3f3);color:var(--uai-content-secondary, #5f676d);font-family:var(--uai-font-family-sans, Figtree), sans-serif;font-size:var(--uai-caption-font-size, 0.75rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-caption-line-height, 1.25rem)}.chip--invalid{border-color:var(--uai-feedback-error, #b91c1c);color:var(--uai-feedback-error, #b91c1c)}@media (forced-colors: active){.chip{border-color:CanvasText}}.chip__label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.chip__remove{display:-ms-inline-flexbox;display:inline-flex;-ms-flex:none;flex:none;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:var(--uai-sizing-md, 1.25rem);height:var(--uai-sizing-md, 1.25rem);margin:0;padding:0;border:0;border-radius:var(--uai-radius-full, 624.9375rem);background:transparent;color:inherit;font:inherit;font-weight:var(--uai-font-weight-semibold, 600);cursor:pointer;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.chip__remove{-webkit-transition:none;transition:none}}.chip__remove:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}.chip__remove:hover{background:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08))}.list{--uai-overlay-gap:var(--uai-spacing-2xs, 0.25rem);--uai-overlay-margin:var(--uai-spacing-xs, 0.5rem);position:fixed;inset:auto;-webkit-box-sizing:border-box;box-sizing:border-box;margin:0;padding:0;border:0;overflow:auto;background:transparent;color:inherit;opacity:0;-webkit-transition:opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), display var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete, overlay var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete;transition:opacity var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), display var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete, overlay var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) allow-discrete}.list:not(.uai-overlay--open){display:none}.list.uai-overlay--open{opacity:1}@starting-style{.list.uai-overlay--open{opacity:0}}@media (prefers-reduced-motion: reduce){.list{-webkit-transition:none;transition:none}}.list{border:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-radius:var(--uai-radius-lg, 0.75rem);background:var(--uai-surface-paper, #ffffff);-webkit-box-shadow:var(--uai-elevation-2, 0px 6px 16px -4px rgba(0, 0, 0, 0.16));box-shadow:var(--uai-elevation-2, 0px 6px 16px -4px rgba(0, 0, 0, 0.16));color:var(--uai-content-primary, #242729)}@media (forced-colors: active){.list{border-color:CanvasText}}.list{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-2xs, 0.25rem);max-height:calc(5 * var(--uai-control-height-medium, 2.5rem));padding:var(--uai-spacing-xs, 0.5rem);list-style:none;outline:none}.list[hidden]{display:none}.option{display:-ms-flexbox;display:flex;-ms-flex:none;flex:none;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);padding:var(--uai-spacing-xs, 0.5rem);border-radius:var(--uai-radius-lg, 0.75rem);cursor:pointer}.option:hover:not(.option--disabled):not(.option--empty),.option--active{background:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08))}.option--disabled,.option--empty{color:var(--uai-content-disabled, #848e94);cursor:default}.option--disabled{cursor:not-allowed}@media (forced-colors: active){.option--active{outline:var(--uai-border-width-thick, 2px) solid Highlight}}.option__icon{-ms-flex:none;flex:none}.option__label{-ms-flex:1 1 auto;flex:1 1 auto;min-width:0}`;

const TAG = 'uai-select-chips';
const SIZES = ['short', 'medium'];
const LANGUAGES = ['pt_BR', 'en_US', 'es_ES'];
const TEXTS = {
    pt_BR: {
        remove: (value) => `Remover ${value}`,
        email: 'Use apenas e-mails válidos.',
        required: 'Selecione pelo menos uma opção.',
        notFound: 'Nenhum resultado encontrado',
    },
    en_US: {
        remove: (value) => `Remove ${value}`,
        email: 'Use only valid e-mails.',
        required: 'Select at least one option.',
        notFound: 'No results found',
    },
    es_ES: {
        remove: (value) => `Quitar ${value}`,
        email: 'Use solo correos electrónicos válidos.',
        required: 'Seleccione al menos una opción.',
        notFound: 'No se encontraron resultados',
    },
};
let instances = 0;
const normalize = (text) => String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
const parseChips = (raw) => {
    if (!raw)
        return [];
    if (Array.isArray(raw))
        return raw.map(String);
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.map(String) : [];
    }
    catch (_a) {
        return [];
    }
};
const parseOptions = (raw) => {
    if (!raw)
        return [];
    if (Array.isArray(raw))
        return raw;
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    }
    catch (_a) {
        return [];
    }
};
const UaiSelectChips = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiChange = index.createEvent(this, "uaiChange");
        this.uaiChangeChips = index.createEvent(this, "uaiChangeChips");
        this.uaiCancel = index.createEvent(this, "uaiCancel");
        this.uaiFocus = index.createEvent(this, "uaiFocus");
        this.uaiBlur = index.createEvent(this, "uaiBlur");
        this.uaiSelectChipsInput = index.createEvent(this, "uaiSelectChipsInput");
        this.uaiSubmit = index.createEvent(this, "uaiSubmit");
        if (hostRef.$hostElement$["s-ei"]) {
            this.internals = hostRef.$hostElement$["s-ei"];
        }
        else {
            this.internals = hostRef.$hostElement$.attachInternals();
            hostRef.$hostElement$["s-ei"] = this.internals;
        }
        this.isOpen = false;
        this.activeIndex = -1;
        this.internalChips = [];
        this.internalOptions = [];
        this.slottedOptions = [];
        this.validationDanger = false;
        this.disabledByForm = false;
        this.defaultChips = [];
        this.selectId = `uai-select-chips-${++instances}`;
        /** Selected values displayed as removable chips. Accepts an array or JSON array string. */
        this.chips = [];
        /** Prefix displayed before a new option when canAddNew is true. */
        this.newPrefix = '';
        /** Current filter/input text before turning into a chip. */
        this.value = '';
        /** Error state. Use together with errorMessage; avoid color alone to explain the problem. */
        this.danger = false;
        /** Success state. Use after a valid selection; pair with successMessage. */
        this.success = false;
        /** Error message shown below the field while danger is true. */
        this.errorMessage = '';
        /** Prevents opening, typing and removing chips. */
        this.disabled = false;
        /** Visible label above the field. Pair with helperMessage; omit only when ariaLabel names the field. */
        this.label = '';
        /** Optional leading UAI icon name inside the field. */
        this.icon = '';
        /** When true, accepts duplicate chips. When false (default), ignores case-insensitive duplicates. */
        this.duplicated = false;
        /** Allows creating a new chip when the typed text does not match an existing option. */
        this.canAddNew = true;
        /** Validation mode: 'text' (default) or 'email'. */
        this.type = 'text';
        /** Pattern that splits pasted or typed text into multiple chips. Default: comma or semicolon. */
        this.delimiters = /,|;/;
        /** Helper text shown below the field when no error or success state is active. */
        this.helperMessage = '';
        /** Success text shown below the field while success is true. */
        this.successMessage = '';
        /** Legacy alias for name. */
        this.inputName = '';
        /** Text shown when there are no chips and no typed value. */
        this.placeholder = '';
        /** Placement preference for the dropdown list: 'auto' (default), 'top' or 'bottom'. */
        this.optionsPosition = 'auto';
        /** Field height: 'medium' (default) or 'short' for dense toolbars. */
        this.size = 'medium';
        /** Requires at least one chip before the form is valid. */
        this.required = false;
        /** Language for built-in accessible labels and validation messages: 'pt_BR' (default), 'en_US' or 'es_ES'. */
        this.language = 'pt_BR';
        /** Accessible name when label is omitted. */
        this.ariaLabel = null;
        /** Test selector applied to the native text input. */
        this.dataTest = null;
        this.handleControlClick = () => {
            var _a;
            if (this.effectiveDisabled)
                return;
            (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.focus();
            this.open();
        };
        this.handleInput = (event) => {
            const inputEvent = event;
            const target = event.target;
            let nextValue = target.value;
            if (this.delimiters && this.delimiters.test(nextValue)) {
                this.addChipsFromText(nextValue);
                nextValue = '';
                target.value = '';
            }
            this.value = nextValue;
            if (this.hasDropdownContent) {
                if (!this.isOpen)
                    this.open();
            }
            else if (this.isOpen) {
                this.close();
            }
            this.activeIndex = -1;
            this.uaiSelectChipsInput.emit(inputEvent);
        };
        this.handleKeyDown = (event) => {
            if (this.effectiveDisabled)
                return;
            const filtered = this.filteredOptions;
            const hasCreateRow = this.canCreateCurrentValue;
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                if (!this.isOpen)
                    this.open();
                this.moveActiveIndex(1, filtered, hasCreateRow);
                return;
            }
            if (event.key === 'ArrowUp') {
                event.preventDefault();
                if (!this.isOpen)
                    this.open();
                this.moveActiveIndex(-1, filtered, hasCreateRow);
                return;
            }
            if (event.key === 'Enter') {
                event.preventDefault();
                if (this.activeIndex >= 0 && this.activeIndex < filtered.length) {
                    this.selectOption(filtered[this.activeIndex]);
                }
                else if (this.activeIndex === -1 &&
                    filtered.length === 1 &&
                    !filtered[0].disabled &&
                    (this.value || '').trim()) {
                    this.selectOption(filtered[0]);
                }
                else if (hasCreateRow && (this.activeIndex === filtered.length || this.activeIndex === -1)) {
                    this.addChipsFromText((this.value || '').trim());
                    this.value = '';
                    this.activeIndex = -1;
                    if (!this.hasDropdownContent)
                        this.close();
                }
                this.uaiSubmit.emit();
                return;
            }
            if (event.key === 'Backspace' && !(this.value || '') && this.internalChips.length > 0) {
                this.removeChipAt(this.internalChips.length - 1);
                return;
            }
            if (event.key === 'Escape' && this.isOpen) {
                event.preventDefault();
                this.close('escape');
            }
        };
        this.handleFocus = () => {
            this.uaiFocus.emit();
        };
        this.handleBlur = (event) => {
            var _a;
            const related = event.relatedTarget;
            if (related && ((_a = this.el.shadowRoot) === null || _a === void 0 ? void 0 : _a.contains(related)))
                return;
            this.close();
            this.uaiBlur.emit();
        };
    }
    optionsChanged() {
        this.internalOptions = parseOptions(this.options);
    }
    chipsChanged() {
        this.internalChips = parseChips(this.chips);
        this.syncFormState();
    }
    validationConfigChanged() {
        this.syncFormState();
    }
    componentWillLoad() {
        var _a;
        this.internalOptions = parseOptions(this.options);
        this.internalChips = parseChips(this.chips);
        this.defaultChips = [...this.internalChips];
        this.readSlottedOptions();
        if (typeof ((_a = this.internals) === null || _a === void 0 ? void 0 : _a.setFormValue) === 'function') {
            this.formControl = new uaiFormControl.UaiFormControl({
                internals: this.internals,
                defaultValue: () => (this.defaultChips.length ? this.defaultChips.join(',') : null),
                onReset: () => {
                    this.internalChips = [...this.defaultChips];
                    this.chips = [...this.defaultChips];
                    this.value = '';
                    this.validationDanger = false;
                    this.syncFormState();
                },
                onDisabledChange: (disabled) => {
                    queueMicrotask(() => {
                        var _a, _b;
                        const formDisabled = (_b = (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.disabled) !== null && _b !== void 0 ? _b : disabled;
                        if (!this.disabled && this.disabledByForm !== formDisabled)
                            this.disabledByForm = formDisabled;
                        if (formDisabled)
                            this.close();
                    });
                },
            });
        }
        this.syncFormState();
    }
    componentDidLoad() {
        if (this.controlEl && this.listEl) {
            this.overlay = new uaiOverlay.UaiOverlay({
                trigger: this.controlEl,
                panel: this.listEl,
                matchTriggerWidth: true,
                side: this.optionsPosition === 'top' ? 'top' : this.optionsPosition === 'bottom' ? 'bottom' : undefined,
                onClose: (reason) => this.handleOverlayClose(reason),
            });
            if (typeof ResizeObserver !== 'undefined') {
                this.resizeObserver = new ResizeObserver(() => {
                    var _a;
                    if (this.isOpen)
                        (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.update();
                });
            }
        }
        if (typeof MutationObserver !== 'undefined') {
            this.observer = new MutationObserver(() => this.readSlottedOptions());
        }
        this.observe();
    }
    // Moving the element in the DOM disconnects and reconnects it: the observers start again. The overlay needs nothing
    // here, UaiOverlay sets the panel up again on the next open.
    connectedCallback() {
        if (!this.observer && !this.resizeObserver)
            return;
        this.readSlottedOptions();
        this.observe();
    }
    observe() {
        var _a, _b, _c;
        if (this.controlEl && this.listEl) {
            (_a = this.resizeObserver) === null || _a === void 0 ? void 0 : _a.observe(this.controlEl);
            (_b = this.resizeObserver) === null || _b === void 0 ? void 0 : _b.observe(this.listEl);
        }
        (_c = this.observer) === null || _c === void 0 ? void 0 : _c.observe(this.el, { childList: true, subtree: true, characterData: true, attributes: true });
    }
    componentDidRender() {
        var _a;
        if (this.isOpen && this.overlay && !this.overlay.isOpen) {
            this.overlay.open();
        }
        if (this.isOpen) {
            (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.update();
        }
    }
    disconnectedCallback() {
        var _a, _b, _c;
        (_a = this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
        (_b = this.resizeObserver) === null || _b === void 0 ? void 0 : _b.disconnect();
        (_c = this.overlay) === null || _c === void 0 ? void 0 : _c.destroy();
    }
    formDisabledCallback(disabled) {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.setDisabled(disabled);
    }
    formResetCallback() {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.reset();
    }
    /** Returns whether all selected chips satisfy required and type validations. */
    async isValid() {
        return this.validateChips();
    }
    /** Returns the current array of selected chip labels. */
    async getChips() {
        return [...this.internalChips];
    }
    /** Clears all selected chips and the typed filter text. */
    async clear() {
        this.updateChips([]);
        this.value = '';
    }
    /** Adds a chip programmatically (or commits the current typed value when omitted). */
    async add(value) {
        var _a;
        const target = ((_a = value !== null && value !== void 0 ? value : this.value) !== null && _a !== void 0 ? _a : '').trim();
        if (target)
            this.addChipsFromText(target);
        this.value = '';
    }
    /** Moves focus to the internal text input. */
    async setFocus() {
        var _a;
        (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.focus();
    }
    /** Removes focus from the internal text input. */
    async removeFocus() {
        var _a;
        (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.blur();
    }
    get effectiveDisabled() {
        return Boolean(this.disabled || this.disabledByForm);
    }
    get resolvedSize() {
        if (SIZES.includes(this.size))
            return this.size;
        deprecation.warnLegacyValue(TAG, 'size', this.size, 'medium');
        return 'medium';
    }
    get resolvedLanguage() {
        if (LANGUAGES.includes(this.language))
            return this.language;
        deprecation.warnLegacyValue(TAG, 'language', this.language, 'pt_BR');
        return 'pt_BR';
    }
    get allOptions() {
        return this.internalOptions.length > 0 ? this.internalOptions : this.slottedOptions;
    }
    get filteredOptions() {
        const query = normalize((this.value || '').trim());
        return this.allOptions.filter((option) => {
            const alreadySelected = !this.duplicated && this.internalChips.some((chip) => normalize(chip) === normalize(option.label));
            if (alreadySelected)
                return false;
            if (!query)
                return true;
            return normalize(option.label).includes(query) || normalize(String(option.value)).includes(query);
        });
    }
    get canCreateCurrentValue() {
        const trimmed = (this.value || '').trim();
        if (!this.canAddNew || !trimmed)
            return false;
        const normalizedQuery = normalize(trimmed);
        const existsInOptions = this.allOptions.some((opt) => normalize(opt.label) === normalizedQuery);
        const existsInChips = !this.duplicated && this.internalChips.some((chip) => normalize(chip) === normalizedQuery);
        return !existsInOptions && !existsInChips;
    }
    readSlottedOptions() {
        const children = Array.from(this.el.querySelectorAll(`${index.transformTag("uai-select-option")}, ${index.transformTag("bds-select-option")}`));
        this.slottedOptions = children.map((node) => {
            var _a, _b;
            const optionEl = node;
            const label = (optionEl.textContent || '').trim();
            return {
                value: (_b = (_a = optionEl.getAttribute('value')) !== null && _a !== void 0 ? _a : optionEl.value) !== null && _b !== void 0 ? _b : label,
                label,
                icon: optionEl.getAttribute('icon') || undefined,
                disabled: optionEl.hasAttribute('disabled') || Boolean(optionEl.disabled),
            };
        });
    }
    isChipInvalid(chip) {
        return this.type === 'email' && validations.emailValidation(chip);
    }
    validateChips() {
        if (this.required && this.internalChips.length === 0)
            return false;
        if (this.type === 'email' && this.internalChips.some((chip) => this.isChipInvalid(chip)))
            return false;
        return true;
    }
    syncFormState() {
        if (!this.formControl)
            return;
        const fieldName = this.name || this.inputName;
        if (fieldName && this.internalChips.length > 0 && typeof FormData !== 'undefined') {
            const formData = new FormData();
            this.internalChips.forEach((chip) => formData.append(fieldName, chip));
            this.formControl.setValue(formData);
        }
        else {
            this.formControl.setValue(null);
        }
        const texts = TEXTS[this.resolvedLanguage];
        if (this.required && this.internalChips.length === 0) {
            this.formControl.setValidity({ valueMissing: true }, this.requiredErrorMessage || texts.required, this.nativeInput);
        }
        else if (this.type === 'email' && this.internalChips.some((chip) => this.isChipInvalid(chip))) {
            this.formControl.setValidity({ typeMismatch: true }, this.errorMessage || texts.email, this.nativeInput);
        }
        else {
            this.formControl.setValidity({});
        }
    }
    mapSelectedOptions(chips) {
        return chips.map((chip) => {
            const match = this.allOptions.find((option) => normalize(option.label) === normalize(chip));
            return { label: chip, value: match ? String(match.value) : chip };
        });
    }
    updateChips(nextChips) {
        this.internalChips = nextChips;
        this.chips = nextChips;
        this.validationDanger = !this.validateChips();
        this.syncFormState();
        this.uaiChangeChips.emit({ data: [...nextChips], value: nextChips.length });
        this.uaiChange.emit({ value: this.mapSelectedOptions(nextChips) });
    }
    addChipsFromText(raw) {
        const parts = this.delimiters ? raw.split(this.delimiters) : [raw];
        const next = [...this.internalChips];
        let changed = false;
        for (const part of parts) {
            let candidate = part.trim();
            if (!candidate)
                continue;
            if (this.maxlength && candidate.length > this.maxlength) {
                candidate = candidate.slice(0, this.maxlength);
            }
            const isDuplicate = !this.duplicated && next.some((chip) => normalize(chip) === normalize(candidate));
            if (isDuplicate)
                continue;
            next.push(candidate);
            changed = true;
        }
        if (changed) {
            this.updateChips(next);
        }
    }
    get hasDropdownContent() {
        if (this.filteredOptions.length > 0 || this.canCreateCurrentValue)
            return true;
        return Boolean((this.value || '').trim());
    }
    selectOption(option) {
        var _a;
        if (option.disabled || this.effectiveDisabled)
            return;
        this.addChipsFromText(option.label);
        this.value = '';
        this.activeIndex = -1;
        if (!this.hasDropdownContent) {
            this.close();
        }
        (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.focus();
    }
    removeChipAt(index) {
        var _a;
        if (this.effectiveDisabled)
            return;
        const next = this.internalChips.filter((_, idx) => idx !== index);
        this.updateChips(next);
        (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.focus();
    }
    open() {
        if (this.effectiveDisabled || this.isOpen || !this.hasDropdownContent)
            return;
        this.isOpen = true;
        this.activeIndex = -1;
    }
    close(reason) {
        var _a;
        if (!this.isOpen)
            return;
        this.isOpen = false;
        this.activeIndex = -1;
        (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.close();
        if (reason === 'escape' || reason === 'outside') {
            this.uaiCancel.emit();
        }
    }
    handleOverlayClose(reason) {
        if (!this.isOpen)
            return;
        this.isOpen = false;
        this.activeIndex = -1;
        if (reason === 'escape' || reason === 'outside') {
            this.uaiCancel.emit();
        }
    }
    moveActiveIndex(step, filtered, hasCreateRow) {
        const totalRows = filtered.length + (hasCreateRow ? 1 : 0);
        if (totalRows === 0) {
            this.activeIndex = -1;
            return;
        }
        const isEnabledRow = (index) => { var _a; return index === filtered.length ? hasCreateRow : !((_a = filtered[index]) === null || _a === void 0 ? void 0 : _a.disabled); };
        let candidate = this.activeIndex;
        for (let tried = 0; tried < totalRows; tried += 1) {
            candidate = candidate < 0 ? (step === 1 ? 0 : totalRows - 1) : (candidate + step + totalRows) % totalRows;
            if (isEnabledRow(candidate)) {
                this.activeIndex = candidate;
                return;
            }
        }
        this.activeIndex = -1;
    }
    renderFeedbackIcon(hasDanger, hasSuccess) {
        if (hasDanger) {
            return index.h("uai-icon", { class: "select__feedback", name: "error", theme: "solid", size: "small", "aria-hidden": "true" });
        }
        if (hasSuccess) {
            return (index.h("uai-icon", { class: "select__feedback", name: "checkball", theme: "solid", size: "small", "aria-hidden": "true" }));
        }
        return null;
    }
    render() {
        const size = this.resolvedSize;
        const texts = TEXTS[this.resolvedLanguage];
        const disabled = this.effectiveDisabled;
        const hasDanger = Boolean(this.danger || this.validationDanger);
        const hasSuccess = !hasDanger && Boolean(this.success);
        const message = hasDanger
            ? this.errorMessage ||
                (this.type === 'email' && this.internalChips.some((c) => this.isChipInvalid(c)) ? texts.email : '')
            : hasSuccess
                ? this.successMessage
                : this.helperMessage;
        const messageId = message ? `${this.selectId}-message` : undefined;
        const listId = `${this.selectId}-list`;
        const filtered = this.filteredOptions;
        const hasCreateRow = this.canCreateCurrentValue;
        const notFoundText = this.notFoundMessage || texts.notFound;
        return (index.h(index.Host, { key: 'd134d9d23a630a6233fc245c69cac3450aae536c', class: {
                [`uai-select-chips--size-${size}`]: true,
                'uai-select-chips--open': this.isOpen,
                'uai-select-chips--danger': hasDanger,
                'uai-select-chips--success': hasSuccess,
                'uai-select-chips--disabled': disabled,
            } }, index.h("div", { key: '3b65043900ac6e32bb0cd2ec0efc3e037403e5ad', class: "select" }, this.label && (index.h("label", { key: '2ae413c92fbe53efd4e919f5f76df532fcbc2a02', class: "select__label", htmlFor: this.selectId }, index.h("uai-typo", { key: '75c06bd2ef328f58c8648f9b8c359290b131f026', tag: "span", variant: "caption", bold: "medium", margin: false }, this.label))), index.h("div", { key: '6452214fd6624452808122036ae952e2f408c52f', class: "select__control", part: "select-container", ref: (el) => (this.controlEl = el), onClick: this.handleControlClick }, this.icon && index.h("uai-icon", { key: '65c7d3954d02904758e5a156cbaf7a22f6306c34', class: "select__icon", name: this.icon, size: "small", "aria-hidden": "true" }), index.h("div", { key: '7ea2c9cbeb8e45401979cbdbe12e59b722dd589b', class: "select__field" }, this.internalChips.length > 0 && (index.h("ul", { key: 'c79a198dbf5ce6147cb1747ded46a2c79af5518e', class: "chips", part: "chips", role: "list" }, this.internalChips.map((chip, index$1) => (index.h("li", { key: `${chip}-${index$1}`, class: {
                chip: true,
                'chip--invalid': this.isChipInvalid(chip),
            }, part: "chip" }, index.h("span", { class: "chip__label" }, chip), !disabled && (index.h("button", { type: "button", class: "chip__remove", part: "chip-remove", "aria-label": texts.remove(chip), onClick: (event) => {
                event.stopPropagation();
                this.removeChipAt(index$1);
            } }, "\u00D7"))))))), index.h("input", { key: '2c394dc826b6bf47e24773886e527534ced443bc', id: this.selectId, ref: (el) => (this.nativeInput = el), class: "select__input", part: "input", type: "text", role: "combobox", "aria-expanded": String(this.isOpen), "aria-controls": listId, "aria-autocomplete": "list", "aria-activedescendant": this.isOpen && this.activeIndex >= 0 ? `${this.selectId}-option-${this.activeIndex}` : undefined, "aria-invalid": hasDanger ? 'true' : undefined, "aria-describedby": messageId, "aria-label": !this.label ? this.ariaLabel || this.placeholder || undefined : undefined, value: this.value || '', placeholder: this.internalChips.length === 0 ? this.placeholder : '', maxLength: this.maxlength, disabled: disabled, "data-test": this.dataTest, onInput: this.handleInput, onKeyDown: this.handleKeyDown, onFocus: this.handleFocus, onBlur: this.handleBlur })), this.renderFeedbackIcon(hasDanger, hasSuccess), index.h("button", { key: '9bd117543f6886aa4acb003d3400411630d96952', type: "button", class: "select__toggle", tabIndex: -1, disabled: disabled, "aria-hidden": "true", onClick: (event) => {
                var _a;
                event.stopPropagation();
                if (this.isOpen) {
                    this.close();
                }
                else {
                    (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.focus();
                    this.open();
                }
            } }, index.h("uai-icon", { key: 'b433e2b091e5a78c596b1dd357882bfc2f242d80', class: "select__arrow", name: "arrow-down", size: "small", "aria-hidden": "true" }))), index.h("ul", { key: 'a6ed1781065bb206d85ff7b18b62b2748217f428', id: listId, ref: (el) => (this.listEl = el), class: "list", part: "select-list", role: "listbox", "aria-multiselectable": "true", hidden: !this.isOpen }, filtered.map((option, index$1) => (index.h("li", { key: String(option.value), id: `${this.selectId}-option-${index$1}`, class: {
                option: true,
                'option--active': index$1 === this.activeIndex,
                'option--disabled': Boolean(option.disabled),
            }, part: "select-option", role: "option", "aria-selected": index$1 === this.activeIndex ? 'true' : 'false', "aria-disabled": option.disabled ? 'true' : undefined, onMouseDown: (event) => {
                event.preventDefault();
                this.selectOption(option);
            } }, option.icon && (index.h("uai-icon", { class: "option__icon", name: option.icon, size: "small", "aria-hidden": "true" })), index.h("span", { class: "option__label" }, index.h("uai-typo", { tag: "span", variant: "body-base", margin: false }, option.label))))), hasCreateRow && (index.h("li", { key: '1a03ad044a0f7accd11b3249037cf7c3514b2f74', id: `${this.selectId}-option-${filtered.length}`, class: {
                option: true,
                'option--create': true,
                'option--active': this.activeIndex === filtered.length,
            }, part: "select-option", role: "option", "aria-selected": this.activeIndex === filtered.length ? 'true' : 'false', onMouseDown: (event) => {
                var _a;
                event.preventDefault();
                this.addChipsFromText((this.value || '').trim());
                this.value = '';
                this.activeIndex = -1;
                (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.focus();
            } }, index.h("uai-icon", { key: 'd7179362b7b6d2d68e17469e549794ec20fea044', class: "option__icon", name: "add", size: "small", "aria-hidden": "true" }), index.h("span", { key: '1b216ae199533f9a47eea323fb309351ca49f0a2', class: "option__label" }, index.h("uai-typo", { key: '60a8f9855d84923393b220baaa595d2ad4c76b48', tag: "span", variant: "body-base", margin: false }, `${this.newPrefix || ''}${(this.value || '').trim()}`)))), filtered.length === 0 && !hasCreateRow && (index.h("li", { key: 'c58bf9c4d5bc62dfc7697ab6ab5c333f0be1259e', class: "option option--empty", role: "presentation" }, index.h("uai-typo", { key: 'ce20ec04335a53c5071bdad2e67596ed1e45b861', tag: "span", variant: "caption", margin: false }, notFoundText)))), message && (index.h("div", { key: '94d2f832f7ce3be82201368e50c4c228752fbd1e', class: "select__message", id: messageId, part: "select-message", role: hasDanger ? 'alert' : undefined }, index.h("uai-typo", { key: '14dd53c3263bbd5c0edc52fa5ac8807e3d7f9dc3', tag: "span", variant: "caption", margin: false }, message))), index.h("div", { key: '2c6ea57e554df083838944025bed7029fdf9f311', hidden: true }, index.h("slot", { key: 'a2e787892ac7d6f602456af2765b47cfc9e72056' })))));
    }
    static get delegatesFocus() { return true; }
    static get formAssociated() { return true; }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "options": [{
                "optionsChanged": 0
            }],
        "chips": [{
                "chipsChanged": 0
            }],
        "required": [{
                "validationConfigChanged": 0
            }],
        "type": [{
                "validationConfigChanged": 0
            }]
    }; }
};
UaiSelectChips.style = uaiSelectChipsCss();

exports.uai_select_chips = UaiSelectChips;
