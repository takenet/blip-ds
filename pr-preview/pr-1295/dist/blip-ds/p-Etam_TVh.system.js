System.register([],(function(n){"use strict";return{execute:function(){var t=function(n,t){var r=typeof n.getRootNode==="function"?n.getRootNode():null;if(r&&"getElementById"in r&&typeof r.getElementById==="function"){var e=r.getElementById(t);if(e)return e}return typeof document!=="undefined"?document.getElementById(t):null};
/**
             * Resolves the text content of light-DOM elements referenced by `aria-labelledby` so shadow-DOM
             * controls can forward an accessible `aria-label` across the shadow boundary.
             */var r=n("r",(function(n,r){if(!r)return"";return r.split(/\s+/).map((function(r){var e,u;return((u=(e=t(n,r))===null||e===void 0?void 0:e.textContent)===null||u===void 0?void 0:u.trim())||""})).filter(Boolean).join(" ")}));
/**
             * Observes light-DOM elements referenced by `aria-labelledby` for text/subtree mutations and
             * invokes `onChange` whenever the resolved label may have changed. Returns a cleanup callback.
             */var e=n("o",(function(n,r,e){if(!r||typeof MutationObserver==="undefined")return function(){return undefined};var u=r.split(/\s+/).map((function(r){return t(n,r)})).filter((function(n){return Boolean(n)}));if(u.length===0)return function(){return undefined};var i=new MutationObserver((function(){return e()}));u.forEach((function(n){return i.observe(n,{characterData:true,childList:true,subtree:true})}));return function(){return i.disconnect()}}))}}}));