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
    'Overview',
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
  await expect(sidebar.locator('[data-parent-id="getting-started"]').first()).toHaveText('Installation');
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
    'uai-components-textarea-chat--visão-geral': 'Components/Text Editors/Text Chat',
    'uai-components-navbar--visão-geral': 'Components/Navigation/Nav Bar',
    'bds-components-carousel--properties': 'BDS Components/Carousel',
    'bds-components-illustration--properties': 'BDS Components/[deprecated] Illustration',
    'bds-components-image--properties': 'BDS Components/[deprecated] Image',
    'uai-components-illustration--playground': 'Components/Visual Elements/Illustration',
    'uai-components-image--playground': 'Components/Visual Elements/Image',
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
  await expect(sidebar.getByRole('link', { name: 'Usage guide', exact: true })).toBeVisible();
  await expect(sidebar.getByRole('link', { name: 'Component API', exact: true })).toBeVisible();
});

test('opens a legacy story from its existing URL', async ({ page }) => {
  const storyId = 'bds-components-deprecated-button--properties';
  await page.goto(`/?path=/story/${storyId}`);

  const sidebar = page.getByRole('navigation', { name: 'Stories' });
  await expect(sidebar.locator(`[data-item-id="${storyId}"]`)).toHaveAttribute('data-selected', 'true');
  await expect(page.frameLocator('#storybook-preview-iframe').locator('bds-button#btn')).toBeVisible();
});

test('translates sidebar labels without changing component names or routes', async ({ page }) => {
  await page.goto('/?path=/docs/welcome--welcome', { waitUntil: 'domcontentloaded' });
  const sidebar = page.getByRole('navigation', { name: 'Stories' });
  const iframe = page.frameLocator('#storybook-preview-iframe');
  await expect(iframe.locator('.welcome__container')).toBeVisible();
  await sidebar.locator('[data-item-id="components-actions"]').click();
  await expect(sidebar.getByRole('button', { name: 'Button', exact: true })).toBeVisible();

  const changeLocale = (locale: string) => page.evaluate((value) => {
    const channel = (window as Window & {
      __STORYBOOK_ADDONS_CHANNEL__: { emit: (event: string, payload: { globals: { locale: string } }) => void };
    }).__STORYBOOK_ADDONS_CHANNEL__;
    channel.emit('updateGlobals', { globals: { locale: value } });
  }, locale);

  await changeLocale('pt-BR');
  await expect(sidebar.locator('[data-item-id="welcome--welcome"]')).toContainText('Início');
  await expect(sidebar.locator('[data-item-id="components-visual-elements"]')).toHaveText('Elementos visuais');
  await expect(sidebar.getByRole('button', { name: 'Button', exact: true })).toBeVisible();
  await expect(sidebar.getByRole('link', { name: 'Início', exact: true })).toHaveAttribute('href', '/?path=/docs/welcome--welcome');
  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-locale', 'pt-BR');

  await changeLocale('es');
  await expect(sidebar.locator('[data-item-id="welcome--welcome"]')).toContainText('Inicio');
  await expect(sidebar.locator('[data-item-id="components-visual-elements"]')).toHaveText('Elementos visuales');
  await expect(sidebar.getByRole('button', { name: 'Button', exact: true })).toBeVisible();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(sidebar.locator('[data-item-id="components-visual-elements"]')).toHaveText('Elementos visuales');
  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-locale', 'es');
});

test('switches the manager, documentation and canvas theme and remembers it', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('/?path=/story/uai-components-button--playground&globals=hasTheme:light', { waitUntil: 'domcontentloaded' });

  const sidebar = page.getByRole('navigation', { name: 'Stories' });
  const iframe = page.frameLocator('#storybook-preview-iframe');
  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-theme', 'light');
  const lightSidebarColor = await sidebar.evaluate((node) => getComputedStyle(node).color);
  await page.getByRole('button', { name: /Theme applied to Storybook and components/i }).click();
  await page.getByRole('option', { name: 'dark', exact: true }).click();

  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-theme', 'dark');
  await expect(iframe.locator('html')).toHaveAttribute('data-uai-theme', 'dark');
  await expect.poll(() => sidebar.evaluate((node) => getComputedStyle(node).color)).not.toBe(lightSidebarColor);
  await expect(page.getByRole('link', { name: 'Uai Design System' }).locator('img')).toHaveAttribute('src', './blip-logo-dark.svg');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('blip-storybook-theme'))).toBe('dark');

  await page.goto('/?path=/docs/uai-foundation-colors--vis%C3%A3o-geral', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-theme', 'dark');
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Colors', { timeout: 20_000 });
  await expect(iframe.locator('.sbdocs-wrapper')).toHaveCSS('background-color', 'rgb(34, 35, 37)');

  await page.goto('/?path=/docs/uai-foundation-elevation--vis%C3%A3o-geral', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Elevation', { timeout: 20_000 });
  await expect(iframe.locator('[style*="height: 96px"]').first()).toHaveCSS('background-color', 'rgb(36, 39, 41)');

  await page.goto('/?path=/docs/welcome--welcome', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('.welcome__container')).toHaveCSS('background-color', 'rgb(24, 26, 27)');
  await expect(iframe.locator('.welcome__pulse-svg stop').last()).toHaveCSS('stop-color', 'rgb(173, 180, 184)');
  await page.getByRole('button', { name: /Theme applied to Storybook and components/i }).click();
  await page.getByRole('option', { name: 'light', exact: true }).click();
  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-theme', 'light');
  await expect(iframe.locator('.welcome__container')).toHaveCSS('background-color', 'rgb(14, 114, 246)');
  await expect(iframe.locator('.welcome__pulse-svg stop').last()).toHaveCSS('stop-color', 'rgb(0, 128, 255)');
  await expect(sidebar).toHaveCSS('color', lightSidebarColor);
  await expect(page.getByRole('link', { name: 'Uai Design System' }).locator('img')).toHaveAttribute('src', './blip-logo.svg');
  await page.goto('/?path=/story/uai-components-button--playground', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-theme', 'light');
});

test('switches the locale from the toolbar and remembers it', async ({ page }) => {
  await page.goto('/?path=/docs/welcome--welcome', { waitUntil: 'domcontentloaded' });
  const iframe = page.frameLocator('#storybook-preview-iframe');
  const sidebar = page.getByRole('navigation', { name: 'Stories' });
  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-locale', 'en');
  await expect(iframe.locator('.welcome__package-link').first()).toHaveText('View on NPM');

  await page.getByRole('button', { name: /Language used by translated Storybook content/i }).click();
  await page.getByRole('option', { name: /Español/i }).click();
  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-locale', 'es');
  await expect(iframe.locator('.welcome__package-link').first()).toHaveText('Ver en NPM');
  await expect(sidebar.locator('[data-item-id="components-visual-elements"]')).toHaveText('Elementos visuales');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('blip-storybook-locale'))).toBe('es');

  await page.goto('/?path=/docs/uai-foundation-colors--vis%C3%A3o-geral', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-locale', 'es');
  await expect(iframe.locator('.sbdocs-content')).toContainText('Los colores de UAI son semánticos');
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Colores');
  await expect(iframe.getByRole('columnheader', { name: 'Oscuro' }).first()).toBeVisible();
  await expect(iframe.locator('.sbdocs-content')).toContainText('Fondo de página. La capa base de todas las pantallas.');

  await page.goto('/?path=/docs/uai-foundation-elevation--vis%C3%A3o-geral', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Elevación');
  await expect(iframe.locator('.sbdocs-content')).toContainText('Tarjetas y superficies elevadas.');
  await expect(iframe.locator('.sbdocs-content pre.prismjs')).toContainText('box-shadow: var(--uai-elevation-1);');

  await page.getByRole('button', { name: /Language used by translated Storybook content/i }).click();
  await page.getByRole('option', { name: /Português \(BR\)/i }).click();
  await expect(iframe.locator('html')).toHaveAttribute('data-storybook-locale', 'pt-BR');
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Elevação');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('blip-storybook-locale'))).toBe('pt-BR');
});

test('localizes motion guidance while keeping the code example unchanged', async ({ page }) => {
  const iframe = page.frameLocator('#storybook-preview-iframe');
  await page.goto('/?path=/docs/uai-foundation-motion--vis%C3%A3o-geral&globals=locale:es', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Movimiento', { timeout: 15000 });
  await expect(iframe.locator('.sbdocs-content')).toContainText('Duración de movimiento, 150ms.');
  await expect(iframe.locator('.sbdocs-content pre.prismjs')).toContainText('transition: background-color var(--uai-duration-fast) var(--uai-easing-standard);');
});

test('localizes the icon catalog in documentation and standalone canvas', async ({ page }) => {
  test.setTimeout(90000);
  const iframe = page.frameLocator('#storybook-preview-iframe');
  await page.goto('/?path=/docs/uai-foundation-icons--vis%C3%A3o-geral&globals=locale:es', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Íconos', { timeout: 30000 });
  const search = iframe.getByRole('searchbox', { name: 'Buscar íconos' });
  await search.fill('arrow-right');
  await expect(iframe.getByText('arrow-right', { exact: true })).toBeVisible();
  await expect(iframe.locator('.sbdocs-content pre.prismjs')).toContainText('<UaiIcon name="info" />;');

  await page.goto('/?path=/story/uai-components-icon--catalog&globals=locale:en', { waitUntil: 'domcontentloaded' });
  await expect(iframe.getByRole('searchbox', { name: 'Search icons' })).toBeVisible({ timeout: 30000 });
});

test('localizes token guidance while preserving component names and code', async ({ page }) => {
  test.setTimeout(90000);
  const iframe = page.frameLocator('#storybook-preview-iframe');
  for (const [locale, heading] of [
    ['en', 'How to choose a token'],
    ['pt-BR', 'Como escolher um token'],
    ['es', 'Cómo elegir un token'],
  ]) {
    await page.goto(`/?path=/docs/uai-foundation-tokens--vis%C3%A3o-geral&globals=locale:${locale}`, { waitUntil: 'domcontentloaded' });
    await expect(iframe.getByRole('heading', { name: heading })).toBeVisible({ timeout: 30000 });
    await expect(iframe.locator('#como-escolher-um-token')).toHaveText(heading);
    await expect(iframe.locator('.sbdocs-content pre.prismjs')).toContainText('<UaiThemeProvider theme="light">');
    await expect(iframe.locator('.sbdocs-content')).toContainText('control-height/*');
  }
});

test('preserves foundation heading links across languages', async ({ page }) => {
  test.setTimeout(90000);
  const iframe = page.frameLocator('#storybook-preview-iframe');
  for (const [locale, surface] of [['en', 'Surface'], ['pt-BR', 'Superfícies'], ['es', 'Superficies']]) {
    await page.goto(`/?path=/docs/uai-foundation-colors--vis%C3%A3o-geral&globals=locale:${locale}`, { waitUntil: 'domcontentloaded' });
    await expect(iframe.locator('#surface')).toHaveText(surface, { timeout: 30000 });
    await expect(iframe.locator('#feedback')).toBeVisible();
    await expect(iframe.locator('#colors')).toBeVisible();
  }
});

test('localizes getting started guides without translating their code', async ({ page }) => {
  test.setTimeout(120000);
  await page.route('https://cdn-assets-us.frontify.com/**', (route) => route.abort());
  const iframe = page.frameLocator('#storybook-preview-iframe');
  const guides = [
    {
      id: 'vamos-começar-instalação--installation',
      headings: ['Installing UAI in your code', 'Instalando o UAI no código', 'Instalar UAI en tu código'],
      codeSelector: '.sbdocs-content code',
      codeExample: 'npm install blip-ds',
    },
    {
      id: 'vamos-começar-configuração-de-estilo--visão-geral',
      headings: ['Configure project styles', 'Configurar estilo no projeto', 'Configurar estilos del proyecto'],
      codeSelector: '.sbdocs-content pre.prismjs',
      codeExample: 'npm install sass',
    },
    {
      id: 'vamos-começar-ds-no-react-aplicação--visão-geral',
      headings: ['Configure the file: index.js', 'Configurando o arquivo: index.js', 'Configurar el archivo: index.js'],
      codeSelector: '.sbdocs-content pre.prismjs',
      codeExample: 'BdsSelect',
    },
    {
      id: 'vamos-começar-ds-no-react-estilização-do-projeto--visão-geral',
      headings: ['Project styling', 'Estilização no projeto', 'Estilos del proyecto'],
      codeSelector: '.sbdocs-content pre.prismjs',
      codeExample: 'bds-paper',
    },
    {
      id: 'vamos-começar-ds-no-vue-aplicação--visão-geral',
      headings: ['Example', 'Exemplo', 'Ejemplo'],
      codeSelector: '.sbdocs-content pre.prismjs',
      codeExample: 'bds-button',
    },
    {
      id: 'vamos-começar-ds-no-angular-aplicação--visão-geral',
      headings: ['Events', 'Eventos', 'Eventos'],
      codeSelector: '.sbdocs-content pre.prismjs',
      codeExample: 'bds-input',
    },
  ];

  for (const guide of guides) {
    let examples: string[] | undefined;
    for (const [index, locale] of ['en', 'pt-BR', 'es'].entries()) {
      await page.goto(`/?path=/docs/${encodeURIComponent(guide.id)}&globals=locale:${locale}`, { waitUntil: 'domcontentloaded' });
      await expect(iframe.locator('.sbdocs-content h1, .sbdocs-content h2').filter({ hasText: guide.headings[index] })).toBeVisible({ timeout: 30000 });
      const code = iframe.locator(guide.codeSelector);
      await expect(code.first()).toBeVisible();
      const rendered = await code.allTextContents();
      expect(rendered.join('\n')).toContain(guide.codeExample);
      if (examples) expect(rendered).toEqual(examples);
      else examples = rendered;
    }
  }
});

test('localizes the Figma introduction', async ({ page }) => {
  await page.route('https://www.youtube.com/**', (route) => route.abort());
  const iframe = page.frameLocator('#storybook-preview-iframe');
  await page.goto('/?path=/docs/vamos-come%C3%A7ar-utilizando-o-uai-no-figma--vis%C3%A3o-geral&globals=locale:es', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Usar UAI en Figma');
  await expect(iframe.locator('.sbdocs-content')).toContainText('sistema de diseño oficial de Blip');
});

test('localizes typography, layout, and integration guides while keeping code unchanged', async ({ page }) => {
  test.setTimeout(120000);
  const iframe = page.frameLocator('#storybook-preview-iframe');
  const pages = [
    {
      id: 'uai-foundation-typography--visão-geral',
      locale: 'es',
      headingId: '#typography',
      headingText: 'Tipografía',
      expectedText: 'Estilo en Figma',
      codeExample: '<UaiTypo variant="heading-lg"',
    },
    {
      id: 'uai-foundation-layout--visão-geral',
      locale: 'en',
      headingId: '#spacing',
      headingText: 'Spacing',
      expectedText: 'Default control height, 40px',
      codeExample: "@use 'blip-tokens/build/scss/uai-layout' as layout;",
    },
    {
      id: 'integrações-tags-com-prefixo-micro-frontends--visão-geral',
      locale: 'en',
      headingId: '#tags-com-prefixo-micro-frontends',
      headingText: 'Prefixed tags (micro frontends)',
      expectedText: 'Custom elements share a single global registry per page',
      codeExample: "import { UaiButton, UaiSelect, UaiSelectOption, TAG_PREFIX, scopedTag } from 'blip-ds-react/dist/scoped';",
    },
    {
      id: 'vamos-começar-usar-temas-do-uai-design-system--visão-geral',
      locale: 'es',
      headingId: '#utilizar-temas-do-uai-design-system',
      headingText: 'Usar temas de UAI Design System',
      expectedText: 'El componente Theme Provider simplifica la gestión de temas',
      codeExample: "import { BdsThemeProvider } from 'blip-ds';",
    },
  ];

  for (const item of pages) {
    await page.goto(`/?path=/docs/${encodeURIComponent(item.id)}&globals=locale:${item.locale}`, { waitUntil: 'domcontentloaded' });
    await expect(iframe.locator(item.headingId)).toHaveText(item.headingText, { timeout: 30000 });
    await expect(iframe.locator('.sbdocs-content')).toContainText(item.expectedText);
    await expect(iframe.locator('.sbdocs-content pre.prismjs').first()).toContainText(item.codeExample);
  }
});

test('localizes guidelines and release notes across languages', async ({ page }) => {
  test.setTimeout(120000);
  const iframe = page.frameLocator('#storybook-preview-iframe');
  const checks = [
    {
      id: 'uai-foundation-guia-de-autoria--visão-geral',
      locale: 'en',
      headingId: '#identidade',
      headingText: 'Identity',
      expectedText: 'Rules for creating or updating a uai-* component',
    },
    {
      id: 'uai-foundation-guia-de-migração-bds-→-uai--visão-geral',
      locale: 'es',
      headingId: '#diferenças-por-componente',
      headingText: 'Diferencias por componente',
      expectedText: 'Guía oficial para migrar pantallas',
    },
    {
      id: 'uai-foundation-modelo-de-documentação--visão-geral',
      locale: 'en',
      headingId: '#regras-do-modelo',
      headingText: 'Template rules',
      expectedText: 'Component documentation template',
    },
    {
      id: 'releases-v2-0-0-rc-63--v2-0-0-rc-63',
      locale: 'en',
      headingId: '#novos-componentes-uai',
      headingText: 'New UAI components',
      expectedText: 'UAI analytics surfaces',
    },
    {
      id: 'releases-v2-0-0-rc-20--v2-0-0-rc-20',
      locale: 'pt-BR',
      headingId: '#bug-fixes',
      headingText: 'Correções de bugs',
      expectedText: 'Sincroniza a linha v2',
    },
  ];

  for (const check of checks) {
    await page.goto(`/?path=/docs/${encodeURIComponent(check.id)}&globals=locale:${check.locale}`, { waitUntil: 'domcontentloaded' });
    await expect(iframe.locator(check.headingId)).toHaveText(check.headingText, { timeout: 30000 });
    await expect(iframe.locator('.sbdocs-content')).toContainText(check.expectedText);
  }
});

test('adapts the SVG favicon fill to the browser color scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/favicon.svg', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('svg path')).toHaveCSS('fill', 'rgb(11, 15, 20)');

  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('svg path')).toHaveCSS('fill', 'rgb(255, 255, 255)');
});

test('localizes UAI/BDS component docs, snippets, and templates while keeping code unchanged', async ({ page }) => {
  test.setTimeout(120000);
  const iframe = page.frameLocator('#storybook-preview-iframe');

  await page.goto('/?path=/docs/uai-components-button--vis%C3%A3o-geral&globals=locale:en', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Button', { timeout: 30000 });
  await expect(iframe.locator('.sbdocs-content')).toContainText('How to use');
  await expect(iframe.locator('.sbdocs-content pre.prismjs').first()).toContainText('<UaiButton variant="solid"');

  await page.goto('/?path=/docs/uai-components-button--vis%C3%A3o-geral&globals=locale:es', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Button', { timeout: 30000 });
  await expect(iframe.locator('.sbdocs-content')).toContainText('Cómo usar');
  await expect(iframe.locator('.sbdocs-content pre.prismjs').first()).toContainText('<UaiButton variant="solid"');

  await page.goto('/?path=/docs/bds-components-deprecated-button--vis%C3%A3o-geral&globals=locale:en', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('.sbdocs-content h1')).toHaveText('Button', { timeout: 30000 });
  await expect(iframe.locator('.sbdocs-content')).toContainText('Structure');

  await page.goto('/?path=/story/uai-snippets-borda-de-controle--lado-a-lado&globals=locale:es', { waitUntil: 'domcontentloaded' });
  await expect(iframe.getByText('Filtros').first()).toBeVisible({ timeout: 30000 });

  await page.goto('/?path=/story/templates-portal-sidebar-content--sidebar-content&globals=locale:en', { waitUntil: 'domcontentloaded' });
  await expect(iframe.locator('bds-typo').first()).toBeVisible({ timeout: 30000 });
});
