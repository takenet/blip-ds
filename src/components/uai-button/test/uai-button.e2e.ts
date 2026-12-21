import { E2EPage, newE2EPage } from '@stencil/core/testing';

const withTheme = (content: string, theme = 'light') =>
  `<uai-theme-provider theme="${theme}">${content}</uai-theme-provider>`;

const buttonStyle = (page: E2EPage, selector: string, props: string[]) =>
  page.evaluate(
    (sel: string, keys: string[]) => {
      const host = document.querySelector(sel);
      const style = getComputedStyle(host.shadowRoot.querySelector('button'));
      return Object.fromEntries(keys.map((key) => [key, style.getPropertyValue(key)]));
    },
    selector,
    props,
  );

// The label text is rendered by the nested uai-typo, so its typography is read from there.
const labelStyle = (page: E2EPage, selector: string, props: string[]) =>
  page.evaluate(
    (sel: string, keys: string[]) => {
      const typo = document.querySelector(sel).shadowRoot.querySelector('uai-typo');
      const style = getComputedStyle(typo.shadowRoot.querySelector('span'));
      return Object.fromEntries(keys.map((key) => [key, style.getPropertyValue(key)]));
    },
    selector,
    props,
  );

describe('uai-button e2e', () => {
  describe('form', () => {
    it('submits the enclosing form when type is submit', async () => {
      const page = await newE2EPage({
        html: `<form onsubmit="event.preventDefault()"><input name="q" value="x" /><uai-button type="submit">Send</uai-button></form>`,
      });
      const form = await page.find('form');
      const submit = await form.spyOnEvent('submit');

      await (await page.find('uai-button')).click();
      await page.waitForChanges();

      expect(submit).toHaveReceivedEventTimes(1);
    });

    it('resets the enclosing form when type is reset', async () => {
      const page = await newE2EPage({
        html: `<form><input id="field" value="initial" /><uai-button type="reset">Reset</uai-button></form>`,
      });
      await page.$eval('#field', (el: HTMLInputElement) => (el.value = 'changed'));

      await (await page.find('uai-button')).click();
      await page.waitForChanges();

      expect(await page.$eval('#field', (el: HTMLInputElement) => el.value)).toBe('initial');
    });

    it('does not submit when type is button', async () => {
      const page = await newE2EPage({
        html: `<form onsubmit="event.preventDefault()"><uai-button>Click</uai-button></form>`,
      });
      const form = await page.find('form');
      const submit = await form.spyOnEvent('submit');

      await (await page.find('uai-button')).click();
      await page.waitForChanges();

      expect(submit).toHaveReceivedEventTimes(0);
    });
  });

  describe('interaction', () => {
    it.each(['Enter', 'Space'])('emits uaiClick when %s is pressed', async (key) => {
      const page = await newE2EPage({ html: withTheme(`<uai-button>Save</uai-button>`) });
      const button = await page.find('uai-button');
      const click = await button.spyOnEvent('uaiClick');

      await page.keyboard.press('Tab');
      await page.keyboard.press(key);
      await page.waitForChanges();

      expect(click).toHaveReceivedEventTimes(1);
    });

    it.each(['disabled', 'loading', 'bds-loading'])('does not emit uaiClick while %s', async (attr) => {
      const page = await newE2EPage({ html: withTheme(`<uai-button ${attr}>Save</uai-button>`) });
      const button = await page.find('uai-button');
      const click = await button.spyOnEvent('uaiClick');

      await button.click();
      await page.waitForChanges();

      expect(click).toHaveReceivedEventTimes(0);
    });

    it('keeps a loading button focusable', async () => {
      const page = await newE2EPage({ html: withTheme(`<uai-button loading>Save</uai-button>`) });

      await page.keyboard.press('Tab');
      const focused = await page.evaluate(() => document.activeElement?.tagName);

      expect(focused).toBe('UAI-BUTTON');
    });

    it('shows the focus ring when reached by keyboard in both themes', async () => {
      const page = await newE2EPage({
        html: `${withTheme('<uai-button id="light">Light</uai-button>')}${withTheme('<uai-button id="dark">Dark</uai-button>', 'dark')}`,
      });

      for (const id of ['light', 'dark']) {
        await page.keyboard.press('Tab');
        const style = await buttonStyle(page, `#${id}`, ['outline-style', 'outline-width', 'outline-color']);
        expect(style['outline-style']).toBe('solid');
        expect(style['outline-width']).not.toBe('0px');
      }
    });

    it('removes transitions and slows the spinner down with reduced motion', async () => {
      const page = await newE2EPage({
        html: withTheme('<uai-button id="button" loading>Save</uai-button>'),
      });
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);

      const style = await page.evaluate(() => {
        const button = document.querySelector('#button').shadowRoot.querySelector('button');
        const spinner = document.querySelector('#button').shadowRoot.querySelector('.button__spinner');
        const drawing = spinner.shadowRoot.querySelector('svg');
        return {
          transition: getComputedStyle(button).transition,
          animationDuration: getComputedStyle(drawing).animationDuration,
          size: getComputedStyle(drawing).width,
        };
      });

      expect(style).toEqual({ transition: 'none', animationDuration: '3.2s', size: '24px' });
    });
  });

  describe('visual recipe', () => {
    it('falls back to the light tokens when no theme is set', async () => {
      const page = await newE2EPage({ html: `<uai-button>Save</uai-button>` });
      const style = await buttonStyle(page, 'uai-button', ['height', 'background-color', 'color']);
      const label = await labelStyle(page, 'uai-button', ['font-size', 'font-weight']);

      expect(style).toEqual({ height: '40px', 'background-color': 'rgb(36, 39, 41)', color: 'rgb(255, 255, 255)' });
      expect(label).toEqual({ 'font-size': '14px', 'font-weight': '500' });
    });

    it.each([
      ['compact', '24px', '8px', '8px', '12px', '500'],
      ['short', '32px', '12px', '12px', '14px', '500'],
      ['medium', '40px', '12px', '12px', '14px', '500'],
      ['large', '56px', '16px', '12px', '14px', '500'],
    ])('size %s is %s high with the Figma recipe', async (size, height, paddingX, radius, fontSize, fontWeight) => {
      const page = await newE2EPage({ html: withTheme(`<uai-button size="${size}">Save</uai-button>`) });
      const style = await buttonStyle(page, 'uai-button', [
        'height',
        'padding-left',
        'border-top-left-radius',
        'column-gap',
      ]);
      const label = await labelStyle(page, 'uai-button', ['font-size', 'font-weight']);

      expect(style).toEqual({
        height,
        'padding-left': paddingX,
        'border-top-left-radius': radius,
        'column-gap': '8px',
      });
      expect(label['font-size']).toBe(fontSize);
      expect(label['font-weight']).toBe(fontWeight);
    });

    it.each([
      ['compact', '16px'],
      ['short', '20px'],
      ['medium', '24px'],
      ['large', '24px'],
    ])('draws the UAI icon of a %s button at %s, as in the Figma', async (size, iconSize) => {
      const page = await newE2EPage({
        html: withTheme(`<uai-button size="${size}" icon-left="info" arrow>Save</uai-button>`),
      });
      const icons = await page.evaluate(() =>
        Array.from(document.querySelector('uai-button').shadowRoot.querySelectorAll('uai-icon')).map((icon) => {
          const style = getComputedStyle(icon);
          return [style.width, style.height, style.fontSize];
        }),
      );

      expect(icons).toEqual([
        [iconSize, iconSize, iconSize],
        [iconSize, iconSize, iconSize],
      ]);
    });

    it('makes an icon-only button square', async () => {
      const page = await newE2EPage({
        html: withTheme(`<uai-button icon="add" aria-label="Add" size="short"></uai-button>`),
      });
      const style = await buttonStyle(page, 'uai-button', ['width', 'height']);

      expect(style).toEqual({ width: '32px', height: '32px' });
    });

    it.each([
      ['solid', 'primary', 'rgb(36, 39, 41)', 'rgb(255, 255, 255)'],
      ['solid', 'negative', 'rgb(207, 0, 34)', 'rgb(255, 255, 255)'],
      ['solid', 'positive', 'rgb(4, 120, 87)', 'rgb(255, 255, 255)'],
      ['outline', 'primary', 'rgba(0, 0, 0, 0)', 'rgb(36, 39, 41)'],
      ['text', 'negative', 'rgba(0, 0, 0, 0)', 'rgb(207, 0, 34)'],
    ])('variant %s with color %s uses the UAI tokens', async (variant, color, background, foreground) => {
      const page = await newE2EPage({
        html: withTheme(`<uai-button variant="${variant}" color="${color}">Save</uai-button>`),
      });
      const style = await buttonStyle(page, 'uai-button', ['background-color', 'color']);

      expect(style).toEqual({ 'background-color': background, color: foreground });
    });

    it('uses the outline border of the chosen color', async () => {
      const page = await newE2EPage({
        html: withTheme(`<uai-button variant="outline" color="negative">Delete</uai-button>`),
      });
      const style = await buttonStyle(page, 'uai-button', ['border-top-color', 'border-top-width']);

      expect(style).toEqual({ 'border-top-color': 'rgb(207, 0, 34)', 'border-top-width': '1px' });
    });

    it('switches colors with the dark theme', async () => {
      const page = await newE2EPage({
        html: `${withTheme(`<uai-button id="light">Save</uai-button>`)}${withTheme(`<uai-button id="dark">Save</uai-button>`, 'dark')}`,
      });

      const lightStyle = await buttonStyle(page, '#light', ['background-color']);
      const darkStyle = await buttonStyle(page, '#dark', ['background-color']);

      expect(darkStyle['background-color']).not.toBe(lightStyle['background-color']);
    });

    it.each([
      ['light', '#047857', '#ffffff', 'rgb(4, 120, 87)', 'rgb(255, 255, 255)'],
      ['dark', '#35de90', '#181a1b', 'rgb(53, 222, 144)', 'rgb(24, 26, 27)'],
    ])(
      'uses the positive action pair in %s without changing feedback-based outline/text',
      async (theme, bg, fg, background, foreground) => {
        const page = await newE2EPage({
          html: withTheme(
            `<style>uai-button { --uai-action-positive: ${bg}; --uai-action-positive-foreground: ${fg}; --uai-feedback-success: #10b981; }</style>
          <uai-button id="solid" color="positive">Save</uai-button>
          <uai-button id="outline" variant="outline" color="positive">Save</uai-button>
          <uai-button id="text" variant="text" color="positive">Save</uai-button>`,
            theme,
          ),
        });

        expect(await buttonStyle(page, '#solid', ['background-color', 'color'])).toEqual({
          'background-color': background,
          color: foreground,
        });
        expect((await buttonStyle(page, '#outline', ['color']))['color']).toBe('rgb(16, 185, 129)');
        expect((await buttonStyle(page, '#text', ['color']))['color']).toBe('rgb(16, 185, 129)');
      },
    );

    it('dims a disabled button', async () => {
      const page = await newE2EPage({ html: withTheme(`<uai-button disabled>Save</uai-button>`) });
      const style = await buttonStyle(page, 'uai-button', ['opacity']);

      expect(style).toEqual({ opacity: '0.5' });
    });
  });

  describe('control border', () => {
    it.each(['light', 'dark'])(
      'outline content uses the same border as uai-input at rest and on hover (%s)',
      async (theme) => {
        const page = await newE2EPage({
          html: withTheme(
            '<uai-input label="Buscar"></uai-input><uai-button variant="outline" color="content">Filtros</uai-button>',
            theme,
          ),
        });
        // Reduced motion removes the border transition, so hover colors can be read right away.
        await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
        const borders = () =>
          page.evaluate(() => {
            const input = document.querySelector('uai-input').shadowRoot.querySelector('.input__control');
            const button = document.querySelector('uai-button').shadowRoot.querySelector('button');
            return { input: getComputedStyle(input).borderTopColor, button: getComputedStyle(button).borderTopColor };
          });

        const rest = await borders();
        expect(rest.button).toBe(rest.input);

        await (await page.find('uai-input >>> .input__control')).hover();
        const inputHover = (await borders()).input;
        await (await page.find('uai-button >>> button')).hover();
        const buttonHover = (await borders()).button;
        expect(buttonHover).toBe(inputHover);
        expect(buttonHover).not.toBe(rest.button);
      },
    );
  });

  describe('legacy bds-button values', () => {
    it('renders variant="delete" with the same look as solid negative', async () => {
      const page = await newE2EPage({
        html: withTheme(
          `<uai-button id="legacy" variant="delete">Delete</uai-button><uai-button id="current" variant="solid" color="negative">Delete</uai-button>`,
        ),
      });
      const keys = ['background-color', 'color', 'border-top-color'];

      expect(await buttonStyle(page, '#legacy', keys)).toEqual(await buttonStyle(page, '#current', keys));
      expect((await buttonStyle(page, '#legacy', ['background-color']))['background-color']).toBe('rgb(207, 0, 34)');
    });

    it('renders size="tall" as high as size="large"', async () => {
      const page = await newE2EPage({
        html: withTheme(
          `<uai-button id="legacy" size="tall">Save</uai-button><uai-button id="current" size="large">Save</uai-button>`,
        ),
      });

      expect(await buttonStyle(page, '#legacy', ['height'])).toEqual(await buttonStyle(page, '#current', ['height']));
    });
  });
});
