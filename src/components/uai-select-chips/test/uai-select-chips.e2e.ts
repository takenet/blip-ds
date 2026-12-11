import { E2EPage, newE2EPage } from '@stencil/core/testing';

const OPTIONS = JSON.stringify([
  { value: 'wa', label: 'WhatsApp' },
  { value: 'ig', label: 'Instagram', disabled: true },
  { value: 'web', label: 'Webchat' },
]);

const setup = async (content: string): Promise<E2EPage> => {
  const page = await newE2EPage({
    html: `<meta charset="utf-8"><uai-theme-provider theme="light">${content}</uai-theme-provider>`,
  });
  const session = await page.target().createCDPSession();
  await session.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await page.evaluate(() => {
    const w = window as any;
    w.submissions = [];
    document.querySelectorAll('form').forEach((form) =>
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        w.submissions.push([...new FormData(form).entries()]);
      }),
    );
  });
  return page;
};

const isOpen = (page: E2EPage) =>
  page.$eval('uai-select-chips', (el) => el.classList.contains('uai-select-chips--open'));

describe('uai-select-chips e2e', () => {
  it('opens overlay, skips disabled options with keyboard, selects with Enter and closes on Escape / outside click', async () => {
    const page = await setup(
      `<uai-select-chips label="Canais" options='${OPTIONS}'></uai-select-chips><p id="outside" style="margin-top: 260px">Fora</p>`,
    );
    const input = await page.find('uai-select-chips >>> input');

    await input.click();
    await page.waitForChanges();
    expect(await isOpen(page)).toBe(true);

    // ArrowDown -> WhatsApp (index 0), ArrowDown -> skips disabled Instagram -> Webchat (index 2)
    await page.keyboard.press('ArrowDown');
    await page.waitForChanges();
    await page.keyboard.press('ArrowDown');
    await page.waitForChanges();

    const activeDescendant = await input.getAttribute('aria-activedescendant');
    expect(activeDescendant).toContain('-option-2');

    await page.keyboard.press('Enter');
    await page.waitForChanges();

    const chips = await page.$eval('uai-select-chips', (el: any) => el.getChips());
    expect(chips).toEqual(['Webchat']);

    await page.keyboard.press('Escape');
    await page.waitForChanges();
    expect(await isOpen(page)).toBe(false);

    await input.click();
    await page.waitForChanges();
    expect(await isOpen(page)).toBe(true);

    await page.click('#outside');
    await page.waitForChanges();
    expect(await isOpen(page)).toBe(false);
  });

  it('submits one FormData entry per chip, resets on form.reset() and respects fieldset disabled', async () => {
    const page = await setup(
      `<form>
        <fieldset id="fs">
          <uai-select-chips name="channels" label="Canais" chips='["WhatsApp"]' options='${OPTIONS}'></uai-select-chips>
        </fieldset>
        <button type="submit">Enviar</button>
        <button type="reset">Limpar</button>
      </form>`,
    );

    await page.$eval('uai-select-chips', (el: any) => el.add('Webchat'));
    await page.waitForChanges();

    await page.click('button[type="submit"]');
    await page.waitForChanges();
    const submitted = await page.evaluate(() => (window as any).submissions);
    expect(submitted[0]).toEqual([
      ['channels', 'WhatsApp'],
      ['channels', 'Webchat'],
    ]);

    await page.click('button[type="reset"]');
    await page.waitForChanges();
    const afterReset = await page.$eval('uai-select-chips', (el: any) => el.getChips());
    expect(afterReset).toEqual(['WhatsApp']);

    await page.$eval('#fs', (fs: HTMLFieldSetElement) => {
      fs.disabled = true;
    });
    await page.waitForChanges();
    const isDisabled = await page.$eval('uai-select-chips', (el) =>
      el.classList.contains('uai-select-chips--disabled'),
    );
    expect(isDisabled).toBe(true);
  });
});
