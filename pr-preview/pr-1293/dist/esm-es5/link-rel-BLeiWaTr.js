/**
 * The rel of a native link the uai-* components render (uai-button, uai-chip-tag with href): with a target that opens another
 * browsing context (`_blank`, in any case), `noopener` is added to what the author passed, once.
 */
function linkRel(n,e){var l=(n!==null&&n!==void 0?n:"").trim().toLowerCase()==="_blank";var o=(e!==null&&e!==void 0?e:"").split(/\s+/).filter(Boolean);if(l&&!o.some((function(n){return n.toLowerCase()==="noopener"})))o.push("noopener");return o.length?o.join(" "):undefined}export{linkRel as l};