const lookupElementById = (el: HTMLElement, id: string): Element | null => {
  const root = typeof el.getRootNode === 'function' ? el.getRootNode() : null;
  if (root && 'getElementById' in root && typeof (root as Document | ShadowRoot).getElementById === 'function') {
    const found = (root as Document | ShadowRoot).getElementById(id);
    if (found) return found;
  }
  return typeof document !== 'undefined' ? document.getElementById(id) : null;
};

/**
 * Resolves the text content of light-DOM elements referenced by `aria-labelledby` so shadow-DOM
 * controls can forward an accessible `aria-label` across the shadow boundary.
 */
export const resolveLabelledbyText = (el: HTMLElement, ids: string): string => {
  if (!ids) return '';
  return ids
    .split(/\s+/)
    .map((id) => lookupElementById(el, id)?.textContent?.trim() || '')
    .filter(Boolean)
    .join(' ');
};

/**
 * Observes light-DOM elements referenced by `aria-labelledby` for text/subtree mutations and
 * invokes `onChange` whenever the resolved label may have changed. Returns a cleanup callback.
 */
export const observeLabelledbyTargets = (el: HTMLElement, ids: string, onChange: () => void): (() => void) => {
  if (!ids || typeof MutationObserver === 'undefined') return () => undefined;

  const targets = ids
    .split(/\s+/)
    .map((id) => lookupElementById(el, id))
    .filter((node): node is Element => Boolean(node));

  if (targets.length === 0) return () => undefined;

  const observer = new MutationObserver(() => onChange());
  targets.forEach((target) => observer.observe(target, { characterData: true, childList: true, subtree: true }));

  return () => observer.disconnect();
};
