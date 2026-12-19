import { Component, Element, Event, EventEmitter, Host, Method, Prop, State, Watch, h } from '@stencil/core';
import { UaiIconSize } from '../uai-icon/uai-icon';
import { UaiIconTheme } from '../../globals/uai-icons';
import { warnLegacyValue, warnOnce } from '../../utils/deprecation';
import { observeLabelledbyTargets, resolveLabelledbyText } from '../../utils/uai-a11y';

export type UaiIconButtonVariant = 'solid' | 'outline' | 'ghost';
export type UaiIconButtonColor = 'primary' | 'content' | 'positive' | 'negative';
export type UaiIconButtonSize = 'compact' | 'short' | 'medium' | 'large';
export type UaiIconButtonType = 'button' | 'submit' | 'reset';
export type UaiIconButtonIconTheme = UaiIconTheme;

const VARIANTS: readonly UaiIconButtonVariant[] = ['solid', 'outline', 'ghost'];
const COLORS: readonly UaiIconButtonColor[] = ['primary', 'content', 'positive', 'negative'];
const SIZES: readonly UaiIconButtonSize[] = ['compact', 'short', 'medium', 'large'];
const TYPES: readonly UaiIconButtonType[] = ['button', 'submit', 'reset'];
const ICON_THEMES: readonly UaiIconButtonIconTheme[] = ['outline', 'solid'];

const LEGACY_VARIANTS: Record<string, { variant: UaiIconButtonVariant; color?: UaiIconButtonColor }> = {
  text: { variant: 'ghost' },
  primary: { variant: 'solid' },
  secondary: { variant: 'outline' },
  'secondary--white': { variant: 'outline' },
  tertiary: { variant: 'outline' },
  delete: { variant: 'solid', color: 'negative' },
};

const LEGACY_SIZES: Record<string, UaiIconButtonSize> = {
  standard: 'medium',
  tall: 'large',
};

const ICON_SIZE: Record<UaiIconButtonSize, UaiIconSize> = {
  compact: 'x-small',
  short: 'small',
  medium: 'medium',
  large: 'medium',
};

/**
 * Square icon-only action button for toolbars, card headers, and compact controls.
 * Use `variant="ghost"` or `variant="outline"` for secondary actions and `variant="solid"` for high-emphasis triggers;
 * pair with `aria-label` or `aria-labelledby` so assistive technologies announce the action; avoid omitting an accessible name.
 *
 * @part button - The native button element.
 */
@Component({
  tag: 'uai-icon-button',
  styleUrl: 'uai-icon-button.scss',
  shadow: true,
})
export class UaiIconButton {
  @Element() el!: HTMLElement;

  @State() active?: boolean;

  /**
   * Name of the glyph from the UAI icon font. When omitted, nothing is rendered.
   * Use a valid glyph name from `blip-tokens`; pair with `aria-label` or `aria-labelledby`; avoid omitting `icon`.
   */
  @Prop({ reflect: true }) icon?: string = null;

  /**
   * Style of the UAI icon glyph (`outline` or `solid`).
   * Use `outline` by default and `solid` for active/filled states; pair with `icon`; avoid mixing styles in the same toolbar.
   */
  @Prop({ reflect: true }) iconTheme?: UaiIconButtonIconTheme = 'outline';

  /**
   * Visual emphasis of the button (`solid`, `outline`, or `ghost`).
   * Use `ghost` in card headers and toolbars, `outline` for secondary controls, and `solid` for primary actions; pair with `color`; avoid `loading` on `ghost`.
   */
  @Prop({ mutable: true }) variant?: UaiIconButtonVariant = 'solid';

  /**
   * Semantic color of the action (`primary`, `content`, `positive`, or `negative`).
   * Use `content` for neutral outline/ghost actions and `negative` for destructive actions; pair with `variant`; avoid `positive`/`negative` for navigation.
   */
  @Prop({ mutable: true }) color?: UaiIconButtonColor = 'primary';

  /**
   * Control size (`compact`, `short`, `medium`, or `large`), mapped to `control-height/*` tokens.
   * Use `compact` or `short` in cards/tables and `medium` alongside inputs; pair with adjacent controls of matching height; avoid arbitrary CSS sizes.
   */
  @Prop({ mutable: true }) size?: UaiIconButtonSize = 'medium';

  /**
   * If true, disables the native button and prevents `uaiClick` emission.
   * Use when the action is temporarily unavailable; pair with contextual explanation or tooltip; avoid disabling without clear reason.
   */
  @Prop() disabled?: boolean = false;

  /**
   * If true, renders a loading spinner instead of the icon and prevents `uaiClick` emission.
   * Use during async submission; pair with `aria-label` describing the action; avoid combining with `disabled`.
   */
  @Prop() loading?: boolean = false;

  /**
   * Native button type (`button`, `submit`, or `reset`).
   * Use `button` for UI actions and `submit` inside forms; pair with form handlers; avoid `reset` unless explicitly needed.
   */
  @Prop() type?: UaiIconButtonType = 'button';

  /**
   * Accessible name forwarded to the inner `<button>`. Required when `aria-labelledby` is not set.
   * Use a concise verb phrase (e.g. `"Mais opções"`); pair with icon-only triggers; avoid leaving empty.
   */
  @Prop({ attribute: 'aria-label' }) ariaLabel: string | null = null;

  /**
   * External element ID(s) whose text is resolved from the light DOM and forwarded as the button's accessible name.
   * Use when a visible label already describes the button; pair with valid IDs; avoid pointing to empty elements.
   */
  @Prop({ attribute: 'aria-labelledby' }) ariaLabelledby?: string = null;

  /**
   * Selector attribute forwarded to the inner `<button>` for automated tests.
   * Use in automated test suites; pair with accessible role/name queries; avoid styling by this attribute.
   */
  @Prop() dataTest?: string = null;

  /**
   * Emitted when the button is activated by pointer or keyboard while enabled and not loading.
   */
  @Event() uaiClick!: EventEmitter<MouseEvent>;

  /**
   * Controls the visual active/pressed state of the button programmatically.
   */
  @Method()
  async isActive(value: boolean): Promise<void> {
    this.active = value;
  }

  @State() private labelledbyText = '';

  private stopObservingLabelledby?: () => void;

  @Watch('ariaLabelledby')
  protected syncLabelledby(): void {
    this.stopObservingLabelledby?.();
    const ids = (this.ariaLabelledby || this.el.getAttribute('aria-labelledby') || '').trim();
    const update = (): void => {
      this.labelledbyText = resolveLabelledbyText(this.el, ids);
    };
    update();
    this.stopObservingLabelledby = observeLabelledbyTargets(this.el, ids, update);
  }

  connectedCallback(): void {
    this.syncLabelledby();
  }

  disconnectedCallback(): void {
    this.stopObservingLabelledby?.();
    this.stopObservingLabelledby = undefined;
  }

  private resolveVariantAndColor(): { variant: UaiIconButtonVariant; color: UaiIconButtonColor } {
    const rawColor = String(this.color ?? 'primary');
    let resolvedColor: UaiIconButtonColor = 'primary';
    if ((COLORS as readonly string[]).includes(rawColor)) {
      resolvedColor = rawColor as UaiIconButtonColor;
    } else {
      warnLegacyValue('uai-icon-button', 'color', rawColor, 'primary');
    }

    const rawVariant = String(this.variant ?? 'solid');
    if ((VARIANTS as readonly string[]).includes(rawVariant)) {
      return { variant: rawVariant as UaiIconButtonVariant, color: resolvedColor };
    }

    const mapped = LEGACY_VARIANTS[rawVariant];
    if (mapped) {
      warnLegacyValue('uai-icon-button', 'variant', rawVariant, mapped.variant);
      return {
        variant: mapped.variant,
        color: mapped.color ?? resolvedColor,
      };
    }

    warnLegacyValue('uai-icon-button', 'variant', rawVariant, 'solid');
    return { variant: 'solid', color: resolvedColor };
  }

  private resolveSize(): UaiIconButtonSize {
    const rawSize = String(this.size ?? 'medium');
    if ((SIZES as readonly string[]).includes(rawSize)) {
      return rawSize as UaiIconButtonSize;
    }
    const mapped = LEGACY_SIZES[rawSize];
    if (mapped) {
      warnLegacyValue('uai-icon-button', 'size', rawSize, mapped);
      return mapped;
    }
    warnLegacyValue('uai-icon-button', 'size', rawSize, 'medium');
    return 'medium';
  }

  private resolveType(): UaiIconButtonType {
    const rawType = String(this.type ?? 'button');
    if ((TYPES as readonly string[]).includes(rawType)) {
      return rawType as UaiIconButtonType;
    }
    warnLegacyValue('uai-icon-button', 'type', rawType, 'button');
    return 'button';
  }

  private resolveIconTheme(): UaiIconButtonIconTheme {
    const rawTheme = String(this.iconTheme ?? 'outline');
    if ((ICON_THEMES as readonly string[]).includes(rawTheme)) {
      return rawTheme as UaiIconButtonIconTheme;
    }
    warnLegacyValue('uai-icon-button', 'iconTheme', rawTheme, 'outline');
    return 'outline';
  }

  private handleClick = (ev: MouseEvent): void => {
    if (this.disabled || this.loading) {
      ev.preventDefault();
      ev.stopPropagation();
      return;
    }
    this.uaiClick.emit(ev);
    this.actOnForm(this.resolveType());
  };

  private actOnForm(buttonType: UaiIconButtonType): void {
    if (buttonType === 'button') return;
    const form = this.el.closest('form');
    if (!form) return;
    const proxy = document.createElement('button');
    proxy.type = buttonType;
    proxy.style.display = 'none';
    form.appendChild(proxy);
    proxy.click();
    proxy.remove();
  }

  render(): HTMLElement {
    if (!this.icon) return null;

    const { variant, color } = this.resolveVariantAndColor();
    const size = this.resolveSize();
    const buttonType = this.resolveType();
    const theme = this.resolveIconTheme();

    const ariaLabel = (this.ariaLabel || this.el.getAttribute('aria-label') || '').trim();
    const ariaLabelledby = (this.ariaLabelledby || this.el.getAttribute('aria-labelledby') || '').trim();
    const resolvedAriaLabel = ariaLabel || this.labelledbyText || resolveLabelledbyText(this.el, ariaLabelledby);

    if (!resolvedAriaLabel) {
      warnOnce(
        'uai-icon-button',
        'missing-accessible-name',
        'Icon buttons require an accessible name via aria-label or aria-labelledby.',
      );
    }

    return (
      <Host>
        <button
          part="button"
          type={buttonType}
          class={{
            'icon-button': true,
            [`icon-button--${variant}`]: true,
            [`icon-button--color-${color}`]: true,
            [`icon-button--size-${size}`]: true,
            'icon-button--active': !!this.active,
            active: !!this.active,
            'icon-button--loading': !!this.loading,
          }}
          disabled={this.disabled}
          aria-disabled={this.loading ? 'true' : undefined}
          aria-busy={this.loading ? 'true' : undefined}
          aria-label={resolvedAriaLabel || undefined}
          aria-pressed={this.active === undefined ? undefined : String(this.active)}
          data-test={this.dataTest}
          onClick={this.handleClick}
        >
          {this.loading ? (
            <uai-spinner class="icon-button__spinner" shape="ring" color="current" size="extra-small" decorative />
          ) : (
            <uai-icon
              class="icon-button__icon"
              name={this.icon}
              theme={theme}
              size={ICON_SIZE[size]}
              aria-hidden="true"
            ></uai-icon>
          )}
        </button>
      </Host>
    );
  }
}
