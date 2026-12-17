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
});
