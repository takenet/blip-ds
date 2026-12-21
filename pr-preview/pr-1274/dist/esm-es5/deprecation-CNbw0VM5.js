var warnings=new Set;
/**
 * Emite um aviso no console uma única vez por página, em qualquer ambiente.
 * Use para avisos de configuração; para depreciações, use `warnDeprecated` e `warnLegacyValue`.
 */var warnOnce=function(n,a,e){var r="".concat(n,":").concat(a);if(warnings.has(r))return;warnings.add(r);console.warn("[".concat(n,"] ").concat(e))};
/**
 * Avisa uma única vez por página que um valor legado com equivalente atual está deprecated.
 * `replacement` diz o que usar no lugar, por exemplo `variant="solid" color="negative"`.
 * Emite também no build de produção.
 */var warnDeprecatedValue=function(n,a,e,r){warnOnce(n,"value:".concat(a,":").concat(String(e)),"".concat(a,' "').concat(String(e),'" is deprecated. Use ').concat(r,"."))};export{warnDeprecatedValue as a,warnOnce as w};