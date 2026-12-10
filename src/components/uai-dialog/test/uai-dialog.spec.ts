import { newSpecPage } from '@stencil/core/testing';
import { UaiDialog } from '../uai-dialog';

describe('uai-dialog', () => {
  it('renders header, default variant icon, heading, and message', async () => {
    const page = await newSpecPage({
      components: [UaiDialog],
      html: '<uai-dialog open heading="Confirmar envio" message="Esta ação não pode ser desfeita."></uai-dialog>',
    });

    const shadow = page.root.shadowRoot;
    expect(shadow.querySelector('.dialog__header--system')).not.toBeNull();
    expect(shadow.querySelector('uai-icon').getAttribute('name')).toBe('message-ballon');
    expect(shadow.querySelector('.dialog__title').textContent).toBe('Confirmar envio');
    expect(shadow.querySelector('.dialog__message').textContent).toBe('Esta ação não pode ser desfeita.');
    expect(shadow.querySelector('dialog').getAttribute('aria-labelledby')).toBe('dialog-title');
    expect(shadow.querySelector('dialog').getAttribute('aria-describedby')).toBe('dialog-message');
  });

  it('maps semantic variants to icons and sets alertdialog role on urgent variants', async () => {
    const cases: Array<{ variant: string; icon: string; alertRole: boolean }> = [
      { variant: 'info', icon: 'info', alertRole: false },
      { variant: 'success', icon: 'checkball', alertRole: false },
      { variant: 'warning', icon: 'warning', alertRole: true },
      { variant: 'error', icon: 'error', alertRole: true },
    ];

    for (const item of cases) {
      const page = await newSpecPage({
        components: [UaiDialog],
        html: `<uai-dialog open variant="${item.variant}" heading="Título"></uai-dialog>`,
      });
      const shadow = page.root.shadowRoot;
      expect(shadow.querySelector(`.dialog__header--${item.variant}`)).not.toBeNull();
      expect(shadow.querySelector('uai-icon').getAttribute('name')).toBe(item.icon);
      expect(shadow.querySelector('dialog').getAttribute('role')).toBe(item.alertRole ? 'alertdialog' : null);
    }
  });

  it('allows overriding the header icon and hides empty actions container', async () => {
    const page = await newSpecPage({
      components: [UaiDialog],
      html: '<uai-dialog open icon="bell" heading="Aviso"></uai-dialog>',
    });

    const shadow = page.root.shadowRoot;
    expect(shadow.querySelector('uai-icon').getAttribute('name')).toBe('bell');
    expect(shadow.querySelector('.dialog__actions--empty')).not.toBeNull();
  });

  it('shows the actions container when actions are slotted', async () => {
    const page = await newSpecPage({
      components: [UaiDialog],
      html: '<uai-dialog open heading="Aviso"><button slot="actions">Entendi</button></uai-dialog>',
    });

    expect(page.root.shadowRoot.querySelector('.dialog__actions--empty')).toBeNull();
  });

  it('toggles open state and emits uaiDialogChanged', async () => {
    const page = await newSpecPage({
      components: [UaiDialog],
      html: '<uai-dialog heading="Aviso"></uai-dialog>',
    });
    const spy = jest.fn();
    page.root.addEventListener('uaiDialogChanged', (event: CustomEvent) => spy(event.detail));

    await page.root.toggle();
    await page.waitForChanges();
    expect(page.root.open).toBe(true);
    expect(spy).toHaveBeenLastCalledWith({ dialogStatus: 'opened' });

    await page.root.toggle();
    await page.waitForChanges();
    expect(page.root.open).toBe(false);
    expect(spy).toHaveBeenLastCalledWith({ dialogStatus: 'closed' });
  });

  it('closes on backdrop click only when outzoneClose is true', async () => {
    const closable = await newSpecPage({
      components: [UaiDialog],
      html: '<uai-dialog open heading="Aviso"></uai-dialog>',
    });
    (closable.root.shadowRoot.querySelector('.outzone') as HTMLElement).click();
    await closable.waitForChanges();
    expect(closable.root.open).toBe(false);

    const locked = await newSpecPage({
      components: [UaiDialog],
      html: '<uai-dialog open outzone-close="false" heading="Aviso"></uai-dialog>',
    });
    (locked.root.shadowRoot.querySelector('.outzone') as HTMLElement).click();
    await locked.waitForChanges();
    expect(locked.root.open).toBe(true);
  });

  it('closes on native cancel event only when escapeClose is true', async () => {
    const closable = await newSpecPage({
      components: [UaiDialog],
      html: '<uai-dialog open heading="Aviso"></uai-dialog>',
    });
    closable.root.shadowRoot.querySelector('dialog').dispatchEvent(new Event('cancel', { cancelable: true }));
    await closable.waitForChanges();
    expect(closable.root.open).toBe(false);

    const locked = await newSpecPage({
      components: [UaiDialog],
      html: '<uai-dialog open escape-close="false" heading="Aviso"></uai-dialog>',
    });
    locked.root.shadowRoot.querySelector('dialog').dispatchEvent(new Event('cancel', { cancelable: true }));
    await locked.waitForChanges();
    expect(locked.root.open).toBe(true);
  });
});
