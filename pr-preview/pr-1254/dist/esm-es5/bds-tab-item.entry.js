var __awaiter=this&&this.__awaiter||function(t,e,n,i){function s(t){return t instanceof n?t:new n((function(e){e(t)}))}return new(n||(n=Promise))((function(n,a){function r(t){try{f(i.next(t))}catch(t){a(t)}}function c(t){try{f(i["throw"](t))}catch(t){a(t)}}function f(t){t.done?n(t.value):s(t.value).then(r,c)}f((i=i.apply(t,e||[])).next())}))};var __generator=this&&this.__generator||function(t,e){var n={label:0,sent:function(){if(a[0]&1)throw a[1];return a[1]},trys:[],ops:[]},i,s,a,r=Object.create((typeof Iterator==="function"?Iterator:Object).prototype);return r.next=c(0),r["throw"]=c(1),r["return"]=c(2),typeof Symbol==="function"&&(r[Symbol.iterator]=function(){return this}),r;function c(t){return function(e){return f([t,e])}}function f(c){if(i)throw new TypeError("Generator is already executing.");while(r&&(r=0,c[0]&&(n=0)),n)try{if(i=1,s&&(a=c[0]&2?s["return"]:c[0]?s["throw"]||((a=s["return"])&&a.call(s),0):s.next)&&!(a=a.call(s,c[1])).done)return a;if(s=0,a)c=[c[0]&2,a.value];switch(c[0]){case 0:case 1:a=c;break;case 4:n.label++;return{value:c[1],done:false};case 5:n.label++;s=c[1];c=[0];continue;case 7:c=n.ops.pop();n.trys.pop();continue;default:if(!(a=n.trys,a=a.length>0&&a[a.length-1])&&(c[0]===6||c[0]===2)){n=0;continue}if(c[0]===3&&(!a||c[1]>a[0]&&c[1]<a[3])){n.label=c[1];break}if(c[0]===6&&n.label<a[1]){n.label=a[1];a=c;break}if(a&&n.label<a[2]){n.label=a[2];n.ops.push(c);break}if(a[2])n.ops.pop();n.trys.pop();continue}c=e.call(t,n)}catch(t){c=[6,t];s=0}finally{i=a=0}if(c[0]&5)throw c[1];return{value:c[0]?c[1]:void 0,done:true}}};import{r as registerInstance,c as createEvent,h,H as Host}from"./index-DUwG7Zwx.js";var tabItemCss=function(){return":host{display:none}:host(.is-open){display:block;height:100%}.tab_item{height:100%}.tab_item_content{display:none;height:100%}.tab_item_content--open{display:block}"};var BdsTabItem=/** @class */function(){function t(t){registerInstance(this,t);this.tabDisabled=createEvent(this,"tabDisabled");
/**
         * Use to set number of tabItem.
         */this.numberElement=null;
/**
         * The text to be shown at the Tab item.
         */this.label=null;
/**
         * The icon to be shown at the Tab item.
         */this.icon=null;
/**
         * The position of the icon at the Tab item ('left', 'right').
         */this.iconPosition="left";
/**
         * The theme of the icon at the Tab item ('solid', 'outline', 'emoji', 'logos').
         */this.iconTheme="outline";
/**
         * The shape of the badge to be shown at the Tab item ('circle', 'square', 'triangle', 'triangle-reverse', 'polygon').
         */this.badge=false;
/**
         * The shape of the badge to be shown at the Tab item ('circle', 'square', 'triangle', 'triangle-reverse', 'polygon').
         */this.badgeShape="circle";
/**
         * The color of the badge to be shown at the Tab item.
         */this.badgeColor="system";
/**
         * The icon to be shown inside the badge at the Tab item ('system', 'danger', 'warning', 'success', 'neutral')
         */this.badgeIcon=null;
/**
         * The animation of the badge to be shown at the Tab item.
         */this.badgeAnimation=false;
/**
         * The animation of the badge to be shown at the Tab item.
         */this.badgePosition="left";
/**
         * The number to be shown inside the badge at the Tab item.
         */this.badgeNumber=null;
/**
         * Prop for disable the especific tab.
         */this.disable=false;
/**
         * Prop to indicate an error state for the tab.
         */this.error=false;
/**
         * Inline styles to be applied to the tab group header element.
         */this.headerStyle=null;
/**
         * Inline styles to be applied to the tab group content element.
         */this.contentStyle=null;
/**
         * Used to open/close the Tab item.
         */this.open=false;
/**
         * Data test is the prop to specifically test the component action object.
         */this.dataTest=null}t.prototype.reciveNumber=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(e){this.numberElement=t;return[2/*return*/]}))}))};t.prototype.disableChanged=function(){this.tabDisabled.emit({item:this.numberElement,disable:this.disable})};t.prototype.render=function(){var t,e;return h(Host,{key:"ce1b71c6f05bb7057ae1485f350c850599bfe511",class:(t={},t["is-open"]=this.disable===true?false:this.open,t)},h("div",{key:"91b537fe234ccfafdbca838e9fe3988dabbaf2fc",class:{tab_item:true},"data-test":this.dataTest},h("div",{key:"fda9096502699726f6acb1b2881ef6b5c63e559f",class:(e={tab_item_content:true},e["tab_item_content--open"]=this.open,e)},h("slot",{key:"a58baf06d8f03ef7ec5c722f8e48b6c5ff6e7180"}))))};Object.defineProperty(t,"watchers",{get:function(){return{disable:[{disableChanged:0}]}},enumerable:false,configurable:true});return t}();BdsTabItem.style=tabItemCss();export{BdsTabItem as bds_tab_item};