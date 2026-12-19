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
    // This helper is the single place where UAI components write warnings.
    // eslint-disable-next-line no-console
    console.warn(`[${tag}] ${message}`);
};

exports.warnOnce = warnOnce;
