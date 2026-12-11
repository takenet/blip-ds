var __spreadArray=this&&this.__spreadArray||function(e,r,n){if(n||arguments.length===2)for(var t=0,a=r.length,i;t<a;t++){if(i||!(t in r)){if(!i)i=Array.prototype.slice.call(r,0,t);i[t]=r[t]}}return e.concat(i||Array.prototype.slice.call(r))};System.register(["./p-DuRf6Kv_.system.js"],(function(e){"use strict";var r,n;return{setters:[function(e){r=e.h;n=e.t}],execute:function(){e({a:f,h:h,s:b,w:_});
/**
             * A node of the tree: one treeitem that owns its row and, with children, its group (role="group" with the slot), so
             * the children belong to the expandable node. The treeitem takes the focus (roving tabindex, set by syncTabStops) and
             * carries aria-expanded (with children), aria-current="page" (selected only), aria-disabled and aria-busy.
             *
             * The row: icon (or the loading spinner), text and secondary text, the header-content slot and the chevron (⌄/⌃ with
             * children, › for a subpanel). With href it is a native link, out of the tab order (the treeitem has the focus).
             */var t=e("N",(function(e,n){var t;var a=e.text+(e.secondaryText?": ".concat(e.secondaryText):"");var i;var u=e.disable||e.loading;
// The text is regular, and medium on the selected row (owner), on both levels.
var o=e.selected||Boolean(e.highlighted);var d=e.href&&!u?"a":"div";var l=d==="a"?{href:e.href,target:e.target,tabindex:"-1"}:{};
// One chevron that turns when the node opens (the CSS rotates it); › for a subpanel.
var v=e.hasChildren?"arrow-down":e.hasSubpanel?"arrow-right":null;var s=r(d,Object.assign({},l,{ref:e.headerRef,part:"header",class:(t={header:true},t["header--".concat(e.level)]=true,t["header--open"]=e.isOpen,t["header--selected"]=o,t["header--loading"]=e.loading,t["header--disable"]=e.disable,t["header--icon-only"]=e.iconOnly,t),"data-test":e.dataTest,onClick:e.onActivate,
// A click on a link must not leave the focus on it (the treeitem keeps it, so the arrows go on working).
onMouseDown:function(e){var r;if(d!=="a")return;e.preventDefault();(r=e.currentTarget.closest(".node"))===null||r===void 0?void 0:r.focus()}}),e.loading?r("span",{class:"header__spinner","aria-hidden":"true"}):e.icon&&r("uai-icon",{class:"header__icon",size:"medium",name:e.icon,theme:"outline","aria-hidden":"true"}),!e.iconOnly&&r("span",{class:"header__text",id:"text"},r("uai-typo",{class:"header__title",variant:"body-base",bold:o?"medium":"regular",tag:"span",margin:false,"no-wrap":true},e.text),e.secondaryText&&r("uai-typo",{class:"header__subtitle",variant:"body-sm",tag:"span",margin:false,"no-wrap":true},e.secondaryText)),!e.iconOnly&&e.hasHeaderContent&&r("span",{class:"header__content",id:"content"},r("slot",{name:"header-content"})),!e.iconOnly&&v&&r("uai-icon",{class:{header__chevron:true,"header__chevron--subpanel":!e.hasChildren},size:"small",name:v,"aria-hidden":"true"}));return r("div",{class:{node:true,"node--icon-only":e.iconOnly},role:"treeitem","aria-label":e.iconOnly?a:undefined,"aria-labelledby":e.iconOnly?undefined:"text","aria-describedby":!e.iconOnly&&e.hasHeaderContent?"content":undefined,"aria-expanded":e.hasChildren?String(e.isOpen):undefined,"aria-current":e.selected?"page":undefined,"aria-disabled":u?"true":undefined,"aria-busy":e.loading?"true":undefined,onKeyDown:e.onKeyDown,onFocus:function(r){e.onFocus();
// Only the icon: the keyboard shows the text too (the tooltip opens on its own trigger's focus, not on the treeitem's).
if(e.iconOnly&&r.currentTarget.matches(":focus-visible"))void(i===null||i===void 0?void 0:i.visible())},onBlur:function(){var r;(r=e.onBlur)===null||r===void 0?void 0:r.call(e);if(e.iconOnly)void(i===null||i===void 0?void 0:i.invisible())}},e.iconOnly?r("uai-tooltip",{class:"header-tooltip",position:"right-center","tooltip-text":e.text,ref:function(e){return i=e}},s):s,n)}));
/** The nodes of a uai-nav-tree hierarchy: the root nodes and their items, at any depth. */var a="uai-nav-tree, uai-nav-tree-item";
/** The element of a node that is the treeitem: it takes the focus (one tab stop per tree, roving tabindex). */var i=function(e){var r,n;return(n=(r=e===null||e===void 0?void 0:e.shadowRoot)===null||r===void 0?void 0:r.querySelector(".node"))!==null&&n!==void 0?n:null};
/** The tree a node belongs to: its uai-nav-tree-group, or its outermost uai-nav-tree when there is no group. */function u(e){var r=e.closest("".concat(n("uai-nav-tree-group")));if(r)return r;var t=e;var a=o(t);while(a){t=a;a=o(t)}return t}
/** The node that holds this one (its parent in the tree), if any. */function o(e){var r,n;return(n=(r=e.parentElement)===null||r===void 0?void 0:r.closest(a))!==null&&n!==void 0?n:null}
/** A node is shown when every node above it is open. */function d(e){var r=o(e);while(r){if(!r.isOpen)return false;r=o(r)}return true}
/** Every node of the tree, the root included when there is no group. */function l(e){var r=Array.from(e.querySelectorAll(a));return e.matches(a)?__spreadArray([e],r,true):r}
/** The nodes the keyboard reaches, in reading order: the shown ones that are not disabled. */function v(e){return l(u(e)).filter((function(e){return d(e)&&!e.disable}))}
/** The first child the keyboard reaches (shown and not disabled), if any. */function s(e){var r;return(r=v(e).find((function(r){return o(r)===e})))!==null&&r!==void 0?r:null}
/**
             * The one tab stop of a tree (roving tabindex): the selected node when it is reachable, else the node that had the
             * focus last, else the first reachable node. Every other treeitem gets tabindex -1.
             */function f(e,r){var n;var t=u(e);var a=l(t);var o=v(e);var d=a.find((function(e){var r;return((r=i(e))===null||r===void 0?void 0:r.getAttribute("tabindex"))==="0"}));var s=r&&o.includes(r)&&r||o.find((function(e){return e.selected}))||d&&o.includes(d)&&d||o[0];for(var f=0,c=a;f<c.length;f++){var h=c[f];(n=i(h))===null||n===void 0?void 0:n.setAttribute("tabindex",h===s?"0":"-1")}}
/** Moves the focus (and the tab stop) to a node; never to a disabled or hidden one. */function c(e){var r;if(!e||!v(e).includes(e))return;f(e,e);(r=i(e))===null||r===void 0?void 0:r.focus()}
/**
             * WAI-ARIA tree keys: ↑/↓ move between the reachable nodes, Home/End go to the first and the last, → opens a closed
             * parent (not while it loads) or enters its first reachable child, ← closes an open parent or goes up to its parent.
             * Returns true when the key was handled. Enter and Space (activation) stay with the node.
             */function h(e,r,n,t,a){var i=v(r);var u=i.indexOf(r);switch(e.key){case"ArrowDown":c(i[u+1]);return true;case"ArrowUp":c(i[u-1]);return true;case"Home":c(i[0]);return true;case"End":c(i[i.length-1]);return true;case"ArrowRight":if(!n)return false;if(!r.isOpen){
// Loading: the node does not open by the keyboard either (it is aria-disabled while it loads).
if(!t)a(true)}else c(s(r));return true;case"ArrowLeft":if(n&&r.isOpen&&!t){a(false);return true}c(o(r));return true;default:return false}}
/** The person asked for less motion: the opening does not animate (and nothing waits for it). */var p=e("p",(function(){var e;return typeof window!=="undefined"&&Boolean((e=window.matchMedia)===null||e===void 0?void 0:e.call(window,"(prefers-reduced-motion: reduce)").matches)}));var w=new WeakSet;
/**
             * syncTabStops once per tree in a microtask: every node asks after its render, and the tree is walked once (not once
             * per node, which costs O(n²) on the first render).
             */function b(e){var r=u(e);if(w.has(r))return;w.add(r);queueMicrotask((function(){w.delete(r);f(e)}))}
/** Watches a node's own children: items and the header-content slot that come or go after it loaded. */function _(e,r){if(typeof MutationObserver==="undefined")return undefined;var n=new MutationObserver(r);n.observe(e,{childList:true,attributes:true,attributeFilter:["slot"],subtree:false});return n}}}}));