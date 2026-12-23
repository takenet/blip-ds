import { newSpecPage } from '@stencil/core/testing';

const mockGetAssetUrl = jest.fn();

jest.mock('../../../utils/asset-loader', () => ({ getAssetUrl: (key: string) => mockGetAssetUrl(key) }));

import { UaiIllustration } from '../uai-illustration';

describe('uai-illustration', () => {
  beforeEach(() => {
    mockGetAssetUrl.mockReset();
    mockGetAssetUrl.mockImplementation(
      (key: string) => `https://assets.example.com/blip-tokens/2.0.0/illustrations/${key.slice('illustration/'.length)}.svg`,
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('has legacy-compatible default properties', async () => {
    const page = await newSpecPage({
      components: [UaiIllustration],
      html: `<uai-illustration></uai-illustration>`,
    });

    expect(page.rootInstance.type).toBe('default');
    expect(page.rootInstance.name).toBeUndefined();
    expect(page.rootInstance.alt).toBeUndefined();
    expect(page.rootInstance.dataTest).toBe(null);
    expect(page.root.getAttribute('role')).toBe('img');
    expect(page.root).toHaveClass('uai-illustration');
  });

  it('resolves the versioned asset URL and renders an img element', async () => {
    const page = await newSpecPage({
      components: [UaiIllustration],
      html: `<uai-illustration type="empty-states" name="image-not-found" alt="Not found" data-test="ill-1"></uai-illustration>`,
    });

    expect(mockGetAssetUrl).toHaveBeenCalledWith('illustration/empty-states/image-not-found');
    const img = page.root.shadowRoot.querySelector('img');
    expect(img).toBeTruthy();
    expect(img.getAttribute('src')).toContain('/illustrations/empty-states/image-not-found.svg');
    expect(img.getAttribute('alt')).toBe('Not found');
    expect(img.getAttribute('data-test')).toBe('ill-1');
    expect(img.getAttribute('draggable')).toBe('false');
  });

  it('renders placeholder fallback when asset cannot be resolved or fails to load', async () => {
    mockGetAssetUrl.mockImplementation(() => {
      throw new Error('Unknown asset');
    });

    const page = await newSpecPage({
      components: [UaiIllustration],
      html: `<uai-illustration name="unknown" data-test="ill-fallback"></uai-illustration>`,
    });

    const placeholder = page.root.shadowRoot.querySelector('.default');
    expect(placeholder).toBeTruthy();
    expect(placeholder.getAttribute('data-test')).toBe('ill-fallback');
  });

  it('updates the asset URL when name or type changes', async () => {
    const page = await newSpecPage({
      components: [UaiIllustration],
      html: `<uai-illustration type="default" name="blip-chat"></uai-illustration>`,
    });

    page.root.type = 'screens';
    page.root.name = 'mobile';
    await page.waitForChanges();

    expect(mockGetAssetUrl).toHaveBeenLastCalledWith('illustration/screens/mobile');
    expect(page.root.shadowRoot.querySelector('img').getAttribute('src')).toContain('/screens/mobile.svg');
  });
});
