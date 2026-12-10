import { newSpecPage } from '@stencil/core/testing';
import { UaiTable } from '../uai-table';

describe('uai-table', () => {
  it('renders the table role on the scroll region and keeps toolbar/footer outside role=table', async () => {
    const page = await newSpecPage({ components: [UaiTable], html: '<uai-table label="Dados"></uai-table>' });
    const scroll = page.root.shadowRoot.querySelector('.table__scroll');
    expect(page.root.getAttribute('role')).toBeNull();
    expect(scroll.getAttribute('role')).toBe('table');
    expect(scroll.getAttribute('aria-label')).toBe('Dados');
    expect(page.root.style.getPropertyValue('--uai-table-columns')).toBe('');
  });

  it('shares the columns with the rows through a custom property', async () => {
    const page = await newSpecPage({ components: [UaiTable], html: '<uai-table columns="1fr 2fr"></uai-table>' });
    expect(page.root.style.getPropertyValue('--uai-table-columns')).toBe('1fr 2fr');
  });
});
