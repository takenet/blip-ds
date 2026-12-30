import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { URL } from 'node:url';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const buttonSource = readFileSync(new URL('./uai-button.figma.ts', import.meta.url), 'utf8');
const iconSource = readFileSync(new URL('./uai-icon.figma.ts', import.meta.url), 'utf8');
const inputSource = readFileSync(new URL('./uai-input.figma.ts', import.meta.url), 'utf8');
const passwordSource = readFileSync(new URL('./uai-input-password.figma.ts', import.meta.url), 'utf8');
const textareaSource = readFileSync(new URL('./uai-textarea.figma.ts', import.meta.url), 'utf8');
const phoneSource = readFileSync(new URL('./uai-input-phone.figma.ts', import.meta.url), 'utf8');
const dateSource = readFileSync(new URL('./uai-input-date.figma.ts', import.meta.url), 'utf8');
const chipsSource = readFileSync(new URL('./uai-input-chips.figma.ts', import.meta.url), 'utf8');
const editableSource = readFileSync(new URL('./uai-input-editable.figma.ts', import.meta.url), 'utf8');
const checkboxSource = readFileSync(new URL('./uai-checkbox.figma.ts', import.meta.url), 'utf8');
const radioSource = readFileSync(new URL('./uai-radio.figma.ts', import.meta.url), 'utf8');
const switchSource = readFileSync(new URL('./uai-switch.figma.ts', import.meta.url), 'utf8');
const sliderSource = readFileSync(new URL('./uai-slider.figma.ts', import.meta.url), 'utf8');
const illustrationSource = readFileSync(new URL('./uai-illustration.figma.ts', import.meta.url), 'utf8');
const imageSource = readFileSync(new URL('./uai-image.figma.ts', import.meta.url), 'utf8');

const evaluate = (source, properties = {}, swaps = {}, instances = {}, slots = {}) => {
  const figma = {
    selectedInstance: {
      getString: (key) => properties[key],
      getBoolean: (key) => properties[key],
      getEnum: (key, values) => {
        assert.ok(Object.hasOwn(values, properties[key]), `Unmapped ${key}: ${properties[key]}`);
        return values[properties[key]];
      },
      getInstanceSwap: (key) => swaps[key],
      getSlot: (key) => slots[key],
      findInstance: (name) => instances[name] ?? { type: 'ERROR' },
      findText: (name) =>
        typeof properties[name] === 'string' ? { type: 'TEXT', textContent: properties[name] } : { type: 'ERROR' },
    },
    code: (strings, ...values) => strings.reduce((result, part, index) => result + part + (values[index] ?? ''), ''),
  };
  const module = { exports: {} };
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  });
  runInNewContext(outputText, {
    module,
    exports: module.exports,
    require: (name) => {
      assert.equal(name, 'figma');
      return figma;
    },
  });
  return module.exports.default;
};

const swap = (name = 'info', theme = 'outline') => ({
  type: 'INSTANCE',
  hasCodeConnect: () => true,
  executeTemplate: () => ({ metadata: { props: { name, theme } } }),
});
const buttonDefaults = {
  Label: 'Continuar',
  'Show Label': true,
  'Show Left Icon': false,
  'Show Right Icon': false,
  Variant: 'Solid',
  Size: 'Medium',
  Color: 'Primary',
  State: 'Default',
};
const iconDefaults = { Size: 'Medium', Color: 'Content-Primary' };
const assertJsx = (example) => {
  const source = ts.createSourceFile('example.tsx', example, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  assert.deepEqual(
    source.parseDiagnostics.map((diagnostic) => diagnostic.messageText),
    [],
  );
};

test('button covers every variant, size, color and state with valid React', () => {
  for (const Variant of ['Solid', 'Outline', 'Text'])
    for (const Size of ['Compact', 'Short', 'Medium', 'Large'])
      for (const Color of ['Primary', 'Content', 'Positive', 'Negative'])
        for (const State of ['Default', 'Loading', 'Hover', 'Pressed', 'Active', 'Disabled']) {
          const { example } = evaluate(buttonSource, { ...buttonDefaults, Variant, Size, Color, State });
          assertJsx(example);
          assert.ok(example.includes('{"Continuar"}'));
          assert.equal(example.includes('isActive(true)'), State === 'Active');
          assert.equal(example.includes(' loading'), State === 'Loading');
          assert.equal(example.includes(' disabled'), State === 'Disabled');
          assert.ok(!example.includes(' active'));
        }
});

test('button resolves both swaps, the arrow shortcut and solid icons', () => {
  const { example } = evaluate(
    buttonSource,
    { ...buttonDefaults, 'Show Left Icon': true, 'Show Right Icon': true },
    { 'Left Icon Name': swap('info', 'solid'), 'Right Icon Name': swap('arrow-right', 'solid') },
  );
  assert.ok(example.includes('iconLeft="info"'));
  assert.ok(example.includes(' arrow'));
  assert.ok(example.includes('iconTheme="solid"'));
  assertJsx(example);
});

test('button preserves special characters in visible and accessible labels', () => {
  const Label = 'Salvar "A&B" <rascunho> {teste}\nContinuar';
  for (const showLabel of [true, false]) {
    const { example } = evaluate(buttonSource, { ...buttonDefaults, Label, 'Show Label': showLabel });
    assertJsx(example);
    assert.ok(example.includes(JSON.stringify(Label)));
    assert.equal(example.includes('aria-label='), !showLabel);
  }
});

test('button rejects unmapped glyphs, mixed themes and unnamed icon-only actions', () => {
  assert.throws(() => evaluate(buttonSource, { ...buttonDefaults, 'Show Left Icon': true }), /Connect the glyph/);
  assert.throws(
    () =>
      evaluate(
        buttonSource,
        { ...buttonDefaults, 'Show Left Icon': true, 'Show Right Icon': true },
        { 'Left Icon Name': swap('info'), 'Right Icon Name': swap('arrow-right', 'solid') },
      ),
    /one iconTheme/,
  );
  assert.throws(
    () => evaluate(buttonSource, { ...buttonDefaults, Label: ' ', 'Show Label': false }),
    /accessible name/,
  );
});

test('icon covers every size, color and theme and preserves glyph metadata', () => {
  const colors = [
    'Content-Primary',
    'Content-Secondary',
    'Content-Disabled',
    'Content-Inverse',
    'Content-Link',
    'Feedback-Info',
    'Feedback-Success',
    'Feedback-Warning',
    'Feedback-Error',
  ];
  for (const Size of ['X-Small', 'Small', 'Medium'])
    for (const Color of colors)
      for (const theme of ['outline', 'solid']) {
        const result = evaluate(iconSource, { Size, Color }, { Icon: swap('info', theme) });
        assertJsx(result.example);
        assert.ok(result.example.includes('name="info"'));
        assert.ok(result.example.includes(`color="${Color.toLowerCase()}"`));
        assert.equal(result.example.includes('theme="solid"'), theme === 'solid');
        assert.equal(result.metadata.props.name, 'info');
        assert.equal(result.metadata.props.theme, theme);
      }
});

test('icon rejects absent or invalid glyph mappings instead of emitting an empty icon', () => {
  assert.throws(() => evaluate(iconSource, iconDefaults), /Connect the selected glyph/);
  assert.throws(() => evaluate(iconSource, iconDefaults, { Icon: swap('', 'outline') }), /UAI name and theme/);
  assert.throws(() => evaluate(iconSource, iconDefaults, { Icon: swap('info', 'invalid') }), /UAI name and theme/);
});

const inputDefaults = {
  Label: 'E-mail',
  'Show Label': true,
  Text: 'ana@blip.ai',
  'Helper Message': 'Use o e-mail de trabalho.',
  'Error Message': 'Informe um e-mail válido.',
  'Success Message': 'E-mail confirmado.',
  'Show Message': true,
  'Show Icon': false,
  'Counter Length': false,
  'Counter Value': '0/100',
  'Show Leading Adornment': false,
  'Show Inline Adornment': false,
  'Show Trailing Adornment': false,
  Size: 'Medium',
  Feedback: 'Default',
  State: 'Default',
};

test('input covers every size, feedback and state with valid React', () => {
  for (const Size of ['Medium', 'Short'])
    for (const Feedback of ['Default', 'Error', 'Success'])
      for (const State of ['Default', 'Hover', 'Filled', 'Focus', 'Disabled', 'Readonly']) {
        const { example } = evaluate(inputSource, { ...inputDefaults, Size, Feedback, State });
        assert.equal(example.includes(' size="short"'), Size === 'Short');
        assertJsx(example);
        assert.ok(example.includes('label={"E-mail"}'));
        assert.equal(example.includes('placeholder={"ana@blip.ai"}'), ['Default', 'Hover'].includes(State));
        assert.equal(example.includes('value={"ana@blip.ai"}'), !['Default', 'Hover'].includes(State));
        assert.equal(example.includes(' danger'), Feedback === 'Error');
        assert.equal(example.includes(' success '), Feedback === 'Success');
        assert.equal(example.includes(' disabled'), State === 'Disabled');
        assert.equal(example.includes(' readonly'), State === 'Readonly');
        const message = { Default: 'helperMessage', Error: 'errorMessage', Success: 'successMessage' }[Feedback];
        assert.ok(example.includes(`${message}={`));
      }
});

test('input maps the icon, counter, adornments and an accessible name without visible label', () => {
  const { example } = evaluate(
    inputSource,
    {
      ...inputDefaults,
      'Show Label': false,
      'Show Message': false,
      'Show Icon': true,
      'Counter Length': true,
      'Show Inline Adornment': true,
      'Show Trailing Adornment': true,
    },
    { Icon: swap('search') },
  );
  assertJsx(example);
  assert.ok(example.includes('aria-label={"E-mail"}'));
  assert.ok(example.includes('icon="search"'));
  assert.ok(example.includes('counterLength maxlength={100}'));
  assert.ok(example.includes('slot="inside-input-left"') && example.includes('slot="input-right"'));
  assert.ok(!example.includes('Message='));
});

test('input rejects an unmapped icon and an input without any name', () => {
  assert.throws(() => evaluate(inputSource, { ...inputDefaults, 'Show Icon': true }, {}), /Connect the glyph/);
  assert.throws(() => evaluate(inputSource, { ...inputDefaults, 'Show Label': false, Label: ' ' }), /accessible name/);
});

const passwordDefaults = {
  Label: 'Senha',
  Text: 'Placeholder',
  'Helper Message': 'Use a senha da conta.',
  'Error Message': 'Revise a senha informada.',
  'Success Message': 'Senha confirmada.',
  'Show Strength': false,
  Visibility: 'Hidden',
  Feedback: 'Default',
  State: 'Default',
};

test('password covers every feedback, state and visibility with valid React', () => {
  for (const Feedback of ['Default', 'Error', 'Success'])
    for (const State of ['Default', 'Filled', 'Hover', 'Focus', 'Disabled', 'Readonly'])
      for (const Visibility of ['Hidden', 'Revealed']) {
        const { example } = evaluate(passwordSource, { ...passwordDefaults, Feedback, State, Visibility });
        assertJsx(example);
        assert.ok(example.includes('label={"Senha"}'));
        assert.equal(example.includes('placeholder={"Placeholder"}'), ['Default', 'Hover'].includes(State));
        assert.equal(example.includes('value={"Placeholder"}'), !['Default', 'Hover'].includes(State));
        assert.equal(example.includes(' openEyes'), Visibility === 'Revealed');
        assert.equal(example.includes(' danger'), Feedback === 'Error');
        assert.equal(example.includes(' success'), Feedback === 'Success');
        assert.equal(example.includes(' disabled'), State === 'Disabled');
        assert.equal(example.includes(' readonly'), State === 'Readonly');
        const message = { Default: 'helperMessage', Error: 'errorMessage', Success: 'successMessage' }[Feedback];
        assert.ok(example.includes(`${message}={`));
      }
});

test('password maps the optional consumer-provided strength level', () => {
  for (const [Level, expected] of [
    ['None', 'none'],
    ['Low', 'low'],
    ['Medium', 'medium'],
    ['High', 'high'],
  ]) {
    const strength = { type: 'INSTANCE', getEnum: (key, values) => values[Level] };
    const { example } = evaluate(
      passwordSource,
      { ...passwordDefaults, 'Show Strength': true },
      {},
      { 'Password Strength': strength },
    );
    assertJsx(example);
    assert.ok(example.includes(`showStrength strengthLevel="${expected}"`));
  }
  const high = { type: 'INSTANCE', getEnum: (key, values) => values.High };
  const { example } = evaluate(
    passwordSource,
    { ...passwordDefaults, 'Show Strength': false },
    {},
    { 'Password Strength': high },
  );
  assert.ok(!example.includes('showStrength'));
});

const textareaDefaults = {
  Label: 'Descrição',
  'Show Label': true,
  Text: 'Detalhes do pedido',
  'Helper Message': 'Inclua os detalhes importantes.',
  'Error Message': 'Revise o conteúdo informado.',
  'Success Message': 'Conteúdo confirmado.',
  'Show Message': true,
  'Show Icon': false,
  'Counter Length': false,
  'Counter Value': '0/500',
  'Show Leading Adornment': false,
  'Show Inline Adornment': false,
  'Show Trailing Adornment': false,
  Feedback: 'Default',
  State: 'Default',
};

test('textarea covers every feedback and state with valid React', () => {
  for (const Feedback of ['Default', 'Error', 'Success'])
    for (const State of ['Default', 'Hover', 'Filled', 'Focus', 'Disabled', 'Readonly']) {
      const { example } = evaluate(textareaSource, { ...textareaDefaults, Feedback, State });
      assertJsx(example);
      assert.ok(example.includes('label={"Descrição"}'));
      assert.equal(example.includes('placeholder={"Detalhes do pedido"}'), ['Default', 'Hover'].includes(State));
      assert.equal(example.includes('value={"Detalhes do pedido"}'), !['Default', 'Hover'].includes(State));
      assert.equal(example.includes(' danger'), Feedback === 'Error');
      assert.equal(example.includes(' success '), Feedback === 'Success');
      assert.equal(example.includes(' disabled'), State === 'Disabled');
      assert.equal(example.includes(' readonly'), State === 'Readonly');
      const message = { Default: 'helperMessage', Error: 'errorMessage', Success: 'successMessage' }[Feedback];
      assert.ok(example.includes(`${message}={`));
    }
});

test('textarea maps the icon, counter, adornments and an accessible name without visible label', () => {
  const { example } = evaluate(
    textareaSource,
    {
      ...textareaDefaults,
      'Show Label': false,
      'Show Message': false,
      'Show Icon': true,
      'Counter Length': true,
      'Show Leading Adornment': true,
      'Show Inline Adornment': true,
      'Show Trailing Adornment': true,
    },
    { Icon: swap('edit') },
  );
  assertJsx(example);
  assert.ok(example.includes('aria-label={"Descrição"}'));
  assert.ok(example.includes('icon="edit"'));
  assert.ok(example.includes('counterLength maxlength={500}'));
  assert.ok(example.includes('slot="input-left"'));
  assert.ok(example.includes('slot="inside-input-left"'));
  assert.ok(example.includes('slot="input-right"'));
  assert.ok(!example.includes('Message='));
});

test('textarea rejects an unmapped icon and a missing accessible name', () => {
  assert.throws(() => evaluate(textareaSource, { ...textareaDefaults, 'Show Icon': true }, {}), /Connect the glyph/);
  assert.throws(
    () => evaluate(textareaSource, { ...textareaDefaults, 'Show Label': false, Label: ' ' }),
    /accessible name/,
  );
});

const phoneDefaults = {
  Label: 'Telefone',
  Text: '11 99999-0000',
  'Helper Message': 'Informe um número com DDD.',
  'Error Message': 'Informe um número válido.',
  'Success Message': 'Número confirmado.',
  Feedback: 'Default',
  State: 'Default',
};
const prefixSelect = (Value = '+55') => ({
  type: 'INSTANCE',
  getString: (key) => ({ Value })[key],
  getBoolean: () => true,
});

test('phone covers every feedback and state with valid React', () => {
  for (const Feedback of ['Default', 'Error', 'Success'])
    for (const State of ['Default', 'Filled', 'Hover', 'Focus', 'Disabled', 'Readonly']) {
      const { example } = evaluate(
        phoneSource,
        { ...phoneDefaults, Feedback, State },
        {},
        { 'Leading Adornment': prefixSelect() },
      );
      assertJsx(example);
      assert.ok(example.startsWith('<UaiInputPhone'));
      assert.ok(example.includes('label={"Telefone"}'));
      assert.ok(example.includes('value={"+55"}'));
      assert.equal(example.includes('placeholder={"11 99999-0000"}'), ['Default', 'Hover'].includes(State));
      assert.equal(example.includes('text={"11 99999-0000"}'), !['Default', 'Hover'].includes(State));
      assert.equal(example.includes(' danger'), Feedback === 'Error');
      assert.equal(example.includes(' success '), Feedback === 'Success');
      assert.equal(example.includes(' disabled'), State === 'Disabled');
      assert.equal(example.includes(' readonly'), State === 'Readonly');
      const message = { Default: 'helperMessage', Error: 'errorMessage', Success: 'successMessage' }[Feedback];
      assert.ok(example.includes(`${message}={`));
    }
});

test('phone maps the dialing code of the nested prefix and keeps the default label and code', () => {
  const custom = evaluate(
    phoneSource,
    { ...phoneDefaults, State: 'Filled' },
    {},
    { 'Leading Adornment': prefixSelect('+1-264') },
  );
  assertJsx(custom.example);
  assert.ok(custom.example.includes('value={"+1-264"}'));

  const fallback = evaluate(phoneSource, { ...phoneDefaults, Label: ' ', 'Helper Message': '' });
  assertJsx(fallback.example);
  assert.ok(!fallback.example.includes('label='));
  assert.ok(!fallback.example.includes('value='));
  assert.ok(!fallback.example.includes('Message='));
});

test('phone rejects a prefix value that is not a dialing code', () => {
  assert.throws(
    () => evaluate(phoneSource, phoneDefaults, {}, { 'Leading Adornment': prefixSelect('Brasil') }),
    /dialing code/,
  );
});

const dateDefaults = {
  Label: 'Data de entrega',
  Text: 'DD/MM/YYYY',
  'Helper Message': 'Escolha um dia útil.',
  'Error Message': 'Informe uma data válida.',
  'Success Message': 'Data confirmada.',
  Feedback: 'Default',
  State: 'Default',
};

test('date covers every feedback and state with valid React', () => {
  for (const Feedback of ['Default', 'Error', 'Success'])
    for (const State of ['Default', 'Filled', 'Hover', 'Focus', 'Disabled', 'Readonly']) {
      const { example } = evaluate(dateSource, { ...dateDefaults, Feedback, State });
      assertJsx(example);
      assert.ok(example.startsWith('<UaiInputDate'));
      assert.ok(example.includes('label={"Data de entrega"}'));
      assert.equal(example.includes('placeholder={"DD/MM/YYYY"}'), ['Default', 'Hover'].includes(State));
      assert.ok(!example.includes('value='));
      assert.equal(example.includes(' danger'), Feedback === 'Error');
      assert.equal(example.includes(' success '), Feedback === 'Success');
      assert.equal(example.includes(' disabled'), State === 'Disabled');
      assert.equal(example.includes(' readonly'), State === 'Readonly');
      const message = { Default: 'helperMessage', Error: 'errorMessage', Success: 'successMessage' }[Feedback];
      assert.ok(example.includes(`${message}={`));
    }
});

test('date never maps the displayed Text to the ISO value and keeps the default label', () => {
  const filled = evaluate(dateSource, { ...dateDefaults, Text: '25/12/2026', State: 'Filled' });
  assertJsx(filled.example);
  assert.ok(!filled.example.includes('25/12/2026'));

  const fallback = evaluate(dateSource, { ...dateDefaults, Label: ' ', Text: ' ', 'Helper Message': '' });
  assertJsx(fallback.example);
  assert.equal(fallback.example, '<UaiInputDate />');
  assert.deepEqual(Array.from(fallback.imports), ['import { UaiInputDate } from "blip-ds-react/dist/components"']);
  assert.equal(fallback.id, 'uai-input-date');
});

test('date preserves special characters in label and messages', () => {
  const Label = 'Data "A&B" <início> {teste}';
  const { example } = evaluate(dateSource, { ...dateDefaults, Label, Feedback: 'Error' });
  assertJsx(example);
  assert.ok(example.includes(`label={${JSON.stringify(Label)}}`));
  assert.ok(example.includes('errorMessage={"Informe uma data válida."}'));
});

const chipsDefaults = {
  Label: 'Convidados',
  Placeholder: 'nome@empresa.com',
  Message: 'Separe os e-mails por vírgula.',
  Feedback: 'Default',
  State: 'Empty',
};
const chip = (Label, Removable = true) => ({
  type: 'INSTANCE',
  getString: (key) => ({ Label })[key],
  getBoolean: (key) => ({ Removable })[key],
});
const chipInstances = { 'Chip 1': chip('ana@blip.ai'), 'Chip 2': chip('bia@blip.ai') };

test('input chips covers every feedback and state with valid React', () => {
  for (const Feedback of ['Default', 'Error', 'Success'])
    for (const State of ['Empty', 'Filled', 'Focus', 'Disabled']) {
      const { example } = evaluate(chipsSource, { ...chipsDefaults, Feedback, State }, {}, chipInstances);
      assertJsx(example);
      assert.ok(example.startsWith('<UaiInputChips'));
      assert.ok(example.includes('label={"Convidados"}'));
      assert.ok(example.includes('placeholder={"nome@empresa.com"}'));
      assert.equal(example.includes('chips={["ana@blip.ai","bia@blip.ai"]}'), ['Filled', 'Disabled'].includes(State));
      assert.equal(example.includes('chips='), ['Filled', 'Disabled'].includes(State));
      assert.equal(example.includes(' danger'), Feedback === 'Error');
      assert.equal(example.includes(' success '), Feedback === 'Success');
      assert.equal(example.includes(' disabled'), State === 'Disabled');
      assert.ok(!example.includes('readonly'));
      const message = { Default: 'helperMessage', Error: 'errorMessage', Success: 'successMessage' }[Feedback];
      assert.ok(example.includes(`${message}={"Separe os e-mails por vírgula."}`));
    }
});

test('input chips reads only the labels of the nested chips and skips empty or missing ones', () => {
  const removable = evaluate(
    chipsSource,
    { ...chipsDefaults, State: 'Filled' },
    {},
    { 'Chip 1': chip('design', false), 'Chip 2': chip('  ') },
  );
  assertJsx(removable.example);
  assert.ok(removable.example.includes('chips={["design"]}'));
  assert.ok(!removable.example.includes('Removable') && !removable.example.includes('readonly'));

  const missing = evaluate(chipsSource, { ...chipsDefaults, State: 'Filled', Message: '' });
  assertJsx(missing.example);
  assert.equal(missing.example, '<UaiInputChips label={"Convidados"} placeholder={"nome@empresa.com"} />');
  assert.deepEqual(Array.from(missing.imports), ['import { UaiInputChips } from "blip-ds-react/dist/components"']);
  assert.equal(missing.id, 'uai-input-chips');
  assert.equal(missing.metadata.nestable, true);
});

test('input chips names the field by aria-label without a label and rejects a field without any name', () => {
  const { example } = evaluate(chipsSource, { ...chipsDefaults, Label: ' ' }, {}, chipInstances);
  assertJsx(example);
  assert.ok(example.includes('aria-label={"nome@empresa.com"}'));
  assert.ok(!example.includes(' label='));
  assert.throws(
    () => evaluate(chipsSource, { ...chipsDefaults, Label: ' ', Placeholder: '' }, {}, chipInstances),
    /accessible name/,
  );
});

test('input chips preserves special characters in label, chips and message', () => {
  const Label = 'Tags "A&B" <novas> {teste}';
  const { example } = evaluate(
    chipsSource,
    { ...chipsDefaults, Label, State: 'Filled', Feedback: 'Error', Message: 'Revise "A&B".' },
    {},
    { 'Chip 1': chip('<a&b>'), 'Chip 2': chip('{x}') },
  );
  assertJsx(example);
  assert.ok(example.includes(`label={${JSON.stringify(Label)}}`));
  assert.ok(example.includes(`chips={${JSON.stringify(['<a&b>', '{x}'])}}`));
  assert.ok(example.includes(`errorMessage={${JSON.stringify('Revise "A&B".')}}`));
});

const editableDefaults = {
  Value: 'Projeto Alfa',
  Label: 'Nome do projeto',
  'Helper message': 'Use até 40 caracteres.',
  'Error message': 'Informe um nome.',
  'Success message': 'Nome salvo.',
  Mode: 'View',
  Size: 'Standard',
  Feedback: 'Default',
};

test('input editable covers every mode, size and feedback with valid React', () => {
  for (const Mode of ['View', 'Edit'])
    for (const Size of ['Short', 'Standard', 'Tall'])
      for (const Feedback of ['Default', 'Error', 'Success']) {
        const { example } = evaluate(editableSource, { ...editableDefaults, Mode, Size, Feedback });
        assertJsx(example);
        assert.ok(example.startsWith('<UaiInputEditable'));
        assert.ok(example.includes('label={"Nome do projeto"}'));
        assert.ok(example.includes('value={"Projeto Alfa"}'));
        assert.equal(example.includes(' size="short"'), Size === 'Short');
        assert.equal(example.includes(' size="tall"'), Size === 'Tall');
        assert.ok(!example.includes('size="standard"') && !example.includes('size="medium"'));
        assert.equal(example.includes(' danger'), Feedback === 'Error');
        assert.equal(example.includes(' success '), Feedback === 'Success');
        const message = { Default: 'helperMessage', Error: 'errorMessage', Success: 'successMessage' }[Feedback];
        const text = { Default: 'Use até 40 caracteres.', Error: 'Informe um nome.', Success: 'Nome salvo.' }[Feedback];
        assert.ok(example.includes(`${message}={${JSON.stringify(text)}}`));
        assert.equal((example.match(/Message=/g) || []).length, 1);
        assert.ok(!/mode|edit/i.test(example.replace('UaiInputEditable', '')));
      }
});

test('input editable omits an empty value and message and keeps imports and metadata', () => {
  const empty = evaluate(editableSource, { ...editableDefaults, Value: ' ', 'Helper message': '' });
  assertJsx(empty.example);
  assert.equal(empty.example, '<UaiInputEditable label={"Nome do projeto"} />');
  assert.deepEqual(Array.from(empty.imports), ['import { UaiInputEditable } from "blip-ds-react/dist/components"']);
  assert.equal(empty.id, 'uai-input-editable');
  assert.equal(empty.metadata.nestable, true);

  const error = evaluate(editableSource, { ...editableDefaults, Feedback: 'Error', 'Error message': '  ' });
  assertJsx(error.example);
  assert.equal(error.example, '<UaiInputEditable label={"Nome do projeto"} value={"Projeto Alfa"} danger />');
});

test('input editable rejects a field without label and an unmapped mode', () => {
  assert.throws(() => evaluate(editableSource, { ...editableDefaults, Label: ' ' }), /accessible name/);
  assert.throws(() => evaluate(editableSource, { ...editableDefaults, Mode: 'Hover' }), /Unmapped Mode/);
});

test('input editable preserves special characters in value, label and message', () => {
  const Label = 'Título "A&B" <novo> {teste}';
  const Value = '<Projeto> & "Beta" {1}';
  const { example } = evaluate(editableSource, {
    ...editableDefaults,
    Label,
    Value,
    Feedback: 'Success',
    'Success message': 'Salvo "A&B".',
  });
  assertJsx(example);
  assert.ok(example.includes(`label={${JSON.stringify(Label)}}`));
  assert.ok(example.includes(`value={${JSON.stringify(Value)}}`));
  assert.ok(example.includes(`successMessage={${JSON.stringify('Salvo "A&B".')}}`));
});

const avatarSource = readFileSync(new URL('./uai-avatar.figma.ts', import.meta.url), 'utf8');
const avatarDefaults = { Initials: 'CJ', Size: 'standard', Type: 'Fallback' };
const avatarSizes = ['micro', 'extra-small', 'small', 'standard', 'large', 'extra-large'];

test('avatar covers every size and type with valid React', () => {
  for (const Size of avatarSizes)
    for (const Type of ['Image', 'Fallback']) {
      const { example } = evaluate(avatarSource, { ...avatarDefaults, Size, Type });
      assertJsx(example);
      assert.ok(example.startsWith('<UaiAvatar'));
      assert.ok(example.includes('name={"C J"}'));
      assert.equal(example.includes(` size="${Size}"`), Size !== 'standard');
      assert.ok(!example.includes('size="standard"'));
      assert.equal(/ thumbnail=\{"https:\/\/[^"]+"\}/.test(example), Type === 'Image');
      assert.equal(example.includes(' color="surface"'), Type === 'Fallback');
      assert.ok(!/initials=|src=|label=/.test(example));
    }
});

test('avatar keeps imports and metadata and builds the exact fallback example', () => {
  const result = evaluate(avatarSource, avatarDefaults);
  assert.equal(result.example, '<UaiAvatar name={"C J"} color="surface" />');
  assert.deepEqual(Array.from(result.imports), ['import { UaiAvatar } from "blip-ds-react/dist/components"']);
  assert.equal(result.id, 'uai-avatar');
  assert.equal(result.metadata.nestable, true);
});

test('avatar turns at most two initials into name words and omits an empty name', () => {
  const spaced = evaluate(avatarSource, { ...avatarDefaults, Initials: ' a  b c ', Size: 'micro' });
  assertJsx(spaced.example);
  assert.equal(spaced.example, '<UaiAvatar name={"a b"} size="micro" color="surface" />');

  const single = evaluate(avatarSource, { ...avatarDefaults, Initials: 'M' });
  assert.equal(single.example, '<UaiAvatar name={"M"} color="surface" />');

  const empty = evaluate(avatarSource, { ...avatarDefaults, Initials: '  ', Type: 'Image' });
  assertJsx(empty.example);
  assert.ok(!empty.example.includes('name='));
  assert.ok(empty.example.includes(' thumbnail={"https://'));

  const quoted = evaluate(avatarSource, { ...avatarDefaults, Initials: '"{' });
  assertJsx(quoted.example);
  assert.ok(quoted.example.includes(`name={${JSON.stringify('" {')}}`));
});

test('avatar rejects unmapped size and type', () => {
  assert.throws(() => evaluate(avatarSource, { ...avatarDefaults, Size: 'huge' }), /Unmapped Size/);
  assert.throws(() => evaluate(avatarSource, { ...avatarDefaults, Type: 'Icon' }), /Unmapped Type/);
});

const selectionControls = [
  {
    source: () => checkboxSource,
    tag: 'UaiCheckbox',
    id: 'uai-checkbox',
    selections: { Unchecked: '', Checked: ' checked', Indeterminate: ' indeterminate' },
  },
  { source: () => radioSource, tag: 'UaiRadio', id: 'uai-radio', selections: { Unselected: '', Selected: ' checked' } },
  {
    source: () => switchSource,
    tag: 'UaiSwitch',
    id: 'uai-switch',
    selections: { Unchecked: '', Checked: ' checked' },
  },
];

for (const control of selectionControls) {
  test(`${control.id} maps Selection, State, Size and Label from the UAI Core node`, () => {
    for (const [Selection, flag] of Object.entries(control.selections))
      for (const State of ['Default', 'Hover', 'Focus', 'Disabled'])
        for (const Size of ['short', 'standard', 'tall']) {
          const { example } = evaluate(control.source(), {
            Selection,
            State,
            Size,
            'Show label': true,
            Label: 'Aceito os termos',
          });
          assertJsx(example);
          assert.ok(example.startsWith(`<${control.tag} label={"Aceito os termos"}`));
          assert.equal(example.includes(' checked'), flag === ' checked');
          assert.equal(example.includes(' indeterminate'), flag === ' indeterminate');
          assert.equal(example.includes(' disabled'), State === 'Disabled');
          assert.equal(example.includes(' size='), Size !== 'standard');
        }

    const hidden = evaluate(control.source(), {
      Selection: Object.keys(control.selections)[0],
      State: 'Default',
      Size: 'standard',
      'Show label': false,
      Label: 'x',
    });
    assert.ok(hidden.example.includes('aria-label='));
    assert.ok(!hidden.example.includes('label={'));
    assert.equal(hidden.id, control.id);
    assert.deepEqual(Array.from(hidden.imports), [`import { ${control.tag} } from "blip-ds-react/dist/components"`]);
  });

  test(`${control.id} rejects the legacy Variant contract`, () => {
    assert.throws(
      () => evaluate(control.source(), { Variant: 'Checked', State: 'Default', Size: 'standard' }),
      /Unmapped Selection/,
    );
  });
}

const iconButtonSource = readFileSync(new URL('./uai-icon-button.figma.ts', import.meta.url), 'utf8');
const iconBoxSource = readFileSync(new URL('./uai-icon-box.figma.ts', import.meta.url), 'utf8');
const sectionTitleSource = readFileSync(new URL('./uai-section-title.figma.ts', import.meta.url), 'utf8');
const progressBarSource = readFileSync(new URL('./uai-progress-bar.figma.ts', import.meta.url), 'utf8');
const cardSource = readFileSync(new URL('./uai-card.figma.ts', import.meta.url), 'utf8');
const gridSource = readFileSync(new URL('./uai-grid.figma.ts', import.meta.url), 'utf8');
const filterBarSource = readFileSync(new URL('./uai-filter-bar.figma.ts', import.meta.url), 'utf8');
const sparklineSource = readFileSync(new URL('./uai-sparkline.figma.ts', import.meta.url), 'utf8');
const barChartSource = readFileSync(new URL('./uai-bar-chart.figma.ts', import.meta.url), 'utf8');
const lineChartSource = readFileSync(new URL('./uai-line-chart.figma.ts', import.meta.url), 'utf8');

test('icon button covers every variant, size, color and state with valid React', () => {
  for (const Variant of ['Solid', 'Outline', 'Ghost'])
    for (const Size of ['Compact', 'Short', 'Medium', 'Large'])
      for (const Color of ['Primary', 'Content', 'Positive', 'Negative'])
        for (const State of ['Default', 'Hover', 'Pressed', 'Active']) {
          const result = evaluate(iconButtonSource, { Variant, Size, Color, State });
          assertJsx(result.example);
          assert.equal(result.id, 'uai-icon-button');
          assert.equal(result.example.includes('variant="ghost"'), Variant === 'Ghost');
          assert.equal(result.example.includes('aria-label='), true);
        }
});

test('icon box, section title and progress bar produce valid React and metadata', () => {
  for (const Size of ['sm', 'md', 'lg']) {
    const box = evaluate(iconBoxSource, { Size });
    assertJsx(box.example);
    assert.equal(box.id, 'uai-icon-box');
    assert.equal(box.metadata.nestable, true);
  }

  const section = evaluate(sectionTitleSource, {
    'Edit title': 'Geração de demanda',
    'Edit description': 'Entenda o comportamento.',
    'Show description?': true,
  });
  assertJsx(section.example);
  assert.equal(section.id, 'uai-section-title');
  assert.ok(section.example.includes('heading={"Geração de demanda"}'));

  const progress = evaluate(progressBarSource);
  assertJsx(progress.example);
  assert.equal(progress.id, 'uai-progress-bar');
});

test('card, grid and filter bar templates cover slots and modes with valid React', () => {
  for (const Size of ['sm', 'md'])
    for (const showFooter of [true, false])
      for (const showImage of [true, false]) {
        const card = evaluate(
          cardSource,
          { Size, 'Show Footer?': showFooter, 'Show Imagem?': showImage },
          {},
          {
            _PaperHeader: {
              type: 'INSTANCE',
              getBoolean: (k) =>
                ({ 'Show Title?': true, 'Show Description?': Size === 'md', 'Show UaiIconBox?': true })[k],
              getString: (k) => ({ 'Edit title': 'Receita', 'Edit description': 'Mensal' })[k],
            },
          },
        );
        assertJsx(card.example);
        assert.equal(card.id, 'uai-card');
        assert.equal(card.example.includes('slot="footer"'), showFooter);
        assert.equal(card.example.includes('slot="icon"'), true);
      }

  for (const Type of ['Default', 'Draggable']) {
    const grid = evaluate(gridSource, { Type });
    assertJsx(grid.example);
    assert.equal(grid.id, 'uai-grid');
    assert.equal(grid.example.includes('type="draggable"'), Type === 'Draggable');
  }

  const filterBar = evaluate(filterBarSource);
  assertJsx(filterBar.example);
  assert.equal(filterBar.id, 'uai-filter-bar');
});

test('sparkline, bar chart and line chart templates map variants and produce valid React', () => {
  for (const [Variant, expected] of [
    ['Neutral', 'neutral'],
    ['Green', 'positive'],
    ['Red', 'negative'],
  ]) {
    const spark = evaluate(sparklineSource, { Variant });
    assertJsx(spark.example);
    assert.equal(spark.id, 'uai-sparkline');
    assert.equal(spark.example.includes(`variant="${expected}"`), expected !== 'neutral');
  }

  const bar = evaluate(barChartSource);
  assertJsx(bar.example);
  assert.equal(bar.id, 'uai-bar-chart');

  for (const state of ['default', 'hover']) {
    const line = evaluate(lineChartSource, { state });
    assertJsx(line.example);
    assert.equal(line.id, 'uai-line-chart');
  }
});

const selectChipsSource = readFileSync(new URL('./uai-select-chips.figma.ts', import.meta.url), 'utf8');

test('select chips covers feedback, states and messages with valid React', () => {
  for (const feedback of ['default', 'error', 'success'])
    for (const state of ['empty', 'filled', 'open', 'disabled']) {
      const result = evaluate(selectChipsSource, {
        feedback,
        state,
        label: 'Canais',
        placeholder: 'Selecione',
        helperMessage: 'Ajuda',
        errorMessage: 'Erro',
        successMessage: 'Ok',
      });
      assertJsx(result.example);
      assert.equal(result.id, 'uai-select-chips');
      assert.equal(result.example.includes(' danger'), feedback === 'error');
      assert.equal(result.example.includes(' success'), feedback === 'success');
      assert.equal(result.example.includes(' disabled'), state === 'disabled');
      assert.equal(result.example.includes('chips={['), state !== 'empty');
    }
});

const actionBarSource = readFileSync(new URL('./uai-action-bar.figma.ts', import.meta.url), 'utf8');
const avatarGroupSource = readFileSync(new URL('./uai-avatar-group.figma.ts', import.meta.url), 'utf8');
const badgeSource = readFileSync(new URL('./uai-badge.figma.ts', import.meta.url), 'utf8');
const dividerSource = readFileSync(new URL('./uai-divider.figma.ts', import.meta.url), 'utf8');
const textareaChatSource = readFileSync(new URL('./uai-textarea-chat.figma.ts', import.meta.url), 'utf8');
const toastSource = readFileSync(new URL('./uai-toast.figma.ts', import.meta.url), 'utf8');

test('action bar covers position and status/action toggles with valid React', () => {
  for (const position of ['floating', 'docked']) {
    const result = evaluate(actionBarSource, {
      position,
      showCancel: true,
      showRequirement: true,
      requirementText: 'Requisitos necessários',
      showUpdated: true,
      updatedText: 'Última atualização 12/05/2025',
      showSaving: true,
      savingText: 'Salvando rascunho',
      showSecondaryAction: false,
    });
    assertJsx(result.example);
    assert.equal(result.id, 'uai-action-bar');
    assert.equal(result.example.includes('position="docked"'), position === 'docked');
    assert.ok(result.example.includes('requirementText={"Requisitos necessários"}'));
    assert.ok(result.example.includes('updatedText={"Última atualização 12/05/2025"}'));
    assert.ok(result.example.includes(' saving'));
    assert.ok(result.example.includes('savingText={"Salvando rascunho"}'));
    assert.ok(result.example.includes('showSecondaryAction={false}'));
  }

  const minimal = evaluate(actionBarSource, {
    position: 'floating',
    showCancel: false,
    showRequirement: false,
    requirementText: '',
    showUpdated: false,
    updatedText: '',
    showSaving: false,
    savingText: 'Salvando alterações',
    showSecondaryAction: true,
  });
  assertJsx(minimal.example);
  assert.equal(minimal.example, '<UaiActionBar showCancel={false} />');
});

test('avatar group covers every size with valid React', () => {
  for (const size of ['micro', 'extra-small', 'small', 'standard', 'large', 'extra-large']) {
    const result = evaluate(avatarGroupSource, { size });
    assertJsx(result.example);
    assert.equal(result.id, 'uai-avatar-group');
    assert.equal(result.example.includes(`size="${size}"`), size !== 'standard');
    assert.ok(result.example.includes('users={['));
  }
});

test('badge covers number, status, icon, shapes, colors and animation with valid React', () => {
  for (const color of ['danger', 'warning', 'success', 'neutral'])
    for (const shape of ['circle', 'square', 'triangle', 'triangle-reverse', 'polygon']) {
      const status = evaluate(badgeSource, { color, type: 'status', shape, animation: true, number: '', showIcon: false });
      assertJsx(status.example);
      assert.equal(status.id, 'uai-badge');
      assert.equal(status.example.includes(`color="${color}"`), color !== 'neutral');
      assert.equal(status.example.includes(`shape="${shape}"`), shape !== 'circle');
      assert.ok(status.example.includes(' animation'));

      const icon = evaluate(
        badgeSource,
        { color, type: 'icon', shape, animation: false, number: '', showIcon: true },
        { icon: swap('check', 'outline') },
      );
      assertJsx(icon.example);
      assert.ok(icon.example.includes('icon="check"'));
    }

  const numeric = evaluate(badgeSource, {
    color: 'danger',
    type: 'number',
    shape: 'square',
    animation: false,
    number: '42',
    showIcon: false,
  });
  assertJsx(numeric.example);
  assert.equal(numeric.example, '<UaiBadge color="danger" number={42} />');

  assert.throws(
    () =>
      evaluate(
        badgeSource,
        { color: 'neutral', type: 'icon', shape: 'circle', animation: false, number: '', showIcon: true },
        { icon: { type: 'INSTANCE', hasCodeConnect: () => false } },
      ),
    /Connect the glyph/,
  );
});

const spinnerSource = readFileSync(new URL('./uai-spinner.figma.ts', import.meta.url), 'utf8');

test('spinner covers every size and shape and omits the defaults', () => {
  for (const size of ['standard', 'small', 'extra-small'])
    for (const shape of ['lines', 'ring']) {
      const result = evaluate(spinnerSource, { size, shape });
      assertJsx(result.example);
      assert.equal(result.id, 'uai-spinner');
      assert.equal(result.example.includes(` size="${size}"`), size !== 'standard');
      assert.equal(result.example.includes(' shape="ring"'), shape === 'ring');
    }
});

test('divider covers every orientation and styleType with valid React', () => {
  for (const orientation of ['horizontal', 'vertical'])
    for (const styleType of ['solid', 'dashed', 'dotted']) {
      const result = evaluate(dividerSource, { orientation, styleType });
      assertJsx(result.example);
      assert.equal(result.id, 'uai-divider');
      assert.equal(result.example.includes('orientation="vertical"'), orientation === 'vertical');
      assert.equal(result.example.includes(`styleType="${styleType}"`), styleType !== 'solid');
    }
});

test('textarea chat covers feedback, states and toggles with valid React', () => {
  for (const feedback of ['default', 'error'])
    for (const state of ['default', 'hover', 'focus', 'filled', 'disabled']) {
      const result = evaluate(textareaChatSource, {
        feedback,
        state,
        showLabel: true,
        label: 'Prompt',
        value: 'Resuma o atendimento',
        showMessage: true,
        message: feedback === 'error' ? 'Campo obrigatório' : 'Chat Privado',
        showSend: state !== 'disabled',
      });
      assertJsx(result.example);
      assert.equal(result.id, 'uai-textarea-chat');
      assert.ok(result.example.includes('label={"Prompt"}'));
      assert.equal(result.example.includes('value={"Resuma o atendimento"}'), state === 'filled');
      assert.equal(result.example.includes(' danger'), feedback === 'error');
      assert.equal(result.example.includes('errorMessage={"Campo obrigatório"}'), feedback === 'error');
      assert.equal(result.example.includes('helperMessage={"Chat Privado"}'), feedback === 'default');
      assert.equal(result.example.includes(' disabled'), state === 'disabled');
      assert.equal(result.example.includes('showSend={false}'), state === 'disabled');
    }
});

const uploadSource = readFileSync(new URL('./uai-upload.figma.ts', import.meta.url), 'utf8');

test('upload covers every layout, state and toggle with valid React', () => {
  for (const listLayout of ['list', 'image'])
    for (const disabled of ['false', 'true'])
      for (const toggle of [false, true]) {
        const result = evaluate(uploadSource, { listLayout, disabled, multiple: toggle, showListPreview: toggle });
        assertJsx(result.example);
        assert.equal(result.id, 'uai-upload');
        assert.equal(result.example.includes(' listLayout="image"'), listLayout === 'image');
        assert.equal(result.example.includes(' disabled'), disabled === 'true');
        assert.equal(result.example.includes(' multiple'), toggle);
        assert.equal(result.example.includes(' showListPreview={false}'), !toggle);
      }
});

test('toast covers every variant and optional controls with valid React', () => {
  for (const variant of ['system', 'info', 'success', 'warning', 'error']) {
    const result = evaluate(toastSource, {
      variant,
      showHeading: true,
      heading: 'Alterações salvas',
      message: 'As configurações foram aplicadas.',
      showAction: true,
      actionLabel: 'Desfazer',
      closable: false,
      showProgress: true,
    });
    assertJsx(result.example);
    assert.equal(result.id, 'uai-toast');
    assert.ok(result.example.includes(' open'));
    assert.equal(result.example.includes(`variant="${variant}"`), variant !== 'system');
    assert.ok(result.example.includes('heading={"Alterações salvas"}'));
    assert.ok(result.example.includes('message={"As configurações foram aplicadas."}'));
    assert.ok(result.example.includes('actionLabel={"Desfazer"}'));
    assert.ok(result.example.includes('closable={false}'));
    assert.ok(result.example.includes('duration={5000}'));
  }
});

const accordionSource = readFileSync(new URL('./uai-accordion.figma.ts', import.meta.url), 'utf8');
const bannerSource = readFileSync(new URL('./uai-banner.figma.ts', import.meta.url), 'utf8');
const breadcrumbSource = readFileSync(new URL('./uai-breadcrumb.figma.ts', import.meta.url), 'utf8');
const chipTagSource = readFileSync(new URL('./uai-chip-tag.figma.ts', import.meta.url), 'utf8');
const emptyStateSource = readFileSync(new URL('./uai-empty-state.figma.ts', import.meta.url), 'utf8');
const listItemSource = readFileSync(new URL('./uai-list-item.figma.ts', import.meta.url), 'utf8');
const pageHeaderSource = readFileSync(new URL('./uai-page-header.figma.ts', import.meta.url), 'utf8');
const paginationSource = readFileSync(new URL('./uai-pagination.figma.ts', import.meta.url), 'utf8');
const skeletonSource = readFileSync(new URL('./uai-skeleton.figma.ts', import.meta.url), 'utf8');
const tabGroupSource = readFileSync(new URL('./uai-tab-group.figma.ts', import.meta.url), 'utf8');
const tableSource = readFileSync(new URL('./uai-table.figma.ts', import.meta.url), 'utf8');
const selectSource = readFileSync(new URL('./uai-select.figma.ts', import.meta.url), 'utf8');
const autocompleteSource = readFileSync(new URL('./uai-autocomplete.figma.ts', import.meta.url), 'utf8');
const datepickerSource = readFileSync(new URL('./uai-datepicker.figma.ts', import.meta.url), 'utf8');

test('accordion, banner, breadcrumb and chip tag produce valid React', () => {
  for (const leading of ['none', 'icon', 'avatar']) {
    const acc = evaluate(
      accordionSource,
      {
        size: 'short',
        open: 'true',
        leading,
        divisor: false,
        accordionTitle: 'Detalhes',
        bodySlotText: 'Conteúdo',
      },
      { icon: swap('settings', 'outline') },
    );
    assertJsx(acc.example);
    assert.equal(acc.id, 'uai-accordion');
    assert.ok(acc.example.includes('startOpen'));
    assert.ok(acc.example.includes('divisor={false}'));
    assert.equal(acc.example.includes('icon="settings"'), leading === 'icon');
  }

  for (const variant of ['system', 'info', 'success', 'warning', 'error']) {
    const ban = evaluate(bannerSource, {
      variant,
      context: 'inside',
      buttonClose: true,
      showHeading: true,
      heading: 'Atenção',
      message: 'Aviso importante.',
      showLink: true,
      link: 'Ver detalhes',
    });
    assertJsx(ban.example);
    assert.equal(ban.id, 'uai-banner');
    assert.ok(ban.example.includes('context="inside"'));
    assert.ok(ban.example.includes('buttonClose="true"'));
  }

  for (const hierarchy of ['1-level', '2-levels', '3-levels', 'collapsed', 'full', 'empty']) {
    const bc = evaluate(breadcrumbSource, { hierarchy, editing: 'available' });
    assertJsx(bc.example);
    assert.equal(bc.id, 'uai-breadcrumb');
    assert.ok(bc.example.includes(' editable'));
  }

  for (const color of ['system', 'info', 'success', 'warning', 'danger', 'disabled'])
    for (const variant of ['filled', 'outline'])
      for (const size of ['sm', 'md']) {
        const chip = evaluate(chipTagSource, { color, variant, size, showIcon: true, label: 'Ativo' });
        assertJsx(chip.example);
        assert.equal(chip.id, 'uai-chip-tag');
      }
});

test('empty state, list item, page header and pagination produce valid React', () => {
  for (const variant of ['page', 'inline'])
    for (const tone of ['neutral', 'error']) {
      const es = evaluate(
        emptyStateSource,
        {
          variant,
          tone,
          heading: 'Sem resultados',
          showDescription: true,
          description: 'Tente outro filtro.',
          showActions: true,
        },
        { icon: swap('search', 'outline') },
      );
      assertJsx(es.example);
      assert.equal(es.id, 'uai-empty-state');
      assert.ok(es.example.includes('slot="actions"'));
    }

  const item = evaluate(
    listItemSource,
    {
      typeList: 'checkbox',
      clickable: 'true',
      size: 'tall',
      state: 'active',
      checked: 'true',
      borderRadius: 'true',
      text: 'Canal WhatsApp',
      showSecondaryText: true,
      secondaryText: 'Conectado',
      avatar: true,
      icon: true,
      chips: true,
    },
    { leadingIcon: swap('bot', 'outline') },
  );
  assertJsx(item.example);
  assert.equal(item.id, 'uai-list-item');
  assert.ok(item.example.includes('typeList="checkbox"'));
  assert.ok(item.example.includes('icon="bot"'));

  for (const composition of ['title', 'breadcrumb']) {
    const ph = evaluate(pageHeaderSource, { composition, title: 'Canais', showActions: true });
    assertJsx(ph.example);
    assert.equal(ph.id, 'uai-page-header');
  }

  for (const [state, page, pages] of [
    ['first', 1, 11],
    ['middle', 5, 11],
    ['last', 11, 11],
    ['single', 1, 1],
  ])
    for (const toggle of [false, true]) {
      const pag = evaluate(paginationSource, { state, showPageSize: String(toggle), pageCounter: toggle });
      assertJsx(pag.example);
      assert.equal(pag.id, 'uai-pagination');
      assert.equal(pag.example.includes(` page={${page}}`), page !== 1);
      assert.ok(pag.example.includes(` pages={${pages}}`));
      assert.equal(pag.example.includes(' pageSize={10}'), toggle);
      assert.equal(pag.example.includes(' pageCounter'), toggle);
    }
});

const dropdownSource = readFileSync(new URL('./uai-dropdown.figma.ts', import.meta.url), 'utf8');

test('dropdown covers every position, always names the panel and renders the body slot', () => {
  for (const position of ['bottom-left', 'bottom-right', 'top-left', 'top-right'])
    for (const open of ['false', 'true'])
      for (const toggle of [false, true]) {
        const result = evaluate(
          dropdownSource,
          { position, open, showHeader: toggle, showFooter: toggle },
          {},
          {},
          { Content: '<UaiList />' },
        );
        assertJsx(result.example);
        assert.equal(result.id, 'uai-dropdown');
        assert.ok(result.example.includes(` position="${position}"`));
        assert.equal(result.example.includes(' open'), open === 'true');
        assert.equal(result.example.includes('slot="header"'), toggle);
        assert.equal(result.example.includes(' label='), !toggle);
        assert.equal(result.example.includes('slot="footer"'), toggle);
        assert.ok(result.example.includes('<UaiList />'));
      }
});

test('skeleton, tab group, table, select, autocomplete and datepicker produce valid React', () => {
  for (const shape of ['square', 'circle']) {
    const sk = evaluate(skeletonSource, { shape });
    assertJsx(sk.example);
    assert.equal(sk.id, 'uai-skeleton');
  }

  const tabs = evaluate(tabGroupSource);
  assertJsx(tabs.example);
  assert.equal(tabs.id, 'uai-tab-group');

  const tbl = evaluate(tableSource, {}, {}, {}, { Header: '<UaiTableRow />', Body: '<UaiTableRow clickable />' });
  assertJsx(tbl.example);
  assert.equal(tbl.id, 'uai-table');
  assert.match(tbl.example, /<UaiTableHeader>\s*<UaiTableRow \/>\s*<\/UaiTableHeader>/);
  assert.match(tbl.example, /<UaiTableBody>\s*<UaiTableRow clickable \/>\s*<\/UaiTableBody>/);

  for (const feedback of ['default', 'error', 'success']) {
    const sel = evaluate(selectSource, {
      feedback,
      state: 'filled',
      showMessage: true,
      helperMessage: 'Ajuda',
      errorMessage: 'Erro',
      successMessage: 'Ok',
    });
    assertJsx(sel.example);
    assert.equal(sel.id, 'uai-select');

    const ac = evaluate(autocompleteSource, {
      feedback,
      selection: 'multiple',
      state: 'loading',
      label: 'Usuários',
      selectionTitle: 'Selecionados',
      helperMessage: 'Ajuda',
      errorMessage: 'Erro',
      successMessage: 'Ok',
    });
    assertJsx(ac.example);
    assert.equal(ac.id, 'uai-autocomplete');
    assert.ok(ac.example.includes('selectionType="multiple"'));

    const dp = evaluate(datepickerSource, {
      feedback,
      state: 'selected',
      label: 'Período',
      helperMessage: 'Selecione início e fim',
      errorMessage: 'Período inválido',
    });
    assertJsx(dp.example);
    assert.equal(dp.id, 'uai-datepicker');
    assert.ok(dp.example.includes('typeOfDate="period"'));
  }
});

const paperSource = readFileSync(new URL('./uai-paper.figma.ts', import.meta.url), 'utf8');
const modalSource = readFileSync(new URL('./uai-modal.figma.ts', import.meta.url), 'utf8');
const radioGroupSource = readFileSync(new URL('./uai-radio-group.figma.ts', import.meta.url), 'utf8');
const tableThSource = readFileSync(new URL('./uai-table-th.figma.ts', import.meta.url), 'utf8');
const tableCellSource = readFileSync(new URL('./uai-table-cell.figma.ts', import.meta.url), 'utf8');
const tableRowSource = readFileSync(new URL('./uai-table-row.figma.ts', import.meta.url), 'utf8');
const navbarSource = readFileSync(new URL('./uai-navbar.figma.ts', import.meta.url), 'utf8');
const navbarContentSource = readFileSync(new URL('./uai-navbar-content.figma.ts', import.meta.url), 'utf8');

test('paper covers every surface, elevation and border around its slot', () => {
  for (const bgColor of ['surface-0', 'surface-1', 'surface-2', 'surface-3', 'surface-4'])
    for (const elevation of ['none', 'static', 'primary', 'secondary'])
      for (const border of ['false', 'true']) {
        const result = evaluate(paperSource, { bgColor, elevation, border }, {}, {}, { Content: '<UaiTypo />' });
        assertJsx(result.example);
        assert.equal(result.id, 'uai-paper');
        assert.equal(result.example.includes(' bgColor='), bgColor !== 'surface-1');
        assert.equal(result.example.includes(' elevation='), elevation !== 'static');
        assert.equal(result.example.includes(' border'), border === 'true');
        assert.ok(result.example.includes('<UaiTypo />'));
      }
});

test('modal keeps an accessible name with and without the header', () => {
  for (const size of ['fixed', 'dynamic'])
    for (const showHeader of [false, true])
      for (const toggle of [false, true]) {
        const result = evaluate(
          modalSource,
          { size, heading: 'Editar "canal"', showHeader, closeButton: toggle, showFooter: toggle },
          {},
          {},
          { Content: '<UaiInput />' },
        );
        assertJsx(result.example);
        assert.equal(result.id, 'uai-modal');
        assert.ok(result.example.includes(`${showHeader ? 'heading' : 'label'}={"Editar \\"canal\\""}`));
        assert.equal(result.example.includes(' closeButton={false}'), !showHeader || !toggle);
        assert.equal(result.example.includes('<UaiModalAction slot="footer">'), toggle);
        assert.ok(result.example.includes('<UaiInput />'));
      }
});

test('radio group covers every value and state', () => {
  for (const [Value, value] of [
    ['None', ''],
    ['Card', 'card'],
    ['Invoice', 'invoice'],
    ['Pix', 'pix'],
  ])
    for (const State of ['Default', 'Disabled']) {
      const result = evaluate(radioGroupSource, { 'Group label': 'Pagamento', Value, State });
      const [opening] = result.example.split('\n');
      assertJsx(result.example);
      assert.equal(result.id, 'uai-radio-group');
      assert.ok(opening.includes('aria-label={"Pagamento"}'));
      assert.equal(opening.includes(` value="${value}"`), value !== '');
      assert.equal(opening.includes(' disabled'), State === 'Disabled');
    }
});

test('table header, cell and row map their variants and content', () => {
  for (const sortable of ['false', 'true'])
    for (const sortDirection of ['none', 'ascending', 'descending'])
      for (const justifyContent of ['left', 'center', 'right']) {
        const th = evaluate(tableThSource, { sortable, sortDirection, justifyContent, title: 'Nome' });
        assertJsx(th.example);
        assert.equal(th.id, 'uai-table-th');
        assert.ok(th.example.endsWith('>Nome</UaiTableTh>'));
        assert.equal(th.example.includes('sortDirection='), sortable === 'true' && sortDirection !== 'none');
        assert.equal(th.example.includes(' justifyContent='), justifyContent !== 'left');
      }

  assert.equal(
    evaluate(tableCellSource, { justifyContent: 'left', 'cell-text': 'Ativo' }).example,
    '<UaiTableCell>Ativo</UaiTableCell>',
  );
  const cell = evaluate(tableCellSource, { justifyContent: 'right' }, {}, {}, { Content: '<UaiCheckbox />' });
  assertJsx(cell.example);
  assert.equal(cell.example, '<UaiTableCell justifyContent="right"><UaiCheckbox /></UaiTableCell>');

  for (const variant of ['row', 'bar'])
    for (const clickable of ['false', 'true']) {
      const row = evaluate(tableRowSource, { variant, clickable }, {}, {}, { Content: '<UaiTableCell />' });
      assertJsx(row.example);
      assert.equal(row.id, 'uai-table-row');
      assert.equal(row.example.includes(' variant="bar"'), variant === 'bar');
      assert.equal(row.example.includes(' clickable'), clickable === 'true');
      assert.ok(row.example.includes('<UaiTableCell />'));
    }
});

test('navbar always writes the horizontal orientation and renders its slots', () => {
  for (const justifyContent of ['space-between', 'flex-start', 'center', 'flex-end', 'space-around', 'space-evenly']) {
    const nav = evaluate(
      navbarSource,
      { orientation: 'horizontal', justifyContent },
      {},
      {},
      { Slot: '<UaiNavbarContent />' },
    );
    assertJsx(nav.example);
    assert.equal(nav.id, 'uai-navbar');
    assert.ok(nav.example.includes(' orientation="horizontal"'));
    assert.equal(nav.example.includes(' justifyContent='), justifyContent !== 'space-between');
    assert.ok(nav.example.includes('<UaiNavbarContent />'));
  }

  const content = evaluate(navbarContentSource, {}, {}, {}, { Slot: '<UaiAvatar />' });
  assertJsx(content.example);
  assert.equal(content.id, 'uai-navbar-content');
  assert.ok(content.example.includes('<UaiAvatar />'));
});

test('slider covers every type and state with valid React', () => {
  for (const type of ['fill', 'range', 'no-linear'])
    for (const state of ['default', 'hover', 'focus', 'disabled']) {
      const sl = evaluate(sliderSource, {
        type,
        state,
        markers: true,
        label: true,
        showTooltip: true,
        showHeader: true,
        headerLabel: 'Temperatura',
        valueText: type === 'range' ? '20 – 80' : '50',
      });
      assertJsx(sl.example);
      assert.equal(sl.id, 'uai-slider');
      assert.equal(sl.example.includes('disabled'), state === 'disabled');
      assert.equal(sl.example.includes('value={[20, 80]}'), type === 'range');
      assert.equal(sl.example.includes(`type={"${type}"}`), type !== 'fill');
      assert.ok(sl.example.includes('showHeader'));
      assert.ok(sl.example.includes('headerLabel={"Temperatura"}'));
    }
});

test('illustration covers every Figma type and name with valid React', () => {
  const cases = [
    ['default', 'air-ballon', 'air-ballon'],
    ['empty-states', 'image-not-found', 'image-not-found'],
    ['empty-states', 'broken-image', 'broken-image'],
    ['screens', 'dashboard', 'dashboard'],
    ['spots', 'air-ballon', 'air-ballon'],
    ['brand', 'blip-academy', 'blip-academy-blue-black'],
  ];
  for (const [type, name, expectedName] of cases) {
    const ill = evaluate(illustrationSource, { type, name });
    assertJsx(ill.example);
    assert.equal(ill.id, 'uai-illustration');
    assert.equal(ill.example.includes(`type="${type}"`), type !== 'default');
    assert.ok(ill.example.includes(`name="${expectedName}"`));
  }
});

test('image covers every Figma state with valid React', () => {
  for (const state of ['default', 'loading', 'empty', 'error']) {
    const img = evaluate(imageSource, { state });
    assertJsx(img.example);
    assert.equal(img.id, 'uai-image');
    assert.equal(img.example.includes('src='), state !== 'empty');
  }
});
