var __extends=this&&this.__extends||function(){var r=function(e,t){r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,e){r.__proto__=e}||function(r,e){for(var t in e)if(Object.prototype.hasOwnProperty.call(e,t))r[t]=e[t]};return r(e,t)};return function(e,t){if(typeof t!=="function"&&t!==null)throw new TypeError("Class extends value "+String(t)+" is not a constructor or null");r(e,t);function n(){this.constructor=e}e.prototype=t===null?Object.create(t):(n.prototype=t.prototype,new n)}}();var __assign=this&&this.__assign||function(){__assign=Object.assign||function(r){for(var e,t=1,n=arguments.length;t<n;t++){e=arguments[t];for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))r[o]=e[o]}return r};return __assign.apply(this,arguments)};var __awaiter=this&&this.__awaiter||function(r,e,t,n){function o(r){return r instanceof t?r:new t((function(e){e(r)}))}return new(t||(t=Promise))((function(t,a){function i(r){try{l(n.next(r))}catch(r){a(r)}}function s(r){try{l(n["throw"](r))}catch(r){a(r)}}function l(r){r.done?t(r.value):o(r.value).then(i,s)}l((n=n.apply(r,e||[])).next())}))};var __generator=this&&this.__generator||function(r,e){var t={label:0,sent:function(){if(a[0]&1)throw a[1];return a[1]},trys:[],ops:[]},n,o,a,i=Object.create((typeof Iterator==="function"?Iterator:Object).prototype);return i.next=s(0),i["throw"]=s(1),i["return"]=s(2),typeof Symbol==="function"&&(i[Symbol.iterator]=function(){return this}),i;function s(r){return function(e){return l([r,e])}}function l(s){if(n)throw new TypeError("Generator is already executing.");while(i&&(i=0,s[0]&&(t=0)),t)try{if(n=1,o&&(a=s[0]&2?o["return"]:s[0]?o["throw"]||((a=o["return"])&&a.call(o),0):o.next)&&!(a=a.call(o,s[1])).done)return a;if(o=0,a)s=[s[0]&2,a.value];switch(s[0]){case 0:case 1:a=s;break;case 4:t.label++;return{value:s[1],done:false};case 5:t.label++;o=s[1];s=[0];continue;case 7:s=t.ops.pop();t.trys.pop();continue;default:if(!(a=t.trys,a=a.length>0&&a[a.length-1])&&(s[0]===6||s[0]===2)){t=0;continue}if(s[0]===3&&(!a||s[1]>a[0]&&s[1]<a[3])){t.label=s[1];break}if(s[0]===6&&t.label<a[1]){t.label=a[1];a=s;break}if(a&&t.label<a[2]){t.label=a[2];t.ops.push(s);break}if(a[2])t.ops.pop();t.trys.pop();continue}s=e.call(r,t)}catch(r){s=[6,r];o=0}finally{n=a=0}if(s[0]&5)throw s[1];return{value:s[0]?s[1]:void 0,done:true}}};var __spreadArray=this&&this.__spreadArray||function(r,e,t){if(t||arguments.length===2)for(var n=0,o=e.length,a;n<o;n++){if(a||!(n in e)){if(!a)a=Array.prototype.slice.call(e,0,n);a[n]=e[n]}}return r.concat(a||Array.prototype.slice.call(e))};var NAMESPACE="blip-ds";var BUILD=/* blip-ds */{hotModuleReplacement:false,hydratedSelectorName:"hydrated",lazyLoad:true,propChangeCallback:true,slotRelocation:true,state:true,updatable:true};
/*
 Stencil Client Platform v4.45.2 | MIT Licensed | https://stenciljs.com
 */
// src/utils/constants.ts
var SVG_NS="http://www.w3.org/2000/svg";var HTML_NS="http://www.w3.org/1999/xhtml";
// src/utils/get-prop-descriptor.ts
function getPropertyDescriptor(r,e,t){var n=typeof HTMLElement!=="undefined"?HTMLElement.prototype:null;while(r&&r!==n){var o=Object.getOwnPropertyDescriptor(r,e);if(o&&(!t||o.get))return o;r=Object.getPrototypeOf(r)}return void 0}
// src/utils/es2022-rewire-class-members.ts
var reWireGetterSetter=function(r,e){var t;var n=e.t;var o=Object.entries((t=n.o)!=null?t:{});o.map((function(t){var n=t[0],o=t[1][0];if(o&31/* Prop */||o&32/* State */){var a=r[n];var i=getPropertyDescriptor(Object.getPrototypeOf(r),n,true)||Object.getOwnPropertyDescriptor(r,n);if(i){Object.defineProperty(r,n,{get:function(){return i.get.call(this)},set:function(r){i.set.call(this,r)},configurable:true,enumerable:true})}if(e.i.has(n)){r[n]=e.i.get(n)}else if(a!==void 0){r[n]=a}}}))};
// src/client/client-host-ref.ts
var getHostRef=function(r){if(r.__stencil__getHostRef){return r.__stencil__getHostRef()}return void 0};var registerInstance=function(r,e){if(!e)return;r.__stencil__getHostRef=function(){return e};e.l=r;if(e.t.u&512/* hasModernPropertyDecls */&&BUILD.state){reWireGetterSetter(r,e)}};var registerHost=function(r,e){var t={u:0,$hostElement$:r,t:e,i:new Map,p:new Map};{t.v=new Promise((function(r){return t.m=r}))}{t.h=new Promise((function(r){return t.j=r}));r["s-p"]=[];r["s-rc"]=[]}{t.S=[]}var n=t;r.__stencil__getHostRef=function(){return n};return n};var isMemberInElement=function(r,e){return e in r};var consoleError=function(r,e){return(0,console.error)(r,e)};
// src/client/client-load-module.ts
var cmpModules=new Map;var failedLoadAttempts=new Map;var loadModule=function(r,e,t){var n;var o=r._.replace(/-/g,"_");var a=r.T;if(!a){return void 0}var i=cmpModules.get(a);if(i){return i[o]}var s=(n=failedLoadAttempts.get(a))!=null?n:0;var l=[s>0?"s-retry=".concat(s):"",""].filter(Boolean).join("&");if(!t||!BUILD.hotModuleReplacement){var u=function(r){cmpModules.set(a,r);return r[o]};switch(a){case"bds-grid_5":return import(
/* webpackMode: "lazy" */
"./bds-grid_5.entry.js").then(u,consoleError);case"bds-accordion":return import(
/* webpackMode: "lazy" */
"./bds-accordion.entry.js").then(u,consoleError);case"bds-accordion-body":return import(
/* webpackMode: "lazy" */
"./bds-accordion-body.entry.js").then(u,consoleError);case"bds-accordion-group":return import(
/* webpackMode: "lazy" */
"./bds-accordion-group.entry.js").then(u,consoleError);case"bds-accordion-header":return import(
/* webpackMode: "lazy" */
"./bds-accordion-header.entry.js").then(u,consoleError);case"bds-alert":return import(
/* webpackMode: "lazy" */
"./bds-alert.entry.js").then(u,consoleError);case"bds-alert-actions":return import(
/* webpackMode: "lazy" */
"./bds-alert-actions.entry.js").then(u,consoleError);case"bds-alert-body":return import(
/* webpackMode: "lazy" */
"./bds-alert-body.entry.js").then(u,consoleError);case"bds-alert-header":return import(
/* webpackMode: "lazy" */
"./bds-alert-header.entry.js").then(u,consoleError);case"bds-autocomplete":return import(
/* webpackMode: "lazy" */
"./bds-autocomplete.entry.js").then(u,consoleError);case"bds-avatar-group":return import(
/* webpackMode: "lazy" */
"./bds-avatar-group.entry.js").then(u,consoleError);case"bds-banner-link":return import(
/* webpackMode: "lazy" */
"./bds-banner-link.entry.js").then(u,consoleError);case"bds-breadcrumb":return import(
/* webpackMode: "lazy" */
"./bds-breadcrumb.entry.js").then(u,consoleError);case"bds-button-group":return import(
/* webpackMode: "lazy" */
"./bds-button-group.entry.js").then(u,consoleError);case"bds-card":return import(
/* webpackMode: "lazy" */
"./bds-card.entry.js").then(u,consoleError);case"bds-card-body":return import(
/* webpackMode: "lazy" */
"./bds-card-body.entry.js").then(u,consoleError);case"bds-card-color":return import(
/* webpackMode: "lazy" */
"./bds-card-color.entry.js").then(u,consoleError);case"bds-card-footer":return import(
/* webpackMode: "lazy" */
"./bds-card-footer.entry.js").then(u,consoleError);case"bds-card-header":return import(
/* webpackMode: "lazy" */
"./bds-card-header.entry.js").then(u,consoleError);case"bds-card-subtitle":return import(
/* webpackMode: "lazy" */
"./bds-card-subtitle.entry.js").then(u,consoleError);case"bds-card-title":return import(
/* webpackMode: "lazy" */
"./bds-card-title.entry.js").then(u,consoleError);case"bds-carousel":return import(
/* webpackMode: "lazy" */
"./bds-carousel.entry.js").then(u,consoleError);case"bds-carousel-item":return import(
/* webpackMode: "lazy" */
"./bds-carousel-item.entry.js").then(u,consoleError);case"bds-chip":return import(
/* webpackMode: "lazy" */
"./bds-chip.entry.js").then(u,consoleError);case"bds-chip-selected":return import(
/* webpackMode: "lazy" */
"./bds-chip-selected.entry.js").then(u,consoleError);case"bds-data-table":return import(
/* webpackMode: "lazy" */
"./bds-data-table.entry.js").then(u,consoleError);case"bds-datepicker":return import(
/* webpackMode: "lazy" */
"./bds-datepicker.entry.js").then(u,consoleError);case"bds-divider":return import(
/* webpackMode: "lazy" */
"./bds-divider.entry.js").then(u,consoleError);case"bds-expansion-panel":return import(
/* webpackMode: "lazy" */
"./bds-expansion-panel.entry.js").then(u,consoleError);case"bds-expansion-panel-body":return import(
/* webpackMode: "lazy" */
"./bds-expansion-panel-body.entry.js").then(u,consoleError);case"bds-expansion-panel-header":return import(
/* webpackMode: "lazy" */
"./bds-expansion-panel-header.entry.js").then(u,consoleError);case"bds-input-chips":return import(
/* webpackMode: "lazy" */
"./bds-input-chips.entry.js").then(u,consoleError);case"bds-input-editable":return import(
/* webpackMode: "lazy" */
"./bds-input-editable.entry.js").then(u,consoleError);case"bds-input-password":return import(
/* webpackMode: "lazy" */
"./bds-input-password.entry.js").then(u,consoleError);case"bds-input-phone-number":return import(
/* webpackMode: "lazy" */
"./bds-input-phone-number.entry.js").then(u,consoleError);case"bds-list":return import(
/* webpackMode: "lazy" */
"./bds-list.entry.js").then(u,consoleError);case"bds-list-item-content":return import(
/* webpackMode: "lazy" */
"./bds-list-item-content.entry.js").then(u,consoleError);case"bds-loading-bar":return import(
/* webpackMode: "lazy" */
"./bds-loading-bar.entry.js").then(u,consoleError);case"bds-loading-page":return import(
/* webpackMode: "lazy" */
"./bds-loading-page.entry.js").then(u,consoleError);case"bds-menu":return import(
/* webpackMode: "lazy" */
"./bds-menu.entry.js").then(u,consoleError);case"bds-menu-action":return import(
/* webpackMode: "lazy" */
"./bds-menu-action.entry.js").then(u,consoleError);case"bds-menu-exibition":return import(
/* webpackMode: "lazy" */
"./bds-menu-exibition.entry.js").then(u,consoleError);case"bds-menu-list":return import(
/* webpackMode: "lazy" */
"./bds-menu-list.entry.js").then(u,consoleError);case"bds-menu-list-item":return import(
/* webpackMode: "lazy" */
"./bds-menu-list-item.entry.js").then(u,consoleError);case"bds-menu-separation":return import(
/* webpackMode: "lazy" */
"./bds-menu-separation.entry.js").then(u,consoleError);case"bds-modal":return import(
/* webpackMode: "lazy" */
"./bds-modal.entry.js").then(u,consoleError);case"bds-modal-action":return import(
/* webpackMode: "lazy" */
"./bds-modal-action.entry.js").then(u,consoleError);case"bds-modal-close-button":return import(
/* webpackMode: "lazy" */
"./bds-modal-close-button.entry.js").then(u,consoleError);case"bds-nav-tree":return import(
/* webpackMode: "lazy" */
"./bds-nav-tree.entry.js").then(u,consoleError);case"bds-nav-tree-group":return import(
/* webpackMode: "lazy" */
"./bds-nav-tree-group.entry.js").then(u,consoleError);case"bds-nav-tree-item":return import(
/* webpackMode: "lazy" */
"./bds-nav-tree-item.entry.js").then(u,consoleError);case"bds-navbar":return import(
/* webpackMode: "lazy" */
"./bds-navbar.entry.js").then(u,consoleError);case"bds-navbar-content":return import(
/* webpackMode: "lazy" */
"./bds-navbar-content.entry.js").then(u,consoleError);case"bds-pagination":return import(
/* webpackMode: "lazy" */
"./bds-pagination.entry.js").then(u,consoleError);case"bds-progress-bar":return import(
/* webpackMode: "lazy" */
"./bds-progress-bar.entry.js").then(u,consoleError);case"bds-radio-group":return import(
/* webpackMode: "lazy" */
"./bds-radio-group.entry.js").then(u,consoleError);case"bds-rich-text":return import(
/* webpackMode: "lazy" */
"./bds-rich-text.entry.js").then(u,consoleError);case"bds-select-chips":return import(
/* webpackMode: "lazy" */
"./bds-select-chips.entry.js").then(u,consoleError);case"bds-sidebar":return import(
/* webpackMode: "lazy" */
"./bds-sidebar.entry.js").then(u,consoleError);case"bds-slider":return import(
/* webpackMode: "lazy" */
"./bds-slider.entry.js").then(u,consoleError);case"bds-step":return import(
/* webpackMode: "lazy" */
"./bds-step.entry.js").then(u,consoleError);case"bds-stepper":return import(
/* webpackMode: "lazy" */
"./bds-stepper.entry.js").then(u,consoleError);case"bds-tab":return import(
/* webpackMode: "lazy" */
"./bds-tab.entry.js").then(u,consoleError);case"bds-tab-group":return import(
/* webpackMode: "lazy" */
"./bds-tab-group.entry.js").then(u,consoleError);case"bds-tab-item":return import(
/* webpackMode: "lazy" */
"./bds-tab-item.entry.js").then(u,consoleError);case"bds-tab-panel":return import(
/* webpackMode: "lazy" */
"./bds-tab-panel.entry.js").then(u,consoleError);case"bds-table":return import(
/* webpackMode: "lazy" */
"./bds-table.entry.js").then(u,consoleError);case"bds-table-body":return import(
/* webpackMode: "lazy" */
"./bds-table-body.entry.js").then(u,consoleError);case"bds-table-header":return import(
/* webpackMode: "lazy" */
"./bds-table-header.entry.js").then(u,consoleError);case"bds-table-row":return import(
/* webpackMode: "lazy" */
"./bds-table-row.entry.js").then(u,consoleError);case"bds-table-th":return import(
/* webpackMode: "lazy" */
"./bds-table-th.entry.js").then(u,consoleError);case"bds-tabs":return import(
/* webpackMode: "lazy" */
"./bds-tabs.entry.js").then(u,consoleError);case"bds-toast":return import(
/* webpackMode: "lazy" */
"./bds-toast.entry.js").then(u,consoleError);case"bds-upload":return import(
/* webpackMode: "lazy" */
"./bds-upload.entry.js").then(u,consoleError);case"bds-warning":return import(
/* webpackMode: "lazy" */
"./bds-warning.entry.js").then(u,consoleError);case"uai-accordion":return import(
/* webpackMode: "lazy" */
"./uai-accordion.entry.js").then(u,consoleError);case"uai-accordion-body":return import(
/* webpackMode: "lazy" */
"./uai-accordion-body.entry.js").then(u,consoleError);case"uai-accordion-group":return import(
/* webpackMode: "lazy" */
"./uai-accordion-group.entry.js").then(u,consoleError);case"uai-accordion-header":return import(
/* webpackMode: "lazy" */
"./uai-accordion-header.entry.js").then(u,consoleError);case"uai-action-bar":return import(
/* webpackMode: "lazy" */
"./uai-action-bar.entry.js").then(u,consoleError);case"uai-autocomplete":return import(
/* webpackMode: "lazy" */
"./uai-autocomplete.entry.js").then(u,consoleError);case"uai-avatar-group":return import(
/* webpackMode: "lazy" */
"./uai-avatar-group.entry.js").then(u,consoleError);case"uai-banner":return import(
/* webpackMode: "lazy" */
"./uai-banner.entry.js").then(u,consoleError);case"uai-bar-chart":return import(
/* webpackMode: "lazy" */
"./uai-bar-chart.entry.js").then(u,consoleError);case"uai-button-group":return import(
/* webpackMode: "lazy" */
"./uai-button-group.entry.js").then(u,consoleError);case"uai-card":return import(
/* webpackMode: "lazy" */
"./uai-card.entry.js").then(u,consoleError);case"uai-card-body":return import(
/* webpackMode: "lazy" */
"./uai-card-body.entry.js").then(u,consoleError);case"uai-card-footer":return import(
/* webpackMode: "lazy" */
"./uai-card-footer.entry.js").then(u,consoleError);case"uai-card-header":return import(
/* webpackMode: "lazy" */
"./uai-card-header.entry.js").then(u,consoleError);case"uai-card-subtitle":return import(
/* webpackMode: "lazy" */
"./uai-card-subtitle.entry.js").then(u,consoleError);case"uai-card-title":return import(
/* webpackMode: "lazy" */
"./uai-card-title.entry.js").then(u,consoleError);case"uai-chip-tag":return import(
/* webpackMode: "lazy" */
"./uai-chip-tag.entry.js").then(u,consoleError);case"uai-datepicker":return import(
/* webpackMode: "lazy" */
"./uai-datepicker.entry.js").then(u,consoleError);case"uai-dialog":return import(
/* webpackMode: "lazy" */
"./uai-dialog.entry.js").then(u,consoleError);case"uai-divider":return import(
/* webpackMode: "lazy" */
"./uai-divider.entry.js").then(u,consoleError);case"uai-emoji":return import(
/* webpackMode: "lazy" */
"./uai-emoji.entry.js").then(u,consoleError);case"uai-empty-state":return import(
/* webpackMode: "lazy" */
"./uai-empty-state.entry.js").then(u,consoleError);case"uai-filter-bar":return import(
/* webpackMode: "lazy" */
"./uai-filter-bar.entry.js").then(u,consoleError);case"uai-icon-box":return import(
/* webpackMode: "lazy" */
"./uai-icon-box.entry.js").then(u,consoleError);case"uai-image":return import(
/* webpackMode: "lazy" */
"./uai-image.entry.js").then(u,consoleError);case"uai-input-chips":return import(
/* webpackMode: "lazy" */
"./uai-input-chips.entry.js").then(u,consoleError);case"uai-input-date":return import(
/* webpackMode: "lazy" */
"./uai-input-date.entry.js").then(u,consoleError);case"uai-input-editable":return import(
/* webpackMode: "lazy" */
"./uai-input-editable.entry.js").then(u,consoleError);case"uai-input-password":return import(
/* webpackMode: "lazy" */
"./uai-input-password.entry.js").then(u,consoleError);case"uai-input-phone":return import(
/* webpackMode: "lazy" */
"./uai-input-phone.entry.js").then(u,consoleError);case"uai-input-time":return import(
/* webpackMode: "lazy" */
"./uai-input-time.entry.js").then(u,consoleError);case"uai-line-chart":return import(
/* webpackMode: "lazy" */
"./uai-line-chart.entry.js").then(u,consoleError);case"uai-list":return import(
/* webpackMode: "lazy" */
"./uai-list.entry.js").then(u,consoleError);case"uai-list-item-content":return import(
/* webpackMode: "lazy" */
"./uai-list-item-content.entry.js").then(u,consoleError);case"uai-logo":return import(
/* webpackMode: "lazy" */
"./uai-logo.entry.js").then(u,consoleError);case"uai-modal":return import(
/* webpackMode: "lazy" */
"./uai-modal.entry.js").then(u,consoleError);case"uai-modal-action":return import(
/* webpackMode: "lazy" */
"./uai-modal-action.entry.js").then(u,consoleError);case"uai-modal-close-button":return import(
/* webpackMode: "lazy" */
"./uai-modal-close-button.entry.js").then(u,consoleError);case"uai-nav-tree":return import(
/* webpackMode: "lazy" */
"./uai-nav-tree.entry.js").then(u,consoleError);case"uai-nav-tree-group":return import(
/* webpackMode: "lazy" */
"./uai-nav-tree-group.entry.js").then(u,consoleError);case"uai-nav-tree-item":return import(
/* webpackMode: "lazy" */
"./uai-nav-tree-item.entry.js").then(u,consoleError);case"uai-navbar":return import(
/* webpackMode: "lazy" */
"./uai-navbar.entry.js").then(u,consoleError);case"uai-navbar-content":return import(
/* webpackMode: "lazy" */
"./uai-navbar-content.entry.js").then(u,consoleError);case"uai-page-header":return import(
/* webpackMode: "lazy" */
"./uai-page-header.entry.js").then(u,consoleError);case"uai-pagination":return import(
/* webpackMode: "lazy" */
"./uai-pagination.entry.js").then(u,consoleError);case"uai-paper":return import(
/* webpackMode: "lazy" */
"./uai-paper.entry.js").then(u,consoleError);case"uai-radio-group":return import(
/* webpackMode: "lazy" */
"./uai-radio-group.entry.js").then(u,consoleError);case"uai-rich-text":return import(
/* webpackMode: "lazy" */
"./uai-rich-text.entry.js").then(u,consoleError);case"uai-section-title":return import(
/* webpackMode: "lazy" */
"./uai-section-title.entry.js").then(u,consoleError);case"uai-select-chips":return import(
/* webpackMode: "lazy" */
"./uai-select-chips.entry.js").then(u,consoleError);case"uai-select-option":return import(
/* webpackMode: "lazy" */
"./uai-select-option.entry.js").then(u,consoleError);case"uai-slider":return import(
/* webpackMode: "lazy" */
"./uai-slider.entry.js").then(u,consoleError);case"uai-sparkline":return import(
/* webpackMode: "lazy" */
"./uai-sparkline.entry.js").then(u,consoleError);case"uai-step":return import(
/* webpackMode: "lazy" */
"./uai-step.entry.js").then(u,consoleError);case"uai-stepper":return import(
/* webpackMode: "lazy" */
"./uai-stepper.entry.js").then(u,consoleError);case"uai-tab-group":return import(
/* webpackMode: "lazy" */
"./uai-tab-group.entry.js").then(u,consoleError);case"uai-tab-item":return import(
/* webpackMode: "lazy" */
"./uai-tab-item.entry.js").then(u,consoleError);case"uai-table":return import(
/* webpackMode: "lazy" */
"./uai-table.entry.js").then(u,consoleError);case"uai-table-body":return import(
/* webpackMode: "lazy" */
"./uai-table-body.entry.js").then(u,consoleError);case"uai-table-cell":return import(
/* webpackMode: "lazy" */
"./uai-table-cell.entry.js").then(u,consoleError);case"uai-table-header":return import(
/* webpackMode: "lazy" */
"./uai-table-header.entry.js").then(u,consoleError);case"uai-table-row":return import(
/* webpackMode: "lazy" */
"./uai-table-row.entry.js").then(u,consoleError);case"uai-table-th":return import(
/* webpackMode: "lazy" */
"./uai-table-th.entry.js").then(u,consoleError);case"uai-textarea":return import(
/* webpackMode: "lazy" */
"./uai-textarea.entry.js").then(u,consoleError);case"uai-textarea-chat":return import(
/* webpackMode: "lazy" */
"./uai-textarea-chat.entry.js").then(u,consoleError);case"uai-theme-provider":return import(
/* webpackMode: "lazy" */
"./uai-theme-provider.entry.js").then(u,consoleError);case"uai-toast":return import(
/* webpackMode: "lazy" */
"./uai-toast.entry.js").then(u,consoleError);case"uai-toast-container":return import(
/* webpackMode: "lazy" */
"./uai-toast-container.entry.js").then(u,consoleError);case"uai-upload":return import(
/* webpackMode: "lazy" */
"./uai-upload.entry.js").then(u,consoleError);case"bds-badge":return import(
/* webpackMode: "lazy" */
"./bds-badge.entry.js").then(u,consoleError);case"bds-chip-tag":return import(
/* webpackMode: "lazy" */
"./bds-chip-tag.entry.js").then(u,consoleError);case"bds-datepicker-period_2":return import(
/* webpackMode: "lazy" */
"./bds-datepicker-period_2.entry.js").then(u,consoleError);case"bds-image":return import(
/* webpackMode: "lazy" */
"./bds-image.entry.js").then(u,consoleError);case"bds-list-item":return import(
/* webpackMode: "lazy" */
"./bds-list-item.entry.js").then(u,consoleError);case"bds-select":return import(
/* webpackMode: "lazy" */
"./bds-select.entry.js").then(u,consoleError);case"bds-table-cell":return import(
/* webpackMode: "lazy" */
"./bds-table-cell.entry.js").then(u,consoleError);case"bds-toast-container":return import(
/* webpackMode: "lazy" */
"./bds-toast-container.entry.js").then(u,consoleError);case"uai-badge":return import(
/* webpackMode: "lazy" */
"./uai-badge.entry.js").then(u,consoleError);case"uai-breadcrumb":return import(
/* webpackMode: "lazy" */
"./uai-breadcrumb.entry.js").then(u,consoleError);case"uai-dropdown":return import(
/* webpackMode: "lazy" */
"./uai-dropdown.entry.js").then(u,consoleError);case"uai-illustration_2":return import(
/* webpackMode: "lazy" */
"./uai-illustration_2.entry.js").then(u,consoleError);case"uai-list-item":return import(
/* webpackMode: "lazy" */
"./uai-list-item.entry.js").then(u,consoleError);case"uai-progress-bar":return import(
/* webpackMode: "lazy" */
"./uai-progress-bar.entry.js").then(u,consoleError);case"bds-banner":return import(
/* webpackMode: "lazy" */
"./bds-banner.entry.js").then(u,consoleError);case"bds-dropdown":return import(
/* webpackMode: "lazy" */
"./bds-dropdown.entry.js").then(u,consoleError);case"bds-illustration_2":return import(
/* webpackMode: "lazy" */
"./bds-illustration_2.entry.js").then(u,consoleError);case"bds-input":return import(
/* webpackMode: "lazy" */
"./bds-input.entry.js").then(u,consoleError);case"bds-radio_2":return import(
/* webpackMode: "lazy" */
"./bds-radio_2.entry.js").then(u,consoleError);case"uai-checkbox_3":return import(
/* webpackMode: "lazy" */
"./uai-checkbox_3.entry.js").then(u,consoleError);case"uai-icon-button":return import(
/* webpackMode: "lazy" */
"./uai-icon-button.entry.js").then(u,consoleError);case"uai-select":return import(
/* webpackMode: "lazy" */
"./uai-select.entry.js").then(u,consoleError);case"bds-chip-clickable_2":return import(
/* webpackMode: "lazy" */
"./bds-chip-clickable_2.entry.js").then(u,consoleError);case"bds-counter-text":return import(
/* webpackMode: "lazy" */
"./bds-counter-text.entry.js").then(u,consoleError);case"uai-avatar":return import(
/* webpackMode: "lazy" */
"./uai-avatar.entry.js").then(u,consoleError);case"uai-grid":return import(
/* webpackMode: "lazy" */
"./uai-grid.entry.js").then(u,consoleError);case"uai-input":return import(
/* webpackMode: "lazy" */
"./uai-input.entry.js").then(u,consoleError);case"bds-button":return import(
/* webpackMode: "lazy" */
"./bds-button.entry.js").then(u,consoleError);case"uai-tooltip":return import(
/* webpackMode: "lazy" */
"./uai-tooltip.entry.js").then(u,consoleError);case"bds-checkbox_2":return import(
/* webpackMode: "lazy" */
"./bds-checkbox_2.entry.js").then(u,consoleError);case"bds-avatar":return import(
/* webpackMode: "lazy" */
"./bds-avatar.entry.js").then(u,consoleError);case"bds-loading-spinner":return import(
/* webpackMode: "lazy" */
"./bds-loading-spinner.entry.js").then(u,consoleError);case"uai-button_2":return import(
/* webpackMode: "lazy" */
"./uai-button_2.entry.js").then(u,consoleError);case"bds-button-icon":return import(
/* webpackMode: "lazy" */
"./bds-button-icon.entry.js").then(u,consoleError);case"uai-icon_2":return import(
/* webpackMode: "lazy" */
"./uai-icon_2.entry.js").then(u,consoleError);case"bds-icon":return import(
/* webpackMode: "lazy" */
"./bds-icon.entry.js").then(u,consoleError)}}return import(
/* @vite-ignore */
/* webpackInclude: /\.entry\.js$/ */
/* webpackExclude: /\.system\.entry\.js$/ */
/* webpackMode: "lazy" */
"./".concat(a,".entry.js").concat(l?"?"+l:"")).then((function(r){{failedLoadAttempts.delete(a);cmpModules.set(a,r)}return r[o]}),(function(r){failedLoadAttempts.set(a,s+1);consoleError(r,e.$hostElement$)}))};
// src/client/client-style.ts
var styles=new Map;var HYDRATED_CSS="{visibility:hidden}.hydrated{visibility:inherit}";var SLOT_FB_CSS="slot-fb{display:contents}slot-fb[hidden]{display:none}";var XLINK_NS="http://www.w3.org/1999/xlink";var MAX_LAZY_LOAD_RETRIES=3;var LAZY_LOAD_RETRY_INTERVAL_MS=1e3;var FORM_ASSOCIATED_CUSTOM_ELEMENT_CALLBACKS=["formAssociatedCallback","formResetCallback","formDisabledCallback","formStateRestoreCallback"];var win=typeof window!=="undefined"?window:{};var plt={u:0,C:"",jmp:function(r){return r()},raf:function(r){return requestAnimationFrame(r)},ael:function(r,e,t,n){return r.addEventListener(e,t,n)},rel:function(r,e,t,n){return r.removeEventListener(e,t,n)},ce:function(r,e){return new CustomEvent(r,e)}};var supportsListenerOptions=function(){var r;var e=false;try{(r=win.document)==null?void 0:r.addEventListener("e",null,Object.defineProperty({},"passive",{get:function(){e=true}}))}catch(r){}return e}();var promiseResolve=function(r){return Promise.resolve(r)};var supportsConstructableStylesheets=function(){try{if(!win.document.adoptedStyleSheets){return false}new CSSStyleSheet;return typeof(new CSSStyleSheet).replaceSync==="function"}catch(r){}return false}();var supportsMutableAdoptedStyleSheets=supportsConstructableStylesheets?function(){return!!win.document&&Object.getOwnPropertyDescriptor(win.document.adoptedStyleSheets,"length").writable}():false;var queuePending=false;var queueDomReads=[];var queueDomWrites=[];var scheduleFlush=function(){var r;return((r=win.document)==null?void 0:r.hidden)?setTimeout(flush,16):plt.raf(flush)};var queueTask=function(r,e){return function(t){r.push(t);if(!queuePending){queuePending=true;if(e&&plt.u&4/* queueSync */){nextTick(flush)}else{scheduleFlush()}}}};var consume=function(r){for(var e=0;e<r.length;e++){try{r[e](performance.now())}catch(r){consoleError(r)}}r.length=0};var flush=function(){consume(queueDomReads);{consume(queueDomWrites);if(queuePending=queueDomReads.length>0){scheduleFlush()}}};var nextTick=function(r){return promiseResolve().then(r)};var writeTask=queueTask(queueDomWrites,true);
// src/utils/style.ts
function createStyleSheetIfNeededAndSupported(r){return void 0}
// src/utils/shadow-root.ts
var globalStyleSheet;function createShadowRoot(r){var e;var t={mode:"open"};{t.delegatesFocus=!!(r.u&16/* shadowDelegatesFocus */)}var n=this.attachShadow(t);if(globalStyleSheet===void 0)globalStyleSheet=(e=createStyleSheetIfNeededAndSupported())!=null?e:null;if(globalStyleSheet){if(supportsMutableAdoptedStyleSheets){n.adoptedStyleSheets.push(globalStyleSheet)}else{n.adoptedStyleSheets=__spreadArray(__spreadArray([],n.adoptedStyleSheets,true),[globalStyleSheet],false)}}}var updateFallbackSlotVisibility=function(r){var e=internalCall(r,"childNodes");if(r.tagName&&r.tagName.includes("-")&&r["s-cr"]&&r.tagName!=="SLOT-FB"){getHostSlotNodes(e,r.tagName).forEach((function(r){if(r.nodeType===1/* ElementNode */&&r.tagName==="SLOT-FB"){if(getSlotChildSiblings(r,getSlotName(r),false).length){r.hidden=true}else{r.hidden=false}}}))}var t=0;for(t=0;t<e.length;t++){var n=e[t];if(n.nodeType===1/* ElementNode */&&internalCall(n,"childNodes").length){updateFallbackSlotVisibility(n)}}};var getSlottedChildNodes=function(r){var e=[];for(var t=0;t<r.length;t++){var n=r[t]["s-nr"]||void 0;if(n&&n.isConnected){e.push(n)}}return e};function getHostSlotNodes(r,e,t){var n=0;var o=[];var a;for(;n<r.length;n++){a=r[n];if(a["s-sr"]&&(!e||a["s-hn"]===e)&&(t===void 0||getSlotName(a)===t)){o.push(a);if(typeof t!=="undefined")return o}o=__spreadArray(__spreadArray([],o,true),getHostSlotNodes(internalCall(a,"childNodes"),e,t),true)}return o}var getSlotChildSiblings=function(r,e,t){if(t===void 0){t=true}var n=[];if(t&&r["s-sr"]||!r["s-sr"])n.push(r);var o=r;while(o=o.nextSibling){if(getSlotName(o)===e&&(t||!o["s-sr"]))n.push(o)}return n};var isNodeLocatedInSlot=function(r,e){if(r.nodeType===1/* ElementNode */){if(r.getAttribute("slot")===null&&e===""){return true}if(r.getAttribute("slot")===e){return true}return false}if(r["s-sn"]===e){return true}return e===""};var getSlotName=function(r){return typeof r["s-sn"]==="string"?r["s-sn"]:r.nodeType===1&&r.getAttribute("slot")||void 0};function patchSlotNode(r){if(r.assignedElements||r.assignedNodes||!r["s-sr"])return;var e=function(e){return function(r){var t=[];var n=this["s-sn"];if(r==null?void 0:r.flatten){console.error("\n          Flattening is not supported for Stencil non-shadow slots.\n          You can use `.childNodes` to nested slot fallback content.\n          If you have a particular use case, please open an issue on the Stencil repo.\n        ")}var o=this["s-cr"].parentElement;var a=o.__childNodes?o.childNodes:getSlottedChildNodes(o.childNodes);a.forEach((function(r){if(n===getSlotName(r)){t.push(r)}}));if(e){return t.filter((function(r){return r.nodeType===1}/* ElementNode */))}return t}.bind(r)};r.assignedElements=e(true);r.assignedNodes=e(false)}function dispatchSlotChangeEvent(r){r.dispatchEvent(new CustomEvent("slotchange",{bubbles:false,cancelable:false,composed:false}))}function findSlotFromSlottedNode(r,e){var t;e=e||((t=r["s-ol"])==null?void 0:t.parentElement);if(!e)return{slotNode:null,slotName:""};var n=r["s-sn"]=getSlotName(r)||"";var o=internalCall(e,"childNodes");var a=getHostSlotNodes(o,e.tagName,n)[0];return{slotNode:a,slotName:n}}function internalCall(r,e){if("__"+e in r){var t=r["__"+e];if(typeof t!=="function")return t;return t.bind(r)}else{if(typeof r[e]!=="function")return r[e];return r[e].bind(r)}}var createTime=function(r,e){if(e===void 0){e=""}{return function(){return}}};var uniqueTime=function(r,e){{return function(){return}}};
// src/utils/query-nonce-meta-tag-content.ts
function queryNonceMetaTagContent(r){var e,t,n;return(n=(t=(e=r.head)==null?void 0:e.querySelector('meta[name="csp-nonce"]'))==null?void 0:t.getAttribute("content"))!=null?n:void 0}
// src/runtime/styles.ts
var rootAppliedStyles=new WeakMap;var registerStyle=function(r,e,t){var n=styles.get(r);if(supportsConstructableStylesheets&&t){n=n||new CSSStyleSheet;if(typeof n==="string"){n=e}else{n.replaceSync(e)}}else{n=e}styles.set(r,n)};var addStyle=function(r,e,t){var n,o,a;var i=getScopeId(e);var s=styles.get(i);if(!win.document){return i}r=r.nodeType===11/* DocumentFragment */?r:win.document;if(s){if(typeof s==="string"){r=r.head||r;var l=rootAppliedStyles.get(r);var u=void 0;if(!l){rootAppliedStyles.set(r,l=new Set)}if(!l.has(i)){u=win.document.createElement("style");u.textContent=s;var c=(n=plt.N)!=null?n:queryNonceMetaTagContent(win.document);if(c!=null){u.setAttribute("nonce",c)}if(!(e.u&1/* shadowDomEncapsulation */)){if(r.nodeName==="HEAD"){var f=r.querySelectorAll("link[rel=preconnect]");var d=f.length>0?f[f.length-1].nextSibling:r.querySelector("style");r.insertBefore(u,(d==null?void 0:d.parentNode)===r?d:null)}else if("host"in r){if(supportsConstructableStylesheets){var p=(o=r.defaultView)!=null?o:r.ownerDocument.defaultView;var v=new p.CSSStyleSheet;v.replaceSync(s);if(supportsMutableAdoptedStyleSheets){r.adoptedStyleSheets.unshift(v)}else{r.adoptedStyleSheets=__spreadArray([v],r.adoptedStyleSheets,true)}}else{var b=r.querySelector("style");if(b&&true){b.textContent=s+b.textContent}else{r.prepend(u)}}}else{r.append(u)}}if(e.u&1/* shadowDomEncapsulation */){r.insertBefore(u,null)}if(e.u&4/* hasSlotRelocation */){u.textContent+=SLOT_FB_CSS}if(l){l.add(i)}}}else{var l=rootAppliedStyles.get(r);if(!l){rootAppliedStyles.set(r,l=new Set)}if(!l.has(i)){var p=(a=r.defaultView)!=null?a:r.ownerDocument.defaultView;var v=void 0;if(s.constructor===p.CSSStyleSheet){v=s}else{v=new p.CSSStyleSheet;for(var m=0;m<s.cssRules.length;m++){v.insertRule(s.cssRules[m].cssText,m)}}if(supportsMutableAdoptedStyleSheets){r.adoptedStyleSheets.push(v)}else{r.adoptedStyleSheets=__spreadArray(__spreadArray([],r.adoptedStyleSheets,true),[v],false)}l.add(i)}}}return i};var attachStyles=function(r){var e=r.t;var t=r.$hostElement$;var n=e.u;var o=createTime("attachStyles",e._);var a=addStyle(t.shadowRoot?t.shadowRoot:t.getRootNode(),e);if(n&10/* needsScopedEncapsulation */){t["s-sc"]=a;t.classList.add(a+"-h")}o()};var getScopeId=function(r,e){return"sc-"+r._};
// src/utils/helpers.ts
var isDef=function(r){return r!=null&&r!==void 0};var isComplexType=function(r){r=typeof r;return r==="object"||r==="function"};
// src/runtime/vdom/h.ts
var h=function(r,e){var t=[];for(var n=2;n<arguments.length;n++){t[n-2]=arguments[n]}if(typeof r==="string"){r=transformTag(r)}var o=null;var a=null;var i=null;var s=false;var l=false;var u=[];var c=function(e){for(var t=0;t<e.length;t++){o=e[t];if(Array.isArray(o)){c(o)}else if(o!=null&&typeof o!=="boolean"){if(s=typeof r!=="function"&&!isComplexType(o)){o=String(o)}else if(typeof r!=="function"&&o.u===void 0){{consoleError("Invalid vNode child")}continue}if(s&&l){u[u.length-1].k+=o}else{u.push(s?newVNode(null,o):o)}l=s}}};c(t);if(e){if(e.key){a=e.key}if(e.name){i=e.name}{var f=e.className||e.class;if(f){e.class=typeof f!=="object"?f:Object.keys(f).filter((function(r){return f[r]})).join(" ")}}}if(typeof r==="function"){return r(e===null?{}:e,u,vdomFnUtils)}var d=newVNode(r,null);d.A=e;if(u.length>0){d.R=u}{d.L=a}{d.M=i}return d};var newVNode=function(r,e){var t={u:0,O:r,
// Normalize undefined to null to prevent rendering "undefined" as text
k:e!=null?e:null,V:null,R:null};{t.A=null}{t.L=null}{t.M=null}return t};var Host={};var isHost=function(r){return r&&r.O===Host};var vdomFnUtils={forEach:function(r,e){return r.map(convertToPublic).forEach(e)},map:function(r,e){return r.map(convertToPublic).map(e).map(convertToPrivate)}};var convertToPublic=function(r){return{vattrs:r.A,vchildren:r.R,vkey:r.L,vname:r.M,vtag:r.O,vtext:r.k}};var convertToPrivate=function(r){if(typeof r.vtag==="function"){var e=__assign({},r.vattrs);if(r.vkey){e.key=r.vkey}if(r.vname){e.name=r.vname}return h.apply(void 0,__spreadArray([r.vtag,e],r.vchildren||[],false))}var t=newVNode(r.vtag,r.vtext);t.A=r.vattrs;t.R=r.vchildren;t.L=r.vkey;t.M=r.vname;return t};
// src/runtime/normalize-watchers.ts
var normalizeWatchers=function(r){if(!r)return void 0;var e=Object.keys(r);if(e.length===0)return void 0;var t=false;for(var n=0,o=e;n<o.length;n++){var a=o[n];if(t)break;for(var i=0,s=r[a];i<s.length;i++){var l=s[i];if(typeof l==="string"){t=true;break}}}if(!t)return r;var u={};for(var c=0,f=e;c<f.length;c++){var a=f[c];u[a]=r[a].map((function(r){var e;return typeof r==="string"?(e={},e[r]=0,e):r}))}return u};
// src/runtime/parse-property-value.ts
var parsePropertyValue=function(r,e,t){if(r!=null&&!isComplexType(r)){if(e&4/* Boolean */){if(t&&typeof r==="string"){return r===""||!!r}else{return r==="false"?false:r===""||!!r}}if(e&2/* Number */){return typeof r==="string"?parseFloat(r):typeof r==="number"?r:NaN}if(e&1/* String */){return String(r)}return r}return r};var getElement=function(r){var e;return(e=getHostRef(r))==null?void 0:e.$hostElement$};
// src/runtime/event-emitter.ts
var createEvent=function(r,e,t){var n=getElement(r);return{emit:function(r){return emitEvent(n,e,{bubbles:true,composed:true,cancelable:true,detail:r})}}};var emitEvent=function(r,e,t){var n=plt.ce(e,t);r.dispatchEvent(n);return n};var setAccessor=function(r,e,t,n,o,a,i){if(t===n){return}var s=isMemberInElement(r,e);var l=e.toLowerCase();if(e==="class"){var u=r.classList;var c=parseClassList(t);var f=parseClassList(n);{var d=c.filter((function(r){return r&&!f.includes(r)}));u.remove.apply(u,d);u.add.apply(u,f.filter((function(r){return r&&!c.includes(r)})))}}else if(e==="style"){{for(var p in t){if(!n||n[p]==null){if(p.includes("-")){r.style.removeProperty(p)}else{r.style[p]=""}}}}for(var p in n){if(!t||n[p]!==t[p]){if(p.includes("-")){r.style.setProperty(p,n[p])}else{r.style[p]=n[p]}}}}else if(e==="key");else if(e==="ref"){if(n){queueRefAttachment(n,r)}}else if(!s&&e[0]==="o"&&e[1]==="n"){if(e[2]==="-"){e=e.slice(3)}else if(isMemberInElement(win,l)){e=l.slice(2)}else{e=l[2]+e.slice(3)}if(t||n){var v=e.endsWith(CAPTURE_EVENT_SUFFIX);e=e.replace(CAPTURE_EVENT_REGEX,"");if(t){plt.rel(r,e,t,v)}if(n){plt.ael(r,e,n,v)}}}else if(e[0]==="a"&&e.startsWith("attr:")){var b=e.slice(5);var m=void 0;{var y=getHostRef(r);if(y&&y.t&&y.t.o){var h=y.t.o[b];if(h&&h[1]){m=h[1]}}}if(!m){m=b.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}if(n==null||n===false){if(n!==false||r.getAttribute(m)===""){r.removeAttribute(m)}}else{r.setAttribute(m,n===true?"":n)}return}else if(e[0]==="p"&&e.startsWith("prop:")){var b=e.slice(5);try{r[b]=n}catch(r){}return}else{var E=isComplexType(n);if((s||E&&n!==null)&&!o){try{if(!r.tagName.includes("-")){var g=n==null?"":n;if(e==="list"){s=false}else if(t==null||r[e]!==g){if(typeof r.__lookupSetter__(e)==="function"){r[e]=g}else{r.setAttribute(e,g)}}}else if(r[e]!==n){r[e]=n}}catch(r){}}var j=false;{if(l!==(l=l.replace(/^xlink\:?/,""))){e=l;j=true}}if(n==null||n===false){if(n!==false||r.getAttribute(e)===""||a&4/* isHost */&&!isEnumeratedAttribute(e)){if(j){r.removeAttributeNS(XLINK_NS,e)}else{r.removeAttribute(e)}}}else if((!s||a&4/* isHost */||o)&&!E&&r.nodeType===1/* ElementNode */){n=n===true?"":n;if(j){r.setAttributeNS(XLINK_NS,e,n)}else{r.setAttribute(e,n)}}}};var ENUMERATED_ATTRIBUTES=new Set(["draggable","contenteditable","spellcheck"]);var isEnumeratedAttribute=function(r){return ENUMERATED_ATTRIBUTES.has(r)||r.startsWith("aria-")};var parseClassListRegex=/\s/;var parseClassList=function(r){if(typeof r==="object"&&r&&"baseVal"in r){r=r.baseVal}if(!r||typeof r!=="string"){return[]}return r.split(parseClassListRegex)};var CAPTURE_EVENT_SUFFIX="Capture";var CAPTURE_EVENT_REGEX=new RegExp(CAPTURE_EVENT_SUFFIX+"$");
// src/runtime/vdom/update-element.ts
var updateElement=function(r,e,t,n){var o=e.V.nodeType===11/* DocumentFragment */&&e.V.host?e.V.host:e.V;var a=r&&r.A||{};var i=e.A||{};{for(var s=0,l=sortedAttrNames(Object.keys(a));s<l.length;s++){var u=l[s];if(!(u in i)){setAccessor(o,u,a[u],void 0,t,e.u)}}}for(var c=0,f=sortedAttrNames(Object.keys(i));c<f.length;c++){var u=f[c];setAccessor(o,u,a[u],i[u],t,e.u)}};function sortedAttrNames(r){return r.includes("ref")?__spreadArray(__spreadArray([],r.filter((function(r){return r!=="ref"})),true),["ref"],false):
// no need to sort, return the original array
r}
// src/runtime/vdom/vdom-render.ts
var scopeId;var contentRef;var hostTagName;var useNativeShadowDom=false;var checkSlotFallbackVisibility=false;var checkSlotRelocate=false;var isSvgMode=false;var refCallbacksToRemove=[];var refCallbacksToAttach=[];var createElm=function(r,e,t){var n;var o=e.R[t];var a=0;var i;var s;var l;if(!useNativeShadowDom){checkSlotRelocate=true;if(o.O==="slot"){o.u|=o.R?
// slot element has fallback content
// still create an element that "mocks" the slot element
2/* isSlotFallback */:
// slot element does not have fallback content
// create an html comment we'll use to always reference
// where actual slot content should sit next to
1/* isSlotReference */}}if(o.k!=null){i=o.V=win.document.createTextNode(o.k)}else if(o.u&1/* isSlotReference */){i=o.V=win.document.createTextNode("");{updateElement(null,o,isSvgMode)}}else{if(!isSvgMode){isSvgMode=o.O==="svg"}if(!win.document){throw new Error("You are trying to render a Stencil component in an environment that doesn't support the DOM.")}i=o.V=win.document.createElementNS(isSvgMode?SVG_NS:HTML_NS,!useNativeShadowDom&&BUILD.slotRelocation&&o.u&2/* isSlotFallback */?"slot-fb":o.O);if(isSvgMode&&o.O==="foreignObject"){isSvgMode=false}{updateElement(null,o,isSvgMode)}if(isDef(scopeId)&&i["s-si"]!==scopeId){i.classList.add(i["s-si"]=scopeId)}if(o.R){var u=o.O==="template"?i.content:i;for(a=0;a<o.R.length;++a){s=createElm(r,o,a);if(s){u.appendChild(s)}}}{if(o.O==="svg"){isSvgMode=false}else if(i.tagName==="foreignObject"){isSvgMode=true}}}i["s-hn"]=hostTagName;{if(o.u&(2/* isSlotFallback */|1/* isSlotReference */)){i["s-sr"]=true;i["s-cr"]=contentRef;i["s-sn"]=o.M||"";i["s-rf"]=(n=o.A)==null?void 0:n.ref;patchSlotNode(i);l=r&&r.R&&r.R[t];if(l&&l.O===o.O&&r.V){relocateToHostRoot(r.V)}{addRemoveSlotScopedClass(contentRef,i,e.V,r==null?void 0:r.V)}}}return i};var relocateToHostRoot=function(r){plt.u|=1/* isTmpDisconnected */;var e=r.closest(hostTagName.toLowerCase());if(e!=null){var t=Array.from(e.__childNodes||e.childNodes).find((function(r){return r["s-cr"]}));var n=Array.from(r.__childNodes||r.childNodes);for(var o=0,a=t?n.reverse():n;o<a.length;o++){var i=a[o];if(i["s-sh"]!=null){insertBefore(e,i,t!=null?t:null);i["s-sh"]=void 0;checkSlotRelocate=true}}}plt.u&=-2/* isTmpDisconnected */};var putBackInOriginalLocation=function(r,e){plt.u|=1/* isTmpDisconnected */;var t=Array.from(r.__childNodes||r.childNodes);if(r["s-sr"]){var n=r;while(n=n.nextSibling){if(n&&n["s-sn"]===r["s-sn"]&&n["s-sh"]===hostTagName){t.push(n)}}}for(var o=t.length-1;o>=0;o--){var a=t[o];if(a["s-hn"]!==hostTagName&&a["s-ol"]){insertBefore(referenceNode(a).parentNode,a,referenceNode(a));a["s-ol"].remove();a["s-ol"]=void 0;a["s-sh"]=void 0;checkSlotRelocate=true}if(e){putBackInOriginalLocation(a,e)}}plt.u&=-2/* isTmpDisconnected */};var addVnodes=function(r,e,t,n,o,a){var i=r["s-cr"]&&r["s-cr"].parentNode||r;var s;if(i.shadowRoot&&i.tagName===hostTagName){i=i.shadowRoot}if(t.O==="template"){i=i.content}for(;o<=a;++o){if(n[o]){s=createElm(null,t,o);if(s){n[o].V=s;insertBefore(i,s,referenceNode(e))}}}};var removeVnodes=function(r,e,t){for(var n=e;n<=t;++n){var o=r[n];if(o){var a=o.V;nullifyVNodeRefs(o);if(a){{checkSlotFallbackVisibility=true;if(a["s-ol"]){a["s-ol"].remove()}else{putBackInOriginalLocation(a,true)}}a.remove()}}}};var updateChildren=function(r,e,t,n,o){if(o===void 0){o=false}var a=0;var i=0;var s=0;var l=0;var u=e.length-1;var c=e[0];var f=e[u];var d=n.length-1;var p=n[0];var v=n[d];var b;var m;var y=t.O==="template"?r.content:r;while(a<=u&&i<=d){if(c==null){c=e[++a]}else if(f==null){f=e[--u]}else if(p==null){p=n[++i]}else if(v==null){v=n[--d]}else if(isSameVnode(c,p,o)){patch(c,p,o);c=e[++a];p=n[++i]}else if(isSameVnode(f,v,o)){patch(f,v,o);f=e[--u];v=n[--d]}else if(isSameVnode(c,v,o)){if(c.O==="slot"||v.O==="slot"){putBackInOriginalLocation(c.V.parentNode,false)}patch(c,v,o);insertBefore(y,c.V,f.V.nextSibling);c=e[++a];v=n[--d]}else if(isSameVnode(f,p,o)){if(c.O==="slot"||v.O==="slot"){putBackInOriginalLocation(f.V.parentNode,false)}patch(f,p,o);insertBefore(y,f.V,c.V);f=e[--u];p=n[++i]}else{s=-1;{for(l=a;l<=u;++l){if(e[l]&&e[l].L!==null&&e[l].L===p.L){s=l;break}}}if(s>=0){m=e[s];if(m.O!==p.O){b=createElm(e&&e[i],t,i)}else{patch(m,p,o);e[s]=void 0;b=m.V}p=n[++i]}else{b=createElm(e&&e[i],t,i);p=n[++i]}if(b){{insertBefore(referenceNode(c.V).parentNode,b,referenceNode(c.V))}}}}if(a>u){addVnodes(r,n[d+1]==null?null:n[d+1].V,t,n,i,d)}else if(i>d){removeVnodes(e,a,u)}};var isSameVnode=function(r,e,t){if(t===void 0){t=false}if(r.O===e.O){if(r.O==="slot"){return r.M===e.M}if(!t){return r.L===e.L}if(t&&!r.L&&e.L){r.L=e.L}return true}return false};var referenceNode=function(r){return r&&r["s-ol"]||r};var patch=function(r,e,t){if(t===void 0){t=false}var n=e.V=r.V;var o=r.R;var a=e.R;var i=e.O;var s=e.k;var l;if(s==null){{isSvgMode=i==="svg"?true:i==="foreignObject"?false:isSvgMode}{if(i==="slot"&&!useNativeShadowDom){if(r.M!==e.M){e.V["s-sn"]=e.M||"";relocateToHostRoot(e.V.parentElement)}}updateElement(r,e,isSvgMode)}if(o!==null&&a!==null){updateChildren(n,o,e,a,t)}else if(a!==null){if(r.k!==null){n.textContent=""}addVnodes(n,null,e,a,0,a.length-1)}else if(
// don't do this on initial render as it can cause non-hydrated content to be removed
!t&&BUILD.updatable&&o!==null){removeVnodes(o,0,o.length-1)}else;if(isSvgMode&&i==="svg"){isSvgMode=false}}else if(l=n["s-cr"]){l.parentNode.textContent=s}else if(r.k!==s){n.data=s}};var relocateNodes=[];var markSlotContentForRelocation=function(r){var e;var t;var n;var o=r.__childNodes||r.childNodes;for(var a=0,i=o;a<i.length;a++){var s=i[a];if(s["s-sr"]&&(e=s["s-cr"])&&e.parentNode){t=e.parentNode.__childNodes||e.parentNode.childNodes;var l=s["s-sn"];var u=function(){e=t[n];if(!e["s-cn"]&&!e["s-nr"]&&e["s-hn"]!==s["s-hn"]&&(// let an exact named-slot match override a stale default-slot claim. Skip this for
// `slotName === ''` itself - a matched default node's cached `s-sn` is `''` too, which
// would trivially "match" on every re-render and force pointless re-insertion.
!e["s-sh"]||e["s-sh"]!==s["s-hn"]||l!==""&&getSlotName(e)===l)){if(isNodeLocatedInSlot(e,l)){var r=relocateNodes.find((function(r){return r.I===e}));checkSlotFallbackVisibility=true;e["s-sn"]=e["s-sn"]||l;if(r){r.I["s-sh"]=s["s-hn"];r.H=s}else{e["s-sh"]=s["s-hn"];relocateNodes.push({H:s,I:e})}if(e["s-sr"]){relocateNodes.map((function(t){if(isNodeLocatedInSlot(t.I,e["s-sn"])){r=relocateNodes.find((function(r){return r.I===e}));if(r&&!t.H){t.H=r.H}}}))}}else if(!relocateNodes.some((function(r){return r.I===e}))){relocateNodes.push({I:e})}}};for(n=t.length-1;n>=0;n--){u()}}if(s.nodeType===1/* ElementNode */){markSlotContentForRelocation(s)}}};var nullifyVNodeRefs=function(r){{if(r.A&&r.A.ref){refCallbacksToRemove.push((function(){return r.A.ref(null)}))}r.R&&r.R.map(nullifyVNodeRefs)}};var queueRefAttachment=function(r,e){{refCallbacksToAttach.push((function(){return r(e)}))}};var flushQueuedRefCallbacks=function(){{refCallbacksToRemove.forEach((function(r){return r()}));refCallbacksToRemove.length=0;refCallbacksToAttach.forEach((function(r){return r()}));refCallbacksToAttach.length=0}};var insertBefore=function(r,e,t,n){{if(typeof e["s-sn"]==="string"&&!!e["s-sr"]&&!!e["s-cr"]){addRemoveSlotScopedClass(e["s-cr"],e,r,e.parentElement)}else if(typeof e["s-sn"]==="string"){r.insertBefore(e,t);var o=findSlotFromSlottedNode(e).slotNode;if(o&&!n)dispatchSlotChangeEvent(o);return e}}if(r==null?void 0:r.__insertBefore){return r.__insertBefore(e,t)}else{return r==null?void 0:r.insertBefore(e,t)}};function addRemoveSlotScopedClass(r,e,t,n){var o,a;var i;if(r&&typeof e["s-sn"]==="string"&&!!e["s-sr"]&&r.parentNode&&r.parentNode["s-sc"]&&(i=e["s-si"]||r.parentNode["s-sc"])){var s=e["s-sn"];var l=e["s-hn"];(o=t.classList)==null?void 0:o.add(i+"-s");if(n&&((a=n.classList)==null?void 0:a.contains(i+"-s"))){var u=(n.__childNodes||n.childNodes)[0];var c=false;while(u){if(u["s-sn"]!==s&&u["s-hn"]===l&&!!u["s-sr"]){c=true;break}u=u.nextSibling}if(!c)n.classList.remove(i+"-s")}}}var renderVdom=function(r,e,t){if(t===void 0){t=false}var n,o,a,i,s;var l=r.$hostElement$;var u=r.t;var c=r.D||newVNode(null,null);var f=isHost(e);var d=f?e:h(null,null,e);hostTagName=l.tagName;if(u.U){d.A=d.A||{};u.U.forEach((function(r){var e=r[0],t=r[1];{d.A[t]=l[e]}}))}if(t&&d.A){for(var p=0,v=Object.keys(d.A);p<v.length;p++){var b=v[p];if(l.hasAttribute(b)&&!["key","ref","style","class"].includes(b)){d.A[b]=l[b]}}}d.O=null;d.u|=4/* isHost */;r.D=d;d.V=c.V=l.shadowRoot||l;{scopeId=l["s-sc"]}useNativeShadowDom=!!(u.u&1/* shadowDomEncapsulation */)&&!(u.u&128/* shadowNeedsScopedCss */);{contentRef=l["s-cr"];checkSlotFallbackVisibility=false}patch(c,d,t);{plt.u|=1/* isTmpDisconnected */;if(checkSlotRelocate){markSlotContentForRelocation(d.V);for(var m=0,y=relocateNodes;m<y.length;m++){var E=y[m];var g=E.I;if(!g["s-ol"]&&win.document){var j=win.document.createTextNode("");j["s-nr"]=g;insertBefore(g.parentNode,g["s-ol"]=j,g,t)}}for(var S=0,w=relocateNodes;S<w.length;S++){var E=w[S];var g=E.I;var _=E.H;if(g.nodeType===1/* ElementNode */&&t){g["s-ih"]=(n=g.hidden)!=null?n:false}if(_){var T=_.parentNode;var C=_.nextSibling;if(C&&C.nodeType===1/* ElementNode */){var j=(o=g["s-ol"])==null?void 0:o.previousSibling;while(j){var N=(a=j["s-nr"])!=null?a:null;if(N&&N["s-sn"]===g["s-sn"]&&T===(N.__parentNode||N.parentNode)){N=N.nextSibling;while(N===g||(N==null?void 0:N["s-sr"])){N=N==null?void 0:N.nextSibling}if(!N||!N["s-nr"]){C=N;break}}j=j.previousSibling}}var k=g.__parentNode||g.parentNode;var A=g.__nextSibling||g.nextSibling;if(!C&&T!==k||A!==C){if(g!==C){insertBefore(T,g,C,t);if(g.nodeType===8/* CommentNode */&&g.nodeValue.startsWith("s-nt-")){var R=win.document.createTextNode(g.nodeValue.replace(/^s-nt-/,""));R["s-hn"]=g["s-hn"];R["s-sn"]=g["s-sn"];R["s-sh"]=g["s-sh"];R["s-sr"]=g["s-sr"];R["s-ol"]=g["s-ol"];R["s-ol"]["s-nr"]=R;insertBefore(g.parentNode,R,g,t);g.parentNode.removeChild(g)}if(g.nodeType===1/* ElementNode */&&g.tagName!=="SLOT-FB"){g.hidden=(i=g["s-ih"])!=null?i:false}}}g&&typeof _["s-rf"]==="function"&&_["s-rf"](_)}else if(g.nodeType===1/* ElementNode */){g.hidden=true}}}if(checkSlotFallbackVisibility){updateFallbackSlotVisibility(d.V)}plt.u&=-2/* isTmpDisconnected */;relocateNodes.length=0}if(!useNativeShadowDom&&!(u.u&1/* shadowDomEncapsulation */)&&l["s-cr"]){var L=d.V.__childNodes||d.V.childNodes;for(var M=0,O=L;M<O.length;M++){var x=O[M];if(x["s-hn"]!==hostTagName&&!x["s-sh"]){if(t&&x["s-ih"]==null){x["s-ih"]=(s=x.hidden)!=null?s:false}if(x.nodeType===1/* ElementNode */){x.hidden=true}else if(x.nodeType===3/* TextNode */&&!!x.nodeValue.trim()){var V=win.document.createComment("s-nt-"+x.nodeValue);V["s-sn"]=x["s-sn"];insertBefore(x.parentNode,V,x,t);x.parentNode.removeChild(x)}}}}contentRef=void 0;flushQueuedRefCallbacks()};
// src/runtime/update-component.ts
var attachToAncestor=function(r,e){if(e&&!r.$&&e["s-p"]){var t=e["s-p"].push(new Promise((function(n){return r.$=function(){e["s-p"].splice(t-1,1);n()}})))}};var scheduleUpdate=function(r,e){{r.u|=16/* isQueuedForUpdate */}if(r.u&4/* isWaitingForChildren */){r.u|=512/* needsRerender */;return}attachToAncestor(r,r.F);var t=function(){return dispatchHooks(r,e)};if(e){queueMicrotask((function(){t()}));return}return writeTask(t)};var dispatchHooks=function(r,e){var t=r.$hostElement$;var n=createTime("scheduleUpdate",r.t._);var o=r.l;if(!o){throw new Error("Can't render component <".concat(t.tagName.toLowerCase()," /> with invalid Stencil runtime! Make sure this imported component is compiled with a `externalRuntime: true` flag. For more information, please refer to https://stenciljs.com/docs/custom-elements#externalruntime"))}var a;if(e){{if(r.P){r.P=false;safeCall(o,"connectedCallback",void 0,t)}{r.u|=256/* isListenReady */;if(r.B){r.B.map((function(r){var e=r[0],n=r[1];return safeCall(o,e,n,t)}));r.B=void 0}}if(r.S.length){r.S.forEach((function(r){return r(t)}))}}a=safeCall(o,"componentWillLoad",void 0,t)}else{a=safeCall(o,"componentWillUpdate",void 0,t)}a=enqueue(a,(function(){return safeCall(o,"componentWillRender",void 0,t)}));n();return enqueue(a,(function(){return updateComponent(r,o,e)}))};var enqueue=function(r,e){return isPromisey(r)?r.then(e).catch((function(r){console.error(r);e()})):e()};var isPromisey=function(r){return r instanceof Promise||r&&r.then&&typeof r.then==="function"};var updateComponent=function(r,e,t){return __awaiter(void 0,void 0,void 0,(function(){var n,o,a,i,s,l,u;return __generator(this,(function(c){o=r.$hostElement$;a=createTime("update",r.t._);i=o["s-rc"];if(t){attachStyles(r)}s=createTime("render",r.t._);{callRender(r,e,o,t)}if(i){i.map((function(r){return r()}));o["s-rc"]=void 0}s();a();{l=(n=o["s-p"])!=null?n:[];u=function(){return postUpdateComponent(r)};if(l.length===0){u()}else{Promise.all(l).then(u).catch(u);r.u|=4/* isWaitingForChildren */;l.length=0}}return[2/*return*/]}))}))};var callRender=function(r,e,t,n){try{e=e.render();{r.u&=-17/* isQueuedForUpdate */}{r.u|=2/* hasRendered */}{{{renderVdom(r,e,n)}}}}catch(e){consoleError(e,r.$hostElement$)}return null};var postUpdateComponent=function(r){var e=r.t._;var t=r.$hostElement$;var n=createTime("postUpdate",e);var o=r.l;var a=r.F;safeCall(o,"componentDidRender",void 0,t);if(!(r.u&64/* hasLoadedComponent */)){r.u|=64/* hasLoadedComponent */;{addHydratedFlag(t)}safeCall(o,"componentDidLoad",void 0,t);n();{r.j(t);if(!a){appDidLoad()}}}else{safeCall(o,"componentDidUpdate",void 0,t);n()}{r.m(t)}{if(r.$){r.$();r.$=void 0}if(r.u&512/* needsRerender */){nextTick((function(){return scheduleUpdate(r,false)}))}r.u&=-517}};var forceUpdate=function(r){var e;{var t=getHostRef(r);var n=(e=t==null?void 0:t.$hostElement$)==null?void 0:e.isConnected;if(n&&(t.u&(2/* hasRendered */|16/* isQueuedForUpdate */))===2/* hasRendered */){scheduleUpdate(t,false)}return n}};var appDidLoad=function(r){nextTick((function(){return emitEvent(win,"appload",{detail:{namespace:NAMESPACE}})}))};var safeCall=function(r,e,t,n){if(r&&r[e]){try{return r[e](t)}catch(r){consoleError(r,n)}}return void 0};var addHydratedFlag=function(r){var e;return r.classList.add((e=BUILD.hydratedSelectorName)!=null?e:"hydrated")};
// src/runtime/set-value.ts
var getValue=function(r,e){return getHostRef(r).i.get(e)};var setValue=function(r,e,t,n){var o=getHostRef(r);if(!o){return}if(!o){throw new Error("Couldn't find host element for \"".concat(n._,'" as it is unknown to this Stencil runtime. This usually happens when integrating a 3rd party Stencil component with another Stencil component or application. Please reach out to the maintainers of the 3rd party Stencil component or report this on the Stencil Discord server (https://chat.stenciljs.com) or comment on this similar [GitHub issue](https://github.com/stenciljs/core/issues/5457).'))}var a=o.$hostElement$;var i=o.i.get(e);var s=o.u;var l=o.l;t=parsePropertyValue(t,n.o[e][0],!!(n.u&64/* formAssociated */));var u=Number.isNaN(i)&&Number.isNaN(t);var c=t!==i&&!u;if((!(s&8/* isConstructingInstance */)||i===void 0)&&c){o.i.set(e,t);if(n.q){var f=n.q[e];if(f){f.map((function(r){try{var n=Object.entries(r)[0],u=n[0],c=n[1];if(s&128/* isWatchReady */||c&1/* Immediate */){if(!l){o.S.push((function(){o.l[u](t,i,e)}))}else{l[u](t,i,e)}}}catch(r){consoleError(r,a)}}))}}if(s&2/* hasRendered */){if(l.componentShouldUpdate){var d=l.componentShouldUpdate(t,i,e);if(d===false&&!(s&16/* isQueuedForUpdate */)){return}}if(!(s&16/* isQueuedForUpdate */)){scheduleUpdate(o,false)}}}};
// src/runtime/proxy-component.ts
var reflectedAttrValue=function(r){return r==null||r===false?null:r===true?"":String(r)};var replayPendingSetterValues=function(r,e){var t;var n=r.l;if(!n)return;for(var o=0,a=Object.entries((t=e.o)!=null?t:{});o<a.length;o++){var i=a[o],s=i[0],l=i[1][0];if(l&4096/* Setter */&&r.i.has(s)){var u=r.i.get(s);if(n[s]!==u){n[s]=u}}}};var proxyComponent=function(r,e,t){var n,o;var a=r.prototype;if(e.u&64/* formAssociated */&&t&1/* isElementConstructor */){FORM_ASSOCIATED_CUSTOM_ELEMENT_CALLBACKS.forEach((function(r){Object.defineProperty(a,r,{value:function(){var e=[];for(var t=0;t<arguments.length;t++){e[t]=arguments[t]}var n;var o=getHostRef(this);var a=o==null?void 0:o.l;if(!a){(n=o==null?void 0:o.h)==null?void 0:n.then((function(t){var n=t[r];typeof n==="function"&&n.call.apply(n,__spreadArray([t],e,false))}))}else{var i=a[r];typeof i==="function"&&i.call.apply(i,__spreadArray([a],e,false))}}})}))}if(e.o||BUILD.propChangeCallback){{if(r.watchers&&!e.q){e.q=normalizeWatchers(r.watchers)}if(r.deserializers&&!e.W){e.W=r.deserializers}if(r.serializers&&!e.X){e.X=r.serializers}}var i=Object.entries((n=e.o)!=null?n:{});i.map((function(r){var n=r[0],o=r[1][0];if(o&31/* Prop */||t&2/* proxyState */&&o&32/* State */){var i=getPropertyDescriptor(a,n)||{},s=i.get,l=i.set;if(s)e.o[n][0]|=2048/* Getter */;if(l)e.o[n][0]|=4096/* Setter */;if(t&1/* isElementConstructor */||!s){Object.defineProperty(a,n,{get:function(){{if((e.o[n][0]&2048/* Getter */)===0){return getValue(this,n)}var r=getHostRef(this);if(!r)return a[n];return r.l?r.l[n]:getValue(this,n)}},configurable:true,enumerable:true})}Object.defineProperty(a,n,{set:function(r){var a=getHostRef(this);if(!a){return}if(l){var i=o&32/* State */?this[n]:a.$hostElement$[n];if(typeof i==="undefined"&&a.i.get(n)){r=a.i.get(n)}l.apply(this,[parsePropertyValue(r,o,!!(e.u&64/* formAssociated */))]);r=o&32/* State */?this[n]:a.$hostElement$[n];setValue(this,n,r,e);return}{if((t&1/* isElementConstructor */)===0||(e.o[n][0]&4096/* Setter */)===0){setValue(this,n,r,e);return}var s=parsePropertyValue(r,o,!!(e.u&64/* formAssociated */));if(a.l){var i=a.l[n];if(!a.i.get(n)&&i){a.i.set(n,i)}a.l[n]=s;setValue(this,n,a.l[n],e)}else{a.i.set(n,s)}}}})}else if(t&1/* isElementConstructor */&&o&64/* Method */){Object.defineProperty(a,n,{value:function(){var r=[];for(var e=0;e<arguments.length;e++){r[e]=arguments[e]}var t;var o=getHostRef(this);return(t=o==null?void 0:o.v)==null?void 0:t.then((function(){var e;return(e=o.l)==null?void 0:e[n].apply(e,r)}))}})}}));if(t&1/* isElementConstructor */){var s=new Map;a.attributeChangedCallback=function(r,t,n){var o=this;plt.jmp((function(){var l;var u=s.get(r);var c=getHostRef(o);if(o.hasOwnProperty(u)&&BUILD.lazyLoad){n=o[u];delete o[u]}if(a.hasOwnProperty(u)&&typeof o[u]==="number"&&// cast type to number to avoid TS compiler issues
o[u]==n){return}else if(u==null){var f=c==null?void 0:c.u;if(c&&f&&!(f&8/* isConstructingInstance */)&&n!==t){var d=c.l;var p=(l=e.q)==null?void 0:l[r];p==null?void 0:p.forEach((function(e){var o=Object.entries(e)[0],a=o[0],i=o[1];if(d[a]!=null&&(f&128/* isWatchReady */||i&1/* Immediate */)){d[a].call(d,n,t,r)}}))}return}var v=i.find((function(r){var e=r[0];return e===u}));var b=v?v[1][0]:0;var m=b&4/* Boolean */;if(b&512/* ReflectAttr */&&b&8/* Any */&&// a complex value is never written to an attribute, so a change while the prop holds
// one is always external
!isComplexType(o[u])&&reflectedAttrValue(o[u])===n){return}var y=m&&n===null&&o[u]===void 0;if(m){var h=!!(e.u&64/* formAssociated */);n=n===null||n==="false"&&!h?false:true}var E=Object.getOwnPropertyDescriptor(a,u);if(!y&&n!=o[u]&&(!E.get||!!E.set)){o[u]=n}}))};r.observedAttributes=Array.from(
new Set(__spreadArray(__spreadArray([],Object.keys((o=e.q)!=null?o:{}),true),i.filter((function(r){var e=r[0],t=r[1];return t[0]&31}/* HasAttribute */)).map((function(r){var t=r[0],n=r[1];var o;var a=n[1]||t;s.set(a,t);if(n[0]&512/* ReflectAttr */){(o=e.U)==null?void 0:o.push([t,a])}return a})),true)))}}return r};
// src/runtime/initialize-component.ts
var initializeComponent=function(r,e,t,n){return __awaiter(void 0,void 0,void 0,(function(){var n,o,a,i,s,l,u,c,f,d,p,v,b,m;return __generator(this,(function(y){switch(y.label){case 0:y.trys.push([0,7,,8]);if(!((e.u&32/* hasInitializedComponent */)===0))return[3/*break*/,6];e.u|=32/* hasInitializedComponent */;e.u&=-1025/* hasFailedLoad */;a=t.T;if(!a)return[3/*break*/,4];i=loadModule(t,e);if(!(i&&"then"in i))return[3/*break*/,2];s=uniqueTime();return[4/*yield*/,i];case 1:o=y.sent();s();return[3/*break*/,3];case 2:o=i;y.label=3;case 3:if(!o){e.u&=-33/* hasInitializedComponent */;e.Y=((n=e.Y)!=null?n:0)+1;if(e.Y<MAX_LAZY_LOAD_RETRIES){e.u|=1024/* hasFailedLoad */}throw new Error('Constructor for "'.concat(t._,"#").concat(e.G,'" was not found'))}if(!o.isProxied){{t.q=normalizeWatchers(o.watchers);t.X=o.serializers;t.W=o.deserializers}proxyComponent(o,t,2/* proxyState */);o.isProxied=true}l=createTime("createInstance",t._);{e.u|=8/* isConstructingInstance */}try{new o(e)}catch(e){consoleError(e,r)}{e.u&=-9/* isConstructingInstance */;replayPendingSetterValues(e,t)}{e.u|=128/* isWatchReady */}l();u=t.u&4/* hasSlotRelocation */;if(!u){fireConnectedCallback(e.l,r)}else{e.P=true}return[3/*break*/,5];case 4:o=r.constructor;c=r.localName;customElements.whenDefined(c).then((function(){return e.u|=128}/* isWatchReady */));y.label=5;case 5:if(o&&o.style){f=void 0;if(typeof o.style==="string"){f=o.style}d=getScopeId(t);if(!styles.has(d)||BUILD.hotModuleReplacement){p=createTime("registerStyles",t._);registerStyle(d,f,!!(t.u&1/* shadowDomEncapsulation */));p()}}y.label=6;case 6:v=e.F;b=function(){return scheduleUpdate(e,true)};if(v&&v["s-rc"]){v["s-rc"].push(b)}else{b()}return[3/*break*/,8];case 7:m=y.sent();consoleError(m,r);if(e.$){e.$();e.$=void 0}if(e.j&&!(e.u&1024/* hasFailedLoad */)){e.j(r)}return[3/*break*/,8];case 8:return[2/*return*/]}}))}))};var fireConnectedCallback=function(r,e){{safeCall(r,"connectedCallback",void 0,e)}};
// src/runtime/connected-callback.ts
var connectedCallback=function(r){if((plt.u&1/* isTmpDisconnected */)===0){var e=getHostRef(r);if(!e){return}var t=e.t;var n=createTime("connectedCallback",t._);if(!(e.u&1/* hasConnected */)){e.u|=1/* hasConnected */;{if(// TODO(STENCIL-854): Remove code related to legacy shadowDomShim field
t.u&(4/* hasSlotRelocation */|8/* needsShadowDomShim */)){setContentReference(r)}}{var o=r;while(o=o.parentNode||o.host){if(o["s-p"]){attachToAncestor(e,e.F=o);break}}}if(t.o){Object.entries(t.o).map((function(e){var t=e[0],n=e[1][0];if(n&31/* Prop */&&Object.prototype.hasOwnProperty.call(r,t)){var o=r[t];delete r[t];r[t]=o}}))}{initializeComponent(r,e,t)}}else{addHostEventListeners(r,e,t.K);if(e==null?void 0:e.l){fireConnectedCallback(e.l,r)}else if(e.u&1024/* hasFailedLoad */){setTimeout((function(){return initializeComponent(r,e,t)}),LAZY_LOAD_RETRY_INTERVAL_MS)}else if(e==null?void 0:e.h){e.h.then((function(){return fireConnectedCallback(e.l,r)}))}}n()}};var setContentReference=function(r){if(!win.document){return}var e=r["s-cr"]=win.document.createComment("");e["s-cn"]=true;insertBefore(r,e,r.firstChild)};var disconnectInstance=function(r,e){{safeCall(r,"disconnectedCallback",void 0,e||r)}};var disconnectedCallback=function(r){return __awaiter(void 0,void 0,void 0,(function(){var e;return __generator(this,(function(t){if((plt.u&1/* isTmpDisconnected */)===0){e=getHostRef(r);{if(e==null?void 0:e.Z){e.Z.map((function(r){return r()}));e.Z=void 0}}if(e==null?void 0:e.l){disconnectInstance(e.l,r)}else if(e==null?void 0:e.h){e.h.then((function(){return disconnectInstance(e.l,r)}))}}if(rootAppliedStyles.has(r)){rootAppliedStyles.delete(r)}if(r.shadowRoot&&rootAppliedStyles.has(r.shadowRoot)){rootAppliedStyles.delete(r.shadowRoot)}return[2/*return*/]}))}))};
// src/runtime/bootstrap-lazy.ts
var bootstrapLazy=function(r,e){if(e===void 0){e={}}var t;if(!win.document){console.warn("Stencil: No document found. Skipping bootstrapping lazy components.");return}var n=createTime();var o=[];var a=e.exclude||[];var i=win.customElements;var s=win.document.head;var l=s.querySelector("meta[charset]");var u=win.document.createElement("style");var c=[];var f;var d=true;Object.assign(plt,e);plt.C=new URL(e.resourcesUrl||"./",win.document.baseURI).href;var p=false;r.map((function(r){r[1].map((function(e){var t,n;var s={u:e[0],_:e[1],o:e[2],K:e[3]};if(s.u&4/* hasSlotRelocation */){p=true}{s.o=e[2]}{s.K=e[3]}{s.U=[]}{s.q=normalizeWatchers(e[4]);s.X=(t=e[5])!=null?t:{};s.W=(n=e[6])!=null?n:{}}var l=transformTag(s._);var u=/** @class */function(r){__extends(e,r);
// StencilLazyHost
function e(e){var t=r.call(this,e)||this;t.hasRegisteredEventListeners=false;e=t;registerHost(e,s);if(s.u&1/* shadowDomEncapsulation */){{if(!e.shadowRoot){createShadowRoot.call(e,s)}else{if(e.shadowRoot.mode!=="open"){throw new Error("Unable to re-use existing shadow root for ".concat(s._,"! Mode is set to ").concat(e.shadowRoot.mode," but Stencil only supports open shadow roots."))}}}}return t}e.prototype.connectedCallback=function(){var r=this;var e=getHostRef(this);if(!e){return}if(!this.hasRegisteredEventListeners){this.hasRegisteredEventListeners=true;addHostEventListeners(this,e,s.K)}if(f){clearTimeout(f);f=null}if(d){c.push(this)}else{plt.jmp((function(){return connectedCallback(r)}))}};e.prototype.disconnectedCallback=function(){var r=this;plt.jmp((function(){return disconnectedCallback(r)}));nextTick((function(){var e;var t=getHostRef(r);if(!t){return}var n=c.findIndex((function(e){return e===r}));if(n>-1){c.splice(n,1)}if(((e=t==null?void 0:t.D)==null?void 0:e.V)instanceof Node&&!t.D.V.isConnected){delete t.D.V}}))};e.prototype.componentOnReady=function(){var r;return(r=getHostRef(this))==null?void 0:r.h};return e}(HTMLElement);if(s.u&64/* formAssociated */){u.formAssociated=true}s.T=r[0];if(!a.includes(l)&&!i.get(l)){o.push(l);i.define(l,proxyComponent(u,s,1/* isElementConstructor */))}}))}));if(o.length>0){if(p){u.textContent+=SLOT_FB_CSS}{u.textContent+=o.sort()+HYDRATED_CSS}if(u.innerHTML.length){u.setAttribute("data-styles","");var v=(t=plt.N)!=null?t:queryNonceMetaTagContent(win.document);if(v!=null){u.setAttribute("nonce",v)}s.insertBefore(u,l?l.nextSibling:s.firstChild)}}d=false;if(c.length){c.map((function(r){return r.connectedCallback()}))}else{{plt.jmp((function(){return f=setTimeout(appDidLoad,30)}))}}n()};var addHostEventListeners=function(r,e,t,n){if(t&&win.document){t.map((function(t){var n=t[0],o=t[1],a=t[2];var i=getHostListenerTarget(win.document,r,n);var s=hostListenerProxy(e,a);var l=hostListenerOpts(n);plt.ael(i,o,s,l);(e.Z=e.Z||[]).push((function(){return plt.rel(i,o,s,l)}))}))}};var hostListenerProxy=function(r,e){return function(t){var n;try{{if(r.u&256/* isListenReady */){(n=r.l)==null?void 0:n[e](t)}else{(r.B=r.B||[]).push([e,t])}}}catch(e){consoleError(e,r.$hostElement$)}}};var getHostListenerTarget=function(r,e,t){if(t&8/* TargetWindow */){return win}if(t&16/* TargetBody */){return r.body}return e};var hostListenerOpts=function(r){return supportsListenerOptions?{passive:(r&1/* Passive */)!==0,capture:(r&2/* Capture */)!==0}:(r&2/* Capture */)!==0};
// src/runtime/nonce.ts
var setNonce=function(r){return plt.N=r};
// src/runtime/tag-transform.ts
var tagTransformer=void 0;function transformTag(r){if(!tagTransformer)return r;return tagTransformer(r)}function setTagTransformer(r){if(tagTransformer){console.warn("\n      A tagTransformer has already been set. \n      Overwriting it may lead to error and unexpected results if your components have already been defined.\n    ")}tagTransformer=r}export{Host as H,NAMESPACE as N,setTagTransformer as a,bootstrapLazy as b,createEvent as c,forceUpdate as f,getElement as g,h,promiseResolve as p,registerInstance as r,setNonce as s,transformTag as t,win as w};