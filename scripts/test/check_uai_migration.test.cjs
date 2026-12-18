const test = require('node:test');
const assert = require('node:assert/strict');
const { check, comparePair, findPairs, normalizeType, renderMarkdown } = require('../check_uai_migration.cjs');

const component = (tag, { props = [], events = [], methods = [], slots = [] } = {}) => ({
  tag,
  props: props.map((name) => ({ name })),
  events: events.map(([event, detail, resolved]) => ({
    event,
    detail,
    complexType: resolved === undefined ? undefined : { resolved },
  })),
  methods: methods.map((name) => ({ name })),
  slots: slots.map((name) => ({ name })),
});

const docs = (components) => ({ components });

const legacyButton = component('bds-button', {
  props: ['size', 'bdsLoading'],
  events: [['bdsClick', 'PointerEvent']],
  methods: ['setFocus'],
  slots: [''],
});
const uaiButton = component('uai-button', {
  props: ['size'],
  events: [['uaiClick', 'MouseEvent']],
  methods: [],
  slots: [],
});

test('pairs bds-* with uai-* by name and by the declared renames', () => {
  const tags = new Set([
    'bds-button',
    'uai-button',
    'bds-button-icon',
    'uai-icon-button',
    'bds-input-phone-number',
    'uai-input-phone',
    'bds-chip',
  ]);
  assert.deepEqual(findPairs(tags), [
    { bds: 'bds-button', uai: 'uai-button' },
    { bds: 'bds-button-icon', uai: 'uai-icon-button' },
    { bds: 'bds-input-phone-number', uai: 'uai-input-phone' },
  ]);
});

test('normalizes Bds to Uai and whitespace before comparing payloads', () => {
  assert.equal(normalizeType('HTMLBdsTabItemElement'), normalizeType('HTMLUaiTabItemElement'));
  assert.equal(normalizeType('{ value: string }'), normalizeType('{value:string}'));
});

test('detects removed props, events, methods, slots and payload changes', () => {
  const { diffs } = comparePair(legacyButton, uaiButton);
  assert.deepEqual(
    diffs.map((diff) => `${diff.kind}:${diff.name}`),
    ['prop:bdsLoading', 'payload:bdsClick', 'metodo:setFocus', 'slot:'],
  );
});

test('keeps a deprecated prop and prefers complexType.resolved over detail', () => {
  const legacy = component('bds-tab-group', { props: ['align'], events: [['bdsTabChange', 'HTMLBdsTabItemElement']] });
  const uai = component('uai-tab-group', {
    props: ['align'],
    events: [['uaiTabChange', 'TabItem', 'HTMLUaiTabItemElement']],
  });
  uai.props[0].deprecation = 'Use justify.';
  assert.deepEqual(comparePair(legacy, uai).diffs, []);
});

test('requires a declared counterpart for events without the bds prefix', () => {
  const legacy = component('bds-tab-item', { events: [['tabDisabled', '{ item: number }']] });
  const uai = component('uai-tab-item', { events: [['uaiDisabled', '{ item: number }']] });
  assert.deepEqual(
    comparePair(legacy, uai).diffs.map((diff) => diff.kind),
    ['evento'],
  );
  const declared = comparePair(legacy, uai, { tabDisabled: 'uaiDisabled' });
  assert.deepEqual(declared.diffs, []);
  assert.deepEqual(declared.renamed, [{ from: 'tabDisabled', to: 'uaiDisabled' }]);
  assert.match(comparePair(legacy, uai, { tabDisabled: 'uaiGone' }).errors[0], /não emite "uaiGone"/);
});

test('fails on undeclared differences and on pairs missing from the manifest', () => {
  const { errors } = check(docs([legacyButton, uaiButton]), { pares: {} });
  assert.match(errors.join('\n'), /bds-button: par com uai-button sem entrada no manifesto/);
  assert.match(errors.join('\n'), /diferença não declarada \(prop "bdsLoading"\)/);
  assert.match(errors.join('\n'), /diferença não declarada \(slot "\(padrão\)"\)/);
});

const fullManifest = {
  pares: {
    'bds-button': {
      uai: 'uai-button',
      diferencas: [
        { tipo: 'prop', nome: 'bdsLoading', status: 'restaurar', motivo: 'Volta como deprecated.' },
        { tipo: 'payload', nome: 'bdsClick', status: 'equivalente', motivo: 'Evento de clique nativo.' },
        { tipo: 'metodo', nome: 'setFocus', status: 'quebra', motivo: 'Use focus().' },
        { tipo: 'slot', nome: '', status: 'quebra', motivo: 'Use a prop label.' },
      ],
    },
    'bds-alert': { uai: 'uai-dialog', consolidado: true, motivo: 'Consolidado no uai-dialog.' },
  },
};

test('passes when every difference is declared and reports consolidated pairs', () => {
  const result = check(docs([legacyButton, uaiButton, component('bds-alert'), component('uai-dialog')]), fullManifest);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(
    result.pairs.map((pair) => [pair.bds, pair.situacao]),
    [
      ['bds-alert', 'consolidado'],
      ['bds-button', 'com diferenças'],
    ],
  );
});

test('fails on obsolete entries', () => {
  const fixed = component('uai-button', {
    props: ['size', 'bdsLoading'],
    events: [['uaiClick', 'MouseEvent']],
    methods: ['setFocus'],
    slots: [''],
  });
  const manifest = { pares: { ...fullManifest.pares, 'bds-chip': { uai: 'uai-chip', diferencas: [] } } };
  const { errors } = check(docs([legacyButton, fixed, component('bds-alert'), component('uai-dialog')]), manifest);
  assert.equal(errors.filter((error) => /entrada obsoleta/.test(error)).length, 4);
  assert.match(errors.join('\n'), /bds-chip: entrada obsoleta/);
});

test('rejects invalid status and missing motivo', () => {
  const manifest = {
    pares: {
      'bds-button': { uai: 'uai-button', diferencas: [{ tipo: 'prop', nome: 'bdsLoading', status: 'talvez' }] },
    },
  };
  const { errors } = check(docs([legacyButton, uaiButton]), manifest);
  assert.match(errors.join('\n'), /status inválido "talvez"/);
  assert.match(errors.join('\n'), /sem "motivo"/);
});

test('treats a pair with only equivalent payloads as 1:1', () => {
  const legacy = component('bds-checkbox', { events: [['bdsChange', 'any']] });
  const uai = component('uai-checkbox', { events: [['uaiChange', '{ checked: boolean }']] });
  const manifest = {
    pares: {
      'bds-checkbox': {
        uai: 'uai-checkbox',
        diferencas: [{ tipo: 'payload', nome: 'bdsChange', status: 'equivalente', motivo: 'Mesmo formato.' }],
      },
    },
  };
  const result = check(docs([legacy, uai]), manifest);
  assert.deepEqual(result.errors, []);
  assert.equal(result.pairs[0].situacao, '1:1');
});

test('renders markdown with the situation and the differences of each pair', () => {
  const result = check(docs([legacyButton, uaiButton, component('bds-alert'), component('uai-dialog')]), fullManifest);
  const markdown = renderMarkdown(result.pairs);
  assert.match(markdown, /\| `bds-button` \| `uai-button` \| com diferenças \|/);
  assert.match(markdown, /\| `bds-alert` \| `uai-dialog` \| consolidado \|/);
  assert.match(markdown, /### `bds-button` → `uai-button` \(com diferenças\)/);
  assert.match(
    markdown,
    /\*\*prop\*\* prop `bdsLoading` não existe no `uai-button` — restaurar: Volta como deprecated\./,
  );
});
