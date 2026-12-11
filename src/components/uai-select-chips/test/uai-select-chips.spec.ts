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
});
