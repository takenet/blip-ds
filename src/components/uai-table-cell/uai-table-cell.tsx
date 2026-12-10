import { Component, Host, Prop, h } from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';

export type UaiTableJustify = 'left' | 'center' | 'right';
export type UaiTableSticky = 'left' | 'right';

const JUSTIFY: readonly UaiTableJustify[] = ['left', 'center', 'right'];

/**
 * Data cell of UaiTableRow. Use it for text or composed content such as avatars, badges and buttons;
 * pair with UaiTableRow. The cell stays fixed to its row height and clips overflow; use sticky="left"
 * for the selection column and sticky="right" for the actions column when the table scrolls horizontally.
 *
 * @slot - Cell content.
 */
@Component({
  tag: 'uai-table-cell',
  styleUrl: 'uai-table-cell.scss',
  shadow: true,
})
export class UaiTableCell {
  /** Horizontal alignment of the content. Use right for numbers and center for controls; avoid mixing alignments in one column. */
  @Prop({ reflect: true }) justifyContent?: UaiTableJustify = 'left';

  /** Pins the cell to the left or right edge during horizontal scroll. Use left for the checkbox column and right for the actions column; avoid pinning data columns. */
  @Prop({ reflect: true }) sticky?: UaiTableSticky = null;

  render(): HTMLElement {
    const justify = JUSTIFY.find((candidate) => candidate === this.justifyContent) || 'left';
    if (justify !== this.justifyContent) warnLegacyValue('uai-table-cell', 'justifyContent', this.justifyContent, justify);

    return (
      <Host role="cell">
        <uai-typo tag="span" variant="body-base" margin={false}>
          <slot />
        </uai-typo>
      </Host>
    );
  }
}
