'use strict';

/**
 * The rel of a native link the uai-* components render (uai-button, uai-chip-tag with href): with a target that opens another
 * browsing context (`_blank`, in any case), `noopener` is added to what the author passed, once.
 */
function linkRel(target, rel) {
    const opensElsewhere = (target !== null && target !== void 0 ? target : '').trim().toLowerCase() === '_blank';
    const parts = (rel !== null && rel !== void 0 ? rel : '').split(/\s+/).filter(Boolean);
    if (opensElsewhere && !parts.some((part) => part.toLowerCase() === 'noopener'))
        parts.push('noopener');
    return parts.length ? parts.join(' ') : undefined;
}

exports.linkRel = linkRel;
