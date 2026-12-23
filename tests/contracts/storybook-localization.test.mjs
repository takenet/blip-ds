import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { translate } from '../../.storybook/locale-catalog.mjs';
import { sidebarLabel, sidebarLabels } from '../../.storybook/sidebar-labels.mjs';
import { uaiTokens } from '../../src/pages/uai-foundation/uai-tokens.mjs';
import { auditLocalization } from '../../scripts/check_storybook_localization.mjs';

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

test('selects a translation for the requested locale', () => {
  const catalog = { en: { title: 'Title' }, 'pt-BR': { title: 'Título' }, es: { title: 'Título' } };
  assert.equal(translate(catalog, 'title', 'en'), 'Title');
  assert.equal(translate(catalog, 'title', 'pt-BR'), 'Título');
  assert.equal(translate(catalog, 'title', 'es'), 'Título');
});

test('reports unsupported locales and missing translations instead of silently falling back', () => {
  assert.throws(() => translate({}, 'title', 'fr'), /Unknown Storybook locale: fr/);
  assert.throws(() => translate({ es: { title: ' ' } }, 'title', 'es'), /Missing Storybook translation: es.title/);
});

test('translates mapped sidebar entries without changing component names', () => {
  for (const id of Object.keys(sidebarLabels)) {
    for (const locale of ['en', 'pt-BR', 'es']) assert.ok(sidebarLabel({ id }, locale));
  }
  assert.equal(sidebarLabel({ id: 'welcome--welcome' }, 'pt-BR'), 'Início');
  assert.equal(sidebarLabel({ id: 'components-visual-elements' }, 'es'), 'Elementos visuales');
  assert.equal(sidebarLabel({ id: 'components-actions-button', name: 'Button' }, 'pt-BR'), 'Button');
  assert.throws(() => sidebarLabel({ id: 'welcome--welcome' }, 'fr'), /Unknown Storybook locale/);
});

test('requires a current review for every source and all required locales', () => {
  const files = new Map([
    ['docs.mdx', Buffer.from('translated documentation')],
    ['example.ts', Buffer.from('code only')],
  ]);
  const digest = (content) => createHash('sha256').update(content).digest('hex');
  const review = {
    version: 1,
    reviewed: {
      'docs.mdx': { sha256: digest(files.get('docs.mdx')), kind: 'localized', locales: ['en', 'pt-BR', 'es'] },
      'example.ts': { sha256: digest(files.get('example.ts')), kind: 'neutral', reason: 'Code only' },
    },
  };
  assert.deepEqual(auditLocalization(files, review), []);

  files.set('docs.mdx', Buffer.from('changed documentation'));
  files.set('new.mdx', Buffer.from('unreviewed'));
  assert.deepEqual(auditLocalization(files, review), [
    'docs.mdx: changed since localization review',
    'new.mdx: not reviewed',
  ]);
  files.delete('example.ts');
  assert.ok(auditLocalization(files, review).includes('example.ts: reviewed file is missing from the source inventory'));
});

test('rejects incomplete or invalid localization reviews', () => {
  const content = Buffer.from('content');
  const files = new Map([['docs.mdx', content]]);
  const sha256 = createHash('sha256').update(content).digest('hex');
  const localized = { version: 1, reviewed: { 'docs.mdx': { sha256, kind: 'localized', locales: ['en', 'es'] } } };
  assert.deepEqual(auditLocalization(files, localized), ['docs.mdx: review must cover en, pt-BR, es']);
  const neutral = { version: 1, reviewed: { 'docs.mdx': { sha256, kind: 'neutral', reason: ' ' } } };
  assert.deepEqual(auditLocalization(files, neutral), ['docs.mdx: neutral content needs a reason']);
  assert.deepEqual(auditLocalization(new Map(), { version: 1, reviewed: {} }), ['Storybook source inventory is empty']);
  assert.throws(() => auditLocalization(files, { version: 2, reviewed: {} }), /Invalid Storybook localization audit/);
});

test('localization check blocks new and modified source files', () => {
  const dir = mkdtempSync(join(tmpdir(), 'storybook-localization-test-'));
  try {
    execFileSync('git', ['init', '-q', dir]);
    for (const folder of ['scripts', '.storybook', 'src']) mkdirSync(join(dir, folder));
    copyFileSync(new URL('../../scripts/check_storybook_localization.mjs', import.meta.url), join(dir, 'scripts/check_storybook_localization.mjs'));
    copyFileSync(new URL('../../.storybook/locale-catalog.mjs', import.meta.url), join(dir, '.storybook/locale-catalog.mjs'));
    writeFileSync(join(dir, 'src/page.mdx'), 'Reviewed content');
    const digest = (path) => createHash('sha256').update(readFileSync(join(dir, path))).digest('hex');
    const reviewed = {
      '.storybook/locale-catalog.mjs': { sha256: digest('.storybook/locale-catalog.mjs'), kind: 'neutral', reason: 'Locale identifiers' },
      'src/page.mdx': { sha256: digest('src/page.mdx'), kind: 'localized', locales: ['en', 'pt-BR', 'es'] },
    };
    writeFileSync(join(dir, 'storybook-localization-audit.json'), JSON.stringify({ version: 1, reviewed }));
    const check = () => {
      const result = spawnSync(process.execPath, [join(dir, 'scripts/check_storybook_localization.mjs')], { cwd: dir, encoding: 'utf8' });
      assert.ifError(result.error);
      return result;
    };

    assert.equal(check().status, 0);
    writeFileSync(join(dir, 'src/page.mdx'), 'Changed content');
    writeFileSync(join(dir, 'src/new.mdx'), 'New content');
    const result = check();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /src\/page\.mdx: changed since localization review/);
    assert.match(result.stderr, /src\/new\.mdx: not reviewed/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('provides English and Spanish descriptions for every color token shown in the docs', () => {
  const light = readJson('../../node_modules/blip-tokens/build/json/uai-light.tokens.json');
  const dark = readJson('../../node_modules/blip-tokens/build/json/uai-dark.tokens.json');
  const usage = readJson('../../src/pages/uai-foundation/uai-token-usage.pt-BR.json');
  const translations = readJson('../../src/pages/uai-foundation/color-usage.locales.json');
  const groups = ['surface', 'content', 'action', 'border', 'feedback', 'overlay', 'fixed'];
  const tokens = uaiTokens(light, dark, usage.tokens).filter((token) => token.category === 'color' && groups.includes(token.group));
  assert.ok(tokens.length > 0);
  for (const token of tokens) {
    for (const locale of ['en', 'es']) assert.ok(translate(translations, token.name, locale));
  }
});

test('provides descriptions in every locale for every elevation token shown in the docs', () => {
  const shadows = readJson('../../node_modules/blip-tokens/build/json/uai-shadows.json');
  const usage = readJson('../../src/pages/uai-foundation/uai-token-usage.pt-BR.json');
  const translations = readJson('../../src/pages/uai-foundation/elevation-usage.locales.json');
  const catalog = { ...translations, 'pt-BR': usage.shadows };
  for (const name of Object.keys(shadows)) {
    for (const locale of ['en', 'pt-BR', 'es']) assert.ok(translate(catalog, name, locale));
  }
});

test('provides descriptions in every locale for every motion token shown in the docs', () => {
  const light = readJson('../../node_modules/blip-tokens/build/json/uai-light.tokens.json');
  const dark = readJson('../../node_modules/blip-tokens/build/json/uai-dark.tokens.json');
  const usage = readJson('../../src/pages/uai-foundation/uai-token-usage.pt-BR.json');
  const translations = readJson('../../src/pages/uai-foundation/motion-usage.locales.json');
  const catalog = { ...translations, 'pt-BR': usage.tokens };
  const tokens = uaiTokens(light, dark, usage.tokens).filter((token) => token.category === 'motion' && ['duration', 'easing'].includes(token.group));
  assert.ok(tokens.length > 0);
  for (const token of tokens) {
    for (const locale of ['en', 'pt-BR', 'es']) assert.ok(translate(catalog, token.name, locale));
  }
});

test('provides descriptions in every locale for every typography token and text style shown in the docs', () => {
  const light = readJson('../../node_modules/blip-tokens/build/json/uai-light.tokens.json');
  const dark = readJson('../../node_modules/blip-tokens/build/json/uai-dark.tokens.json');
  const textStyles = readJson('../../node_modules/blip-tokens/build/json/uai-text-styles.json');
  const usage = readJson('../../src/pages/uai-foundation/uai-token-usage.pt-BR.json');
  const translations = readJson('../../src/pages/uai-foundation/typography-usage.locales.json');
  const tokenCatalog = { ...translations.tokens, 'pt-BR': usage.tokens };
  const styleCatalog = { ...translations.textStyles, 'pt-BR': usage.textStyles };
  const fontTokens = uaiTokens(light, dark, usage.tokens).filter((token) => ['font-family', 'font-weight', 'letter-spacing'].includes(token.group));
  assert.ok(fontTokens.length > 0);
  for (const token of fontTokens) {
    for (const locale of ['en', 'pt-BR', 'es']) assert.ok(translate(tokenCatalog, token.name, locale));
  }
  for (const style of Object.values(textStyles)) {
    for (const locale of ['en', 'pt-BR', 'es']) assert.ok(translate(styleCatalog, style.name, locale));
  }
});

test('provides descriptions in every locale for every dimension and layout token shown in the docs', () => {
  const light = readJson('../../node_modules/blip-tokens/build/json/uai-light.tokens.json');
  const dark = readJson('../../node_modules/blip-tokens/build/json/uai-dark.tokens.json');
  const usage = readJson('../../src/pages/uai-foundation/uai-token-usage.pt-BR.json');
  const translations = readJson('../../src/pages/uai-foundation/layout-usage.locales.json');
  const catalog = { ...translations, 'pt-BR': usage.tokens };
  const dimGroups = ['spacing', 'sizing', 'control-height', 'radius', 'border-width', 'opacity'];
  const layoutGroups = ['width', 'layer', 'breakpoint'];
  const tokens = uaiTokens(light, dark, usage.tokens).filter(
    (token) =>
      (token.category === 'dimension' && dimGroups.includes(token.group)) ||
      (token.category === 'layout' && layoutGroups.includes(token.group)),
  );
  assert.ok(tokens.length > 0);
  for (const token of tokens) {
    for (const locale of ['en', 'pt-BR', 'es']) assert.ok(translate(catalog, token.name, locale));
  }
});
