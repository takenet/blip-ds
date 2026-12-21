const warnings = new Set<string>();

/**
 * Emite um aviso no console uma única vez por página, em qualquer ambiente.
 * Use para avisos de configuração; para depreciações, use `warnDeprecated` e `warnLegacyValue`.
 */
export const warnOnce = (tag: string, key: string, message: string): void => {
  const id = `${tag}:${key}`;
  if (warnings.has(id)) return;
  warnings.add(id);
  // This helper is the single place where UAI components write warnings.
  // eslint-disable-next-line no-console
  console.warn(`[${tag}] ${message}`);
};

/**
 * Avisa uma única vez por página que uma prop legada está deprecated.
 * `hint` diz o que fazer no lugar; sem ele, o aviso diz que a prop não tem efeito.
 * Emite em qualquer ambiente: quem consome o pacote recebe sempre o build de produção.
 */
export const warnDeprecated = (tag: string, prop: string, hint?: string): void => {
  warnOnce(tag, `deprecated:${prop}`, `"${prop}" is deprecated. ${hint || 'It has no effect.'}`);
};

/**
 * Avisa uma única vez por página que um valor legado ou desconhecido caiu no padrão.
 * Emite em qualquer ambiente: quem consome o pacote recebe sempre o build de produção.
 */
export const warnLegacyValue = (tag: string, prop: string, value: unknown, fallback: string): void => {
  warnOnce(tag, `value:${prop}:${String(value)}`, `Unsupported ${prop} "${String(value)}". Using "${fallback}".`);
};

/**
 * Avisa uma única vez por página que um valor legado com equivalente atual está deprecated.
 * `replacement` diz o que usar no lugar, por exemplo `variant="solid" color="negative"`.
 * Emite também no build de produção.
 */
export const warnDeprecatedValue = (tag: string, prop: string, value: unknown, replacement: string): void => {
  warnOnce(tag, `value:${prop}:${String(value)}`, `${prop} "${String(value)}" is deprecated. Use ${replacement}.`);
};

export const resetDeprecationWarnings = (): void => warnings.clear();
