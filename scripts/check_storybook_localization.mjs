import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES } from '../.storybook/locale-catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const auditPath = 'storybook-localization-audit.json';
const sourcePaths = [
  '.storybook',
  'src',
  'blip-ds-react/src',
  'storybook-server',
  'package.json',
  'package-lock.json',
  'blip-ds-react/package.json',
  'blip-ds-react/package-lock.json',
  'stencil.config.ts',
];

export function auditLocalization(files, audit) {
  if (audit?.version !== 1 || !audit.reviewed || typeof audit.reviewed !== 'object' || Array.isArray(audit.reviewed)) {
    throw new Error('Invalid Storybook localization audit: expected version 1 and a reviewed object.');
  }

  const issues = [];
  for (const [path, content] of files) {
    const review = Object.hasOwn(audit.reviewed, path) ? audit.reviewed[path] : undefined;
    if (!review) {
      issues.push(`${path}: not reviewed`);
      continue;
    }

    const digest = createHash('sha256').update(content).digest('hex');
    if (review.sha256 !== digest) issues.push(`${path}: changed since localization review`);
    if (review.kind === 'localized') {
      if (!Array.isArray(review.locales) || review.locales.length !== LOCALES.length ||
          LOCALES.some((locale) => !review.locales.includes(locale))) {
        issues.push(`${path}: review must cover ${LOCALES.join(', ')}`);
      }
    } else if (review.kind === 'neutral') {
      if (typeof review.reason !== 'string' || !review.reason.trim()) {
        issues.push(`${path}: neutral content needs a reason`);
      }
    } else {
      issues.push(`${path}: review kind must be localized or neutral`);
    }
  }
  for (const path of Object.keys(audit.reviewed)) {
    if (!files.has(path)) issues.push(`${path}: reviewed file is missing from the source inventory`);
  }
  if (files.size === 0) issues.push('Storybook source inventory is empty');
  return issues;
}

function main() {
  const args = process.argv.slice(2);
  if (args.some((arg) => arg !== '--all')) throw new Error('Usage: npm run storybook:check-localization -- [--all]');
  const names = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', ...sourcePaths], {
    cwd: root,
    encoding: 'utf8',
  }).split('\0').filter(Boolean);
  const files = new Map(names.map((path) => {
    const absolute = resolve(root, path);
    if (lstatSync(absolute).isSymbolicLink()) throw new Error(`Storybook source must not be a symbolic link: ${path}`);
    return [path, readFileSync(absolute)];
  }));
  const audit = JSON.parse(readFileSync(resolve(root, auditPath), 'utf8'));
  const issues = auditLocalization(files, audit);
  if (issues.length) {
    console.error(`Storybook localization is not ready: ${issues.length} issue(s).`);
    const displayed = args.includes('--all') ? issues : issues.slice(0, 30);
    for (const issue of displayed) console.error(`- ${issue}`);
    if (issues.length > displayed.length) console.error(`- ... and ${issues.length - displayed.length} more (use --all to list them)`);
    process.exitCode = 1;
    return;
  }
  console.log(`Storybook localization review covers ${files.size} source files.`);
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  main();
}
