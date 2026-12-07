import { Component, Element, Host, Prop, State, h } from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';

export type UaiTableSize = 'default' | 'large';

const SIZES: readonly UaiTableSize[] = ['default', 'large'];

/**
 * Container of a data table. Use it with UaiTableHeader, UaiTableBody, UaiTableRow, UaiTableTh and UaiTableCell;
 * pair with UaiThemeProvider, toolbar controls (search/filter) in the `toolbar` slot and UaiPagination in the `footer` slot;
 * avoid using it for page layout.
 *
 * @slot - UaiTableHeader and UaiTableBody.
 * @slot toolbar - Optional top toolbar with search input and filter actions.
 * @slot footer - Optional bottom footer such as UaiPagination.
 * @part toolbar - The toolbar wrapper above the scrollable table area.
 * @part scroll - The horizontally scrollable wrapper around the header and rows.
 * @part footer - The footer wrapper below the scrollable table area.
 */
@Component({
  tag: 'uai-table',
  styleUrl: 'uai-table.scss',
  shadow: true,
})
export class UaiTable {
  @Element() el!: HTMLElement;

  /** Column widths as a CSS grid-template-columns value, shared by every row. Use to align header and rows, such as "auto repeat(4, 1fr) auto"; avoid sizing cells one by one. */
  @Prop() columns?: string = null;

  /** Row density shared by every data row inside the table: default or large. Use large for taller content; avoid mixing sizes within the same table. */
  @Prop({ reflect: true }) size?: UaiTableSize = 'default';

  /** Accessible name of the table. Use a short description of the data; pair with a visible title; avoid repeating the column names. */
  @Prop() label?: string = null;

  @State() hasToolbar = false;
  @State() hasFooter = false;

  componentWillLoad(): void {
    this.hasToolbar = this.hasSlotContent('toolbar');
    this.hasFooter = this.hasSlotContent('footer');
  }

  private hasSlotContent(name: string): boolean {
    return Array.from(this.el.children).some((child) => child.getAttribute('slot') === name);
  }

  private onToolbarSlotChange = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    this.hasToolbar =
      typeof slot.assignedElements === 'function' ? slot.assignedElements().length > 0 : this.hasSlotContent('toolbar');
  };

  private onFooterSlotChange = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    this.hasFooter =
      typeof slot.assignedElements === 'function' ? slot.assignedElements().length > 0 : this.hasSlotContent('footer');
  };

  render(): HTMLElement {
    const size = SIZES.find((candidate) => candidate === this.size) || 'default';
    if (size !== this.size) warnLegacyValue('uai-table', 'size', this.size, size);

    return (
      <Host
        role="table"
        aria-label={this.label}
        data-size={size}
        style={this.columns ? { '--uai-table-columns': this.columns } : undefined}
      >
        <div class={{ table__toolbar: true, 'table__toolbar--empty': !this.hasToolbar }} part="toolbar">
          <slot name="toolbar" onSlotchange={this.onToolbarSlotChange} />
        </div>
        <div class="table__scroll" part="scroll">
          <slot />
        </div>
        <div class={{ table__footer: true, 'table__footer--empty': !this.hasFooter }} part="footer">
          <slot name="footer" onSlotchange={this.onFooterSlotChange} />
        </div>
      </Host>
    );
  }
}
