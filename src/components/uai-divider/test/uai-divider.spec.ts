import { newSpecPage } from '@stencil/core/testing';
import { UaiDivider } from '../uai-divider';

describe('uai-divider', () => {
  it('renders horizontal solid decorative divider by default', async () => {
    const page = await newSpecPage({
      components: [UaiDivider],
      html: `<uai-divider></uai-divider>`,
    });

    const hr = page.root.shadowRoot.querySelector('hr');
    expect(hr.classList.contains('divider--horizontal')).toBe(true);
    expect(hr.classList.contains('divider--solid')).toBe(true);
    expect(hr.getAttribute('aria-hidden')).toBe('true');
    expect(hr.hasAttribute('role')).toBe(false);
  });

  it('supports vertical orientation, dashed/dotted styles, and semantic separator role', async () => {
    const page = await newSpecPage({
      components: [UaiDivider],
      html: `<uai-divider orientation="vertical" style-type="dashed" decorative="false"></uai-divider>`,
    });

    const hr = page.root.shadowRoot.querySelector('hr');
    expect(hr.classList.contains('divider--vertical')).toBe(true);
    expect(hr.classList.contains('divider--dashed')).toBe(true);
    expect(hr.getAttribute('role')).toBe('separator');
    expect(hr.getAttribute('aria-orientation')).toBe('vertical');
  });
});
