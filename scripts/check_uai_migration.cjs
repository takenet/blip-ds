const fs = require('node:fs');
const path = require('node:path');

const DOCS_FILE = path.join('storybook-server', 'stencil-docs.json');
const MANIFEST_FILE = path.join('tests', 'contracts', 'uai-migration-manifest.json');

/** Tags renomeadas: o par não segue a regra `bds-<nome>` → `uai-<nome>`. */
const RENAMED = {
  'bds-button-icon': 'uai-icon-button',
  'bds-input-phone-number': 'uai-input-phone',
};

const STATUSES = new Set(['quebra', 'restaurar', 'equivalente']);
const KINDS = ['prop', 'evento', 'metodo', 'slot', 'payload'];
const KIND_LABEL = { prop: 'prop', evento: 'evento', metodo: 'método', slot: 'slot', payload: 'payload' };

const slotLabel = (name) => (name ? name : '(padrão)');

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

/** Nome esperado do evento UAI para um evento legado com prefixo `bds`. */
function expectedEvent(name) {
  return /^bds[A-Z]/.test(name) ? `uai${name.slice(3)}` : null;
}

function diffKey(kind, name) {
  return `${kind}:${name}`;
}

/** Lista os pares bds → uai comparados automaticamente (mesmo nome ou renomeados). */
function findPairs(tags) {
  const pairs = [];
  for (const tag of [...tags].sort()) {
    if (!tag.startsWith('bds-')) continue;
    const uai = RENAMED[tag] || `uai-${tag.slice(4)}`;
    if (tags.has(uai)) pairs.push({ bds: tag, uai });
  }
  return pairs;
}

/** Compara o contrato público de um par e devolve as diferenças detectadas. */
function comparePair(bds, uai, correspondents = {}) {
  const diffs = [];
  const errors = [];
  const renamed = [];
  const add = (kind, name, detail) => diffs.push({ kind, name, detail });

  const uaiProps = new Set(uai.props.map((prop) => prop.name));
  for (const prop of bds.props) {
    if (!uaiProps.has(prop.name)) add('prop', prop.name, `prop \`${prop.name}\` não existe no \`${uai.tag}\``);
  }

  const uaiEvents = new Map(uai.events.map((event) => [event.event, event]));
  const legacyEvents = new Set(bds.events.map((event) => event.event));
  for (const name of Object.keys(correspondents)) {
    if (!legacyEvents.has(name))
      errors.push(
        `${bds.tag}: correspondente declarado para o evento "${name}", que não existe mais no ${bds.tag} (entrada obsoleta)`,
      );
  }
  for (const event of bds.events) {
    const name = event.event;
    const declared = correspondents[name];
    const target = declared || expectedEvent(name);
    if (declared && !uaiEvents.has(declared)) {
      errors.push(
        `${bds.tag}: evento "${name}" declarado como "${declared}", mas o ${uai.tag} não emite "${declared}"`,
      );
      continue;
    }
    if (!target) {
      add('evento', name, `evento \`${name}\` (sem prefixo \`bds\`) sem correspondente declarado no \`${uai.tag}\``);
      continue;
    }
    const counterpart = uaiEvents.get(target);
    if (declared) renamed.push({ from: name, to: declared });
    if (!counterpart) {
      add('evento', name, `evento \`${name}\` sem \`${target}\` no \`${uai.tag}\``);
      continue;
    }
    const before = eventType(event);
    const after = eventType(counterpart);
    if (normalizeType(before) !== normalizeType(after)) {
      add('payload', name, `\`${name}\` → \`${target}\`: \`detail\` era \`${before}\`, agora é \`${after}\``);
    }
  }

  const uaiMethods = new Set(uai.methods.map((method) => method.name));
  for (const method of bds.methods) {
    if (!uaiMethods.has(method.name))
      add('metodo', method.name, `método \`${method.name}()\` não existe no \`${uai.tag}\``);
  }

  const uaiSlots = new Set(uai.slots.map((slot) => slot.name));
  for (const slot of bds.slots) {
    if (!uaiSlots.has(slot.name)) add('slot', slot.name, `slot ${slotLabel(slot.name)} não existe no \`${uai.tag}\``);
  }

  return { diffs, errors, renamed };
}

function validateManifestShape(manifest) {
  const errors = [];
  for (const [tag, entry] of Object.entries(manifest.pares || {})) {
    if (!entry.uai) errors.push(`manifesto: ${tag} sem o campo "uai"`);
    if (entry.consolidado && !entry.motivo) errors.push(`manifesto: ${tag} consolidado sem "motivo"`);
    for (const diff of entry.diferencas || []) {
      const id = `${tag} ${diff.tipo}:${diff.nome}`;
      if (!KINDS.includes(diff.tipo)) errors.push(`manifesto: ${id} com tipo inválido (use ${KINDS.join(', ')})`);
      if (!STATUSES.has(diff.status))
        errors.push(`manifesto: ${id} com status inválido "${diff.status}" (use ${[...STATUSES].join(', ')})`);
      if (!diff.motivo || !String(diff.motivo).trim()) errors.push(`manifesto: ${id} sem "motivo"`);
    }
  }
  return errors;
}

/**
 * Compara o JSON de docs do Stencil com o manifesto.
 * Devolve os pares (com a situação e as diferenças) e os erros.
 */
function check(docs, manifest) {
  const components = new Map((docs.components || []).map((component) => [component.tag, component]));
  const tags = new Set(components.keys());
  const entries = manifest.pares || {};
  const errors = validateManifestShape(manifest);
  const result = [];

  for (const [tag, entry] of Object.entries(entries)) {
    if (!entry.consolidado) continue;
    if (!tags.has(tag)) errors.push(`${tag}: declarado como consolidado, mas a tag não existe mais (entrada obsoleta)`);
    if (!tags.has(entry.uai)) errors.push(`${tag}: consolidado em "${entry.uai}", que não existe`);
    result.push({ bds: tag, uai: entry.uai, situacao: 'consolidado', motivo: entry.motivo, renamed: [], diffs: [] });
  }

  const pairs = findPairs(tags).filter((pair) => !(entries[pair.bds] && entries[pair.bds].consolidado));
  const seen = new Set();
  for (const pair of pairs) {
    seen.add(pair.bds);
    const entry = entries[pair.bds];
    if (!entry) errors.push(`${pair.bds}: par com ${pair.uai} sem entrada no manifesto`);
    else if (entry.uai !== pair.uai)
      errors.push(`${pair.bds}: manifesto aponta "${entry.uai}", mas o par é "${pair.uai}"`);

    const compared = comparePair(components.get(pair.bds), components.get(pair.uai), (entry && entry.eventos) || {});
    errors.push(...compared.errors);
    const declared = new Map(((entry && entry.diferencas) || []).map((diff) => [diffKey(diff.tipo, diff.nome), diff]));
    const diffs = [];
    for (const diff of compared.diffs) {
      const key = diffKey(diff.kind, diff.name);
      const declaration = declared.get(key);
      if (!declaration) {
        errors.push(
          `${pair.bds} → ${pair.uai}: diferença não declarada (${diff.kind} "${slotLabel(diff.name)}"): ${diff.detail}. Declare no manifesto com status e motivo, ou restaure o contrato.`,
        );
      }
      declared.delete(key);
      diffs.push({ ...diff, status: declaration && declaration.status, motivo: declaration && declaration.motivo });
    }
    for (const stale of declared.values()) {
      errors.push(
        `${pair.bds} → ${pair.uai}: entrada obsoleta (${stale.tipo} "${slotLabel(stale.nome)}"): a diferença não existe mais. Remova do manifesto.`,
      );
    }
    const real = compared.renamed.length || diffs.some((diff) => diff.status !== 'equivalente');
    result.push({
      bds: pair.bds,
      uai: pair.uai,
      situacao: real ? 'com diferenças' : '1:1',
      renamed: compared.renamed,
      diffs,
    });
  }

  for (const [tag, entry] of Object.entries(entries)) {
    if (entry.consolidado || seen.has(tag)) continue;
    errors.push(`${tag}: entrada obsoleta, o par com "${entry.uai}" não existe no JSON de docs`);
  }

  result.sort((a, b) => a.bds.localeCompare(b.bds));
  return { pairs: result, errors };
}

function renderMarkdown(pairs) {
  const lines = ['| Legado (`bds-*`) | UAI (`uai-*`) | Situação |', '| --- | --- | --- |'];
  for (const pair of pairs) lines.push(`| \`${pair.bds}\` | \`${pair.uai}\` | ${pair.situacao} |`);
  for (const pair of pairs.filter((item) => item.situacao !== '1:1' || item.diffs.length)) {
    lines.push('', `### \`${pair.bds}\` → \`${pair.uai}\` (${pair.situacao})`, '');
    if (pair.situacao === 'consolidado') {
      lines.push(`- ${pair.motivo}`);
      continue;
    }
    for (const item of pair.renamed) {
      lines.push(`- **evento** \`${item.from}\` → \`${item.to}\` — renomeado: troque o listener`);
    }
    for (const diff of pair.diffs) {
      lines.push(
        `- **${KIND_LABEL[diff.kind]}** ${diff.detail} — ${diff.status || 'não declarado'}${diff.motivo ? `: ${diff.motivo}` : ''}`,
      );
    }
  }
  return lines.join('\n');
}

function readJson(file, hint) {
  if (!fs.existsSync(file)) throw new Error(`${file} não encontrado. ${hint}`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function run(root = process.cwd()) {
  const docs = readJson(path.join(root, DOCS_FILE), 'Rode "npm run build" antes: o JSON é gerado pelo build.');
  const manifest = readJson(path.join(root, MANIFEST_FILE), 'O manifesto de migração é versionado no repositório.');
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
      (acc, pair) => ({ ...acc, [pair.situacao]: (acc[pair.situacao] || 0) + 1 }),
      {},
    );
    console.log(
      `UAI migration check passed: ${outcome.pairs.length} pares (${Object.entries(counts)
        .map(([key, value]) => `${value} ${key}`)
        .join(', ')}).`,
    );
  }
}

module.exports = { check, comparePair, findPairs, normalizeType, renderMarkdown, run };
