import { newE2EPage } from '@stencil/core/testing';

describe('uai-select e2e', () => {
  it('opens and submits options written as a JSON attribute', async () => {
    const page = await newE2EPage({
      html: `<form>
        <uai-select name="numero" label="Número" options='[{"value":"1","label":"Um"},{"value":"2","label":"Dois"}]'></uai-select>
      </form>`,
    });
    await page.click('uai-select >>> button');
    await page.waitForChanges();
    expect(await page.$eval('uai-select >>> button', (button) => button.getAttribute('aria-expanded'))).toBe('true');
    const labels = await page.$$eval('uai-select >>> [role="option"]', (options) =>
      options.map((option) => option.textContent.trim()),
    );
    expect(labels).toEqual(['Um', 'Dois']);

    await page.click('uai-select >>> [role="option"]:nth-child(2)');
    await page.waitForChanges();
    expect(await page.$eval('uai-select >>> .select__value', (value) => value.textContent)).toBe('Dois');
    expect(await page.evaluate(() => Array.from(new FormData(document.querySelector('form')).entries()))).toEqual([
      ['numero', '2'],
    ]);
  });
});
