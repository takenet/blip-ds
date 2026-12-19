System.register([],(function(n){"use strict";return{execute:function(){n("l",e);
/**
             * The rel of a native link the uai-* components render (uai-button, uai-chip-tag with href): with a target that opens another
             * browsing context (`_blank`, in any case), `noopener` is added to what the author passed, once.
             */function e(n,e){var o=(n!==null&&n!==void 0?n:"").trim().toLowerCase()==="_blank";var u=(e!==null&&e!==void 0?e:"").split(/\s+/).filter(Boolean);if(o&&!u.some((function(n){return n.toLowerCase()==="noopener"})))u.push("noopener");return u.length?u.join(" "):undefined}}}}));