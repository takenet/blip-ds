import { Build, Host, h, } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
import { emailValidation } from "../../utils/validations";
import { UaiFormControl } from "../../utils/uai-form-control";
import { UaiOverlay } from "../../utils/uai-overlay";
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
/**
 * Field to choose multiple options from a filterable list and optionally create new ones as removable chips.
 * Preserves the bds-select-chips contract with UAI semantic tokens, native form participation and keyboard navigation.
 * Use it for selecting multiple tags, categories or recipients from known options; pair with a visible label and
 * UaiButton in forms; avoid it for single choice (use uai-select) or free-only entry without options (use
 * uai-input-chips). Wrap the app in UaiThemeProvider.
 *
 * @slot - UaiSelectOption elements when options are written in markup instead of the options prop.
 * @part select-container - The field box with border, icon, chips, input and arrow.
 * @part chips - The list of selected chips.
 * @part chip - Each selected chip.
 * @part chip-remove - The remove button of each chip.
 * @part input - The native text input used to filter options and create chips.
 * @part select-list - The floating list of options.
 * @part select-option - Each option in the list.
 * @part select-message - The helper, error or success message below the field.
 */
export class UaiSelectChips {
    constructor() {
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
            this.formControl = new UaiFormControl({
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
        if (Build.isBrowser && this.controlEl && this.listEl) {
            this.overlay = new UaiOverlay({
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
        if (Build.isBrowser && typeof MutationObserver !== 'undefined') {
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
        if (Build.isBrowser && this.isOpen && this.overlay && !this.overlay.isOpen) {
            this.overlay.open();
        }
        if (Build.isBrowser && this.isOpen) {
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
        warnLegacyValue(TAG, 'size', this.size, 'medium');
        return 'medium';
    }
    get resolvedLanguage() {
        if (LANGUAGES.includes(this.language))
            return this.language;
        warnLegacyValue(TAG, 'language', this.language, 'pt_BR');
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
        const children = Array.from(this.el.querySelectorAll('uai-select-option, bds-select-option'));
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
        return this.type === 'email' && emailValidation(chip);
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
            return h("uai-icon", { class: "select__feedback", name: "error", theme: "solid", size: "small", "aria-hidden": "true" });
        }
        if (hasSuccess) {
            return (h("uai-icon", { class: "select__feedback", name: "checkball", theme: "solid", size: "small", "aria-hidden": "true" }));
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
        return (h(Host, { key: 'aa9f48e320f4b506fc19da2b555e147ff8487c34', class: {
                [`uai-select-chips--size-${size}`]: true,
                'uai-select-chips--open': this.isOpen,
                'uai-select-chips--danger': hasDanger,
                'uai-select-chips--success': hasSuccess,
                'uai-select-chips--disabled': disabled,
            } }, h("div", { key: '8aff799d95faebdf018203d55f457cadcd737bd0', class: "select" }, this.label && (h("label", { key: 'e135e94cc6565673ec6d1ad032122c5833e4c0e7', class: "select__label", htmlFor: this.selectId }, h("uai-typo", { key: 'efe4aff73f214738593722b8738a05cc407d5015', tag: "span", variant: "caption", bold: "medium", margin: false }, this.label))), h("div", { key: '74ed423648fc343a62290db38aef066fc8eeeb83', class: "select__control", part: "select-container", ref: (el) => (this.controlEl = el), onClick: this.handleControlClick }, this.icon && h("uai-icon", { key: 'c86137f8e459f8a62772260fb4a2ef086c8a930a', class: "select__icon", name: this.icon, size: "small", "aria-hidden": "true" }), h("div", { key: '6ea936298d644c00707ecc3340c81157bf6c9a05', class: "select__field" }, this.internalChips.length > 0 && (h("ul", { key: 'e8948ffae80524bc5df51edf4a50b0020e257922', class: "chips", part: "chips", role: "list" }, this.internalChips.map((chip, index) => (h("li", { key: `${chip}-${index}`, class: {
                chip: true,
                'chip--invalid': this.isChipInvalid(chip),
            }, part: "chip" }, h("span", { class: "chip__label" }, chip), !disabled && (h("button", { type: "button", class: "chip__remove", part: "chip-remove", "aria-label": texts.remove(chip), onClick: (event) => {
                event.stopPropagation();
                this.removeChipAt(index);
            } }, "\u00D7"))))))), h("input", { key: '2b2c633ec2e1fb5e5aaae437ed950e5e94473399', id: this.selectId, ref: (el) => (this.nativeInput = el), class: "select__input", part: "input", type: "text", role: "combobox", "aria-expanded": String(this.isOpen), "aria-controls": listId, "aria-autocomplete": "list", "aria-activedescendant": this.isOpen && this.activeIndex >= 0 ? `${this.selectId}-option-${this.activeIndex}` : undefined, "aria-invalid": hasDanger ? 'true' : undefined, "aria-describedby": messageId, "aria-label": !this.label ? this.ariaLabel || this.placeholder || undefined : undefined, value: this.value || '', placeholder: this.internalChips.length === 0 ? this.placeholder : '', maxLength: this.maxlength, disabled: disabled, "data-test": this.dataTest, onInput: this.handleInput, onKeyDown: this.handleKeyDown, onFocus: this.handleFocus, onBlur: this.handleBlur })), this.renderFeedbackIcon(hasDanger, hasSuccess), h("button", { key: '4c28384fd12e43d1cf45bb57b9d32faeea02494b', type: "button", class: "select__toggle", tabIndex: -1, disabled: disabled, "aria-hidden": "true", onClick: (event) => {
                var _a;
                event.stopPropagation();
                if (this.isOpen) {
                    this.close();
                }
                else {
                    (_a = this.nativeInput) === null || _a === void 0 ? void 0 : _a.focus();
                    this.open();
                }
            } }, h("uai-icon", { key: '2f51279f53c94797899cd34429d666c45f69ab75', class: "select__arrow", name: "arrow-down", size: "small", "aria-hidden": "true" }))), h("ul", { key: '01a05f3225bd1a197c84fab4dfb0eaa3e80b49d7', id: listId, ref: (el) => (this.listEl = el), class: "list", part: "select-list", role: "listbox", "aria-multiselectable": "true", hidden: !this.isOpen }, filtered.map((option, index) => (h("li", { key: String(option.value), id: `${this.selectId}-option-${index}`, class: {
                option: true,
                'option--active': index === this.activeIndex,
                'option--disabled': Boolean(option.disabled),
            }, part: "select-option", role: "option", "aria-selected": index === this.activeIndex ? 'true' : 'false', "aria-disabled": option.disabled ? 'true' : undefined, onMouseDown: (event) => {
                event.preventDefault();
                this.selectOption(option);
            } }, option.icon && (h("uai-icon", { class: "option__icon", name: option.icon, size: "small", "aria-hidden": "true" })), h("span", { class: "option__label" }, h("uai-typo", { tag: "span", variant: "body-base", margin: false }, option.label))))), hasCreateRow && (h("li", { key: '1d7f89929b61e3e6bc38e649fb827926299b9a69', id: `${this.selectId}-option-${filtered.length}`, class: {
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
            } }, h("uai-icon", { key: '6d9a13eac365816e47f1d1800432cb20debb3403', class: "option__icon", name: "add", size: "small", "aria-hidden": "true" }), h("span", { key: 'e5638e9f0f31ef0a07057983594a625733d878f4', class: "option__label" }, h("uai-typo", { key: '8e81f0dadd228de68d7dd2dc5deea05eda0729e7', tag: "span", variant: "body-base", margin: false }, `${this.newPrefix || ''}${(this.value || '').trim()}`)))), filtered.length === 0 && !hasCreateRow && (h("li", { key: '487d123b9b3037fd2eb8aa779d8d33b0d4b20614', class: "option option--empty", role: "presentation" }, h("uai-typo", { key: '82d8fe582b034d9f901b605a952a76070745c4e7', tag: "span", variant: "caption", margin: false }, notFoundText)))), message && (h("div", { key: '0e85e90a04447511afa1e4839eae9a3e963a326d', class: "select__message", id: messageId, part: "select-message", role: hasDanger ? 'alert' : undefined }, h("uai-typo", { key: '59a99355a1f04f99c5d910abe98604c10a9b1299', tag: "span", variant: "caption", margin: false }, message))), h("div", { key: '04d2d5d3f0fca7cf2939458c7b0e5d78c12dbcbf', hidden: true }, h("slot", { key: 'e94effa7a84d939e3a2801f351a2b33a0b8668f5' })))));
    }
    static get is() { return "uai-select-chips"; }
    static get encapsulation() { return "shadow"; }
    static get delegatesFocus() { return true; }
    static get formAssociated() { return true; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-select-chips.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-select-chips.css"]
        };
    }
    static get properties() {
        return {
            "options": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string | UaiSelectChipsOption[]",
                    "resolved": "UaiSelectChipsOption[] | string",
                    "references": {
                        "UaiSelectChipsOption": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-select-chips/uai-select-chips.tsx",
                            "id": "src/components/uai-select-chips/uai-select-chips.tsx::UaiSelectChipsOption"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Options list as an array of { value, label, icon?, disabled? } or JSON string. Takes precedence over slotted UaiSelectOption children."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "options"
            },
            "chips": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string | string[]",
                    "resolved": "string | string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Selected values displayed as removable chips. Accepts an array or JSON array string."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "chips",
                "defaultValue": "[]"
            },
            "newPrefix": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Prefix displayed before a new option when canAddNew is true."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "new-prefix",
                "defaultValue": "''"
            },
            "value": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string | null",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Current filter/input text before turning into a chip."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "value",
                "defaultValue": "''"
            },
            "danger": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Error state. Use together with errorMessage; avoid color alone to explain the problem."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "danger",
                "defaultValue": "false"
            },
            "success": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Success state. Use after a valid selection; pair with successMessage."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "success",
                "defaultValue": "false"
            },
            "maxlength": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Maximum character length allowed for typed input and created chips."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "maxlength"
            },
            "errorMessage": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Error message shown below the field while danger is true."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "error-message",
                "defaultValue": "''"
            },
            "disabled": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Prevents opening, typing and removing chips."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "disabled",
                "defaultValue": "false"
            },
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Visible label above the field. Pair with helperMessage; omit only when ariaLabel names the field."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label",
                "defaultValue": "''"
            },
            "icon": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Optional leading UAI icon name inside the field."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "icon",
                "defaultValue": "''"
            },
            "duplicated": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "When true, accepts duplicate chips. When false (default), ignores case-insensitive duplicates."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "duplicated",
                "defaultValue": "false"
            },
            "canAddNew": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Allows creating a new chip when the typed text does not match an existing option."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "can-add-new",
                "defaultValue": "true"
            },
            "notFoundMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Empty-state text shown when no options match and canAddNew is false."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "not-found-message"
            },
            "type": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSelectChipsType",
                    "resolved": "\"email\" | \"text\"",
                    "references": {
                        "UaiSelectChipsType": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-select-chips/uai-select-chips.tsx",
                            "id": "src/components/uai-select-chips/uai-select-chips.tsx::UaiSelectChipsType"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Validation mode: 'text' (default) or 'email'."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "type",
                "defaultValue": "'text'"
            },
            "delimiters": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "RegExp",
                    "resolved": "RegExp",
                    "references": {
                        "RegExp": {
                            "location": "global",
                            "id": "global::RegExp"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Pattern that splits pasted or typed text into multiple chips. Default: comma or semicolon."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "/,|;/"
            },
            "helperMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Helper text shown below the field when no error or success state is active."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "helper-message",
                "defaultValue": "''"
            },
            "successMessage": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Success text shown below the field while success is true."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "success-message",
                "defaultValue": "''"
            },
            "name": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Name of the values in submitted form data; each chip is submitted as an entry."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "name"
            },
            "inputName": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Legacy alias for name."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "input-name",
                "defaultValue": "''"
            },
            "placeholder": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Text shown when there are no chips and no typed value."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "placeholder",
                "defaultValue": "''"
            },
            "optionsPosition": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "UaiSelectChipsPosition",
                    "resolved": "\"auto\" | \"bottom\" | \"top\"",
                    "references": {
                        "UaiSelectChipsPosition": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-select-chips/uai-select-chips.tsx",
                            "id": "src/components/uai-select-chips/uai-select-chips.tsx::UaiSelectChipsPosition"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Placement preference for the dropdown list: 'auto' (default), 'top' or 'bottom'."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "options-position",
                "defaultValue": "'auto'"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSelectChipsSize",
                    "resolved": "\"medium\" | \"short\"",
                    "references": {
                        "UaiSelectChipsSize": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-select-chips/uai-select-chips.tsx",
                            "id": "src/components/uai-select-chips/uai-select-chips.tsx::UaiSelectChipsSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Field height: 'medium' (default) or 'short' for dense toolbars."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "size",
                "defaultValue": "'medium'"
            },
            "required": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Requires at least one chip before the form is valid."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "required",
                "defaultValue": "false"
            },
            "requiredErrorMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Error text used when required is true and no chip is selected."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "required-error-message"
            },
            "language": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSelectChipsLanguage",
                    "resolved": "\"en_US\" | \"es_ES\" | \"pt_BR\"",
                    "references": {
                        "UaiSelectChipsLanguage": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-select-chips/uai-select-chips.tsx",
                            "id": "src/components/uai-select-chips/uai-select-chips.tsx::UaiSelectChipsLanguage"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Language for built-in accessible labels and validation messages: 'pt_BR' (default), 'en_US' or 'es_ES'."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "'pt_BR'"
            },
            "ariaLabel": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Accessible name when label is omitted."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-label",
                "defaultValue": "null"
            },
            "dataTest": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Test selector applied to the native text input."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "isOpen": {},
            "activeIndex": {},
            "internalChips": {},
            "internalOptions": {},
            "slottedOptions": {},
            "validationDanger": {},
            "disabledByForm": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiChange",
                "name": "uaiChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the selected options list changes. detail: { value: Array<{ label, value }> }."
                },
                "complexType": {
                    "original": "UaiSelectChipsChange",
                    "resolved": "UaiSelectChipsChange",
                    "references": {
                        "UaiSelectChipsChange": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-select-chips/uai-select-chips.tsx",
                            "id": "src/components/uai-select-chips/uai-select-chips.tsx::UaiSelectChipsChange"
                        }
                    }
                }
            }, {
                "method": "uaiChangeChips",
                "name": "uaiChangeChips",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the chips array changes. detail: { data: string[], value: number }."
                },
                "complexType": {
                    "original": "UaiSelectChipsChipsChange",
                    "resolved": "UaiSelectChipsChipsChange",
                    "references": {
                        "UaiSelectChipsChipsChange": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-select-chips/uai-select-chips.tsx",
                            "id": "src/components/uai-select-chips/uai-select-chips.tsx::UaiSelectChipsChipsChange"
                        }
                    }
                }
            }, {
                "method": "uaiCancel",
                "name": "uaiCancel",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the dropdown closes via Escape or outside click."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "uaiFocus",
                "name": "uaiFocus",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the field receives focus."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "uaiBlur",
                "name": "uaiBlur",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the field loses focus."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "uaiSelectChipsInput",
                "name": "uaiSelectChipsInput",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted on every input event in the text field."
                },
                "complexType": {
                    "original": "InputEvent",
                    "resolved": "InputEvent",
                    "references": {
                        "InputEvent": {
                            "location": "global",
                            "id": "global::InputEvent"
                        }
                    }
                }
            }, {
                "method": "uaiSubmit",
                "name": "uaiSubmit",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the user confirms a chip via Enter."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "isValid": {
                "complexType": {
                    "signature": "() => Promise<boolean>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<boolean>"
                },
                "docs": {
                    "text": "Returns whether all selected chips satisfy required and type validations.",
                    "tags": []
                }
            },
            "getChips": {
                "complexType": {
                    "signature": "() => Promise<string[]>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<string[]>"
                },
                "docs": {
                    "text": "Returns the current array of selected chip labels.",
                    "tags": []
                }
            },
            "clear": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Clears all selected chips and the typed filter text.",
                    "tags": []
                }
            },
            "add": {
                "complexType": {
                    "signature": "(value?: string) => Promise<void>",
                    "parameters": [{
                            "name": "value",
                            "type": "string",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Adds a chip programmatically (or commits the current typed value when omitted).",
                    "tags": []
                }
            },
            "setFocus": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Moves focus to the internal text input.",
                    "tags": []
                }
            },
            "removeFocus": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Removes focus from the internal text input.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "options",
                "methodName": "optionsChanged"
            }, {
                "propName": "chips",
                "methodName": "chipsChanged"
            }, {
                "propName": "required",
                "methodName": "validationConfigChanged"
            }, {
                "propName": "type",
                "methodName": "validationConfigChanged"
            }];
    }
    static get attachInternalsMemberName() { return "internals"; }
}
