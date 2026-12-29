import { newSpecPage } from '@stencil/core/testing';
import { resetDeprecationWarnings } from '../../../utils/deprecation';
import { UaiSpinner } from '../uai-spinner';

const nextAnnouncement = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
const render = async (html: string) => {
  const page = await newSpecPage({ components: [UaiSpinner], html });
  await nextAnnouncement();
  await page.waitForChanges();
  return page;
};
const status = (page) => page.root.shadowRoot.querySelector('.spinner') as HTMLElement;

describe('uai-spinner', () => {
  let warn: jest.SpyInstance;

  beforeEach(() => {
    resetDeprecationWarnings();
    warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => warn.mockRestore());

  it('mounts an empty status before announcing the current label', async () => {
    const page = await newSpecPage({ components: [UaiSpinner], html: '<uai-spinner></uai-spinner>' });
    expect(status(page).getAttribute('role')).toBe('status');
    expect(status(page).textContent).toBe('');
    page.root.label = 'Carregando pedidos';
    await nextAnnouncement();
    await page.waitForChanges();
    expect(status(page).textContent).toBe('Carregando pedidos');
  });

  it('keeps the bds-loading-spinner defaults and announces "Carregando" as a status', async () => {
    const page = await render('<uai-spinner></uai-spinner>');
    const root = page.root;

    expect(root.size).toBe('standard');
    expect(root.color).toBe('main');
    expect(root.variant).toBe('primary');
    expect(root).toHaveClasses(['uai-spinner--standard', 'uai-spinner--color-main', 'uai-spinner--lines']);
    expect(status(page).getAttribute('role')).toBe('status');
    expect(status(page).textContent).toBe('Carregando');
    expect(root.shadowRoot.querySelectorAll('line')).toHaveLength(12);
    expect(root.shadowRoot.querySelector('svg').getAttribute('aria-hidden')).toBe('true');
    expect(root.getAttribute('aria-hidden')).toBeNull();
  });

  it.each([
    ['en_US', 'Loading'],
    ['es_ES', 'Cargando'],
  ])('uses the %s default label', async (language, text) => {
    const page = await render(`<uai-spinner language="${language}"></uai-spinner>`);
    expect(status(page).textContent).toBe(text);
  });

  it('prefers label over the language default and updates it live', async () => {
    const page = await render('<uai-spinner language="en_US" label="Carregando pedidos"></uai-spinner>');
    expect(status(page).textContent).toBe('Carregando pedidos');

    page.root.label = 'Salvando';
    await page.waitForChanges();
    expect(status(page).textContent).toBe('Salvando');
  });

  it('hides everything from screen readers when decorative', async () => {
    const page = await render('<uai-spinner decorative></uai-spinner>');
    expect(page.root.getAttribute('aria-hidden')).toBe('true');
    expect(status(page).getAttribute('role')).toBeNull();
    expect(page.root.shadowRoot.querySelector('.spinner__label')).toBeNull();
  });

  it('fades the strokes from 0.1 up to a single opaque leading stroke', async () => {
    const page = await render('<uai-spinner></uai-spinner>');
    const opacities = Array.from(page.root.shadowRoot.querySelectorAll('line')).map((line) =>
      Number(line.getAttribute('stroke-opacity')),
    );
    expect(opacities[0]).toBe(0.1);
    expect(opacities[11]).toBe(1);
    expect(opacities).toEqual([...new Set(opacities)].sort((a, b) => a - b));
  });

  it('draws the ring with its track and a 3/4 arc', async () => {
    const page = await render('<uai-spinner shape="ring" size="extra-small" color="current"></uai-spinner>');
    expect(page.root).toHaveClasses(['uai-spinner--extra-small', 'uai-spinner--color-current', 'uai-spinner--ring']);
    expect(page.root.shadowRoot.querySelector('.spinner__track')).not.toBeNull();
    expect(page.root.shadowRoot.querySelector('.spinner__arc').getAttribute('pathLength')).toBe('100');
    expect(page.root.shadowRoot.querySelector('line')).toBeNull();
  });

  it('keeps the data-test attribute on the status element', async () => {
    const page = await render('<uai-spinner data-test="loading"></uai-spinner>');
    expect(status(page).getAttribute('data-test')).toBe('loading');
  });

  it('falls back with a warning on unsupported size, color, shape and language', async () => {
    const page = await render('<uai-spinner size="large" color="primary" shape="dots" language="fr_FR"></uai-spinner>');
    expect(page.root).toHaveClasses(['uai-spinner--standard', 'uai-spinner--color-main', 'uai-spinner--lines']);
    expect(status(page).textContent).toBe('Carregando');
    const messages = warn.mock.calls.map(([message]) => message);
    expect(messages).toEqual(
      expect.arrayContaining([
        '[uai-spinner] Unsupported size "large". Using "standard".',
        '[uai-spinner] Unsupported color "primary". Using "main".',
        '[uai-spinner] Unsupported shape "dots". Using "lines".',
        '[uai-spinner] Unsupported language "fr_FR". Using "pt_BR".',
      ]),
    );
  });

  it('warns that variant is deprecated only when it is set', async () => {
    await render('<uai-spinner></uai-spinner>');
    expect(warn).not.toHaveBeenCalled();

    await render('<uai-spinner variant="delete"></uai-spinner>');
    expect(warn).toHaveBeenCalledWith('[uai-spinner] "variant" is deprecated. Use color.');
  });
});
