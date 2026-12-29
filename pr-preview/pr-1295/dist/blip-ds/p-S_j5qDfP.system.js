var __spreadArray=this&&this.__spreadArray||function(r,e,n){if(n||arguments.length===2)for(var t=0,a=e.length,i;t<a;t++){if(i||!(t in e)){if(!i)i=Array.prototype.slice.call(e,0,t);i[t]=e[t]}}return r.concat(i||Array.prototype.slice.call(e))};System.register(["./p-DuRf6Kv_.system.js"],(function(r){"use strict";var e,n;return{setters:[function(r){e=r.h;n=r.t}],execute:function(){r({a:c,h:h,s:_,w:b});
/**
             * A node of the tree: one treeitem that owns its row and, with children, its group (role="group" with the slot), so
             * the children belong to the expandable node. The treeitem takes the focus (roving tabindex, set by syncTabStops) and
             * carries aria-expanded (with children), aria-current="page" (selected only), aria-disabled and aria-busy.
             *
             * The row: icon (or the loading spinner), text and secondary text, the header-content slot and the chevron (⌄/⌃ with
             * children, › for a subpanel). With href it is a native link, out of the tab order (the treeitem has the focus).
             */var t=r("N",(function(r,n){var t;var a=r.text+(r.secondaryText?": ".concat(r.secondaryText):"");var i;var u=r.disable||r.loading;
// The text is regular, and medium on the selected row (owner), on both levels.
var o=r.selected||Boolean(r.highlighted);var d=r.href&&!u?"a":"div";var l=d==="a"?{href:r.href,target:r.target,tabindex:"-1"}:{};
// One chevron that turns when the node opens (the CSS rotates it); › for a subpanel.
var v=r.hasChildren?"arrow-down":r.hasSubpanel?"arrow-right":null;var s=e(d,Object.assign({},l,{ref:r.headerRef,part:"header",class:(t={header:true},t["header--".concat(r.level)]=true,t["header--open"]=r.isOpen,t["header--selected"]=o,t["header--loading"]=r.loading,t["header--disable"]=r.disable,t["header--icon-only"]=r.iconOnly,t),"data-test":r.dataTest,onClick:r.onActivate,
// A click on a link must not leave the focus on it (the treeitem keeps it, so the arrows go on working).
onMouseDown:function(r){var e;if(d!=="a")return;r.preventDefault();(e=r.currentTarget.closest(".node"))===null||e===void 0?void 0:e.focus()}}),r.loading?e("uai-spinner",{class:"header__spinner",shape:"ring",color:"current",size:"extra-small",decorative:true}):r.icon&&e("uai-icon",{class:"header__icon",size:"medium",name:r.icon,theme:"outline","aria-hidden":"true"}),!r.iconOnly&&e("span",{class:"header__text",id:"text"},e("uai-typo",{class:"header__title",variant:"body-base",bold:o?"medium":"regular",tag:"span",margin:false,"no-wrap":true},r.text),r.secondaryText&&e("uai-typo",{class:"header__subtitle",variant:"body-sm",tag:"span",margin:false,"no-wrap":true},r.secondaryText)),!r.iconOnly&&r.hasHeaderContent&&e("span",{class:"header__content",id:"content"},e("slot",{name:"header-content"})),!r.iconOnly&&v&&e("uai-icon",{class:{header__chevron:true,"header__chevron--subpanel":!r.hasChildren},size:"small",name:v,"aria-hidden":"true"}));return e("div",{class:{node:true,"node--icon-only":r.iconOnly},role:"treeitem","aria-label":r.iconOnly?a:undefined,"aria-labelledby":r.iconOnly?undefined:"text","aria-describedby":!r.iconOnly&&r.hasHeaderContent?"content":undefined,"aria-expanded":r.hasChildren?String(r.isOpen):undefined,"aria-current":r.selected?"page":undefined,"aria-disabled":u?"true":undefined,"aria-busy":r.loading?"true":undefined,onKeyDown:r.onKeyDown,onFocus:function(e){r.onFocus();
// Only the icon: the keyboard shows the text too (the tooltip opens on its own trigger's focus, not on the treeitem's).
if(r.iconOnly&&e.currentTarget.matches(":focus-visible"))void(i===null||i===void 0?void 0:i.visible())},onBlur:function(){var e;(e=r.onBlur)===null||e===void 0?void 0:e.call(r);if(r.iconOnly)void(i===null||i===void 0?void 0:i.invisible())}},r.iconOnly?e("uai-tooltip",{class:"header-tooltip",position:"right-center","tooltip-text":r.text,ref:function(r){return i=r}},s):s,n)}));
/**
             * The nodes of a uai-nav-tree hierarchy: the root nodes and their items, at any depth, under their registered names. The
             * compiler only rewrites literal selectors (see scopeTags); this one is built here, so an app that scopes the tags
             * (`<prefix>-uai-nav-tree`) still finds the nodes, and the roving tabindex and the arrows work.
             */var a=function(){return"".concat(n("uai-nav-tree"),", ").concat(n("uai-nav-tree-item"))};
/** The element of a node that is the treeitem: it takes the focus (one tab stop per tree, roving tabindex). */var i=function(r){var e,n;return(n=(e=r===null||r===void 0?void 0:r.shadowRoot)===null||e===void 0?void 0:e.querySelector(".node"))!==null&&n!==void 0?n:null};
/** The tree a node belongs to: its uai-nav-tree-group, or its outermost uai-nav-tree when there is no group. */function u(r){var e=r.closest(n("uai-nav-tree-group"));if(e)return e;var t=r;var a=o(t);while(a){t=a;a=o(t)}return t}
/** The node that holds this one (its parent in the tree), if any. */function o(r){var e,n;return(n=(e=r.parentElement)===null||e===void 0?void 0:e.closest(a()))!==null&&n!==void 0?n:null}
/** A node is shown when every node above it is open. */function d(r){var e=o(r);while(e){if(!e.isOpen)return false;e=o(e)}return true}
/** Every node of the tree, the root included when there is no group. */function l(r){var e=a();var n=Array.from(r.querySelectorAll(e));return r.matches(e)?__spreadArray([r],n,true):n}
/** The nodes the keyboard reaches, in reading order: the shown ones that are not disabled. */function v(r){return l(u(r)).filter((function(r){return d(r)&&!r.disable}))}
/** The first child the keyboard reaches (shown and not disabled), if any. */function s(r){var e;return(e=v(r).find((function(e){return o(e)===r})))!==null&&e!==void 0?e:null}
/**
             * The one tab stop of a tree (roving tabindex): the selected node when it is reachable, else the node that had the
             * focus last, else the first reachable node. Every other treeitem gets tabindex -1.
             */function c(r,e){var n;var t=u(r);var a=l(t);var o=v(r);var d=a.find((function(r){var e;return((e=i(r))===null||e===void 0?void 0:e.getAttribute("tabindex"))==="0"}));var s=e&&o.includes(e)&&e||o.find((function(r){return r.selected}))||d&&o.includes(d)&&d||o[0];for(var c=0,f=a;c<f.length;c++){var h=f[c];(n=i(h))===null||n===void 0?void 0:n.setAttribute("tabindex",h===s?"0":"-1")}}
/** Moves the focus (and the tab stop) to a node; never to a disabled or hidden one. */function f(r){var e;if(!r||!v(r).includes(r))return;c(r,r);(e=i(r))===null||e===void 0?void 0:e.focus()}
/**
             * WAI-ARIA tree keys: ↑/↓ move between the reachable nodes, Home/End go to the first and the last, → opens a closed
             * parent (not while it loads) or enters its first reachable child, ← closes an open parent or goes up to its parent.
             * Returns true when the key was handled. Enter and Space (activation) stay with the node.
             */function h(r,e,n,t,a){var i=v(e);var u=i.indexOf(e);switch(r.key){case"ArrowDown":f(i[u+1]);return true;case"ArrowUp":f(i[u-1]);return true;case"Home":f(i[0]);return true;case"End":f(i[i.length-1]);return true;case"ArrowRight":if(!n)return false;if(!e.isOpen){
// Loading: the node does not open by the keyboard either (it is aria-disabled while it loads).
if(!t)a(true)}else f(s(e));return true;case"ArrowLeft":if(n&&e.isOpen&&!t){a(false);return true}f(o(e));return true;default:return false}}
/** The person asked for less motion: the opening does not animate (and nothing waits for it). */var p=r("p",(function(){var r;return typeof window!=="undefined"&&Boolean((r=window.matchMedia)===null||r===void 0?void 0:r.call(window,"(prefers-reduced-motion: reduce)").matches)}));var w=new WeakSet;
/**
             * syncTabStops once per tree in a microtask: every node asks after its render, and the tree is walked once (not once
             * per node, which costs O(n²) on the first render).
             */function _(r){var e=u(r);if(w.has(e))return;w.add(e);queueMicrotask((function(){w.delete(e);c(r)}))}
/** Watches a node's own children: items and the header-content slot that come or go after it loaded. */function b(r,e){if(typeof MutationObserver==="undefined")return undefined;var n=new MutationObserver(e);
// The node's own children (items and the header-content) coming and going.
n.observe(r,{childList:true});return n}}}}));