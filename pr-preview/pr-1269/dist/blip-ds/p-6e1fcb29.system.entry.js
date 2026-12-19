var __awaiter=this&&this.__awaiter||function(t,n,e,r){function i(t){return t instanceof e?t:new e((function(n){n(t)}))}return new(e||(e=Promise))((function(e,o){function u(t){try{s(r.next(t))}catch(t){o(t)}}function c(t){try{s(r["throw"](t))}catch(t){o(t)}}function s(t){t.done?e(t.value):i(t.value).then(u,c)}s((r=r.apply(t,n||[])).next())}))};var __generator=this&&this.__generator||function(t,n){var e={label:0,sent:function(){if(o[0]&1)throw o[1];return o[1]},trys:[],ops:[]},r,i,o,u=Object.create((typeof Iterator==="function"?Iterator:Object).prototype);return u.next=c(0),u["throw"]=c(1),u["return"]=c(2),typeof Symbol==="function"&&(u[Symbol.iterator]=function(){return this}),u;function c(t){return function(n){return s([t,n])}}function s(c){if(r)throw new TypeError("Generator is already executing.");while(u&&(u=0,c[0]&&(e=0)),e)try{if(r=1,i&&(o=c[0]&2?i["return"]:c[0]?i["throw"]||((o=i["return"])&&o.call(i),0):i.next)&&!(o=o.call(i,c[1])).done)return o;if(i=0,o)c=[c[0]&2,o.value];switch(c[0]){case 0:case 1:o=c;break;case 4:e.label++;return{value:c[1],done:false};case 5:e.label++;i=c[1];c=[0];continue;case 7:c=e.ops.pop();e.trys.pop();continue;default:if(!(o=e.trys,o=o.length>0&&o[o.length-1])&&(c[0]===6||c[0]===2)){e=0;continue}if(c[0]===3&&(!o||c[1]>o[0]&&c[1]<o[3])){e.label=c[1];break}if(c[0]===6&&e.label<o[1]){e.label=o[1];o=c;break}if(o&&e.label<o[2]){e.label=o[2];e.ops.push(c);break}if(o[2])e.ops.pop();e.trys.pop();continue}c=n.call(t,e)}catch(t){c=[6,t];i=0}finally{r=o=0}if(c[0]&5)throw c[1];return{value:c[0]?c[1]:void 0,done:true}}};System.register(["./p-DuRf6Kv_.system.js"],(function(t){"use strict";var n,e,r,i,o;return{setters:[function(t){n=t.t;e=t.r;r=t.h;i=t.H;o=t.g}],execute:function(){var u=function(){return":host{width:100%;border-radius:8px;-webkit-box-sizing:border-box;box-sizing:border-box;padding:16px;display:-ms-flexbox;display:flex;-ms-flex-pack:justify;justify-content:space-between}:host ::slotted(".concat(n("bds-step"),":last-child){-ms-flex:inherit;flex:inherit}::slotted(.stepper__container__divisor){-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-item-align:center;align-self:center;height:1.5px;background:var(--color-content-disable, rgb(89, 89, 89));margin:0px 8px;min-width:24px}::slotted(.stepper__container__divisor--completed){border-top:2px solid var(--color-primary, rgb(30, 107, 241))}")};var c=t("bds_stepper",/** @class */function(){function t(t){e(this,t)}t.prototype.connectedCallback=function(){var t=this;this.childOptions.forEach((function(n,e){n.index=e;if(e===t.childOptions.length-1){n.last=true}}))};t.prototype.componentDidLoad=function(){this.renderLine()};
/**
                 * Set the active step
                 *
                 * @param index The index of the step to be set as active
                 * @returns void
                 */t.prototype.setActiveStep=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.resetActiveSteps();this.childOptions[t].active=true;return[2/*return*/]}))}))};
/**
                 * Set the completed step
                 *
                 * @param index The index of the step to be set as completed
                 * @returns void
                 */t.prototype.setCompletedStep=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.childOptions[t].completed=true;return[2/*return*/]}))}))};
/**
                 * Returns the active step
                 *
                 * @returns HTMLBdsStepElement
                 */t.prototype.getActiveStep=function(){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(t){return[2/*return*/,this.childOptions.find((function(t){return t.active===true})).index]}))}))};
/**
                 * Reset all active steps
                 *
                 * @returns void
                 */t.prototype.resetActiveSteps=function(){return __awaiter(this,void 0,void 0,(function(){var t,n,e;return __generator(this,(function(r){for(t=0,n=this.childOptions;t<n.length;t++){e=n[t];e.active=false}return[2/*return*/]}))}))};
/**
                 * Reset all completed steps
                 *
                 * @returns void
                 */t.prototype.resetCompletedSteps=function(){return __awaiter(this,void 0,void 0,(function(){var t,n,e;return __generator(this,(function(r){for(t=0,n=this.childOptions;t<n.length;t++){e=n[t];e.completed=false}return[2/*return*/]}))}))};Object.defineProperty(t.prototype,"childOptions",{get:function(){return Array.from(this.el.querySelectorAll("".concat(n("bds-step"))))},enumerable:false,configurable:true});t.prototype.renderLine=function(){var t=this;var e=document.createElement(n("div"));e.classList.add("stepper__container__divisor");Array.from(this.childOptions).forEach((function(n,r){if(t.childOptions.length-1!=r){n.insertAdjacentHTML("afterend",e.outerHTML)}}))};t.prototype.render=function(){return r(i,{key:"a9bc842ca6db8036019a5b167aa34188dd78380c",class:"stepper__container"},r("slot",{key:"0b0d27b12ddd5c93e64708c10dd3832f4f709c08"}))};Object.defineProperty(t.prototype,"el",{get:function(){return o(this)},enumerable:false,configurable:true});return t}());c.style=u()}}}));