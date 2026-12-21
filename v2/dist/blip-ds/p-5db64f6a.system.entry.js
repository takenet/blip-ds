System.register(["./p-DuRf6Kv_.system.js","./p-DjEJFzv-.system.js"],(function(e){"use strict";var a,i,r,t;return{setters:[function(e){a=e.r;i=e.c;r=e.h},function(e){t=e.w}],execute:function(){var s=function(){return":host{display:block;min-width:0}.header{display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-md, 1rem);-webkit-box-sizing:border-box;box-sizing:border-box;padding:var(--uai-spacing-md, 1rem);color:var(--uai-content-primary, #242729);background:var(--uai-surface-paper, #ffffff);border-bottom:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}.header__main{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex:1 1 auto;flex:1 1 auto;min-height:var(--uai-control-height-medium, 2.5rem);min-width:0;max-width:100%;overflow-wrap:anywhere}.header__actions{display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);max-width:100%;-webkit-margin-start:auto;margin-inline-start:auto}"};var n=e("uai_page_header",/** @class */function(){function e(e){a(this,e);this.uaiBreadcrumbItemClick=i(this,"uaiBreadcrumbItemClick");this.uaiBreadcrumbItemEdit=i(this,"uaiBreadcrumbItemEdit");
/**
                     * Visual composition. Use primary for title and secondary for breadcrumb; pair with items; avoid treating it as a depth limit.
                     */this.level="primary";
/**
                     * Primary page heading. Use with level primary; pair with actions; avoid expecting a secondary breadcrumb fallback.
                     */this.heading="";
/**
                     * Secondary breadcrumb items, as JSON or array. Use ancestor-to-current order; pair with level secondary; avoid context selectors.
                     */this.items=[];
/**
                     * Collapses intermediate breadcrumb items above three. Use false to show all; pair with items; avoid imposing a depth limit.
                     */this.wrapItems=true;
/**
                     * Enables editing of the secondary breadcrumb's current item. Use with the edit event; pair with items; avoid editing primary title.
                     */this.editable=false;
/**
                     * Language for breadcrumb messages. Use a supported locale; pair with labels; avoid translating consumer-provided titles implicitly.
                     */this.language="pt_BR"}e.prototype.render=function(){var e=this.level;if(e!=="primary"&&e!=="secondary"){t("uai-page-header","level",e,"primary");e="primary"}return r("header",{key:"ba76ef5751441acfe2447378caa12d17e63314e2",class:"header"},r("div",{key:"4bc0a2dee49b8b2e378a38df27c6ef0a9d37fddb",class:"header__main"},e==="primary"?r("uai-typo",{class:"header__title",tag:"h1",variant:"title-md",bold:"semibold",margin:false},this.heading):r("uai-breadcrumb",{items:this.items,wrapItems:this.wrapItems,editable:this.editable,language:this.language,labels:this.labels,currentHeadingLevel:1})),r("div",{key:"5f414584dfc903ae986e1adb6e72655987533f0e",class:"header__actions"},r("slot",{key:"e813d8923fa2c4f5a71463a80d72e455dc3de331",name:"actions"})))};return e}());n.style=s()}}}));