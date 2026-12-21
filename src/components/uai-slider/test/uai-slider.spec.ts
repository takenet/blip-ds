import { newSpecPage } from '@stencil/core/testing';
import { UaiSlider } from '../uai-slider';

describe('uai-slider', () => {
  it('renders fill mode defaults and preserves legacy bds-slider props', async () => {
    const page = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider min="0" max="100" step="10" value="40" data-test="my-slider" aria-label="Volume"></uai-slider>',
    });

    const input = page.root.shadowRoot.querySelector('input[type="range"]') as HTMLInputElement;
    expect(input).toBeTruthy();
    expect(input.min).toBe('0');
    expect(input.max).toBe('100');
    expect(input.step).toBe('10');
    expect(input.value).toBe('40');
    expect(input.getAttribute('aria-label')).toBe('Volume');
    expect(input.getAttribute('data-test')).toBe('my-slider');

    const range = page.root.shadowRoot.querySelector('.slider__range') as HTMLElement;
    expect(range).toBeTruthy();
    expect(range.style.width).toBe('40%');
  });

  it('emits uaiChange with StepOption on numeric input change', async () => {
    const page = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider min="0" max="100" step="25" value="25"></uai-slider>',
    });
    const listener = jest.fn();
    page.root.addEventListener('uaiChange', listener);

    const input = page.root.shadowRoot.querySelector('input[type="range"]') as HTMLInputElement;
    input.value = '75';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await page.waitForChanges();

    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener.mock.calls[0][0].detail).toEqual({ value: 3, name: '75' });
    expect(page.rootInstance.value).toBe(75);
  });

  it('supports dataMarkers as JSON string with markers, labels and custom tooltip', async () => {
    const options = JSON.stringify([
      { value: 0, name: 'Standard', tooltip: 'Plano básico' },
      { value: 1, name: 'Plus' },
      { value: 2, name: 'Gold', tooltip: 'Melhor custo-benefício' },
    ]);
    const page = await newSpecPage({
      components: [UaiSlider],
      html: `<uai-slider value="2" markers label show-tooltip data-markers='${options}'></uai-slider>`,
    });

    const ticks = page.root.shadowRoot.querySelectorAll('.slider__tick');
    const labels = page.root.shadowRoot.querySelectorAll('.slider__step-label');
    expect(ticks.length).toBe(3);
    expect(labels.length).toBe(3);
    expect(labels[2].textContent).toBe('Gold');

    const control = page.root.shadowRoot.querySelector('.slider__control') as HTMLElement;
    control.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
    await page.waitForChanges();

    const tooltip = page.root.shadowRoot.querySelector('.slider__tooltip') as HTMLElement;
    expect(tooltip).toBeTruthy();
    expect(tooltip.textContent).toBe('Melhor custo-benefício');
  });

  it('supports range mode with two thumbs and prevents crossing', async () => {
    const page = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider type="range" min="0" max="100" step="10" show-header header-label="Faixa"></uai-slider>',
    });
    page.rootInstance.value = [20, 80];
    await page.waitForChanges();

    const listener = jest.fn();
    page.root.addEventListener('uaiChange', listener);

    const inputs = page.root.shadowRoot.querySelectorAll('input[type="range"]') as NodeListOf<HTMLInputElement>;
    expect(inputs.length).toBe(2);

    inputs[0].value = '90';
    inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
    await page.waitForChanges();

    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener.mock.calls[0][0].detail).toEqual([80, 80]);
    expect(inputs[0].value).toBe('80');

    inputs[1].value = '40';
    inputs[1].dispatchEvent(new Event('input', { bubbles: true }));
    await page.waitForChanges();

    expect(listener).toHaveBeenCalledTimes(2);
    expect(listener.mock.calls[1][0].detail).toEqual([80, 80]);
    expect(inputs[1].value).toBe('80');

    const headerVal = page.root.shadowRoot.querySelector('.slider__header-value');
    expect(headerVal.textContent).toBe('80 – 80');
  });

  it('elevates start input z-index whenever both range thumbs coincide above min', async () => {
    const page = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider type="range" min="0" max="100" step="10"></uai-slider>',
    });
    const startInput = page.root.shadowRoot.querySelector('.slider__input--start') as HTMLInputElement;

    page.rootInstance.value = [50, 50];
    await page.waitForChanges();
    expect(startInput.classList.contains('slider__input--top')).toBe(true);

    page.rootInstance.value = [100, 100];
    await page.waitForChanges();
    expect(startInput.classList.contains('slider__input--top')).toBe(true);

    page.rootInstance.value = [0, 0];
    await page.waitForChanges();
    expect(startInput.classList.contains('slider__input--top')).toBe(false);
  });

  it('positions marker ticks and labels by exact value percentage even when (max - min) / step is not integer', async () => {
    const page = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider min="0" max="10" step="3" value="3" markers label></uai-slider>',
    });

    const ticks = Array.from(page.root.shadowRoot.querySelectorAll('.slider__tick')) as HTMLElement[];
    const labels = Array.from(page.root.shadowRoot.querySelectorAll('.slider__step-label')) as HTMLElement[];
    expect(ticks.map((tick) => tick.style.left)).toEqual(['0%', '30%', '60%', '90%']);
    expect(labels.map((lbl) => lbl.style.left)).toEqual(['0%', '30%', '60%', '90%']);
    expect(labels[0].classList.contains('slider__step-label--start')).toBe(true);
    expect(labels[3].classList.contains('slider__step-label--end')).toBe(false);

    const exactPage = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider min="0" max="10" step="5" value="5" label></uai-slider>',
    });
    const exactLabels = Array.from(exactPage.root.shadowRoot.querySelectorAll('.slider__step-label')) as HTMLElement[];
    expect(exactLabels[0].classList.contains('slider__step-label--start')).toBe(true);
    expect(exactLabels[2].classList.contains('slider__step-label--end')).toBe(true);
  });

  it('localizes accessible names via language prop and exposes aria-valuetext without redundant aria-value* attrs', async () => {
    const options = JSON.stringify([
      { value: 0, name: 'Basic' },
      { value: 1, name: 'Pro', tooltip: 'Pro plan' },
    ]);
    const singlePage = await newSpecPage({
      components: [UaiSlider],
      html: `<uai-slider value="1" language="en_US" data-markers='${options}'></uai-slider>`,
    });
    const singleInput = singlePage.root.shadowRoot.querySelector('input[type="range"]') as HTMLInputElement;
    expect(singleInput.getAttribute('aria-valuetext')).toBe('Pro plan');
    expect(singleInput.hasAttribute('aria-valuemin')).toBe(false);
    expect(singleInput.hasAttribute('aria-valuemax')).toBe(false);
    expect(singleInput.hasAttribute('aria-valuenow')).toBe(false);

    const rangePage = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider type="range" language="en_US" aria-label="Price"></uai-slider>',
    });
    const rangeInputs = rangePage.root.shadowRoot.querySelectorAll('input[type="range"]') as NodeListOf<HTMLInputElement>;
    expect(rangeInputs[0].getAttribute('aria-label')).toBe('Price minimum');
    expect(rangeInputs[1].getAttribute('aria-label')).toBe('Price maximum');
    expect(rangeInputs[0].getAttribute('aria-valuetext')).toBe('20');
    expect(rangeInputs[1].getAttribute('aria-valuetext')).toBe('80');
  });

  it('hides active range bar in no-linear mode and blocks interaction when disabled', async () => {
    const page = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider type="no-linear" value="50" disabled></uai-slider>',
    });

    expect(page.root.shadowRoot.querySelector('.slider__range')).toBeNull();
    expect(page.root.getAttribute('aria-disabled')).toBe('true');

    const listener = jest.fn();
    page.root.addEventListener('uaiChange', listener);

    const input = page.root.shadowRoot.querySelector('input[type="range"]') as HTMLInputElement;
    expect(input.disabled).toBe(true);
    input.value = '80';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await page.waitForChanges();

    expect(listener).not.toHaveBeenCalled();
  });

  it('rounds decimal steps by the step precision and always emits a StepOption in single modes', async () => {
    const page = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider min="0" max="1" step="0.1" value="0" label show-tooltip></uai-slider>',
    });
    const labels = Array.from(page.root.shadowRoot.querySelectorAll('.slider__step-label')).map(
      (label) => label.textContent,
    );
    expect(labels).toEqual(['0', '0.1', '0.2', '0.3', '0.4', '0.5', '0.6', '0.7', '0.8', '0.9', '1']);

    const listener = jest.fn();
    page.root.addEventListener('uaiChange', listener);
    const input = page.root.shadowRoot.querySelector('input[type="range"]') as HTMLInputElement;
    for (const raw of ['0.1', '0.2', '0.30000000000000004', '0.7000000000000001']) {
      input.value = raw;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await page.waitForChanges();
    }
    expect(listener.mock.calls.map(([event]) => event.detail)).toEqual([
      { value: 1, name: '0.1' },
      { value: 2, name: '0.2' },
      { value: 3, name: '0.3' },
      { value: 7, name: '0.7' },
    ]);
    expect(page.rootInstance.value).toBe(0.7);
  });

  it('emits a [start, end] tuple of rounded numbers in range mode', async () => {
    const page = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider type="range" min="0" max="1" step="0.1" show-header></uai-slider>',
    });
    page.rootInstance.value = [0.1, 0.9];
    await page.waitForChanges();
    const listener = jest.fn();
    page.root.addEventListener('uaiChange', listener);
    const inputs = page.root.shadowRoot.querySelectorAll('input[type="range"]') as NodeListOf<HTMLInputElement>;
    inputs[0].value = '0.30000000000000004';
    inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
    await page.waitForChanges();
    expect(listener.mock.calls[0][0].detail).toEqual([0.3, 0.9]);
    expect(page.root.shadowRoot.querySelector('.slider__header-value').textContent).toBe('0.3 – 0.9');
  });

  it('restores the saved form state in range and single modes', async () => {
    const rangePage = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider type="range" name="price" aria-label="Preço"></uai-slider>',
    });
    rangePage.rootInstance.value = [40, 60];
    await rangePage.waitForChanges();

    rangePage.rootInstance.formStateRestoreCallback('20,80');
    await rangePage.waitForChanges();
    const rangeInputs = rangePage.root.shadowRoot.querySelectorAll('input[type="range"]') as NodeListOf<HTMLInputElement>;
    expect(rangePage.rootInstance.value).toEqual([20, 80]);
    expect([rangeInputs[0].value, rangeInputs[1].value]).toEqual(['20', '80']);

    const singlePage = await newSpecPage({
      components: [UaiSlider],
      html: '<uai-slider name="volume" value="10" aria-label="Volume"></uai-slider>',
    });
    singlePage.rootInstance.formStateRestoreCallback('70');
    await singlePage.waitForChanges();
    expect(singlePage.rootInstance.value).toBe(70);
    expect((singlePage.root.shadowRoot.querySelector('input[type="range"]') as HTMLInputElement).value).toBe('70');
  });
});
