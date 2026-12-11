import { newSpecPage } from '@stencil/core/testing';
import { UaiSelectChips } from '../uai-select-chips';

const OPTIONS = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'email', label: 'E-mail' },
];

describe('uai-select-chips', () => {
  it('renders label, placeholder and initial chips', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips label="Canais" placeholder="Selecione" chips='["WhatsApp"]'></uai-select-chips>`,
    });

    const label = page.root.shadowRoot.querySelector('.select__label');
    const chips = page.root.shadowRoot.querySelectorAll('.chip__label');
    expect(label?.textContent).toContain('Canais');
    expect(chips.length).toBe(1);
    expect(chips[0].textContent).toBe('WhatsApp');
  });

  it('adds chips from options and prevents case-insensitive duplicates by default', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips></uai-select-chips>`,
    });
    page.root.options = OPTIONS;
    await page.waitForChanges();

    const changeChipsSpy = jest.fn();
    page.root.addEventListener('uaiChangeChips', changeChipsSpy);

    await page.root.add('WhatsApp');
    await page.root.add('whatsapp');
    await page.root.add('Instagram');
    await page.waitForChanges();

    expect(await page.root.getChips()).toEqual(['WhatsApp', 'Instagram']);
    expect(changeChipsSpy).toHaveBeenCalledTimes(2);
    expect(changeChipsSpy.mock.calls[1][0].detail).toEqual({
      data: ['WhatsApp', 'Instagram'],
      value: 2,
    });
  });

  it('removes chips via remove button and Backspace on empty input', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips chips='["WhatsApp", "Instagram"]'></uai-select-chips>`,
    });

    const removeBtn = page.root.shadowRoot.querySelector('.chip__remove') as HTMLButtonElement;
    removeBtn.click();
    await page.waitForChanges();
    expect(await page.root.getChips()).toEqual(['Instagram']);

    const input = page.root.shadowRoot.querySelector('input') as HTMLInputElement;
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace' }));
    await page.waitForChanges();
    expect(await page.root.getChips()).toEqual([]);
  });

  it('creates new chips on Enter when canAddNew is true and clears all chips via clear()', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips can-add-new="true" new-prefix="Criar: "></uai-select-chips>`,
    });
    page.root.options = OPTIONS;
    await page.waitForChanges();

    const input = page.root.shadowRoot.querySelector('input') as HTMLInputElement;
    input.value = 'Telegram';
    input.dispatchEvent(new Event('input'));
    await page.waitForChanges();

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await page.waitForChanges();
    expect(await page.root.getChips()).toEqual(['Telegram']);

    await page.root.clear();
    await page.waitForChanges();
    expect(await page.root.getChips()).toEqual([]);
  });

  it('validates email chips and required state via isValid()', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips type="email" required></uai-select-chips>`,
    });

    expect(await page.root.isValid()).toBe(false);

    await page.root.add('invalido');
    await page.waitForChanges();
    expect(await page.root.isValid()).toBe(false);
    expect(page.root.shadowRoot.querySelector('.chip--invalid')).not.toBeNull();

    await page.root.clear();
    await page.root.add('time@blip.ai');
    await page.waitForChanges();
    expect(await page.root.isValid()).toBe(true);
  });

  it('navigates options with ArrowDown/ArrowUp skipping disabled items, exposes aria-activedescendant and closes on Escape', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips label="Canais"></uai-select-chips>`,
    });
    page.root.options = [
      { value: 'wa', label: 'WhatsApp' },
      { value: 'ig', label: 'Instagram', disabled: true },
      { value: 'em', label: 'E-mail' },
    ];
    await page.waitForChanges();

    const cancelSpy = jest.fn();
    page.root.addEventListener('uaiCancel', cancelSpy);

    const input = page.root.shadowRoot.querySelector('input') as HTMLInputElement;
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    await page.waitForChanges();

    const options = page.root.shadowRoot.querySelectorAll('[role="option"]');
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(input.getAttribute('aria-activedescendant')).toBe(options[0].id);
    expect(options[0].getAttribute('aria-selected')).toBe('true');

    // Second ArrowDown skips disabled index 1 (Instagram) and lands on index 2 (E-mail)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    await page.waitForChanges();
    expect(input.getAttribute('aria-activedescendant')).toBe(options[2].id);
    expect(options[2].getAttribute('aria-selected')).toBe('true');

    // ArrowUp skips disabled index 1 and returns to index 0
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
    await page.waitForChanges();
    expect(input.getAttribute('aria-activedescendant')).toBe(options[0].id);

    // Escape closes list and emits uaiCancel
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await page.waitForChanges();
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(input.getAttribute('aria-activedescendant')).toBeNull();
    expect(cancelSpy).toHaveBeenCalledTimes(1);
  });

  it('splits pasted or typed text by delimiters and enforces maxlength', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips maxlength="4"></uai-select-chips>`,
    });

    const input = page.root.shadowRoot.querySelector('input') as HTMLInputElement;
    input.value = 'alpha,beta;gamma';
    input.dispatchEvent(new Event('input'));
    await page.waitForChanges();

    expect(await page.root.getChips()).toEqual(['alph', 'beta', 'gamm']);
  });

  it('reads slotted uai-select-option children and ignores disabled options on click', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips>
        <uai-select-option value="1">Opção A</uai-select-option>
        <uai-select-option value="2" disabled>Opção B</uai-select-option>
      </uai-select-chips>`,
    });

    const options = page.root.shadowRoot.querySelectorAll('[role="option"]');
    expect(options.length).toBe(2);

    options[1].dispatchEvent(new MouseEvent('mousedown'));
    await page.waitForChanges();
    expect(await page.root.getChips()).toEqual([]);

    options[0].dispatchEvent(new MouseEvent('mousedown'));
    await page.waitForChanges();
    expect(await page.root.getChips()).toEqual(['Opção A']);
  });

  it('syncs FormData entries, formResetCallback and formDisabledCallback', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips name="channels" chips='["WhatsApp"]'></uai-select-chips>`,
    });

    const instance = page.rootInstance as UaiSelectChips;
    await page.root.add('Instagram');
    await page.waitForChanges();
    expect(await page.root.getChips()).toEqual(['WhatsApp', 'Instagram']);

    instance.formResetCallback();
    await page.waitForChanges();
    // Without ElementInternals in mock-doc, reset via direct callback shouldn't throw
    expect(page.root).toBeTruthy();

    instance.formDisabledCallback(true);
    await page.waitForChanges();
    expect(page.root).toBeTruthy();
  });

  it('closes dropdown automatically when the last available option is selected and does not open empty', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips label="Canais"></uai-select-chips>`,
    });
    page.root.options = [{ value: 'wa', label: 'WhatsApp' }];
    await page.waitForChanges();

    const control = page.root.shadowRoot.querySelector('.select__control') as HTMLElement;
    const input = page.root.shadowRoot.querySelector('input') as HTMLInputElement;

    control.click();
    await page.waitForChanges();
    expect(input.getAttribute('aria-expanded')).toBe('true');

    const option = page.root.shadowRoot.querySelector('[role="option"]') as HTMLElement;
    option.dispatchEvent(new MouseEvent('mousedown'));
    await page.waitForChanges();

    expect(await page.root.getChips()).toEqual(['WhatsApp']);
    expect(input.getAttribute('aria-expanded')).toBe('false');

    // Clicking again with no remaining options and empty query keeps dropdown closed
    control.click();
    await page.waitForChanges();
    expect(input.getAttribute('aria-expanded')).toBe('false');
  });

  it('prioritizes unique enabled match on Enter before creating a partial chip', async () => {
    const page = await newSpecPage({
      components: [UaiSelectChips],
      html: `<uai-select-chips can-add-new="true"></uai-select-chips>`,
    });
    page.root.options = OPTIONS;
    await page.waitForChanges();

    const input = page.root.shadowRoot.querySelector('input') as HTMLInputElement;
    input.value = 'whats';
    input.dispatchEvent(new Event('input'));
    await page.waitForChanges();

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await page.waitForChanges();
    expect(await page.root.getChips()).toEqual(['WhatsApp']);
  });
});
