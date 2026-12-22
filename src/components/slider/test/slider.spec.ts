import { newSpecPage } from '@stencil/core/testing';
import { Slider } from '../slider';

const createSliderParser = () =>
  new Slider() as unknown as {
    parseMarkerValues: () => number[] | null;
    toStrictNumbers: (values: unknown[]) => number[] | null;
  };

const parseSliderMarkerValues = (markerValues: unknown) => {
  const slider = createSliderParser();
  Object.defineProperty(slider, 'markerValues', { value: markerValues });
  return slider.parseMarkerValues();
};

const markerValuesWarningCount = (spy: jest.SpyInstance) =>
  spy.mock.calls.filter(([message]) => `${message}`.startsWith('[bds-slider] Invalid marker-values')).length;

describe('bds-slider', () => {
  it('should render with default properties', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="100" step="10"></bds-slider>',
    });

    expect(page.root).toEqualHtml(`
      <bds-slider min="0" max="100" step="10">
        <mock:shadow-root>
          <input class="input_slide" max="100" min="" step="10" type="range" value="0">
          <div class="track-bg">
            <div class="progress-bar progress-bar-liner" style="width: 0%;">
              <bds-tooltip class="progress-bar-tooltip" position="top-left" tooltip-text="0">
                <div class="progress-bar-thumb"></div>
              </bds-tooltip>
            </div>
          </div>
        </mock:shadow-root>
      </bds-slider>
    `);
  });

  it('should render with custom min, max, and step values', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="10" max="100" step="5" value="50"></bds-slider>',
    });

    expect(page.rootInstance.min).toBe(10);
    expect(page.rootInstance.max).toBe(100);
    expect(page.rootInstance.step).toBe(5);
    expect(page.rootInstance.value).toBe(50);
  });

  it('should render with markers enabled', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="10" step="2" markers="true"></bds-slider>',
    });

    expect(page.rootInstance.markers).toBe(true);

    const steps = page.root.shadowRoot.querySelectorAll('.step');
    expect(steps.length).toBeGreaterThan(0);
  });

  it('should limit generated markers for large numeric ranges and emit values in constant time', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="500000" step="1" markers="true"></bds-slider>',
    });

    const steps = page.root.shadowRoot.querySelectorAll('.step');
    expect(steps.length).toBeLessThanOrEqual(100);
    expect(page.rootInstance.stepArray.length).toBeLessThanOrEqual(100);
    expect(steps[0].style.left).toBe('0%');
    expect(steps[steps.length - 1].style.left).toBe('100%');
    expect(page.rootInstance.emiterChange(500000)).toEqual({ value: 500000, name: '500000' });
  });

  it('should render only the configured numeric marker values at their range positions', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="500000" step="1" markers="true" marker-values="[500000,1,1]"></bds-slider>',
    });

    const steps = page.root.shadowRoot.querySelectorAll('.step');
    expect(steps).toHaveLength(2);
    expect(steps[0].style.left).toBe('0.0002%');
    expect(steps[1].style.left).toBe('100%');
  });

  it('should center custom markers that are not at the range endpoints', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="500000" markers="true" marker-values="[250000,400000]"></bds-slider>',
    });

    const steps = page.root.shadowRoot.querySelectorAll('.step');
    expect(steps[0].style.left).toBe('50%');
    expect(steps[0]).not.toHaveClass('step--range-min');
    expect(steps[0]).not.toHaveClass('step--range-max');
    expect(steps[1].style.left).toBe('80%');
    expect(steps[1]).not.toHaveClass('step--range-min');
    expect(steps[1]).not.toHaveClass('step--range-max');
  });

  it('should convert valid array marker values to numbers', async () => {
    expect(parseSliderMarkerValues([1, '2'])).toEqual([1, 2]);
  });

  it('should return null for arrays containing non-numeric marker values', async () => {
    const consoleWarn = jest.spyOn(console, 'warn').mockImplementation();
    try {
      for (const markerValues of [
        [1, 'abc'],
        [null, 50],
        ['', 50],
        [true, 50],
      ]) {
        expect(parseSliderMarkerValues(markerValues)).toBeNull();
      }
      expect(markerValuesWarningCount(consoleWarn)).toBe(4);
    } finally {
      consoleWarn.mockRestore();
    }
  });

  it('should parse JSON arrays of numeric marker values', async () => {
    expect(parseSliderMarkerValues('["10", 20]')).toEqual([10, 20]);
  });

  it('should warn and fall back to automatic markers for malformed marker values', async () => {
    const consoleWarn = jest.spyOn(console, 'warn').mockImplementation();

    try {
      const page = await newSpecPage({
        components: [Slider],
        html: '<bds-slider markers="true" marker-values="not-json"></bds-slider>',
      });

      expect(page.rootInstance.parseMarkerValues()).toBeNull();
      expect(consoleWarn).toHaveBeenCalled();
      expect(page.rootInstance.stepArray.length).toBeGreaterThan(0);
      expect(page.root.shadowRoot.querySelector('.step')).not.toHaveClass('step--custom');
    } finally {
      consoleWarn.mockRestore();
    }
  });

  it('should return null for empty, missing, or non-array marker values', async () => {
    const consoleWarn = jest.spyOn(console, 'warn').mockImplementation();
    try {
      for (const markerValues of ['', '   ', null, undefined]) {
        expect(parseSliderMarkerValues(markerValues)).toBeNull();
      }
      expect(markerValuesWarningCount(consoleWarn)).toBe(0);
    } finally {
      consoleWarn.mockRestore();
    }
  });

  it('should warn for valid JSON that is not an array or contains invalid values', async () => {
    const consoleWarn = jest.spyOn(console, 'warn').mockImplementation();
    try {
      for (const markerValues of ['50', '{"a":1}', '[1,"abc"]']) {
        expect(parseSliderMarkerValues(markerValues)).toBeNull();
      }
      expect(markerValuesWarningCount(consoleWarn)).toBe(3);
    } finally {
      consoleWarn.mockRestore();
    }
  });

  it('should recalculate numeric markers when markerValues, min, max, and step change', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider markers="true" min="0" max="100" step="10"></bds-slider>',
    });

    page.root.setAttribute('marker-values', '[10, 50, 100]');
    await page.waitForChanges();
    expect(page.rootInstance.stepArray.map(({ name }) => name)).toEqual(['10', '50', '100']);

    page.root.setAttribute('min', '10');
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelectorAll('.step')[0].style.left).toBe('0%');

    page.root.setAttribute('max', '60');
    await page.waitForChanges();
    expect(page.rootInstance.stepArray.map(({ name }) => name)).toEqual(['10', '50']);
    expect(page.root.shadowRoot.querySelectorAll('.step')[1].style.left).toBe('80%');

    page.root.setAttribute('step', '20');
    await page.waitForChanges();
    expect(page.rootInstance.stepArray.map(({ value }) => value)).toEqual([0, 2]);
  });

  it('should apply step--first class to the first step and step--last class to the last step', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="10" step="2" markers="true"></bds-slider>',
    });

    const steps = page.root.shadowRoot.querySelectorAll('.step');
    expect(steps.length).toBeGreaterThan(1);

    const firstStep = steps[0];
    const lastStep = steps[steps.length - 1];

    expect(firstStep).toHaveClass('step--first');
    expect(lastStep).toHaveClass('step--last');

    // Middle steps should not have first/last classes
    if (steps.length > 2) {
      const middleStep = steps[1];
      expect(middleStep).not.toHaveClass('step--first');
      expect(middleStep).not.toHaveClass('step--last');
    }
  });

  it('should render with labels when both markers and label are enabled', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="10" step="2" markers="true" label="true"></bds-slider>',
    });

    expect(page.rootInstance.markers).toBe(true);
    expect(page.rootInstance.label).toBe(true);

    const labelSteps = page.root.shadowRoot.querySelectorAll('.label-step');
    expect(labelSteps.length).toBeGreaterThan(0);
  });

  it('should render with no-linear type', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider type="no-linear" min="0" max="100" step="10"></bds-slider>',
    });

    expect(page.rootInstance.type).toBe('no-linear');

    const progressBar = page.root.shadowRoot.querySelector('.progress-bar');
    expect(progressBar).not.toHaveClass('progress-bar-liner');
  });

  it('should render with fill type (default)', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider type="fill" min="0" max="100" step="10"></bds-slider>',
    });

    expect(page.rootInstance.type).toBe('fill');

    const progressBar = page.root.shadowRoot.querySelector('.progress-bar');
    expect(progressBar).toHaveClass('progress-bar-liner');
  });

  it('should render with dataTest attribute', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider data-test="slider-test" min="0" max="100" step="10"></bds-slider>',
    });

    const input = page.root.shadowRoot.querySelector('input');
    expect(input.getAttribute('data-test')).toBe('slider-test');
  });

  it('should handle custom dataMarkers as string', async () => {
    const dataMarkers = JSON.stringify([
      { value: 0, name: 'Low' },
      { value: 1, name: 'Medium' },
      { value: 2, name: 'High' },
    ]);

    const page = await newSpecPage({
      components: [Slider],
      html: `<bds-slider data-markers='${dataMarkers}'></bds-slider>`,
    });

    expect(page.rootInstance.internalOptions).toEqual([
      { value: 0, name: 'Low' },
      { value: 1, name: 'Medium' },
      { value: 2, name: 'High' },
    ]);
  });

  it('should handle custom dataMarkers as array', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="100" step="10"></bds-slider>',
    });

    page.rootInstance.dataMarkers = [
      { value: 0, name: 'Small' },
      { value: 1, name: 'Large' },
    ];
    
    page.rootInstance.componentWillLoad();
    await page.waitForChanges();

    expect(page.rootInstance.internalOptions).toEqual([
      { value: 0, name: 'Small' },
      { value: 1, name: 'Large' },
    ]);
  });

  it('should have proper component defaults', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="100" step="10"></bds-slider>',
    });

    expect(page.rootInstance.value).toBe(0);
    expect(page.rootInstance.markers).toBe(false);
    expect(page.rootInstance.label).toBe(false);
    expect(page.rootInstance.type).toBe('fill');
    expect(page.rootInstance.dataTest).toBe(null);
  });

  it('should emit bdsChange event when input changes', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="100" step="10"></bds-slider>',
    });

    const bdsChangeSpy = jest.fn();
    page.rootInstance.bdsChange = { emit: bdsChangeSpy };

    const input = page.root.shadowRoot.querySelector('input') as HTMLInputElement;
    input.value = '50';
    input.dispatchEvent(new Event('input'));

    await page.waitForChanges();

    expect(bdsChangeSpy).toHaveBeenCalled();
  });

  it('should calculate valuePercent correctly', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="100" step="10"></bds-slider>',
    });

    const input = page.root.shadowRoot.querySelector('input') as HTMLInputElement;
    input.min = '0';
    input.max = '100';
    input.value = '50';

    const percentage = page.rootInstance.valuePercent(input);
    expect(percentage).toBe(50);
  });

  it('should generate step array correctly for integer division', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="10" step="2"></bds-slider>',
    });

    await page.waitForChanges();

    const stepArray = page.rootInstance.stepArray;
    expect(stepArray).toBeDefined();
    expect(stepArray.length).toBe(6); // (10-0)/2 + 1 = 6 steps
    expect(stepArray[0]).toEqual({ value: 0, name: '0' });
    expect(stepArray[1]).toEqual({ value: 1, name: '2' });
  });

  it('should update progress bar width based on value', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="100" value="25" step="10"></bds-slider>',
    });

    await page.waitForChanges();

    const progressBar = page.root.shadowRoot.querySelector('.progress-bar') as HTMLElement;
    expect(progressBar.style.width).toBe('25%');
  });

  it('should handle mouse enter and leave events', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="100" step="10"></bds-slider>',
    });

    const input = page.root.shadowRoot.querySelector('input');
    const progressBar = page.root.shadowRoot.querySelector('.progress-bar') as HTMLElement;

    // Mock tooltip methods
    const tooltip = page.root.shadowRoot.querySelector('bds-tooltip') as any;
    tooltip.visible = jest.fn();
    tooltip.invisible = jest.fn();

    input.dispatchEvent(new Event('mouseenter'));
    await page.waitForChanges();

    expect(tooltip.visible).toHaveBeenCalled();
    expect(progressBar).toHaveClass('progress-bar-hover');

    input.dispatchEvent(new Event('mouseleave'));
    await page.waitForChanges();

    expect(tooltip.invisible).toHaveBeenCalled();
    expect(progressBar).not.toHaveClass('progress-bar-hover');
  });

  it('should set correct input attributes after render with custom markers', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider></bds-slider>',
    });

    page.rootInstance.dataMarkers = [
      { value: 0, name: 'Option 1' },
      { value: 1, name: 'Option 2' },
      { value: 2, name: 'Option 3' },
    ];

    page.rootInstance.componentWillLoad();
    page.rootInstance.componentDidRender();
    await page.waitForChanges();

    const input = page.root.shadowRoot.querySelector('input') as HTMLInputElement;
    expect(input.min).toBe('0');
    expect(input.max).toBe('2');
    expect(input.step).toBe('1');
  });

  it('should set correct input attributes after render with numeric range', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="10" max="50" step="5"></bds-slider>',
    });

    page.rootInstance.componentDidRender();
    await page.waitForChanges();

    const input = page.root.shadowRoot.querySelector('input') as HTMLInputElement;
    expect(input.min).toBe('10');
    expect(input.max).toBe('50');
    expect(input.step).toBe('5');
  });

  it('should emit correct value for custom markers', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider></bds-slider>',
    });

    page.rootInstance.dataMarkers = [
      { value: 0, name: 'Low' },
      { value: 1, name: 'High' },
    ];

    page.rootInstance.componentWillLoad();
    await page.waitForChanges();

    const result = page.rootInstance.emiterChange(1);
    expect(result).toEqual({ value: 1, name: 'High' });
  });

  it('should use tooltip text when tooltip property is provided in dataMarkers', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider></bds-slider>',
    });

    page.rootInstance.dataMarkers = [
      { value: 0, name: 'standard', tooltip: 'Plano básico com recursos limitados' },
      { value: 1, name: 'plus' },
      { value: 2, name: 'gold', tooltip: 'Melhor custo-benefício' },
    ];

    page.rootInstance.componentWillLoad();
    await page.waitForChanges();

    expect(page.rootInstance.getTooltipText({ value: 0, name: 'standard', tooltip: 'Plano básico com recursos limitados' }))
      .toBe('Plano básico com recursos limitados');
  });

  it('should fallback to name when tooltip property is not provided in dataMarkers', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider></bds-slider>',
    });

    page.rootInstance.dataMarkers = [
      { value: 0, name: 'standard', tooltip: 'Plano básico com recursos limitados' },
      { value: 1, name: 'plus' },
    ];

    page.rootInstance.componentWillLoad();
    await page.waitForChanges();

    expect(page.rootInstance.getTooltipText({ value: 1, name: 'plus' })).toBe('plus');
  });

  it('should parse dataMarkers string with tooltip property', async () => {
    const dataMarkers = JSON.stringify([
      { value: 0, name: 'standard', tooltip: 'Plano básico com recursos limitados' },
      { value: 1, name: 'plus' },
      { value: 2, name: 'gold', tooltip: 'Melhor custo-benefício' },
    ]);

    const page = await newSpecPage({
      components: [Slider],
      html: `<bds-slider data-markers='${dataMarkers}'></bds-slider>`,
    });

    expect(page.rootInstance.internalOptions).toEqual([
      { value: 0, name: 'standard', tooltip: 'Plano básico com recursos limitados' },
      { value: 1, name: 'plus' },
      { value: 2, name: 'gold', tooltip: 'Melhor custo-benefício' },
    ]);
  });

  it('should emit correct value for numeric steps', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="10" step="5"></bds-slider>',
    });

    await page.waitForChanges();

    const result = page.rootInstance.emiterChange(5);
    expect(result).toEqual({ value: 1, name: '5' });
  });

  it('should generate correct array for non-integer division', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider></bds-slider>',
    });

    page.rootInstance.min = 0;
    page.rootInstance.max = 15;
    page.rootInstance.step = 4;

    const result = page.rootInstance.arrayToSteps(3.75, false);
    expect(result).toHaveLength(4); // Updated to match actual behavior
    expect(result).toEqual([
      { value: 0, name: '0' },
      { value: 1, name: '4' },
      { value: 2, name: '8' },
      { value: 3, name: '12' },
    ]);
  });

  it('should initialize inputValue from marker name when dataMarkers are used', async () => {
    const dataMarkers = JSON.stringify([
      { value: 0, name: 'standard' },
      { value: 1, name: 'plus' },
      { value: 2, name: 'gold' },
    ]);

    const page = await newSpecPage({
      components: [Slider],
      html: `<bds-slider data-markers='${dataMarkers}'></bds-slider>`,
    });

    expect(page.rootInstance.inputValue).toBe('standard');
  });

  it('should initialize inputValue from marker tooltip when tooltip is provided in dataMarkers', async () => {
    const dataMarkers = JSON.stringify([
      { value: 0, name: 'standard', tooltip: 'Plano básico com recursos limitados' },
      { value: 1, name: 'plus' },
    ]);

    const page = await newSpecPage({
      components: [Slider],
      html: `<bds-slider data-markers='${dataMarkers}'></bds-slider>`,
    });

    expect(page.rootInstance.inputValue).toBe('Plano básico com recursos limitados');
  });

  it('should return top-left position at 0% progress', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="100" step="10"></bds-slider>',
    });

    expect(page.rootInstance.computeTooltipPosition(0)).toBe('top-left');
  });

  it('should return top-right position at 100% progress', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="100" step="10"></bds-slider>',
    });

    expect(page.rootInstance.computeTooltipPosition(100)).toBe('top-right');
  });

  it('should return top-center position for intermediate progress', async () => {
    const page = await newSpecPage({
      components: [Slider],
      html: '<bds-slider min="0" max="100" step="10"></bds-slider>',
    });

    expect(page.rootInstance.computeTooltipPosition(50)).toBe('top-center');
  });

  it('should initialize tooltipPosition to top-left when initial value is at minimum with dataMarkers', async () => {
    const dataMarkers = JSON.stringify([
      { value: 0, name: 'standard' },
      { value: 1, name: 'plus' },
      { value: 2, name: 'gold' },
    ]);

    const page = await newSpecPage({
      components: [Slider],
      html: `<bds-slider data-markers='${dataMarkers}'></bds-slider>`,
    });

    expect(page.rootInstance.tooltipPosition).toBe('top-left');
  });
});
