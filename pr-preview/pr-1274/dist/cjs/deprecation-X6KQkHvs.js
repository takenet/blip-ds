'use strict';

const warnings = new Set();
/**
 * Emite um aviso no console uma única vez por página, em qualquer ambiente.
 * Use para avisos de configuração; para depreciações, use `warnDeprecated` e `warnLegacyValue`.
 */
const warnOnce = (tag, key, message) => {
    const id = `${tag}:${key}`;
    if (warnings.has(id))
        return;
    warnings.add(id);
    console.warn(`[${tag}] ${message}`);
};
/**
 * Avisa uma única vez por página que um valor legado com equivalente atual está deprecated.
 * `replacement` diz o que usar no lugar, por exemplo `variant="solid" color="negative"`.
 * Emite também no build de produção.
 */
const warnDeprecatedValue = (tag, prop, value, replacement) => {
    warnOnce(tag, `value:${prop}:${String(value)}`, `${prop} "${String(value)}" is deprecated. Use ${replacement}.`);
};

exports.warnDeprecatedValue = warnDeprecatedValue;
exports.warnOnce = warnOnce;
