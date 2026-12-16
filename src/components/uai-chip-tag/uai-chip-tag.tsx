import { Component, Event, EventEmitter, Host, Prop, h } from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';
import { linkRel } from '../../utils/link-rel';

export type UaiChipTagColor = 'system' | 'outline' | 'info' | 'success' | 'warning' | 'danger' | 'disabled';
export type UaiChipTagVariant = 'filled' | 'outline';
export type UaiChipTagSize = 'sm' | 'md';

const COLORS: readonly UaiChipTagColor[] = ['system', 'outline', 'info', 'success', 'warning', 'danger', 'disabled'];
const VARIANTS: readonly UaiChipTagVariant[] = ['filled', 'outline'];
const SIZES: readonly UaiChipTagSize[] = ['sm', 'md'];

/**
 * Small label that categorizes or tags an item. Use for short keywords or statuses; pair with a text label; avoid using
 * color alone to convey meaning. Passive by default; with `clickable` (or `href`) it is also an action that leads to what
 * it names (a destination, a filter): a native button (or link) inside, with the focus ring, Enter and Space, and `uaiClick`.
 *
 * @slot - The chip text.
 * @part chip - The chip container: a `div`, or the native `button` (clickable) or `a` (href).
 */
@Component({
  tag: 'uai-chip-tag',
  styleUrl: 'uai-chip-tag.scss',
  shadow: true,
})
export class UaiChipTag {
  /** Icon name shown before the text. Use to reinforce the meaning; pair with the text; avoid decorative icons. */
  @Prop() icon?: string;

  /** Semantic color: system, outline, info, success, warning, danger or disabled. Use for status; pair with the text; avoid arbitrary colors. The legacy default value maps to system. */
  @Prop() color?: string = 'system';

  /** Visual treatment: filled (soft/solid surface) or outline (transparent surface with semantic border). Use outline for lower visual weight; pair with color; avoid mixing styles arbitrarily in one table column. */
  @Prop({ reflect: true }) variant?: UaiChipTagVariant = 'filled';

  /** Vertical density: sm (compact) or md (short). Use md when the tag stands alone or pairs with larger controls; avoid mixing sizes in the same list. */
  @Prop({ reflect: true }) size?: UaiChipTagSize = 'sm';

  /** Test selector on the chip. Use for automation; pair with semantic queries. Avoid styling by it. */
  @Prop() dataTest?: string = null;

  /**
   * If true, the chip is an action: a native button inside, with the focus ring, Enter and Space, and `uaiClick`. Use when the
   * chip leads to what it names (go to a destination, apply a filter); pair with a label that says where it goes; avoid it for
   * passive labels and for actions that need a full button.
   */
  @Prop({ reflect: true }) clickable?: boolean = false;

  /** Address the chip leads to: it renders a native link (`a`) and is an action too. Use for navigation; pair with the text; avoid it for in-page actions (use clickable). */
  @Prop() href?: string = null;

  /** Where the link opens, such as `_blank` for another tab. Only with href. */
  @Prop() target?: string = null;

  /** Relationship of the link to the page it leads to. Only with href; `noopener` is added with target `_blank` (any case). */
  @Prop() rel?: string = null;

  /** If true, the clickable chip (or link) is disabled: no uaiClick, no navigation, the disabled look. Only with clickable or href. */
  @Prop({ reflect: true }) disabled?: boolean = false;

  /** Accessible name of the action, when the text alone does not say where it goes. Only with clickable or href. */
  @Prop({ attribute: 'aria-label' }) ariaLabel: string = null;

  /** Emitted when the clickable chip (or link) is activated by a click, Enter or Space. Not emitted while disabled. */
  @Event() uaiClick: EventEmitter<MouseEvent>;

  /** Disabled by the prop or by the disabled color: it looks disabled, so it acts disabled (no focus, no uaiClick). */
  private get inactive(): boolean {
    return this.disabled || this.resolveColor() === 'disabled';
  }

  private handleClick = (ev: MouseEvent): void => {
    if (this.inactive) {
      ev.preventDefault();
      ev.stopPropagation();
      return;
    }
    this.uaiClick.emit(ev);
  };

  private resolveColor(): UaiChipTagColor {
    if (this.color === 'default') return 'system';
    const known = COLORS.find((candidate) => candidate === this.color);
    if (known) return known;
    warnLegacyValue('uai-chip-tag', 'color', this.color, 'system');
    return 'system';
  }

  private resolveVariant(): UaiChipTagVariant {
    const known = VARIANTS.find((candidate) => candidate === this.variant);
    if (known) return known;
    warnLegacyValue('uai-chip-tag', 'variant', this.variant, 'filled');
    return 'filled';
  }

  private resolveSize(): UaiChipTagSize {
    const known = SIZES.find((candidate) => candidate === this.size);
    if (known) return known;
    warnLegacyValue('uai-chip-tag', 'size', this.size, 'sm');
    return 'sm';
  }

  render(): HTMLElement {
    const color = this.resolveColor();
    const variant = this.resolveVariant();
    const size = this.resolveSize();
    const isMd = size === 'md';

    const interactive = this.clickable || !!this.href;
    const inactive = this.inactive;
    const classes = {
      chip: true,
      [`chip--${color}`]: true,
      [`chip--variant-${variant}`]: true,
      [`chip--size-${size}`]: true,
      'chip--interactive': interactive,
      'chip--inactive': interactive && inactive,
    };
    const content = [
      this.icon && <uai-icon class="chip__icon" size={isMd ? 'small' : 'x-small'} name={this.icon} />,
      <uai-typo
        class="chip__text"
        tag="span"
        variant={isMd ? 'body-base' : 'caption'}
        bold={isMd ? 'medium' : undefined}
        margin={false}
        noWrap
      >
        <slot />
      </uai-typo>,
    ];

    if (this.href) {
      // A link: no address while disabled (it does not navigate, and says so).
      const rel = linkRel(this.target, this.rel);
      return (
        <Host>
          <a
            class={classes}
            part="chip"
            href={inactive ? undefined : this.href}
            target={inactive ? undefined : this.target || undefined}
            rel={inactive ? undefined : rel}
            role={inactive ? 'link' : undefined}
            aria-disabled={inactive ? 'true' : undefined}
            aria-label={this.ariaLabel || undefined}
            data-test={this.dataTest}
            onClick={this.handleClick}
          >
            {content}
          </a>
        </Host>
      );
    }

    if (this.clickable) {
      return (
        <Host>
          <button
            class={classes}
            part="chip"
            type="button"
            disabled={inactive}
            aria-label={this.ariaLabel || undefined}
            data-test={this.dataTest}
            onClick={this.handleClick}
          >
            {content}
          </button>
        </Host>
      );
    }

    return (
      <Host>
        <div class={classes} part="chip" data-test={this.dataTest}>
          {content}
        </div>
      </Host>
    );
  }
}
