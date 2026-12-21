import { test, expect, Page } from '@playwright/test';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';

// The React wrappers import every component from the custom elements build (dist/components), where the component
// class is the element itself. React creates elements with document.createElement, so each tag must upgrade there.
// The page is served straight from the build output, so no Storybook is involved.
const ORIGIN = 'http://blip-ds.test';
const ROOT = resolve(__dirname, '../../..');
const TYPES: Record<string, string> = { '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css' };

// Tags that still fail while their fix is open. Remove an entry as soon as the fix is merged.
const KNOWN_FAILURES: Record<string, string> = {};

const TAGS = readdirSync(resolve(ROOT, 'dist/components'))
  .filter((file) => /^uai-[a-z-]+\.js$/.test(file))
  .map((file) => file.replace(/\.js$/, ''))
  .sort();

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
  // Keep the test offline: design assets from the CDN are not needed to upgrade an element.
  await page.route('https://cdn.blip.ai/**', (route) => route.fulfill({ status: 404 }));
  await page.goto(`${ORIGIN}/`);
};

test.describe('Custom elements build', () => {
  test('finds the UAI components in dist/components', () => {
    expect(TAGS.length).toBeGreaterThan(80);
  });

  test('every UAI component upgrades when created with document.createElement', async ({ page }) => {
    await serve(page);
    const results = await page.evaluate(async (tags) => {
      const out: Record<string, string> = {};
      for (const tag of tags) {
        try {
          (await import(`/dist/components/${tag}.js`)).defineCustomElement();
          const element = document.createElement(tag) as HTMLElement & { componentOnReady?: () => Promise<unknown> };
          if (!(element instanceof customElements.get(tag)!)) {
            out[tag] = 'not upgraded';
            continue;
          }
          document.body.append(element);
          // The defect is the upgrade itself; also make sure the component finishes its first load without throwing.
          await element.componentOnReady?.();
          out[tag] = 'ok';
          element.remove();
        } catch (error) {
          out[tag] = `${(error as Error).name}: ${(error as Error).message}`;
        }
      }
      return out;
    }, TAGS);

    const failing = Object.entries(results).filter(([tag, result]) => result !== 'ok' && !KNOWN_FAILURES[tag]);
    expect(failing).toEqual([]);
    // A known failure that now passes must leave the list, so the test keeps protecting that tag.
    const fixed = Object.keys(KNOWN_FAILURES).filter((tag) => results[tag] === 'ok');
    expect(fixed).toEqual([]);
  });
});
