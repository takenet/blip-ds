import { Component, ComponentInterface, h } from '@stencil/core';

/**
 * @deprecated Use uai-dialog with slot="actions" instead of bds-alert-actions.
 */
@Component({
  tag: 'bds-alert-actions',
  styleUrl: 'alert-actions.scss',
  shadow: true,
})
export class AlertActions implements ComponentInterface {
  render() {
    return (
      <div class="alert__actions">
        <slot />
      </div>
    );
  }
}
