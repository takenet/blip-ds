import { Component, Element, Event, EventEmitter, Host, Prop, h } from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';

export type UaiTableRowVariant = 'row' | 'bar';
export type UaiTableRowSize = 'default' | 'large';

const VARIANTS: readonly UaiTableRowVariant[] = ['row', 'bar'];
const SIZES: readonly UaiTableRowSize[] = ['default', 'large'];
const INTERACTIVE_TAGS = new Set([
  'a',
  'button',
  'input',
  'select',
  'textarea',
  'label',
  'uai-checkbox',
  'uai-button',
  'uai-icon-button',
  'uai-switch',
  'uai-radio',
  'uai-select',
  'uai-input',
]);
const INTERACTIVE_ROLES = new Set(['button', 'checkbox', 'link', 'menuitem', 'option', 'radio', 'switch', 'tab']);

const isInteractiveTarget = (event: Event, host: HTMLElement): boolean => {
  const path = typeof event.composedPath === 'function' ? event.composedPath() : [event.target];
  for (const node of path) {
    if (node === host) break;
    const el = node as HTMLElement;
    if (!el || typeof el.tagName !== 'string') continue;
    if (INTERACTIVE_TAGS.has(el.tagName.toLowerCase()) || INTERACTIVE_ROLES.has(el.getAttribute?.('role') || '')) {
      return true;
    }
  }
  return false;
};

/**
 * Table row laid out on the columns of UaiTable. Use it for header, data and bulk-action rows; pair with
 * UaiTableCell or UaiTableTh; avoid nesting rows.
 *
 * @slot - UaiTableCell or UaiTableTh elements, or free content in the bar variant.
 */
@Component({
  tag: 'uai-table-row',
  styleUrl: 'uai-table-row.scss',
  shadow: true,
})
export class UaiTableRow {
  @Element() el!: HTMLElement;

  /** Marks the row as selected, sets aria-selected and applies the overlay/selected tint. Use when the row's selection control is checked; pair with that control; avoid using it as the only selection signal. */
  @Prop({ reflect: true }) selected?: boolean = false;

  /** Makes the whole row interactive: hover style, keyboard focus and Enter or Space activation. Use for rows that open details; clicks on nested controls (checkbox, buttons) do not trigger uaiRowClick. */
  @Prop({ reflect: true }) clickable?: boolean = false;

  /** Row appearance. row is a data or header row; bar is a full-width strip for bulk actions. Use bar above the rows; avoid bar for data. */
  @Prop({ reflect: true }) variant?: UaiTableRowVariant = 'row';

  /** Row height density: default or large. Use large for taller multi-line content; pair with UaiTable size; avoid mixing sizes in the same table. */
  @Prop({ reflect: true }) size?: UaiTableRowSize = 'default';

  /** Test selector on the row. Use for automation; pair with semantic queries. Avoid styling by it. */
  @Prop() dataTest?: string = null;

  /** Emitted when a clickable row is activated by click, Enter or Space outside nested interactive controls (such as checkbox or action buttons). */
  @Event() uaiRowClick!: EventEmitter<void>;

  private onClick = (event: MouseEvent): void => {
    if (!this.clickable || isInteractiveTarget(event, this.el)) return;
    this.uaiRowClick.emit();
  };

  private onKeyDown = (event: KeyboardEvent): void => {
    if (!this.clickable || event.target !== this.el) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.el.click();
    }
  };

  render(): HTMLElement {
    const variant = VARIANTS.find((candidate) => candidate === this.variant) || 'row';
    if (variant !== this.variant) warnLegacyValue('uai-table-row', 'variant', this.variant, variant);
    const size = SIZES.find((candidate) => candidate === this.size) || 'default';
    if (size !== this.size) warnLegacyValue('uai-table-row', 'size', this.size, size);

    return (
      <Host
        role="row"
        aria-selected={this.selected ? 'true' : undefined}
        tabindex={this.clickable ? 0 : undefined}
        data-size={size}
        data-test={this.dataTest}
        onClick={this.onClick}
        onKeyDown={this.onKeyDown}
      >
        <slot />
      </Host>
    );
  }
}
