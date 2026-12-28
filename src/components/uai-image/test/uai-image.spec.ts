import { newSpecPage } from '@stencil/core/testing';
import { UaiImage } from '../uai-image';

describe('uai-image', () => {
  const url = 'https://cdn.blip.ai/blip-tokens/2.0.0/logos/blip-chat.svg';

  it('uses the original URL and shows uai-skeleton while loading', async () => {
    const page = await newSpecPage({
      components: [UaiImage],
      html: `<uai-image src="${url}" alt="Brand"></uai-image>`,
    });
    const image = page.root.shadowRoot.querySelector('img');
    expect(image.getAttribute('src')).toBe(url);
    expect(image.getAttribute('alt')).toBe('Brand');
    expect(image.hidden).toBe(true);
    expect(page.root.shadowRoot.querySelector('uai-skeleton')).toBeTruthy();
  });

  it('reveals the image and removes the skeleton after the native load event', async () => {
    const page = await newSpecPage({
      components: [UaiImage],
      html: `<uai-image src="${url}"></uai-image>`,
    });
    page.root.shadowRoot.querySelector('img').dispatchEvent(new Event('load'));
    await page.waitForChanges();
    expect(page.rootInstance.imageLoaded).toBe(true);
    expect(page.root.shadowRoot.querySelector('img').hidden).toBe(false);
    expect(page.root.shadowRoot.querySelector('uai-skeleton')).toBeNull();
    expect(page.root).not.toHaveClass('empty_img');
  });

  it('shows uai-illustration broken-image fallback after a loading error', async () => {
    const page = await newSpecPage({
      components: [UaiImage],
      html: `<uai-image src="${url}"></uai-image>`,
    });
    page.root.shadowRoot.querySelector('img').dispatchEvent(new Event('error'));
    await page.waitForChanges();
    expect(page.rootInstance.loadError).toBe(true);
    expect(page.root.shadowRoot.querySelector('img')).toBeNull();
    expect(page.root.shadowRoot.querySelector('uai-illustration').getAttribute('name')).toBe('broken-image');
    expect(page.root.shadowRoot.querySelector('uai-skeleton')).toBeNull();
  });

  it('shows uai-illustration image-not-found fallback when src is empty', async () => {
    const page = await newSpecPage({
      components: [UaiImage],
      html: '<uai-image alt="Empty" data-test="image"></uai-image>',
    });
    expect(page.root.shadowRoot.querySelector('img')).toBeNull();
    const fallback = page.root.shadowRoot.querySelector('uai-illustration');
    expect(fallback.getAttribute('name')).toBe('image-not-found');
    expect(fallback.getAttribute('alt')).toBe('Empty');
    expect(fallback.getAttribute('data-test')).toBe('image');
  });

  it.each(['fill', 'contain', 'cover', 'none', 'scale-down'])('preserves object-fit %s', async (objectFit) => {
    const page = await newSpecPage({
      components: [UaiImage],
      html: `<uai-image src="${url}" object-fit="${objectFit}" brightness="0.5"></uai-image>`,
    });
    const image = page.root.shadowRoot.querySelector('img');
    expect(image.style.objectFit).toBe(objectFit);
    expect(image.style.filter).toBe('brightness(0.5)');
    expect(image.getAttribute('draggable')).toBe('false');
  });

  it('preserves dimensions, updates them reactively, and reloads via loadImage()', async () => {
    const page = await newSpecPage({
      components: [UaiImage],
      html: `<uai-image src="${url}" width="300px" height="200px"></uai-image>`,
    });
    expect(page.root.style.width).toBe('300px');
    expect(page.root.style.height).toBe('200px');
    expect(page.rootInstance.objectFit).toBe('cover');
    expect(page.rootInstance.dataTest).toBe(null);

    page.root.width = '400px';
    page.root.height = '240px';
    await page.waitForChanges();
    expect(page.root.style.width).toBe('400px');
    expect(page.root.style.height).toBe('240px');

    const firstImg = page.root.shadowRoot.querySelector('img');
    firstImg.dispatchEvent(new Event('load'));
    await page.waitForChanges();
    expect(page.rootInstance.imageLoaded).toBe(true);

    await page.rootInstance.loadImage();
    await page.waitForChanges();
    const reloadedImg = page.root.shadowRoot.querySelector('img');
    expect(reloadedImg.getAttribute('src')).toBe(url);
    expect(reloadedImg).not.toBe(firstImg);
  });
});
