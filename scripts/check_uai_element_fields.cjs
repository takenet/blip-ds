const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

// Fields that may still use a native name while a fix is open elsewhere. Each entry needs the reason; remove it as
// soon as the fix is merged, because the check then reports the entry as stale.
const KNOWN = {};

let nativeNames;

// Every property of HTMLElement and its ancestors (Element, Node, ARIA, event handlers), read from TypeScript's DOM lib.
function htmlElementProperties() {
  if (nativeNames) return nativeNames;
  const file = 'probe.ts';
  const text = 'declare const probe: HTMLElement;';
  const host = ts.createCompilerHost({});
  const { fileExists, readFile, getSourceFile } = host;
  host.fileExists = (name) => name === file || fileExists(name);
  host.readFile = (name) => (name === file ? text : readFile(name));
  host.getSourceFile = (name, ...rest) =>
    name === file ? ts.createSourceFile(file, text, ts.ScriptTarget.Latest) : getSourceFile(name, ...rest);
  const program = ts.createProgram([file], { lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'], noEmit: true }, host);
  const checker = program.getTypeChecker();
  const probe = program.getSourceFile(file).statements[0].declarationList.declarations[0];
  nativeNames = new Set(
    checker.getPropertiesOfType(checker.getTypeAtLocation(probe)).map((symbol) => symbol.getName()),
  );
  return nativeNames;
}

function componentTag(node) {
  for (const decorator of ts.getDecorators(node) || []) {
    const expression = decorator.expression;
    if (
      !ts.isCallExpression(expression) ||
      !ts.isIdentifier(expression.expression) ||
      expression.expression.text !== 'Component'
    )
      continue;
    const options = expression.arguments[0];
    if (!options || !ts.isObjectLiteralExpression(options)) return '?';
    const tag = options.properties.find((item) => ts.isPropertyAssignment(item) && item.name.getText() === 'tag');
    return tag && ts.isStringLiteralLike(tag.initializer) ? tag.initializer.text : '?';
  }
  return null;
}

/**
 * In the custom elements build the component class is the element itself, so a plain class field named after an
 * element property (`id`, `popover`, `title`…) is assigned on the element in its constructor. The browser then refuses
 * `document.createElement` and the element never upgrades. Decorated members (@Prop, @State…) are accessors and are fine.
 */
function checkSource(content, filename, known = KNOWN) {
  const names = htmlElementProperties();
  const source = ts.createSourceFile(filename, content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const errors = [];
  const used = [];
  const visit = (node) => {
    const tag = ts.isClassDeclaration(node) ? componentTag(node) : null;
    if (tag) {
      for (const member of node.members) {
        if (!ts.isPropertyDeclaration(member) || !ts.isIdentifier(member.name)) continue;
        if ((ts.getDecorators(member) || []).length) continue;
        if ((ts.getModifiers(member) || []).some((modifier) => modifier.kind === ts.SyntaxKind.StaticKeyword)) continue;
        const name = member.name.text;
        if (!names.has(name)) continue;
        if (known[tag] && known[tag][name]) {
          used.push(`${tag}:${name}`);
          continue;
        }
        const line = source.getLineAndCharacterOfPosition(member.getStart()).line + 1;
        errors.push(`${filename}:${line} field "${name}" of <${tag}> is a native HTMLElement property; rename it`);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return { errors, used };
}

function listSources(root) {
  const dir = path.join(root, 'src', 'components');
  return fs
    .readdirSync(dir)
    .filter((name) => name.startsWith('uai-'))
    .flatMap((name) =>
      fs
        .readdirSync(path.join(dir, name))
        .filter((file) => file.endsWith('.tsx'))
        .map((file) => path.join(dir, name, file)),
    );
}

function run(root = process.cwd(), known = KNOWN) {
  const results = listSources(root).map((file) =>
    checkSource(fs.readFileSync(file, 'utf8'), path.relative(root, file), known),
  );
  const errors = results.flatMap((result) => result.errors);
  const used = new Set(results.flatMap((result) => result.used));
  for (const [tag, fields] of Object.entries(known)) {
    for (const name of Object.keys(fields)) {
      if (!used.has(`${tag}:${name}`))
        errors.push(`stale exception: <${tag}> no longer has a field "${name}"; remove it from KNOWN`);
    }
  }
  return errors;
}

if (require.main === module) {
  const errors = run();
  if (errors.length) {
    console.error(
      `UAI element fields check failed (${errors.length}):\n${errors.map((item) => `- ${item}`).join('\n')}`,
    );
    process.exit(1);
  }
  console.log('UAI element fields check passed.');
}

module.exports = { checkSource, run, htmlElementProperties };
