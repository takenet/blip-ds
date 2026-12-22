import { expect, test } from '@playwright/test';

test('follows the proposed information architecture and keeps deprecated BDS sections accessible', async ({ page }) => {
  await page.goto('/?path=/docs/welcome--welcome');
  await page.addLocatorHandler(
    page.getByText("Learn what's new in Storybook", { exact: true }),
    async () => page.getByRole('button', { name: 'Dismiss notification' }).click()
  );

  const sidebar = page.getByRole('navigation', { name: 'Stories' });
  const sections = sidebar.locator('[data-action="collapse-root"]');

  await expect(sidebar.getByRole('link', { name: 'Welcome', exact: true })).toBeVisible();
  await expect(sections).toHaveText([
    'Getting Started',
    'Guidelines',
    'Integrations',
    'Foundations',
    'Components',
    'Patterns & Snippets',
    'Templates',
    'Releases',
    '[deprecated] BDS Tokens',
    '[deprecated] BDS Components',
    '[deprecated] BDS Snippets',
    '[deprecated] BDS Templates',
  ]);
  await expect(sidebar.locator('[data-parent-id="releases"] a')).toHaveText([
    'Visão geral',
    'v2.0.0-rc.63',
    'v2.0.0-rc.20',
  ]);
  await expect(sidebar.locator('[data-parent-id="components"][data-nodetype="group"]')).toHaveText([
    'Visual Elements',
    'Actions',
    'Controls',
    'Inputs',
    'Text Editors',
    'Selection',
    'Navigation',
    'Layout',
    'Data Visualization',
    'Overlays',
    'Feedback',
  ]);
  await expect(sidebar.locator('[data-parent-id="foundations"][data-item-id="foundations-theme-provider"]')).toBeVisible();
  await expect(sidebar.locator('[data-parent-id="getting-started"]').first()).toHaveText('Instalação');
  await expect(sidebar.locator('[data-parent-id="templates"]')).toHaveText(['(MFE) Dashboard Analytics']);

  for (const label of ['[deprecated] BDS Tokens', '[deprecated] BDS Components', '[deprecated] BDS Snippets', '[deprecated] BDS Templates']) {
    await expect(sections.filter({ hasText: label })).toHaveAttribute('aria-expanded', 'false');
  }

  await sections.filter({ hasText: '[deprecated] BDS Components' }).click();
  await expect(sidebar.getByText('[deprecated] Button', { exact: true })).toBeVisible();
  await expect(sidebar.locator('[data-parent-id="bds-components"]').getByRole('button', { name: 'Carousel', exact: true })).toBeVisible();

  await sections.filter({ hasText: '[deprecated] BDS Templates' }).click();
  await sidebar.locator('[data-parent-id="bds-templates"]').getByRole('button', { name: 'Portal', exact: true }).click();
  await expect(sidebar.getByRole('button', { name: '[deprecated] Sidebar + Content', exact: true })).toBeVisible();

  const indexResponse = await page.request.get('/index.json');
  const { entries } = (await indexResponse.json()) as { entries: Record<string, { title: string }> };
  const componentEntries = Object.entries(entries).filter(([, { title }]) => title.startsWith('Components/'));
  expect(componentEntries.length).toBeGreaterThan(0);
  for (const [id, { title }] of componentEntries) {
    expect(title.split('/').length, `Expected component "${id}" to include its category`).toBeGreaterThanOrEqual(3);
  }

  const preservedRoutes = {
    'uai-components-button--playground': 'Components/Actions/Button',
    'uai-components-textarea--visão-geral': 'Components/Text Editors/Text Area',
    'uai-components-textareaai--visão-geral': 'Components/Text Editors/Text Chat',
    'uai-components-navbar--visão-geral': 'Components/Navigation/Nav Bar',
    'bds-components-carousel--properties': 'BDS Components/Carousel',
    'bds-components-illustration--properties': 'BDS Components/Illustration',
    'bds-components-image--properties': 'BDS Components/Image',
    'bds-components-loading-bar--properties': 'BDS Components/Loading Bar',
    'bds-components-loading-page--properties': 'BDS Components/Loading page',
    'bds-components-sidebar--properties': 'BDS Components/Sidebar',
    'uai-components-theme-provider--playground': 'Foundations/Theme Provider',
    'uai-components-filter-bar--playground': 'Patterns & Snippets/Filter Bar',
    'uai-foundation-tokens--visão-geral': 'Foundations/Tokens',
    'getting-started-releases--releases': 'Releases/Visão geral',
    'templates-mfe-página-analítica-uai--visão-geral': 'Templates/(MFE) Dashboard Analytics',
    'templates-mfe-página-analítica-uai--analytics-page-mfe': 'Templates/(MFE) Dashboard Analytics',
    'templates-portal-sidebar-content--visão-geral': 'BDS Templates/Portal/[deprecated] Sidebar + Content',
    'templates-portal-sidebar-content--sidebar-content': 'BDS Templates/Portal/[deprecated] Sidebar + Content',
  };
  for (const [id, title] of Object.entries(preservedRoutes)) {
    expect(entries[id]?.title, `Expected existing story ID "${id}" to be listed under "${title}"`).toBe(title);
  }

  await sidebar.getByRole('button', { name: 'Theme Provider', exact: true }).click();
  await expect(sidebar.getByRole('link', { name: 'Guia de uso', exact: true })).toBeVisible();
  await expect(sidebar.getByRole('link', { name: 'API do componente', exact: true })).toBeVisible();
});

test('opens a legacy story from its existing URL', async ({ page }) => {
  const storyId = 'bds-components-deprecated-button--properties';
  await page.goto(`/?path=/story/${storyId}`);

  const sidebar = page.getByRole('navigation', { name: 'Stories' });
  await expect(sidebar.locator(`[data-item-id="${storyId}"]`)).toHaveAttribute('data-selected', 'true');
  await expect(page.frameLocator('#storybook-preview-iframe').locator('bds-button#btn')).toBeVisible();
});
