var warnings=new Set;
/**
 * Emite um aviso no console uma única vez por página, em qualquer ambiente.
 * Use para avisos de configuração; para depreciações, use `warnDeprecated` e `warnLegacyValue`.
 */var warnOnce=function(n,a,e){var r="".concat(n,":").concat(a);if(warnings.has(r))return;warnings.add(r);
// This helper is the single place where UAI components write warnings.
// eslint-disable-next-line no-console
console.warn("[".concat(n,"] ").concat(e))};
/**
 * Avisa uma única vez por página que uma prop legada está deprecated.
 * `hint` diz o que fazer no lugar; sem ele, o aviso diz que a prop não tem efeito.
 * Emite em qualquer ambiente: quem consome o pacote recebe sempre o build de produção.
 */var warnDeprecated=function(n,a,e){warnOnce(n,"deprecated:".concat(a),'"'.concat(a,'" is deprecated. ').concat(e||"It has no effect."))};
/**
 * Avisa uma única vez por página que um valor legado ou desconhecido caiu no padrão.
 * Emite em qualquer ambiente: quem consome o pacote recebe sempre o build de produção.
 */var warnLegacyValue=function(n,a,e,r){warnOnce(n,"value:".concat(a,":").concat(String(e)),"Unsupported ".concat(a,' "').concat(String(e),'". Using "').concat(r,'".'))};export{warnDeprecated as a,warnOnce as b,warnLegacyValue as w};