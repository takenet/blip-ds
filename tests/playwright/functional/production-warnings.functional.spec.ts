import { test, expect, Page } from '@playwright/test';
import { existsSync, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';

// Consumers always receive the production build, so the warnings that guide a migration (legacy values and props,
// missing accessible names) must be there too. The page is served straight from dist, without Storybook.
const ORIGIN = 'http://blip-ds.test';
const ROOT = resolve(__dirname, '../../..');
const TYPES: Record<string, string> = { '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css' };

const serve = async (page: Page) => {
  await page.route(`${ORIGIN}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === '/')
      return route.fulfill({ contentType: 'text/html', body: '<!doctype html><html><body></body></html>' });
    const file = resolve(ROOT, `.${pathname}`);
    if (!file.startsWith(ROOT + sep) || !existsSync(file) || !statSync(file).isFile())
      return route.fulfill({ status: 404 });
    return route.fulfill({ path: file, contentType: TYPES[extname(file)] || 'application/octet-stream' });
  });
  await page.route('https://cdn.blip.ai/**', (route) => route.fulfill({ status: 404 }));
  await page.goto(`${ORIGIN}/`);
};

test.describe('Warnings in the production build', () => {
  test('a legacy value, a deprecated prop and a missing accessible name warn once in the console', async ({ page }) => {
    const warnings: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'warning') warnings.push(message.text());
    });
    await serve(page);
    await page.evaluate(async () => {
      for (const tag of ['uai-theme-provider', 'uai-button', 'uai-input'])
        (await import(`/dist/components/${tag}.js`)).defineCustomElement();
      document.body.innerHTML = `
        <uai-theme-provider theme="light">
          <uai-button variant="primary" group-icon>Salvar</uai-button>
          <uai-button variant="primary">Cancelar</uai-button>
          <uai-input></uai-input>
        </uai-theme-provider>`;
    });
    await page.waitForFunction(() =>
      [...document.querySelectorAll('uai-button, uai-input')].every((element) =>
        element.classList.contains('hydrated'),
      ),
    );

    expect(warnings).toContain('[uai-button] Unsupported variant "primary". Using "solid".');
    expect(warnings.filter((text) => text.includes('Unsupported variant "primary"'))).toHaveLength(1);
    expect(warnings.some((text) => text.startsWith('[uai-button] "groupIcon" is deprecated.'))).toBe(true);
    expect(warnings).toContain('[uai-input] Fields without a visible label require an aria-label.');
  });
});
