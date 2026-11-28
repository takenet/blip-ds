System.register([],(function(r){"use strict";return{execute:function(){
// DOM helpers shared by uai-accordion-group, uai-accordion, uai-accordion-header and uai-accordion-body.
// Ownership is resolved by the closest accordion ancestor, so nested accordions never leak into the outer one.
var n="uai-accordion";var u="uai-accordion-group";var a=r("H","uai-accordion-header");var o=r("B","uai-accordion-body");var t=0;
/** Keeps an existing id and gives one to elements without it, so header and body can reference each other. */var i=r("e",(function(r,n){if(!r.id)r.id="".concat(n,"-").concat(t++);return r.id}));
/** The group that owns an item: the closest group with no other accordion between them. */var e=r("g",(function(r){var a;var o=(a=r.parentElement)===null||a===void 0?void 0:a.closest("".concat(n,", ").concat(u));return o&&o.tagName.toLowerCase()===u?o:null}));
/** The accordion that owns a header or body: the closest uai-accordion ancestor. */var c=r("a",(function(r){var u;return((u=r.parentElement)===null||u===void 0?void 0:u.closest(n))||null}));
/** Items of a group in document order, without the items of nested groups or nested accordions. */var v=r("i",(function(r){return Array.from(r.querySelectorAll(n)).filter((function(n){return e(n)===r}))}));
/** Headers or bodies of an accordion, without the ones of nested accordions. */var f=r("p",(function(r,n){return Array.from(r.querySelectorAll(n)).filter((function(n){return c(n)===r}))}));
/** startOpen of an element that may not be hydrated yet: the property when known, else the attribute. */var l=r("s",(function(r){if(typeof r.startOpen==="boolean")return r.startOpen;var n=r.getAttribute("start-open");return n!==null&&n!=="false"}))}}}));