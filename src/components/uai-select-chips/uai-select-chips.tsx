import {
  AttachInternals,
  Build,
  Component,
  Element,
  Event,
  EventEmitter,
  Host,
  Method,
  Prop,
  State,
  Watch,
  h,
} from '@stencil/core';
import { UaiControlSize } from '../input/input-interface';
import { warnLegacyValue } from '../../utils/deprecation';
import { emailValidation } from '../../utils/validations';
import { UaiFormControl } from '../../utils/uai-form-control';
import { UaiOverlay, UaiOverlayCloseReason } from '../../utils/uai-overlay';

export type UaiSelectChipsSize = UaiControlSize;
export type UaiSelectChipsType = 'text' | 'email';
export type UaiSelectChipsPosition = 'auto' | 'top' | 'bottom';
export type UaiSelectChipsLanguage = 'pt_BR' | 'en_US' | 'es_ES';

export interface UaiSelectChipsOption {
  value: string | number;
  label: string;
  icon?: string;
  disabled?: boolean;
}

export interface UaiSelectChipsChange {
  value: { label: string; value: string }[];
}

export interface UaiSelectChipsChipsChange {
  data: string[];
  value: number;
}

const TAG = 'uai-select-chips';
const SIZES: readonly UaiSelectChipsSize[] = ['short', 'medium'];
const LANGUAGES: readonly UaiSelectChipsLanguage[] = ['pt_BR', 'en_US', 'es_ES'];

const TEXTS: Record<
  UaiSelectChipsLanguage,
  { remove: (value: string) => string; email: string; required: string; notFound: string }
> = {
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

const normalize = (text: string): string =>
  String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const parseChips = (raw: string[] | string | null | undefined): string[] => {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map(String);
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
};

const parseOptions = (raw: UaiSelectChipsOption[] | string | null | undefined): UaiSelectChipsOption[] => {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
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
@Component({
  tag: 'uai-select-chips',
  styleUrl: 'uai-select-chips.scss',
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class UaiSelectChips {
  @Element() el!: HTMLElement;

  @AttachInternals() internals: ElementInternals;

  @State() isOpen = false;
  @State() activeIndex = -1;
  @State() internalChips: string[] = [];
  @State() internalOptions: UaiSelectChipsOption[] = [];
  @State() slottedOptions: UaiSelectChipsOption[] = [];
  @State() validationDanger = false;
  @State() disabledByForm = false;

  private nativeInput?: HTMLInputElement;
  private controlEl?: HTMLElement;
  private listEl?: HTMLElement;
  private overlay?: UaiOverlay;
  private formControl?: UaiFormControl;
  private defaultChips: string[] = [];
  private observer?: MutationObserver;
  private resizeObserver?: ResizeObserver;
  private readonly selectId = `uai-select-chips-${++instances}`;

  /** Options list as an array of { value, label, icon?, disabled? } or JSON string. Takes precedence over slotted UaiSelectOption children. */
  @Prop({ mutable: true }) options?: string | UaiSelectChipsOption[];

  /** Selected values displayed as removable chips. Accepts an array or JSON array string. */
  @Prop({ mutable: true }) chips: string | string[] = [];

  /** Prefix displayed before a new option when canAddNew is true. */
  @Prop({ reflect: true }) newPrefix?: string = '';

  /** Current filter/input text before turning into a chip. */
  @Prop({ mutable: true }) value?: string | null = '';

  /** Error state. Use together with errorMessage; avoid color alone to explain the problem. */
  @Prop({ reflect: true, mutable: true }) danger?: boolean = false;

  /** Success state. Use after a valid selection; pair with successMessage. */
  @Prop({ reflect: true, mutable: true }) success?: boolean = false;

  /** Maximum character length allowed for typed input and created chips. */
  @Prop() maxlength?: number;

  /** Error message shown below the field while danger is true. */
  @Prop({ mutable: true }) errorMessage?: string = '';

  /** Prevents opening, typing and removing chips. */
  @Prop({ reflect: true }) disabled?: boolean = false;

  /** Visible label above the field. Pair with helperMessage; omit only when ariaLabel names the field. */
  @Prop() label?: string = '';

  /** Optional leading UAI icon name inside the field. */
  @Prop({ reflect: true }) icon?: string = '';

  /** When true, accepts duplicate chips. When false (default), ignores case-insensitive duplicates. */
  @Prop() duplicated?: boolean = false;

  /** Allows creating a new chip when the typed text does not match an existing option. */
  @Prop() canAddNew?: boolean = true;

  /** Empty-state text shown when no options match and canAddNew is false. */
  @Prop() notFoundMessage?: string;

  /** Validation mode: 'text' (default) or 'email'. */
  @Prop() type: UaiSelectChipsType = 'text';

  /** Pattern that splits pasted or typed text into multiple chips. Default: comma or semicolon. */
  @Prop() delimiters?: RegExp = /,|;/;

  /** Helper text shown below the field when no error or success state is active. */
  @Prop() helperMessage?: string = '';

  /** Success text shown below the field while success is true. */
  @Prop({ mutable: true }) successMessage?: string = '';

  /** Name of the values in submitted form data; each chip is submitted as an entry. */
  @Prop({ reflect: true, mutable: true }) name?: string;

  /** Legacy alias for name. */
  @Prop() inputName?: string = '';

  /** Text shown when there are no chips and no typed value. */
  @Prop() placeholder?: string = '';

  /** Placement preference for the dropdown list: 'auto' (default), 'top' or 'bottom'. */
  @Prop({ mutable: true, reflect: true }) optionsPosition?: UaiSelectChipsPosition = 'auto';

  /** Field height: 'medium' (default) or 'short' for dense toolbars. */
  @Prop({ reflect: true }) size?: UaiSelectChipsSize = 'medium';

  /** Requires at least one chip before the form is valid. */
  @Prop() required?: boolean = false;

  /** Error text used when required is true and no chip is selected. */
  @Prop() requiredErrorMessage?: string;

  /** Language for built-in accessible labels and validation messages: 'pt_BR' (default), 'en_US' or 'es_ES'. */
  @Prop() language?: UaiSelectChipsLanguage = 'pt_BR';

  /** Accessible name when label is omitted. */
  @Prop({ attribute: 'aria-label' }) ariaLabel: string = null;

  /** Test selector applied to the native text input. */
  @Prop() dataTest?: string = null;

  /** Emitted when the selected options list changes. detail: { value: Array<{ label, value }> }. */
  @Event({ bubbles: true, composed: true }) uaiChange!: EventEmitter<UaiSelectChipsChange>;

  /** Emitted when the chips array changes. detail: { data: string[], value: number }. */
  @Event({ bubbles: true, composed: true }) uaiChangeChips!: EventEmitter<UaiSelectChipsChipsChange>;

  /** Emitted when the dropdown closes via Escape or outside click. */
  @Event({ bubbles: true, composed: true }) uaiCancel!: EventEmitter<void>;

  /** Emitted when the field receives focus. */
  @Event({ bubbles: true, composed: true }) uaiFocus!: EventEmitter<void>;

  /** Emitted when the field loses focus. */
  @Event({ bubbles: true, composed: true }) uaiBlur!: EventEmitter<void>;

  /** Emitted on every input event in the text field. */
  @Event({ bubbles: true, composed: true }) uaiSelectChipsInput!: EventEmitter<InputEvent>;

  /** Emitted when the user confirms a chip via Enter. */
  @Event({ bubbles: true, composed: true }) uaiSubmit!: EventEmitter<void>;

  @Watch('options')
  protected optionsChanged(): void {
    this.internalOptions = parseOptions(this.options);
  }

  @Watch('chips')
  protected chipsChanged(): void {
    this.internalChips = parseChips(this.chips);
    this.syncFormState();
  }

  @Watch('required')
  @Watch('type')
  protected validationConfigChanged(): void {
    this.syncFormState();
  }

  componentWillLoad(): void {
    this.internalOptions = parseOptions(this.options);
    this.internalChips = parseChips(this.chips);
    this.defaultChips = [...this.internalChips];
    this.readSlottedOptions();
    if (typeof this.internals?.setFormValue === 'function') {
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
            const formDisabled = this.formControl?.disabled ?? disabled;
            if (!this.disabled && this.disabledByForm !== formDisabled) this.disabledByForm = formDisabled;
            if (formDisabled) this.close();
          });
        },
      });
    }
    this.syncFormState();
  }

  componentDidLoad(): void {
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
          if (this.isOpen) this.overlay?.update();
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
  connectedCallback(): void {
    if (!this.observer && !this.resizeObserver) return;
    this.readSlottedOptions();
    this.observe();
  }

  private observe(): void {
    if (this.controlEl && this.listEl) {
      this.resizeObserver?.observe(this.controlEl);
      this.resizeObserver?.observe(this.listEl);
    }
    this.observer?.observe(this.el, { childList: true, subtree: true, characterData: true, attributes: true });
  }

  componentDidRender(): void {
    if (Build.isBrowser && this.isOpen && this.overlay && !this.overlay.isOpen) {
      this.overlay.open();
    }
    if (Build.isBrowser && this.isOpen) {
      this.overlay?.update();
    }
  }

  disconnectedCallback(): void {
    this.observer?.disconnect();
    this.resizeObserver?.disconnect();
    this.overlay?.destroy();
  }

  formDisabledCallback(disabled: boolean): void {
    this.formControl?.setDisabled(disabled);
  }

  formResetCallback(): void {
    this.formControl?.reset();
  }

  /** Returns whether all selected chips satisfy required and type validations. */
  @Method()
  async isValid(): Promise<boolean> {
    return this.validateChips();
  }

  /** Returns the current array of selected chip labels. */
  @Method()
  async getChips(): Promise<string[]> {
    return [...this.internalChips];
  }

  /** Clears all selected chips and the typed filter text. */
  @Method()
  async clear(): Promise<void> {
    this.updateChips([]);
    this.value = '';
  }

  /** Adds a chip programmatically (or commits the current typed value when omitted). */
  @Method()
  async add(value?: string): Promise<void> {
    const target = (value ?? this.value ?? '').trim();
    if (target) this.addChipsFromText(target);
    this.value = '';
  }

  /** Moves focus to the internal text input. */
  @Method()
  async setFocus(): Promise<void> {
    this.nativeInput?.focus();
  }

  /** Removes focus from the internal text input. */
  @Method()
  async removeFocus(): Promise<void> {
    this.nativeInput?.blur();
  }

  private get effectiveDisabled(): boolean {
    return Boolean(this.disabled || this.disabledByForm);
  }

  private get resolvedSize(): UaiSelectChipsSize {
    if ((SIZES as readonly string[]).includes(this.size)) return this.size;
    warnLegacyValue(TAG, 'size', this.size, 'medium');
    return 'medium';
  }

  private get resolvedLanguage(): UaiSelectChipsLanguage {
    if ((LANGUAGES as readonly string[]).includes(this.language)) return this.language;
    warnLegacyValue(TAG, 'language', this.language, 'pt_BR');
    return 'pt_BR';
  }

  private get allOptions(): UaiSelectChipsOption[] {
    return this.internalOptions.length > 0 ? this.internalOptions : this.slottedOptions;
  }

  private get filteredOptions(): UaiSelectChipsOption[] {
    const query = normalize((this.value || '').trim());
    return this.allOptions.filter((option) => {
      const alreadySelected =
        !this.duplicated && this.internalChips.some((chip) => normalize(chip) === normalize(option.label));
      if (alreadySelected) return false;
      if (!query) return true;
      return normalize(option.label).includes(query) || normalize(String(option.value)).includes(query);
    });
  }

  private get canCreateCurrentValue(): boolean {
    const trimmed = (this.value || '').trim();
    if (!this.canAddNew || !trimmed) return false;
    const normalizedQuery = normalize(trimmed);
    const existsInOptions = this.allOptions.some((opt) => normalize(opt.label) === normalizedQuery);
    const existsInChips = !this.duplicated && this.internalChips.some((chip) => normalize(chip) === normalizedQuery);
    return !existsInOptions && !existsInChips;
  }

  private readSlottedOptions(): void {
    const children = Array.from(this.el.querySelectorAll('uai-select-option, bds-select-option'));
    this.slottedOptions = children.map((node) => {
      const optionEl = node as HTMLElement & { value?: string; disabled?: boolean };
      const label = (optionEl.textContent || '').trim();
      return {
        value: optionEl.getAttribute('value') ?? optionEl.value ?? label,
        label,
        icon: optionEl.getAttribute('icon') || undefined,
        disabled: optionEl.hasAttribute('disabled') || Boolean(optionEl.disabled),
      };
    });
  }

  private isChipInvalid(chip: string): boolean {
    return this.type === 'email' && emailValidation(chip);
  }

  private validateChips(): boolean {
    if (this.required && this.internalChips.length === 0) return false;
    if (this.type === 'email' && this.internalChips.some((chip) => this.isChipInvalid(chip))) return false;
    return true;
  }

  private syncFormState(): void {
    if (!this.formControl) return;
    const fieldName = this.name || this.inputName;
    if (fieldName && this.internalChips.length > 0 && typeof FormData !== 'undefined') {
      const formData = new FormData();
      this.internalChips.forEach((chip) => formData.append(fieldName, chip));
      this.formControl.setValue(formData);
    } else {
      this.formControl.setValue(null);
    }

    const texts = TEXTS[this.resolvedLanguage];
    if (this.required && this.internalChips.length === 0) {
      this.formControl.setValidity({ valueMissing: true }, this.requiredErrorMessage || texts.required, this.nativeInput);
    } else if (this.type === 'email' && this.internalChips.some((chip) => this.isChipInvalid(chip))) {
      this.formControl.setValidity({ typeMismatch: true }, this.errorMessage || texts.email, this.nativeInput);
    } else {
      this.formControl.setValidity({});
    }
  }

  private mapSelectedOptions(chips: string[]): { label: string; value: string }[] {
    return chips.map((chip) => {
      const match = this.allOptions.find((option) => normalize(option.label) === normalize(chip));
      return { label: chip, value: match ? String(match.value) : chip };
    });
  }

  private updateChips(nextChips: string[]): void {
    this.internalChips = nextChips;
    this.chips = nextChips;
    this.validationDanger = !this.validateChips();
    this.syncFormState();
    this.uaiChangeChips.emit({ data: [...nextChips], value: nextChips.length });
    this.uaiChange.emit({ value: this.mapSelectedOptions(nextChips) });
  }

  private addChipsFromText(raw: string): void {
    const parts = this.delimiters ? raw.split(this.delimiters) : [raw];
    const next = [...this.internalChips];
    let changed = false;

    for (const part of parts) {
      let candidate = part.trim();
      if (!candidate) continue;
      if (this.maxlength && candidate.length > this.maxlength) {
        candidate = candidate.slice(0, this.maxlength);
      }
      const isDuplicate = !this.duplicated && next.some((chip) => normalize(chip) === normalize(candidate));
      if (isDuplicate) continue;
      next.push(candidate);
      changed = true;
    }

    if (changed) {
      this.updateChips(next);
    }
  }

  private get hasDropdownContent(): boolean {
    if (this.filteredOptions.length > 0 || this.canCreateCurrentValue) return true;
    return Boolean((this.value || '').trim());
  }

  private selectOption(option: UaiSelectChipsOption): void {
    if (option.disabled || this.effectiveDisabled) return;
    this.addChipsFromText(option.label);
    this.value = '';
    this.activeIndex = -1;
    if (!this.hasDropdownContent) {
      this.close();
    }
    this.nativeInput?.focus();
  }

  private removeChipAt(index: number): void {
    if (this.effectiveDisabled) return;
    const next = this.internalChips.filter((_, idx) => idx !== index);
    this.updateChips(next);
    this.nativeInput?.focus();
  }

  private open(): void {
    if (this.effectiveDisabled || this.isOpen || !this.hasDropdownContent) return;
    this.isOpen = true;
    this.activeIndex = -1;
  }

  private close(reason?: UaiOverlayCloseReason): void {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.activeIndex = -1;
    this.overlay?.close();
    if (reason === 'escape' || reason === 'outside') {
      this.uaiCancel.emit();
    }
  }

  private handleOverlayClose(reason: UaiOverlayCloseReason): void {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.activeIndex = -1;
    if (reason === 'escape' || reason === 'outside') {
      this.uaiCancel.emit();
    }
  }

  private handleControlClick = (): void => {
    if (this.effectiveDisabled) return;
    this.nativeInput?.focus();
    this.open();
  };

  private handleInput = (event: Event): void => {
    const inputEvent = event as InputEvent;
    const target = event.target as HTMLInputElement;
    let nextValue = target.value;

    if (this.delimiters && this.delimiters.test(nextValue)) {
      this.addChipsFromText(nextValue);
      nextValue = '';
      target.value = '';
    }

    this.value = nextValue;
    if (this.hasDropdownContent) {
      if (!this.isOpen) this.open();
    } else if (this.isOpen) {
      this.close();
    }
    this.activeIndex = -1;
    this.uaiSelectChipsInput.emit(inputEvent);
  };

  private moveActiveIndex(step: 1 | -1, filtered: UaiSelectChipsOption[], hasCreateRow: boolean): void {
    const totalRows = filtered.length + (hasCreateRow ? 1 : 0);
    if (totalRows === 0) {
      this.activeIndex = -1;
      return;
    }

    const isEnabledRow = (index: number): boolean =>
      index === filtered.length ? hasCreateRow : !filtered[index]?.disabled;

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

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (this.effectiveDisabled) return;
    const filtered = this.filteredOptions;
    const hasCreateRow = this.canCreateCurrentValue;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!this.isOpen) this.open();
      this.moveActiveIndex(1, filtered, hasCreateRow);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!this.isOpen) this.open();
      this.moveActiveIndex(-1, filtered, hasCreateRow);
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      if (this.activeIndex >= 0 && this.activeIndex < filtered.length) {
        this.selectOption(filtered[this.activeIndex]);
      } else if (
        this.activeIndex === -1 &&
        filtered.length === 1 &&
        !filtered[0].disabled &&
        (this.value || '').trim()
      ) {
        this.selectOption(filtered[0]);
      } else if (hasCreateRow && (this.activeIndex === filtered.length || this.activeIndex === -1)) {
        this.addChipsFromText((this.value || '').trim());
        this.value = '';
        this.activeIndex = -1;
        if (!this.hasDropdownContent) this.close();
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

  private handleFocus = (): void => {
    this.uaiFocus.emit();
  };

  private handleBlur = (event: FocusEvent): void => {
    const related = event.relatedTarget as Node | null;
    if (related && this.el.shadowRoot?.contains(related)) return;
    this.close();
    this.uaiBlur.emit();
  };

  private renderFeedbackIcon(hasDanger: boolean, hasSuccess: boolean) {
    if (hasDanger) {
      return <uai-icon class="select__feedback" name="error" theme="solid" size="small" aria-hidden="true"></uai-icon>;
    }
    if (hasSuccess) {
      return (
        <uai-icon class="select__feedback" name="checkball" theme="solid" size="small" aria-hidden="true"></uai-icon>
      );
    }
    return null;
  }

  render(): HTMLElement {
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

    return (
      <Host
        class={{
          [`uai-select-chips--size-${size}`]: true,
          'uai-select-chips--open': this.isOpen,
          'uai-select-chips--danger': hasDanger,
          'uai-select-chips--success': hasSuccess,
          'uai-select-chips--disabled': disabled,
        }}
      >
        <div class="select">
          {this.label && (
            <label class="select__label" htmlFor={this.selectId}>
              <uai-typo tag="span" variant="caption" bold="medium" margin={false}>
                {this.label}
              </uai-typo>
            </label>
          )}

          <div
            class="select__control"
            part="select-container"
            ref={(el) => (this.controlEl = el)}
            onClick={this.handleControlClick}
          >
            {this.icon && <uai-icon class="select__icon" name={this.icon} size="small" aria-hidden="true"></uai-icon>}

            <div class="select__field">
              {this.internalChips.length > 0 && (
                <ul class="chips" part="chips" role="list">
                  {this.internalChips.map((chip, index) => (
                    <li
                      key={`${chip}-${index}`}
                      class={{
                        chip: true,
                        'chip--invalid': this.isChipInvalid(chip),
                      }}
                      part="chip"
                    >
                      <span class="chip__label">{chip}</span>
                      {!disabled && (
                        <button
                          type="button"
                          class="chip__remove"
                          part="chip-remove"
                          aria-label={texts.remove(chip)}
                          onClick={(event) => {
                            event.stopPropagation();
                            this.removeChipAt(index);
                          }}
                        >
                          ×
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              <input
                id={this.selectId}
                ref={(el) => (this.nativeInput = el)}
                class="select__input"
                part="input"
                type="text"
                role="combobox"
                aria-expanded={String(this.isOpen)}
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={
                  this.isOpen && this.activeIndex >= 0 ? `${this.selectId}-option-${this.activeIndex}` : undefined
                }
                aria-invalid={hasDanger ? 'true' : undefined}
                aria-describedby={messageId}
                aria-label={!this.label ? this.ariaLabel || this.placeholder || undefined : undefined}
                value={this.value || ''}
                placeholder={this.internalChips.length === 0 ? this.placeholder : ''}
                maxLength={this.maxlength}
                disabled={disabled}
                data-test={this.dataTest}
                onInput={this.handleInput}
                onKeyDown={this.handleKeyDown}
                onFocus={this.handleFocus}
                onBlur={this.handleBlur}
              />
            </div>

            {this.renderFeedbackIcon(hasDanger, hasSuccess)}

            <button
              type="button"
              class="select__toggle"
              tabIndex={-1}
              disabled={disabled}
              aria-hidden="true"
              onClick={(event) => {
                event.stopPropagation();
                if (this.isOpen) {
                  this.close();
                } else {
                  this.nativeInput?.focus();
                  this.open();
                }
              }}
            >
              <uai-icon class="select__arrow" name="arrow-down" size="small" aria-hidden="true"></uai-icon>
            </button>
          </div>

          <ul
            id={listId}
            ref={(el) => (this.listEl = el)}
            class="list"
            part="select-list"
            role="listbox"
            aria-multiselectable="true"
            hidden={!this.isOpen}
          >
            {filtered.map((option, index) => (
              <li
                key={String(option.value)}
                id={`${this.selectId}-option-${index}`}
                class={{
                  option: true,
                  'option--active': index === this.activeIndex,
                  'option--disabled': Boolean(option.disabled),
                }}
                part="select-option"
                role="option"
                aria-selected={index === this.activeIndex ? 'true' : 'false'}
                aria-disabled={option.disabled ? 'true' : undefined}
                onMouseDown={(event) => {
                  event.preventDefault();
                  this.selectOption(option);
                }}
              >
                {option.icon && (
                  <uai-icon class="option__icon" name={option.icon} size="small" aria-hidden="true"></uai-icon>
                )}
                <span class="option__label">
                  <uai-typo tag="span" variant="body-base" margin={false}>
                    {option.label}
                  </uai-typo>
                </span>
              </li>
            ))}

            {hasCreateRow && (
              <li
                id={`${this.selectId}-option-${filtered.length}`}
                class={{
                  option: true,
                  'option--create': true,
                  'option--active': this.activeIndex === filtered.length,
                }}
                part="select-option"
                role="option"
                aria-selected={this.activeIndex === filtered.length ? 'true' : 'false'}
                onMouseDown={(event) => {
                  event.preventDefault();
                  this.addChipsFromText((this.value || '').trim());
                  this.value = '';
                  this.activeIndex = -1;
                  this.nativeInput?.focus();
                }}
              >
                <uai-icon class="option__icon" name="add" size="small" aria-hidden="true"></uai-icon>
                <span class="option__label">
                  <uai-typo tag="span" variant="body-base" margin={false}>
                    {`${this.newPrefix || ''}${(this.value || '').trim()}`}
                  </uai-typo>
                </span>
              </li>
            )}

            {filtered.length === 0 && !hasCreateRow && (
              <li class="option option--empty" role="presentation">
                <uai-typo tag="span" variant="caption" margin={false}>
                  {notFoundText}
                </uai-typo>
              </li>
            )}
          </ul>

          {message && (
            <div class="select__message" id={messageId} part="select-message" role={hasDanger ? 'alert' : undefined}>
              <uai-typo tag="span" variant="caption" margin={false}>
                {message}
              </uai-typo>
            </div>
          )}

          <div hidden>
            <slot></slot>
          </div>
        </div>
      </Host>
    );
  }
}
