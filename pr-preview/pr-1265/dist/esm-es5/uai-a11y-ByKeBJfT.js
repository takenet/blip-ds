var lookupElementById=function(e,n){var r=typeof e.getRootNode==="function"?e.getRootNode():null;if(r&&"getElementById"in r&&typeof r.getElementById==="function"){var t=r.getElementById(n);if(t)return t}return typeof document!=="undefined"?document.getElementById(n):null};
/**
 * Resolves the text content of light-DOM elements referenced by `aria-labelledby` so shadow-DOM
 * controls can forward an accessible `aria-label` across the shadow boundary.
 */var resolveLabelledbyText=function(e,n){if(!n)return"";return n.split(/\s+/).map((function(n){var r,t;return((t=(r=lookupElementById(e,n))===null||r===void 0?void 0:r.textContent)===null||t===void 0?void 0:t.trim())||""})).filter(Boolean).join(" ")};
/**
 * Observes light-DOM elements referenced by `aria-labelledby` for text/subtree mutations and
 * invokes `onChange` whenever the resolved label may have changed. Returns a cleanup callback.
 */var observeLabelledbyTargets=function(e,n,r){if(!n||typeof MutationObserver==="undefined")return function(){return undefined};var t=n.split(/\s+/).map((function(n){return lookupElementById(e,n)})).filter((function(e){return Boolean(e)}));if(t.length===0)return function(){return undefined};var u=new MutationObserver((function(){return r()}));t.forEach((function(e){return u.observe(e,{characterData:true,childList:true,subtree:true})}));return function(){return u.disconnect()}};export{observeLabelledbyTargets as o,resolveLabelledbyText as r};