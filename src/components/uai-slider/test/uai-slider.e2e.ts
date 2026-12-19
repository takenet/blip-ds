import { newE2EPage } from '@stencil/core/testing';

describe('uai-slider e2e', () => {
  it('renders and updates value on interaction', async () => {
    const page = await newE2EPage();
    await page.setContent(
      '<uai-slider min="0" max="100" step="10" value="30" show-header header-label="Temperatura" data-test="slider-e2e"></uai-slider>',
    );

    const slider = await page.find('uai-slider');
    expect(slider).toHaveClass('hydrated');

    const headerLabel = await page.find('uai-slider >>> .slider__header-label');
    const headerValue = await page.find('uai-slider >>> .slider__header-value');
    expect(headerLabel.textContent).toBe('Temperatura');
    expect(headerValue.textContent).toBe('30');

    const uaiChange = await slider.spyOnEvent('uaiChange');
    const input = await page.find('uai-slider >>> input[type="range"]');
    await input.focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForChanges();

    expect(uaiChange).toHaveReceivedEventTimes(1);
    expect(headerValue.textContent).toBe('40');
    expect(await slider.getProperty('value')).toBe(40);
  });

  it('applies disabled attribute and prevents interaction', async () => {
    const page = await newE2EPage();
    await page.setContent('<uai-slider value="50" disabled></uai-slider>');

    const slider = await page.find('uai-slider');
    expect(slider.getAttribute('aria-disabled')).toBe('true');

    const input = await page.find('uai-slider >>> input[type="range"]');
    expect(await input.getProperty('disabled')).toBe(true);
  });

  it('submits its value, restores the initial value on reset and follows a disabled fieldset', async () => {
    const page = await newE2EPage({
      html: `<form>
        <uai-slider name="volume" min="0" max="100" step="10" value="30" aria-label="Volume"></uai-slider>
        <uai-slider name="price" type="range" min="0" max="100" step="10" aria-label="Preço"></uai-slider>
        <uai-slider min="0" max="100" value="50" aria-label="Sem nome"></uai-slider>
        <fieldset disabled><uai-slider name="locked" value="10" aria-label="Bloqueado"></uai-slider></fieldset>
        <button type="reset">Restaurar</button>
      </form>`,
    });
    const values = () => page.evaluate(() => Array.from(new FormData(document.querySelector('form')).entries()));
    expect(await values()).toEqual([
      ['volume', '30'],
      ['price', '20'],
      ['price', '80'],
    ]);
    expect(
      await page.$eval('uai-slider[name="locked"] >>> input', (input: HTMLInputElement) => input.disabled),
    ).toBe(true);

    const uaiChange = await page.spyOnEvent('uaiChange');
    await page.focus('uai-slider[name="volume"] >>> input');
    await page.keyboard.press('ArrowRight');
    await page.focus('uai-slider[name="price"] >>> input.slider__input--end');
    await page.keyboard.press('ArrowLeft');
    await page.waitForChanges();
    expect(await values()).toEqual([
      ['volume', '40'],
      ['price', '20'],
      ['price', '70'],
    ]);

    await page.click('button');
    await page.waitForChanges();
    expect(await values()).toEqual([
      ['volume', '30'],
      ['price', '20'],
      ['price', '80'],
    ]);
    expect(await page.$eval('uai-slider[name="volume"] >>> input', (input: HTMLInputElement) => input.value)).toBe('30');
    expect(uaiChange.events.length).toBeGreaterThanOrEqual(4);
  });

  it('submits the step index when dataMarkers is set', async () => {
    const markers = JSON.stringify([{ name: 'Free' }, { name: 'Pro' }, { name: 'Enterprise' }]);
    const page = await newE2EPage({
      html: `<form>
        <uai-slider name="plan" value="1" data-markers='${markers}' aria-label="Plano"></uai-slider>
        <uai-slider name="tiers" type="range" data-markers='${markers}' aria-label="Faixa"></uai-slider>
      </form>`,
    });
    const values = () => page.evaluate(() => Array.from(new FormData(document.querySelector('form')).entries()));
    expect(await values()).toEqual([
      ['plan', '1'],
      ['tiers', '0'],
      ['tiers', '2'],
    ]);

    await page.focus('uai-slider[name="plan"] >>> input');
    await page.keyboard.press('ArrowRight');
    await page.waitForChanges();
    expect(await values()).toEqual([
      ['plan', '2'],
      ['tiers', '0'],
      ['tiers', '2'],
    ]);
  });

  it('rounds decimal steps and keeps the StepOption payload on every change', async () => {
    const page = await newE2EPage({
      html: '<uai-slider min="0" max="1" step="0.1" value="0" label show-header aria-label="Opacidade"></uai-slider>',
    });
    const uaiChange = await page.spyOnEvent('uaiChange');
    await page.focus('uai-slider >>> input');
    for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight');
    await page.waitForChanges();

    expect(uaiChange.events.map((event) => event.detail)).toEqual([
      { value: 1, name: '0.1' },
      { value: 2, name: '0.2' },
      { value: 3, name: '0.3' },
      { value: 4, name: '0.4' },
    ]);
    const labels = await page.$$eval('uai-slider >>> .slider__step-label', (items) =>
      items.map((item) => item.textContent),
    );
    expect(labels).toEqual(['0', '0.1', '0.2', '0.3', '0.4', '0.5', '0.6', '0.7', '0.8', '0.9', '1']);
    expect(await page.$eval('uai-slider >>> .slider__header-value', (item) => item.textContent)).toBe('0.4');
  });
});
