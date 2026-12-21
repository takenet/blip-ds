import { E2EPage, newE2EPage } from '@stencil/core/testing';

const setup = (content: string, theme = 'light') =>
  newE2EPage({ html: `<uai-theme-provider theme="${theme}">${content}</uai-theme-provider>` });

// Resolves a token through the theme provider, so the test compares the spinner with the real token value.
const drawing = (page: E2EPage, selector = 'uai-spinner', token?: string) =>
  page.$eval(
    selector,
    (el, name: string) => {
      const svg = el.shadowRoot.querySelector('svg');
      const style = getComputedStyle(svg);
      const probe = document.createElement('span');
      if (name) probe.style.color = `var(${name})`;
      document.querySelector('uai-theme-provider').appendChild(probe);
      const expected = getComputedStyle(probe).color;
      probe.remove();
      return {
        width: style.width,
        height: style.height,
        color: style.color,
        expected,
        animation: style.animationName,
        duration: style.animationDuration,
        stroke: getComputedStyle(svg.querySelector('line, .spinner__arc')).strokeWidth,
      };
    },
    token,
  );

describe('uai-spinner e2e', () => {
  it.each([
    ['extra-small', '16px', '2px'],
    ['small', '32px', '3px'],
    ['standard', '64px', '4px'],
  ])('draws the %s size with its ring stroke', async (size, px, stroke) => {
    const page = await setup(`<uai-spinner shape="ring" size="${size}"></uai-spinner>`);
    const result = await drawing(page);
    expect(result).toEqual(expect.objectContaining({ width: px, height: px, stroke }));
    expect(result.animation).toBe('uai-spinner-spin');
    expect(result.duration).toBe('0.8s');
  });

  it.each([
    ['main', '--uai-content-primary'],
    ['light', '--uai-action-primary-foreground'],
    ['content', '--uai-content-inverse'],
    ['positive', '--uai-feedback-success'],
    ['negative', '--uai-feedback-error'],
  ])('paints color="%s" with %s in light and dark', async (color, token) => {
    for (const theme of ['light', 'dark']) {
      const page = await setup(`<uai-spinner color="${color}"></uai-spinner>`, theme);
      const { color: actual, expected } = await drawing(page, 'uai-spinner', token);
      expect(actual).toBe(expected);
    }
  });

  it('follows the text color with color="current" and the size of --uai-spinner-size', async () => {
    const page = await setup(
      '<span style="color: rgb(1, 2, 3); --uai-spinner-size: var(--uai-sizing-lg)"><uai-spinner color="current"></uai-spinner></span>',
    );
    const result = await drawing(page);
    expect(result.color).toBe('rgb(1, 2, 3)');
    expect(result.width).toBe('24px');
  });

  it('shows the ring track only with --uai-spinner-track', async () => {
    const page = await setup(
      '<uai-spinner shape="ring"></uai-spinner><uai-spinner id="track" shape="ring" style="--uai-spinner-track: rgb(9, 9, 9)"></uai-spinner>',
    );
    const track = (selector: string) =>
      page.$eval(selector, (el) => getComputedStyle(el.shadowRoot.querySelector('.spinner__track')).stroke);
    expect(await track('uai-spinner')).toBe('rgba(0, 0, 0, 0)');
    expect(await track('#track')).toBe('rgb(9, 9, 9)');
  });

  it('spins four times slower with reduced motion instead of stopping', async () => {
    const page = await setup('<uai-spinner></uai-spinner>');
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    const result = await drawing(page);
    expect(result.animation).toBe('uai-spinner-spin');
    expect(result.duration).toBe('3.2s');
  });

  it('exposes a named status to assistive technology and nothing when decorative', async () => {
    const page = await setup(
      '<uai-spinner label="Carregando pedidos"></uai-spinner><uai-spinner decorative></uai-spinner>',
    );
    await page.waitForFunction(() =>
      document.querySelector('uai-spinner').shadowRoot.textContent.includes('Carregando pedidos'),
    );
    const snapshot = await page.accessibility.snapshot({ interestingOnly: true });
    const nodes = JSON.stringify(snapshot);
    expect(nodes).toContain('"role":"status"');
    expect(nodes).toContain('Carregando pedidos');
    expect(nodes.match(/"role":"status"/g)).toHaveLength(1);
  });

  it('sits on the text line, so it fits inside a sentence or a button', async () => {
    const page = await setup('<p>Salvando <uai-spinner size="extra-small"></uai-spinner></p>');
    const display = await page.$eval('uai-spinner', (el) => getComputedStyle(el).display);
    expect(display).toBe('inline-flex');
  });
});
