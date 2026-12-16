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

  it.each([
    ['button', '<uai-chip-tag clickable disabled>Nascimento</uai-chip-tag>'],
    ['link', '<uai-chip-tag href="#nascimento" disabled>Nascimento</uai-chip-tag>'],
    ['system button', '<uai-chip-tag clickable disabled color="system">Nascimento</uai-chip-tag>'],
    ['outline button', '<uai-chip-tag clickable disabled color="outline">Nascimento</uai-chip-tag>'],
  ])('a disabled %s keeps its look under the pointer and the press', async (_kind, html) => {
    const page = await newE2EPage({ html });
    const props = ['background-color', 'background-image', 'color', 'border-top-color'];
    const rest = await chipStyle(page, 'uai-chip-tag', props);
    const box = await page.evaluate(() => {
      const r = document.querySelector('uai-chip-tag').shadowRoot.querySelector('.chip').getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    });
    await page.mouse.move(box.x, box.y);
    expect(await chipStyle(page, 'uai-chip-tag', props)).toEqual(rest);
    await page.mouse.down();
    expect(await chipStyle(page, 'uai-chip-tag', props)).toEqual(rest);
    await page.mouse.up();
    expect(rest['background-image']).toBe('none');
  });

  it('the link takes the focus by Tab with the ring and is activated by Enter (uaiClick)', async () => {
    const page = await newE2EPage({ html: '<uai-chip-tag href="#nascimento">Nascimento</uai-chip-tag>' });
    const host = await page.find('uai-chip-tag');
    const clicks = await host.spyOnEvent('uaiClick');
    await page.keyboard.press('Tab');
    const ring = await chipStyle(page, 'uai-chip-tag', ['outline-style']);
    expect(ring['outline-style']).toBe('solid');
    await page.keyboard.press('Enter');
    await page.waitForChanges();
    expect(clicks).toHaveReceivedEventTimes(1);
  });

  it('disabled chips are out of the Tab order and a disabled link does not navigate', async () => {
    const page = await newE2EPage({
      html: '<uai-chip-tag clickable disabled>A</uai-chip-tag><uai-chip-tag href="#b" disabled>B</uai-chip-tag><uai-chip-tag clickable>C</uai-chip-tag>',
    });
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => (document.activeElement as HTMLElement)?.textContent);
    expect(focused).toBe('C');
    const link = await page.find('uai-chip-tag:nth-of-type(2) >>> a');
    expect(link.getAttribute('href')).toBeNull();
    await link.click();
    await page.waitForChanges();
    expect(await page.evaluate(() => location.hash)).toBe('');
  });
});
