'use strict';

const lookupElementById = (el, id) => {
    const root = typeof el.getRootNode === 'function' ? el.getRootNode() : null;
    if (root && 'getElementById' in root && typeof root.getElementById === 'function') {
        const found = root.getElementById(id);
        if (found)
            return found;
    }
    return typeof document !== 'undefined' ? document.getElementById(id) : null;
};
/**
 * Resolves the text content of light-DOM elements referenced by `aria-labelledby` so shadow-DOM
 * controls can forward an accessible `aria-label` across the shadow boundary.
 */
const resolveLabelledbyText = (el, ids) => {
    if (!ids)
        return '';
    return ids
        .split(/\s+/)
        .map((id) => { var _a, _b; return ((_b = (_a = lookupElementById(el, id)) === null || _a === void 0 ? void 0 : _a.textContent) === null || _b === void 0 ? void 0 : _b.trim()) || ''; })
        .filter(Boolean)
        .join(' ');
};
/**
 * Observes light-DOM elements referenced by `aria-labelledby` for text/subtree mutations and
 * invokes `onChange` whenever the resolved label may have changed. Returns a cleanup callback.
 */
const observeLabelledbyTargets = (el, ids, onChange) => {
    if (!ids || typeof MutationObserver === 'undefined')
        return () => undefined;
    const targets = ids
        .split(/\s+/)
        .map((id) => lookupElementById(el, id))
        .filter((node) => Boolean(node));
    if (targets.length === 0)
        return () => undefined;
    const observer = new MutationObserver(() => onChange());
    targets.forEach((target) => observer.observe(target, { characterData: true, childList: true, subtree: true }));
    return () => observer.disconnect();
};

exports.observeLabelledbyTargets = observeLabelledbyTargets;
exports.resolveLabelledbyText = resolveLabelledbyText;
