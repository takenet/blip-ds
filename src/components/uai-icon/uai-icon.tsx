import { Component, Host, Prop, h } from '@stencil/core';
import { UaiIconTheme, isUaiIcon } from '../../globals/uai-icons';
import { warnLegacyValue, warnOnce } from '../../utils/deprecation';
import { ICON_FONT_FAMILY, registerIconFont } from '../../utils/uai-icon-font';

export type UaiIconSize = 'x-small' | 'small' | 'medium';
export type UaiIconColor =
  | 'content-primary'
  | 'content-secondary'
  | 'content-disabled'
  | 'content-inverse'
  | 'content-link'
  | 'feedback-info'
  | 'feedback-success'
  | 'feedback-warning'
  | 'feedback-error';

const THEMES: UaiIconTheme[] = ['outline', 'solid'];
const SIZES: UaiIconSize[] = ['x-small', 'small', 'medium'];
const COLORS: UaiIconColor[] = [
  'content-primary',
  'content-secondary',
  'content-disabled',
  'content-inverse',
  'content-link',
  'feedback-info',
  'feedback-success',
  'feedback-warning',
  'feedback-error',
];

const supported = <T extends string>(prop: string, value: string, allowed: T[], fallback: T): T => {
  if ((allowed as string[]).includes(value)) return value as T;
  warnLegacyValue('uai-icon', prop, value, String(fallback));
  return fallback;
};

/**
 * Interface icon from the UAI icon font of blip-tokens. Use it for icons in UAI screens and inside UAI components.
 * Sizes keep the bds-icon names: x-small is `sizing/sm`, small is `sizing/md` and medium (default) is `sizing/lg`.
 * Without `color`, the icon takes the text color around it, so it matches the label next to it.
 * The icon registers the font of its own blip-tokens release (see uai-icon-font.ts), so different releases on the same
 * page never mix glyphs. Loading the global font (`import 'blip-tokens/uai-icons/css';`) is only a fallback for browsers
 * without the FontFace API.
 *
 * @part glyph - The element that renders the icon font glyph.
 */
@Component({
  tag: 'uai-icon',
  styleUrl: 'uai-icon.scss',
  shadow: true,
})
export class UaiIcon {
  /**
   * Icon name, as in the Figma icon library without the theme prefix. For example "info" or "arrow-right".
   */
  @Prop({ reflect: true }) name: string;

  /**
   * Icon style: 'outline' (default) or 'solid'.
   */
  @Prop({ reflect: true }) theme: UaiIconTheme = 'outline';

  /**
   * Icon size: 'x-small' (`sizing/sm`), 'small' (`sizing/md`) or 'medium' (`sizing/lg`, default).
   */
  @Prop({ reflect: true }) size: UaiIconSize = 'medium';

  /**
   * Icon color, as a UAI color token: content-primary, content-secondary, content-disabled, content-inverse, content-link,
   * feedback-info, feedback-success, feedback-warning or feedback-error. Without it, the icon uses the surrounding text color.
   */
  @Prop({ reflect: true }) color?: UaiIconColor;

  /**
   * Accessible name, written on the host (`role="img"`) also when set as a property. Use it when the icon conveys meaning
   * on its own; pair with an icon that is not next to the same text. Avoid it on decorative icons: without it (or blank),
   * the icon gets `aria-hidden="true"`.
   */
  @Prop({ attribute: 'aria-label' }) ariaLabel: string = null;

  /**
   * Data test is the prop to specifically test the component action object.
   */
  @Prop() dataTest?: string = null;

  componentWillLoad(): void {
    registerIconFont();
  }

  render(): HTMLElement {
    const theme = supported('theme', this.theme, THEMES, 'outline');
    const size = supported('size', this.size, SIZES, 'medium');
    const color = this.color ? supported('color', this.color, COLORS, undefined) : undefined;
    const known = isUaiIcon(theme, this.name);
    // Written on the host: set as a property (as the React wrapper does), the name would not reach the attribute.
    const label = typeof this.ariaLabel === 'string' ? this.ariaLabel.trim() : '';

    if (!known) {
      warnOnce('uai-icon', `name:${theme}:${this.name}`, `"${this.name}" is not a ${theme} icon of the UAI icon font.`);
    }

    return (
      <Host
        class={{ [`uai-icon--size-${size}`]: true, [`uai-icon--color-${color}`]: !!color }}
        role={label ? 'img' : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : 'true'}
      >
        <span
          class={{ 'uai-icon': true, [`uai-icon-${theme}-${this.name}`]: known }}
          style={{ '--uai-icon-font-family': `"${ICON_FONT_FAMILY}"` }}
          part="glyph"
          data-test={this.dataTest}
        ></span>
      </Host>
    );
  }
}
