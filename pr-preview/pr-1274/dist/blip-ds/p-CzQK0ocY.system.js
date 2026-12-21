System.register([],(function(e){"use strict";return{execute:function(){var n=new Set;
/**
             * Emite um aviso no console uma única vez por página, em qualquer ambiente.
             * Use para avisos de configuração; para depreciações, use `warnDeprecated` e `warnLegacyValue`.
             */var t=e("w",(function(e,t,r){var i="".concat(e,":").concat(t);if(n.has(i))return;n.add(i);console.warn("[".concat(e,"] ").concat(r))}));
/**
             * Avisa uma única vez por página que um valor legado com equivalente atual está deprecated.
             * `replacement` diz o que usar no lugar, por exemplo `variant="solid" color="negative"`.
             * Emite também no build de produção.
             */var r=e("a",(function(e,n,r,i){t(e,"value:".concat(n,":").concat(String(r)),"".concat(n,' "').concat(String(r),'" is deprecated. Use ').concat(i,"."))}))}}}));