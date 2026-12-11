import { newSpecPage } from '@stencil/core/testing';
import { UaiActionBar } from '../uai-action-bar';

describe('uai-action-bar', () => {
  it('renders floating and docked positions cleanly with status messages', async () => {
    const page = await newSpecPage({
      components: [UaiActionBar],
      html: `<uai-action-bar position="floating" requirement-text="Requisitos necessários" updated-text="Última atualização 12/05/2025" saving="true"></uai-action-bar>`,
    });

    expect(page.root.shadowRoot.querySelector('.action-bar--floating')).not.toBeNull();
    expect(page.root.shadowRoot.querySelector('.action-bar__requirement').textContent).toContain('Requisitos necessários');
    expect(page.root.shadowRoot.querySelector('.action-bar__meta').textContent).toBe('Última atualização 12/05/2025');
    expect(page.root.shadowRoot.querySelector('.action-bar__saving').textContent).toContain('Salvando alterações');

    page.root.position = 'docked';
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('.action-bar--docked')).not.toBeNull();
  });

  it('emits cancel, secondary and primary events from UaiButton actions', async () => {
    const page = await newSpecPage({
      components: [UaiActionBar],
      html: `<uai-action-bar position="docked"></uai-action-bar>`,
    });
    const onCancel = jest.fn();
    const onSecondary = jest.fn();
    const onPrimary = jest.fn();
    page.root.addEventListener('uaiCancel', onCancel);
    page.root.addEventListener('uaiSecondaryAction', onSecondary);
    page.root.addEventListener('uaiPrimaryAction', onPrimary);

    const buttons = page.root.shadowRoot.querySelectorAll('uai-button');
    expect(buttons).toHaveLength(3);
    buttons[0].dispatchEvent(new CustomEvent('uaiClick'));
    buttons[1].dispatchEvent(new CustomEvent('uaiClick'));
    buttons[2].dispatchEvent(new CustomEvent('uaiClick'));

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onSecondary).toHaveBeenCalledTimes(1);
    expect(onPrimary).toHaveBeenCalledTimes(1);
  });

  it('omits updatedText metadata when not provided', async () => {
    const page = await newSpecPage({
      components: [UaiActionBar],
      html: `<uai-action-bar position="docked" requirement-text="Requisitos necessários"></uai-action-bar>`,
    });

    expect(page.root.shadowRoot.querySelector('.action-bar__meta')).toBeNull();
    expect(page.root.shadowRoot.querySelector('.action-bar__requirement')).not.toBeNull();
  });

  it('keeps a persistent polite status live region mounted and updates its announcement text', async () => {
    const page = await newSpecPage({
      components: [UaiActionBar],
      html: `<uai-action-bar position="docked"></uai-action-bar>`,
    });

    const live = page.root.shadowRoot.querySelector('.action-bar__live');
    expect(live).not.toBeNull();
    expect(live.getAttribute('role')).toBe('status');
    expect(live.getAttribute('aria-live')).toBe('polite');
    expect(live.textContent).toBe('');

    page.root.saving = true;
    await page.waitForChanges();
    expect(live.textContent).toBe('Salvando alterações');

    page.root.requirementText = 'Requisitos necessários';
    await page.waitForChanges();
    expect(live.textContent).toBe('Requisitos necessários. Salvando alterações');
  });

  it('triggers shake when requirementText appears, on primary click with requirements, and via shake() method', async () => {
    const page = await newSpecPage({
      components: [UaiActionBar],
      html: `<uai-action-bar position="docked"></uai-action-bar>`,
    });
    const bar = page.root.shadowRoot.querySelector('.action-bar');
    expect(bar.classList.contains('action-bar--shake')).toBe(false);

    page.root.requirementText = 'Requisitos necessários';
    await page.waitForChanges();
    expect(bar.classList.contains('action-bar--shake')).toBe(true);

    bar.dispatchEvent(new Event('animationend'));
    await page.waitForChanges();
    expect(bar.classList.contains('action-bar--shake')).toBe(false);

    const buttons = page.root.shadowRoot.querySelectorAll('uai-button');
    buttons[2].dispatchEvent(new CustomEvent('uaiClick'));
    await page.waitForChanges();
    expect(bar.classList.contains('action-bar--shake')).toBe(true);

    bar.dispatchEvent(new Event('animationend'));
    await page.waitForChanges();
    expect(bar.classList.contains('action-bar--shake')).toBe(false);

    await page.root.shake();
    await page.waitForChanges();
    expect(bar.classList.contains('action-bar--shake')).toBe(true);
  });
});
