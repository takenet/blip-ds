var warnings=new Set;
/**
 * Emite um aviso no console uma única vez por página, em qualquer ambiente.
 * Use para avisos de configuração; para depreciações, use `warnDeprecated` e `warnLegacyValue`.
 */var warnOnce=function(e,a,n){var r="".concat(e,":").concat(a);if(warnings.has(r))return;warnings.add(r);
// This helper is the single place where UAI components write warnings.
// eslint-disable-next-line no-console
console.warn("[".concat(e,"] ").concat(n))};
/**
 * Avisa uma única vez por página que uma prop legada está deprecated.
 * `hint` diz o que fazer no lugar; sem ele, o aviso diz que a prop não tem efeito.
 * Emite em qualquer ambiente: quem consome o pacote recebe sempre o build de produção.
 */var warnDeprecated=function(e,a,n){warnOnce(e,"deprecated:".concat(a),'"'.concat(a,'" is deprecated. ').concat(n||"It has no effect."))};
/**
 * Avisa uma única vez por página que um valor legado ou desconhecido caiu no padrão.
 * Emite em qualquer ambiente: quem consome o pacote recebe sempre o build de produção.
 */var warnLegacyValue=function(e,a,n,r){warnOnce(e,"value:".concat(a,":").concat(String(n)),"Unsupported ".concat(a,' "').concat(String(n),'". Using "').concat(r,'".'))};
/**
 * Avisa uma única vez por página que um valor legado com equivalente atual está deprecated.
 * `replacement` diz o que usar no lugar, por exemplo `variant="solid" color="negative"`.
 * Emite também no build de produção.
 */var warnDeprecatedValue=function(e,a,n,r){warnOnce(e,"value:".concat(a,":").concat(String(n)),"".concat(a,' "').concat(String(n),'" is deprecated. Use ').concat(r,"."))};export{warnDeprecated as a,warnOnce as b,warnDeprecatedValue as c,warnLegacyValue as w};