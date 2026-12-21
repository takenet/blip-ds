const test = require('node:test');
const assert = require('node:assert/strict');
const { checkSource } = require('../check_uai_element_fields.cjs');

const component = (body) => `
@Component({ tag: 'uai-demo', shadow: true })
export class UaiDemo {
${body}
  render() { return <div></div>; }
}`;

test('reports plain fields named after an HTMLElement property', () => {
  const { errors } = checkSource(
    component(`
  private readonly id = 'demo';
  private popover = true;
  protected title?: string;
`),
    'uai-demo.tsx',
    {},
  );
  assert.equal(errors.length, 3);
  assert.match(errors[0], /uai-demo\.tsx:5 field "id" of <uai-demo>/);
  assert.match(errors.join('\n'), /field "popover"/);
  assert.match(errors.join('\n'), /field "title"/);
});

test('accepts decorated members, static fields and other names', () => {
  const { errors } = checkSource(
    component(`
  @Element() el!: HTMLElement;
  @Prop({ attribute: 'aria-label' }) ariaLabel: string = null;
  @State() hidden = false;
  static id = 0;
  private readonly fieldId = 'demo';
  private role() { return 'button'; }
`),
    'uai-demo.tsx',
    {},
  );
  assert.deepEqual(errors, []);
});

test('ignores classes that are not components', () => {
  const { errors } = checkSource('export class Helper { private id = 1; }', 'helper.tsx', {});
  assert.deepEqual(errors, []);
});

test('lets a known exception through and reports it as used', () => {
  const result = checkSource(component(`  private popover = true;`), 'uai-demo.tsx', {
    'uai-demo': { popover: 'Pending fix.' },
  });
  assert.deepEqual(result, { errors: [], used: ['uai-demo:popover'] });
});
