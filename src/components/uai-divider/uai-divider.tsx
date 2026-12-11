import { Component, Host, Prop, h } from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';

export type UaiDividerOrientation = 'horizontal' | 'vertical';
export type UaiDividerStyleType = 'solid' | 'dashed' | 'dotted';

const TAG = 'uai-divider';
const ORIENTATIONS: readonly UaiDividerOrientation[] = ['horizontal', 'vertical'];
const STYLE_TYPES: readonly UaiDividerStyleType[] = ['solid', 'dashed', 'dotted'];

/**
 * Visual separator between content sections using semantic UAI border tokens.
 * Preserves the bds-divider orientation and styleType contract. Wrap the app in UaiThemeProvider.
 *
 * @part line - The semantic separator element.
 */
@Component({
  tag: 'uai-divider',
  styleUrl: 'uai-divider.scss',
  shadow: true,
})
export class UaiDivider {
  /** Line style: 'solid' (default), 'dashed' or 'dotted'. */
  @Prop({ reflect: true }) styleType?: UaiDividerStyleType = 'solid';

  /** Separator direction: 'horizontal' (default) or 'vertical'. */
  @Prop({ reflect: true }) orientation?: UaiDividerOrientation = 'horizontal';

  /** Marks the separator as purely decorative (aria-hidden="true") when true. */
  @Prop() decorative = true;

  /** Test selector applied to the separator line. */
  @Prop() dataTest?: string = null;

  private get resolvedOrientation(): UaiDividerOrientation {
    if ((ORIENTATIONS as readonly string[]).includes(this.orientation)) return this.orientation;
    warnLegacyValue(TAG, 'orientation', this.orientation, 'horizontal');
    return 'horizontal';
  }

  private get resolvedStyleType(): UaiDividerStyleType {
    if ((STYLE_TYPES as readonly string[]).includes(this.styleType)) return this.styleType;
    warnLegacyValue(TAG, 'styleType', this.styleType, 'solid');
    return 'solid';
  }

  render(): HTMLElement {
    const orientation = this.resolvedOrientation;
    const styleType = this.resolvedStyleType;

    return (
      <Host
        class={{
          [`uai-divider--${orientation}`]: true,
        }}
      >
        <hr
          part="line"
          class={{
            divider: true,
            [`divider--${orientation}`]: true,
            [`divider--${styleType}`]: true,
          }}
          role={this.decorative ? undefined : 'separator'}
          aria-orientation={this.decorative ? undefined : orientation}
          aria-hidden={this.decorative ? 'true' : undefined}
          data-test={this.dataTest}
        />
      </Host>
    );
  }
}
