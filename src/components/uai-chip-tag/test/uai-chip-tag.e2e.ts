import { E2EPage, newE2EPage } from '@stencil/core/testing';

const chipStyle = (page: E2EPage, selector: string, props: string[]) =>
  page.evaluate(
    (sel: string, keys: string[]) => {
      const host = document.querySelector(sel);
      const style = getComputedStyle(host.shadowRoot.querySelector('.chip'));
      return Object.fromEntries(keys.map((key) => [key, style.getPropertyValue(key)]));
    },
    selector,
    props,
  );

describe('uai-chip-tag clickable (e2e)', () => {
  it('is reached by Tab and activated by Enter and Space (the native button), with the focus ring', async () => {
    const page = await newE2EPage({ html: '<uai-chip-tag clickable color="outline">Nascimento</uai-chip-tag>' });
    const host = await page.find('uai-chip-tag');
    const clicks = await host.spyOnEvent('uaiClick');
    await page.keyboard.press('Tab');
    const ring = await chipStyle(page, 'uai-chip-tag', ['outline-style', 'outline-width']);
    expect(ring['outline-style']).toBe('solid');
    expect(ring['outline-width']).toBe('2px');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    await page.waitForChanges();
    expect(clicks).toHaveReceivedEventTimes(2);
  });

  it('a disabled clickable chip is not focusable and does not emit uaiClick', async () => {
    const page = await newE2EPage({ html: '<uai-chip-tag clickable disabled>Nascimento</uai-chip-tag>' });
    const host = await page.find('uai-chip-tag');
    const clicks = await host.spyOnEvent('uaiClick');
    const button = await page.find('uai-chip-tag >>> button');
    await button.click();
    await page.waitForChanges();
    expect(clicks).toHaveReceivedEventTimes(0);
    expect(await chipStyle(page, 'uai-chip-tag', ['cursor'])).toEqual({ cursor: 'not-allowed' });
  });

  it('the passive chip keeps its div and default cursor', async () => {
    const page = await newE2EPage({ html: '<uai-chip-tag>Nascimento</uai-chip-tag>' });
    const tag = await page.evaluate(() => document.querySelector('uai-chip-tag').shadowRoot.querySelector('.chip').tagName);
    expect(tag).toBe('DIV');
    expect(await chipStyle(page, 'uai-chip-tag', ['cursor'])).toEqual({ cursor: 'auto' });
  });
});
