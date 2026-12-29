import { EventEmitter } from '../../stencil-public-runtime';
import { UaiControlSize } from '../input/input-interface';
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
    value: {
        label: string;
        value: string;
    }[];
}
export interface UaiSelectChipsChipsChange {
    data: string[];
    value: number;
}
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
export declare class UaiSelectChips {
    el: HTMLElement;
    internals: ElementInternals;
    isOpen: boolean;
    activeIndex: number;
    internalChips: string[];
    internalOptions: UaiSelectChipsOption[];
    slottedOptions: UaiSelectChipsOption[];
    validationDanger: boolean;
    disabledByForm: boolean;
    private nativeInput?;
    private controlEl?;
    private listEl?;
    private overlay?;
    private formControl?;
    private defaultChips;
    private observer?;
    private resizeObserver?;
    private readonly selectId;
    /** Options list as an array of { value, label, icon?, disabled? } or JSON string. Takes precedence over slotted UaiSelectOption children. */
    options?: string | UaiSelectChipsOption[];
    /** Selected values displayed as removable chips. Accepts an array or JSON array string. */
    chips: string | string[];
    /** Prefix displayed before a new option when canAddNew is true. */
    newPrefix?: string;
    /** Current filter/input text before turning into a chip. */
    value?: string | null;
    /** Error state. Use together with errorMessage; avoid color alone to explain the problem. */
    danger?: boolean;
    /** Success state. Use after a valid selection; pair with successMessage. */
    success?: boolean;
    /** Maximum character length allowed for typed input and created chips. */
    maxlength?: number;
    /** Error message shown below the field while danger is true. */
    errorMessage?: string;
    /** Prevents opening, typing and removing chips. */
    disabled?: boolean;
    /** Visible label above the field. Pair with helperMessage; omit only when ariaLabel names the field. */
    label?: string;
    /** Optional leading UAI icon name inside the field. */
    icon?: string;
    /** When true, accepts duplicate chips. When false (default), ignores case-insensitive duplicates. */
    duplicated?: boolean;
    /** Allows creating a new chip when the typed text does not match an existing option. */
    canAddNew?: boolean;
    /** Empty-state text shown when no options match and canAddNew is false. */
    notFoundMessage?: string;
    /** Validation mode: 'text' (default) or 'email'. */
    type: UaiSelectChipsType;
    /** Pattern that splits pasted or typed text into multiple chips. Default: comma or semicolon. */
    delimiters?: RegExp;
    /** Helper text shown below the field when no error or success state is active. */
    helperMessage?: string;
    /** Success text shown below the field while success is true. */
    successMessage?: string;
    /** Name of the values in submitted form data; each chip is submitted as an entry. */
    name?: string;
    /** Legacy alias for name. */
    inputName?: string;
    /** Text shown when there are no chips and no typed value. */
    placeholder?: string;
    /** Placement preference for the dropdown list: 'auto' (default), 'top' or 'bottom'. */
    optionsPosition?: UaiSelectChipsPosition;
    /** Field height: 'medium' (default) or 'short' for dense toolbars. */
    size?: UaiSelectChipsSize;
    /** Requires at least one chip before the form is valid. */
    required?: boolean;
    /** Error text used when required is true and no chip is selected. */
    requiredErrorMessage?: string;
    /** Language for built-in accessible labels and validation messages: 'pt_BR' (default), 'en_US' or 'es_ES'. */
    language?: UaiSelectChipsLanguage;
    /** Accessible name when label is omitted. */
    ariaLabel: string;
    /** Test selector applied to the native text input. */
    dataTest?: string;
    /** Emitted when the selected options list changes. detail: { value: Array<{ label, value }> }. */
    uaiChange: EventEmitter<UaiSelectChipsChange>;
    /** Emitted when the chips array changes. detail: { data: string[], value: number }. */
    uaiChangeChips: EventEmitter<UaiSelectChipsChipsChange>;
    /** Emitted when the dropdown closes via Escape or outside click. */
    uaiCancel: EventEmitter<void>;
    /** Emitted when the field receives focus. */
    uaiFocus: EventEmitter<void>;
    /** Emitted when the field loses focus. */
    uaiBlur: EventEmitter<void>;
    /** Emitted on every input event in the text field. */
    uaiSelectChipsInput: EventEmitter<InputEvent>;
    /** Emitted when the user confirms a chip via Enter. */
    uaiSubmit: EventEmitter<void>;
    protected optionsChanged(): void;
    protected chipsChanged(): void;
    protected validationConfigChanged(): void;
    componentWillLoad(): void;
    componentDidLoad(): void;
    connectedCallback(): void;
    private observe;
    componentDidRender(): void;
    disconnectedCallback(): void;
    formDisabledCallback(disabled: boolean): void;
    formResetCallback(): void;
    /** Returns whether all selected chips satisfy required and type validations. */
    isValid(): Promise<boolean>;
    /** Returns the current array of selected chip labels. */
    getChips(): Promise<string[]>;
    /** Clears all selected chips and the typed filter text. */
    clear(): Promise<void>;
    /** Adds a chip programmatically (or commits the current typed value when omitted). */
    add(value?: string): Promise<void>;
    /** Moves focus to the internal text input. */
    setFocus(): Promise<void>;
    /** Removes focus from the internal text input. */
    removeFocus(): Promise<void>;
    private get effectiveDisabled();
    private get resolvedSize();
    private get resolvedLanguage();
    private get allOptions();
    private get filteredOptions();
    private get canCreateCurrentValue();
    private readSlottedOptions;
    private isChipInvalid;
    private validateChips;
    private syncFormState;
    private mapSelectedOptions;
    private updateChips;
    private addChipsFromText;
    private get hasDropdownContent();
    private selectOption;
    private removeChipAt;
    private open;
    private close;
    private handleOverlayClose;
    private handleControlClick;
    private handleInput;
    private moveActiveIndex;
    private handleKeyDown;
    private handleFocus;
    private handleBlur;
    private renderFeedbackIcon;
    render(): HTMLElement;
}
