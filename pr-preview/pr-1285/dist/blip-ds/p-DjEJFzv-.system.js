System.register([],(function(e){"use strict";return{execute:function(){var n=new Set;
/**
             * Emite um aviso no console uma única vez por página, em qualquer ambiente.
             * Use para avisos de configuração; para depreciações, use `warnDeprecated` e `warnLegacyValue`.
             */var t=e("b",(function(e,t,r){var i="".concat(e,":").concat(t);if(n.has(i))return;n.add(i);
// This helper is the single place where UAI components write warnings.
// eslint-disable-next-line no-console
console.warn("[".concat(e,"] ").concat(r))}));
/**
             * Avisa uma única vez por página que uma prop legada está deprecated.
             * `hint` diz o que fazer no lugar; sem ele, o aviso diz que a prop não tem efeito.
             * Emite em qualquer ambiente: quem consome o pacote recebe sempre o build de produção.
             */var r=e("a",(function(e,n,r){t(e,"deprecated:".concat(n),'"'.concat(n,'" is deprecated. ').concat(r||"It has no effect."))}));
/**
             * Avisa uma única vez por página que um valor legado ou desconhecido caiu no padrão.
             * Emite em qualquer ambiente: quem consome o pacote recebe sempre o build de produção.
             */var i=e("w",(function(e,n,r,i){t(e,"value:".concat(n,":").concat(String(r)),"Unsupported ".concat(n,' "').concat(String(r),'". Using "').concat(i,'".'))}));
/**
             * Avisa uma única vez por página que um valor legado com equivalente atual está deprecated.
             * `replacement` diz o que usar no lugar, por exemplo `variant="solid" color="negative"`.
             * Emite também no build de produção.
             */var c=e("c",(function(e,n,r,i){t(e,"value:".concat(n,":").concat(String(r)),"".concat(n,' "').concat(String(r),'" is deprecated. Use ').concat(i,"."))}))}}}));