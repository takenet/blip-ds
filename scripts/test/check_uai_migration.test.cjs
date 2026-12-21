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
    ['prop:bdsLoading', 'payload:bdsClick', 'method:setFocus', 'slot:'],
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
    ['event'],
  );
  const declared = comparePair(legacy, uai, { tabDisabled: 'uaiDisabled' });
  assert.deepEqual(declared.diffs, []);
  assert.deepEqual(declared.renamed, [{ from: 'tabDisabled', to: 'uaiDisabled' }]);
  assert.match(comparePair(legacy, uai, { tabDisabled: 'uaiGone' }).errors[0], /does not emit "uaiGone"/);
});

test('fails on undeclared differences and on pairs missing from the manifest', () => {
  const { errors } = check(docs([legacyButton, uaiButton]), { pairs: {} });
  assert.match(errors.join('\n'), /bds-button: pair with uai-button has no manifest entry/);
  assert.match(errors.join('\n'), /undeclared difference \(prop "bdsLoading"\)/);
  assert.match(errors.join('\n'), /undeclared difference \(slot "\(default\)"\)/);
});

const fullManifest = {
  pairs: {
    'bds-button': {
      uai: 'uai-button',
      differences: [
        { kind: 'prop', name: 'bdsLoading', status: 'restore', reason: 'Volta como deprecated.' },
        { kind: 'payload', name: 'bdsClick', status: 'equivalent', reason: 'Evento de clique nativo.' },
        { kind: 'method', name: 'setFocus', status: 'breaking', reason: 'Use focus().' },
        { kind: 'slot', name: '', status: 'breaking', reason: 'Use a prop label.' },
      ],
    },
    'bds-alert': { uai: 'uai-dialog', consolidated: true, reason: 'Consolidado no uai-dialog.' },
  },
};

test('passes when every difference is declared and reports consolidated pairs', () => {
  const result = check(docs([legacyButton, uaiButton, component('bds-alert'), component('uai-dialog')]), fullManifest);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(
    result.pairs.map((pair) => [pair.bds, pair.situation]),
    [
      ['bds-alert', 'consolidated'],
      ['bds-button', 'with differences'],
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
  const manifest = { pairs: { ...fullManifest.pairs, 'bds-chip': { uai: 'uai-chip', differences: [] } } };
  const { errors } = check(docs([legacyButton, fixed, component('bds-alert'), component('uai-dialog')]), manifest);
  assert.equal(errors.filter((error) => /obsolete entry/.test(error)).length, 4);
  assert.match(errors.join('\n'), /bds-chip: obsolete entry/);
});

test('rejects invalid status and missing reason', () => {
  const manifest = {
    pairs: {
      'bds-button': { uai: 'uai-button', differences: [{ kind: 'prop', name: 'bdsLoading', status: 'talvez' }] },
    },
  };
  const { errors } = check(docs([legacyButton, uaiButton]), manifest);
  assert.match(errors.join('\n'), /invalid status "talvez"/);
  assert.match(errors.join('\n'), /without "reason"/);
});

test('treats a pair with only equivalent payloads as 1:1', () => {
  const legacy = component('bds-checkbox', { events: [['bdsChange', 'any']] });
  const uai = component('uai-checkbox', { events: [['uaiChange', '{ checked: boolean }']] });
  const manifest = {
    pairs: {
      'bds-checkbox': {
        uai: 'uai-checkbox',
        differences: [{ kind: 'payload', name: 'bdsChange', status: 'equivalent', reason: 'Mesmo formato.' }],
      },
    },
  };
  const result = check(docs([legacy, uai]), manifest);
  assert.deepEqual(result.errors, []);
  assert.equal(result.pairs[0].situation, '1:1');
});

test('renders markdown with the situation and the differences of each pair', () => {
  const result = check(docs([legacyButton, uaiButton, component('bds-alert'), component('uai-dialog')]), fullManifest);
  const markdown = renderMarkdown(result.pairs);
  assert.match(markdown, /\| `bds-button` \| `uai-button` \| with differences \|/);
  assert.match(markdown, /\| `bds-alert` \| `uai-dialog` \| consolidated \|/);
  assert.match(markdown, /### `bds-button` → `uai-button` \(with differences\)/);
  assert.match(
    markdown,
    /\*\*prop\*\* prop `bdsLoading` does not exist in `uai-button` — restore: Volta como deprecated\./,
  );
});
