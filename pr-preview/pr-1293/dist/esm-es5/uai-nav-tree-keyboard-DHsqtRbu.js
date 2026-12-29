var __spreadArray=this&&this.__spreadArray||function(e,r,n){if(n||arguments.length===2)for(var a=0,t=r.length,o;a<t;a++){if(o||!(a in r)){if(!o)o=Array.prototype.slice.call(r,0,a);o[a]=r[a]}}return e.concat(o||Array.prototype.slice.call(r))};import{h,t as transformTag}from"./index-DUwG7Zwx.js";
/**
 * A node of the tree: one treeitem that owns its row and, with children, its group (role="group" with the slot), so
 * the children belong to the expandable node. The treeitem takes the focus (roving tabindex, set by syncTabStops) and
 * carries aria-expanded (with children), aria-current="page" (selected only), aria-disabled and aria-busy.
 *
 * The row: icon (or the loading spinner), text and secondary text, the header-content slot and the chevron (⌄/⌃ with
 * children, › for a subpanel). With href it is a native link, out of the tab order (the treeitem has the focus).
 */var NavTreeNode=function(e,r){var n;var a=e.text+(e.secondaryText?": ".concat(e.secondaryText):"");var t;var o=e.disable||e.loading;
// The text is regular, and medium on the selected row (owner), on both levels.
var i=e.selected||Boolean(e.highlighted);var u=e.href&&!o?"a":"div";var d=u==="a"?{href:e.href,target:e.target,tabindex:"-1"}:{};
// One chevron that turns when the node opens (the CSS rotates it); › for a subpanel.
var s=e.hasChildren?"arrow-down":e.hasSubpanel?"arrow-right":null;var l=h(u,Object.assign({},d,{ref:e.headerRef,part:"header",class:(n={header:true},n["header--".concat(e.level)]=true,n["header--open"]=e.isOpen,n["header--selected"]=i,n["header--loading"]=e.loading,n["header--disable"]=e.disable,n["header--icon-only"]=e.iconOnly,n),"data-test":e.dataTest,onClick:e.onActivate,
// A click on a link must not leave the focus on it (the treeitem keeps it, so the arrows go on working).
onMouseDown:function(e){var r;if(u!=="a")return;e.preventDefault();(r=e.currentTarget.closest(".node"))===null||r===void 0?void 0:r.focus()}}),e.loading?h("uai-spinner",{class:"header__spinner",shape:"ring",color:"current",size:"extra-small",decorative:true}):e.icon&&h("uai-icon",{class:"header__icon",size:"medium",name:e.icon,theme:"outline","aria-hidden":"true"}),!e.iconOnly&&h("span",{class:"header__text",id:"text"},h("uai-typo",{class:"header__title",variant:"body-base",bold:i?"medium":"regular",tag:"span",margin:false,"no-wrap":true},e.text),e.secondaryText&&h("uai-typo",{class:"header__subtitle",variant:"body-sm",tag:"span",margin:false,"no-wrap":true},e.secondaryText)),!e.iconOnly&&e.hasHeaderContent&&h("span",{class:"header__content",id:"content"},h("slot",{name:"header-content"})),!e.iconOnly&&s&&h("uai-icon",{class:{header__chevron:true,"header__chevron--subpanel":!e.hasChildren},size:"small",name:s,"aria-hidden":"true"}));return h("div",{class:{node:true,"node--icon-only":e.iconOnly},role:"treeitem","aria-label":e.iconOnly?a:undefined,"aria-labelledby":e.iconOnly?undefined:"text","aria-describedby":!e.iconOnly&&e.hasHeaderContent?"content":undefined,"aria-expanded":e.hasChildren?String(e.isOpen):undefined,"aria-current":e.selected?"page":undefined,"aria-disabled":o?"true":undefined,"aria-busy":e.loading?"true":undefined,onKeyDown:e.onKeyDown,onFocus:function(r){e.onFocus();
// Only the icon: the keyboard shows the text too (the tooltip opens on its own trigger's focus, not on the treeitem's).
if(e.iconOnly&&r.currentTarget.matches(":focus-visible"))void(t===null||t===void 0?void 0:t.visible())},onBlur:function(){var r;(r=e.onBlur)===null||r===void 0?void 0:r.call(e);if(e.iconOnly)void(t===null||t===void 0?void 0:t.invisible())}},e.iconOnly?h("uai-tooltip",{class:"header-tooltip",position:"right-center","tooltip-text":e.text,ref:function(e){return t=e}},l):l,r)};
/**
 * The nodes of a uai-nav-tree hierarchy: the root nodes and their items, at any depth, under their registered names. The
 * compiler only rewrites literal selectors (see scopeTags); this one is built here, so an app that scopes the tags
 * (`<prefix>-uai-nav-tree`) still finds the nodes, and the roving tabindex and the arrows work.
 */var nodeSelector=function(){return"".concat(transformTag("uai-nav-tree"),", ").concat(transformTag("uai-nav-tree-item"))};
/** The element of a node that is the treeitem: it takes the focus (one tab stop per tree, roving tabindex). */var itemOf=function(e){var r,n;return(n=(r=e===null||e===void 0?void 0:e.shadowRoot)===null||r===void 0?void 0:r.querySelector(".node"))!==null&&n!==void 0?n:null};
/** The tree a node belongs to: its uai-nav-tree-group, or its outermost uai-nav-tree when there is no group. */function treeRootOf(e){var r=e.closest(transformTag("uai-nav-tree-group"));if(r)return r;var n=e;var a=parentNodeOf(n);while(a){n=a;a=parentNodeOf(n)}return n}
/** The node that holds this one (its parent in the tree), if any. */function parentNodeOf(e){var r,n;return(n=(r=e.parentElement)===null||r===void 0?void 0:r.closest(nodeSelector()))!==null&&n!==void 0?n:null}
/** A node is shown when every node above it is open. */function isShown(e){var r=parentNodeOf(e);while(r){if(!r.isOpen)return false;r=parentNodeOf(r)}return true}
/** Every node of the tree, the root included when there is no group. */function nodesOf(e){var r=nodeSelector();var n=Array.from(e.querySelectorAll(r));return e.matches(r)?__spreadArray([e],n,true):n}
/** The nodes the keyboard reaches, in reading order: the shown ones that are not disabled. */function visibleNodes(e){return nodesOf(treeRootOf(e)).filter((function(e){return isShown(e)&&!e.disable}))}
/** The first child the keyboard reaches (shown and not disabled), if any. */function firstChildOf(e){var r;return(r=visibleNodes(e).find((function(r){return parentNodeOf(r)===e})))!==null&&r!==void 0?r:null}
/**
 * The one tab stop of a tree (roving tabindex): the selected node when it is reachable, else the node that had the
 * focus last, else the first reachable node. Every other treeitem gets tabindex -1.
 */function syncTabStops(e,r){var n;var a=treeRootOf(e);var t=nodesOf(a);var o=visibleNodes(e);var i=t.find((function(e){var r;return((r=itemOf(e))===null||r===void 0?void 0:r.getAttribute("tabindex"))==="0"}));var u=r&&o.includes(r)&&r||o.find((function(e){return e.selected}))||i&&o.includes(i)&&i||o[0];for(var d=0,s=t;d<s.length;d++){var l=s[d];(n=itemOf(l))===null||n===void 0?void 0:n.setAttribute("tabindex",l===u?"0":"-1")}}
/** Moves the focus (and the tab stop) to a node; never to a disabled or hidden one. */function focusNode(e){var r;if(!e||!visibleNodes(e).includes(e))return;syncTabStops(e,e);(r=itemOf(e))===null||r===void 0?void 0:r.focus()}
/**
 * WAI-ARIA tree keys: ↑/↓ move between the reachable nodes, Home/End go to the first and the last, → opens a closed
 * parent (not while it loads) or enters its first reachable child, ← closes an open parent or goes up to its parent.
 * Returns true when the key was handled. Enter and Space (activation) stay with the node.
 */function handleTreeKey(e,r,n,a,t){var o=visibleNodes(r);var i=o.indexOf(r);switch(e.key){case"ArrowDown":focusNode(o[i+1]);return true;case"ArrowUp":focusNode(o[i-1]);return true;case"Home":focusNode(o[0]);return true;case"End":focusNode(o[o.length-1]);return true;case"ArrowRight":if(!n)return false;if(!r.isOpen){
// Loading: the node does not open by the keyboard either (it is aria-disabled while it loads).
if(!a)t(true)}else focusNode(firstChildOf(r));return true;case"ArrowLeft":if(n&&r.isOpen&&!a){t(false);return true}focusNode(parentNodeOf(r));return true;default:return false}}
/** The person asked for less motion: the opening does not animate (and nothing waits for it). */var prefersReducedMotion=function(){var e;return typeof window!=="undefined"&&Boolean((e=window.matchMedia)===null||e===void 0?void 0:e.call(window,"(prefers-reduced-motion: reduce)").matches)};var scheduled=new WeakSet;
/**
 * syncTabStops once per tree in a microtask: every node asks after its render, and the tree is walked once (not once
 * per node, which costs O(n²) on the first render).
 */function scheduleTabStops(e){var r=treeRootOf(e);if(scheduled.has(r))return;scheduled.add(r);queueMicrotask((function(){scheduled.delete(r);syncTabStops(e)}))}
/** Watches a node's own children: items and the header-content slot that come or go after it loaded. */function watchChildren(e,r){if(typeof MutationObserver==="undefined")return undefined;var n=new MutationObserver(r);
// The node's own children (items and the header-content) coming and going.
n.observe(e,{childList:true});return n}export{NavTreeNode as N,syncTabStops as a,handleTreeKey as h,prefersReducedMotion as p,scheduleTabStops as s,watchChildren as w};