/**
 * The rel of a native link the uai-* components render (uai-button, uai-chip-tag with href): with a target that opens another
 * browsing context (`_blank`, in any case), `noopener` is added to what the author passed, once.
 */
export declare function linkRel(target?: string | null, rel?: string | null): string | undefined;
