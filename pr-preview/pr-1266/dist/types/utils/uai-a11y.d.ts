/**
 * Resolves the text content of light-DOM elements referenced by `aria-labelledby` so shadow-DOM
 * controls can forward an accessible `aria-label` across the shadow boundary.
 */
export declare const resolveLabelledbyText: (el: HTMLElement, ids: string) => string;
/**
 * Observes light-DOM elements referenced by `aria-labelledby` for text/subtree mutations and
 * invokes `onChange` whenever the resolved label may have changed. Returns a cleanup callback.
 */
export declare const observeLabelledbyTargets: (el: HTMLElement, ids: string, onChange: () => void) => (() => void);
