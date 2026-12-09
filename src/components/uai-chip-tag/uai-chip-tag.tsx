import { Component, Host, Prop, h } from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';

export type UaiChipTagColor = 'system' | 'outline' | 'info' | 'success' | 'warning' | 'danger' | 'disabled';
export type UaiChipTagVariant = 'filled' | 'outline';
export type UaiChipTagSize = 'sm' | 'md';

const COLORS: readonly UaiChipTagColor[] = ['system', 'outline', 'info', 'success', 'warning', 'danger', 'disabled'];
const VARIANTS: readonly UaiChipTagVariant[] = ['filled', 'outline'];
const SIZES: readonly UaiChipTagSize[] = ['sm', 'md'];

/**
 * Small passive label that categorizes or tags an item. Use for short keywords or statuses;
 * pair with a text label; avoid using color alone to convey meaning or using it as an action.
 *
 * @slot - The chip text.
 * @part chip - The chip container.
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

    return (
      <Host>
        <div
          class={{
            chip: true,
            [`chip--${color}`]: true,
            [`chip--variant-${variant}`]: true,
            [`chip--size-${size}`]: true,
          }}
          part="chip"
          data-test={this.dataTest}
        >
          {this.icon && <uai-icon class="chip__icon" size={isMd ? 'small' : 'x-small'} name={this.icon} />}
          <uai-typo
            class="chip__text"
            tag="span"
            variant={isMd ? 'body-base' : 'caption'}
            bold={isMd ? 'medium' : undefined}
            margin={false}
            noWrap
          >
            <slot />
          </uai-typo>
        </div>
      </Host>
    );
  }
}
