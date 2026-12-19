const fs = require('node:fs');
const path = require('node:path');

const DOCS_FILE = path.join('storybook-server', 'stencil-docs.json');
const MANIFEST_FILE = path.join('tests', 'contracts', 'uai-migration-manifest.json');

/** Renamed tags: the pair does not follow the `bds-<name>` → `uai-<name>` rule. */
const RENAMED = {
  'bds-button-icon': 'uai-icon-button',
  'bds-input-phone-number': 'uai-input-phone',
};

const STATUSES = new Set(['breaking', 'restore', 'equivalent']);
const KINDS = ['prop', 'event', 'method', 'slot', 'payload'];

const slotLabel = (name) => (name ? name : '(default)');

function normalizeType(type) {
  return String(type || '')
    .replace(/Bds/g, 'Uai')
    .replace(/bds-/g, 'uai-')
    .replace(/\s+/g, '');
}

function eventType(event) {
  const resolved = event.complexType && event.complexType.resolved;
  return resolved !== undefined && resolved !== null ? resolved : event.detail;
}

/** Expected UAI event name for a legacy event with the `bds` prefix. */
function expectedEvent(name) {
  return /^bds[A-Z]/.test(name) ? `uai${name.slice(3)}` : null;
}

function diffKey(kind, name) {
  return `${kind}:${name}`;
}

/** Lists the bds → uai pairs compared automatically (same name or renamed). */
function findPairs(tags) {
  const pairs = [];
  for (const tag of [...tags].sort()) {
    if (!tag.startsWith('bds-')) continue;
    const uai = RENAMED[tag] || `uai-${tag.slice(4)}`;
    if (tags.has(uai)) pairs.push({ bds: tag, uai });
  }
  return pairs;
}

/**
 * Compares the public contract of a pair and returns the detected differences.
 * Covers names of props, events, methods and slots, and the event `detail` type.
 * Prop values and types are not compared.
 */
function comparePair(bds, uai, counterparts = {}) {
  const diffs = [];
  const errors = [];
  const renamed = [];
  const add = (kind, name, detail) => diffs.push({ kind, name, detail });

  const uaiProps = new Set(uai.props.map((prop) => prop.name));
  for (const prop of bds.props) {
    if (!uaiProps.has(prop.name)) add('prop', prop.name, `prop \`${prop.name}\` does not exist in \`${uai.tag}\``);
  }

  const uaiEvents = new Map(uai.events.map((event) => [event.event, event]));
  const legacyEvents = new Set(bds.events.map((event) => event.event));
  for (const name of Object.keys(counterparts)) {
    if (!legacyEvents.has(name))
      errors.push(
        `${bds.tag}: counterpart declared for event "${name}", which no longer exists in ${bds.tag} (obsolete entry)`,
      );
  }
  for (const event of bds.events) {
    const name = event.event;
    const declared = counterparts[name];
    const target = declared || expectedEvent(name);
    if (declared && !uaiEvents.has(declared)) {
      errors.push(`${bds.tag}: event "${name}" declared as "${declared}", but ${uai.tag} does not emit "${declared}"`);
      continue;
    }
    if (!target) {
      add(
        'event',
        name,
        `event \`${name}\` (without the \`bds\` prefix) has no declared counterpart in \`${uai.tag}\``,
      );
      continue;
    }
    const counterpart = uaiEvents.get(target);
    if (declared) renamed.push({ from: name, to: declared });
    if (!counterpart) {
      add('event', name, `event \`${name}\` has no \`${target}\` in \`${uai.tag}\``);
      continue;
    }
    const before = eventType(event);
    const after = eventType(counterpart);
    if (normalizeType(before) !== normalizeType(after)) {
      add('payload', name, `\`${name}\` → \`${target}\`: \`detail\` was \`${before}\`, now is \`${after}\``);
    }
  }

  const uaiMethods = new Set(uai.methods.map((method) => method.name));
  for (const method of bds.methods) {
    if (!uaiMethods.has(method.name))
      add('method', method.name, `method \`${method.name}()\` does not exist in \`${uai.tag}\``);
  }

  const uaiSlots = new Set(uai.slots.map((slot) => slot.name));
  for (const slot of bds.slots) {
    if (!uaiSlots.has(slot.name))
      add('slot', slot.name, `slot ${slotLabel(slot.name)} does not exist in \`${uai.tag}\``);
  }

  return { diffs, errors, renamed };
}

function validateManifestShape(manifest) {
  const errors = [];
  for (const [tag, entry] of Object.entries(manifest.pairs || {})) {
    if (!entry.uai) errors.push(`manifest: ${tag} without the "uai" field`);
    if (entry.consolidated && !entry.reason) errors.push(`manifest: ${tag} consolidated without "reason"`);
    for (const diff of entry.differences || []) {
      const id = `${tag} ${diff.kind}:${diff.name}`;
      if (!KINDS.includes(diff.kind)) errors.push(`manifest: ${id} with invalid kind (use ${KINDS.join(', ')})`);
      if (!STATUSES.has(diff.status))
        errors.push(`manifest: ${id} with invalid status "${diff.status}" (use ${[...STATUSES].join(', ')})`);
      if (!diff.reason || !String(diff.reason).trim()) errors.push(`manifest: ${id} without "reason"`);
    }
  }
  return errors;
}

/**
 * Compares the Stencil docs JSON with the manifest.
 * Returns the pairs (with their situation and differences) and the errors.
 */
function check(docs, manifest) {
  const components = new Map((docs.components || []).map((component) => [component.tag, component]));
  const tags = new Set(components.keys());
  const entries = manifest.pairs || {};
  const errors = validateManifestShape(manifest);
  const result = [];

  for (const [tag, entry] of Object.entries(entries)) {
    if (!entry.consolidated) continue;
    if (!tags.has(tag)) errors.push(`${tag}: declared as consolidated, but the tag no longer exists (obsolete entry)`);
    if (!tags.has(entry.uai)) errors.push(`${tag}: consolidated into "${entry.uai}", which does not exist`);
    result.push({ bds: tag, uai: entry.uai, situation: 'consolidated', reason: entry.reason, renamed: [], diffs: [] });
  }

  const pairs = findPairs(tags).filter((pair) => !(entries[pair.bds] && entries[pair.bds].consolidated));
  const seen = new Set();
  for (const pair of pairs) {
    seen.add(pair.bds);
    const entry = entries[pair.bds];
    if (!entry) errors.push(`${pair.bds}: pair with ${pair.uai} has no manifest entry`);
    else if (entry.uai !== pair.uai)
      errors.push(`${pair.bds}: manifest points to "${entry.uai}", but the pair is "${pair.uai}"`);

    const compared = comparePair(components.get(pair.bds), components.get(pair.uai), (entry && entry.events) || {});
    errors.push(...compared.errors);
    const declared = new Map(((entry && entry.differences) || []).map((diff) => [diffKey(diff.kind, diff.name), diff]));
    const diffs = [];
    for (const diff of compared.diffs) {
      const key = diffKey(diff.kind, diff.name);
      const declaration = declared.get(key);
      if (!declaration) {
        errors.push(
          `${pair.bds} → ${pair.uai}: undeclared difference (${diff.kind} "${slotLabel(diff.name)}"): ${diff.detail}. Declare it in the manifest with status and reason, or restore the contract.`,
        );
      }
      declared.delete(key);
      diffs.push({ ...diff, status: declaration && declaration.status, reason: declaration && declaration.reason });
    }
    for (const stale of declared.values()) {
      errors.push(
        `${pair.bds} → ${pair.uai}: obsolete entry (${stale.kind} "${slotLabel(stale.name)}"): the difference no longer exists. Remove it from the manifest.`,
      );
    }
    const real = compared.renamed.length || diffs.some((diff) => diff.status !== 'equivalent');
    result.push({
      bds: pair.bds,
      uai: pair.uai,
      situation: real ? 'with differences' : '1:1',
      renamed: compared.renamed,
      diffs,
    });
  }

  for (const [tag, entry] of Object.entries(entries)) {
    if (entry.consolidated || seen.has(tag)) continue;
    errors.push(`${tag}: obsolete entry, the pair with "${entry.uai}" does not exist in the docs JSON`);
  }

  result.sort((a, b) => a.bds.localeCompare(b.bds));
  return { pairs: result, errors };
}

function renderMarkdown(pairs) {
  const lines = ['| Legacy (`bds-*`) | UAI (`uai-*`) | Situation |', '| --- | --- | --- |'];
  for (const pair of pairs) lines.push(`| \`${pair.bds}\` | \`${pair.uai}\` | ${pair.situation} |`);
  for (const pair of pairs.filter((item) => item.situation !== '1:1' || item.diffs.length)) {
    lines.push('', `### \`${pair.bds}\` → \`${pair.uai}\` (${pair.situation})`, '');
    if (pair.situation === 'consolidated') {
      lines.push(`- ${pair.reason}`);
      continue;
    }
    for (const item of pair.renamed) {
      lines.push(`- **event** \`${item.from}\` → \`${item.to}\` — renamed: update the listener`);
    }
    for (const diff of pair.diffs) {
      lines.push(
        `- **${diff.kind}** ${diff.detail} — ${diff.status || 'undeclared'}${diff.reason ? `: ${diff.reason}` : ''}`,
      );
    }
  }
  return lines.join('\n');
}

function readJson(file, hint) {
  if (!fs.existsSync(file)) throw new Error(`${file} not found. ${hint}`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function run(root = process.cwd()) {
  const docs = readJson(path.join(root, DOCS_FILE), 'Run "npm run build" first: the JSON is generated by the build.');
  const manifest = readJson(path.join(root, MANIFEST_FILE), 'The migration manifest is versioned in the repository.');
  return check(docs, manifest);
}

if (require.main === module) {
  let outcome;
  try {
    outcome = run();
  } catch (error) {
    console.error(`UAI migration check failed: ${error.message}`);
    process.exit(1);
  }
  if (process.argv.includes('--markdown')) console.log(renderMarkdown(outcome.pairs));
  if (outcome.errors.length) {
    console.error(
      `UAI migration check failed (${outcome.errors.length}):\n${outcome.errors.map((item) => `- ${item}`).join('\n')}`,
    );
    process.exit(1);
  }
  if (!process.argv.includes('--markdown')) {
    const counts = outcome.pairs.reduce(
      (acc, pair) => ({ ...acc, [pair.situation]: (acc[pair.situation] || 0) + 1 }),
      {},
    );
    console.log(
      `UAI migration check passed: ${outcome.pairs.length} pairs (${Object.entries(counts)
        .map(([key, value]) => `${value} ${key}`)
        .join(', ')}).`,
    );
  }
}

module.exports = { check, comparePair, findPairs, normalizeType, renderMarkdown, run };
