var __awaiter=this&&this.__awaiter||function(t,n,i,o){function r(t){return t instanceof i?t:new i((function(n){n(t)}))}return new(i||(i=Promise))((function(i,e){function a(t){try{s(o.next(t))}catch(t){e(t)}}function u(t){try{s(o["throw"](t))}catch(t){e(t)}}function s(t){t.done?i(t.value):r(t.value).then(a,u)}s((o=o.apply(t,n||[])).next())}))};var __generator=this&&this.__generator||function(t,n){var i={label:0,sent:function(){if(e[0]&1)throw e[1];return e[1]},trys:[],ops:[]},o,r,e,a=Object.create((typeof Iterator==="function"?Iterator:Object).prototype);return a.next=u(0),a["throw"]=u(1),a["return"]=u(2),typeof Symbol==="function"&&(a[Symbol.iterator]=function(){return this}),a;function u(t){return function(n){return s([t,n])}}function s(u){if(o)throw new TypeError("Generator is already executing.");while(a&&(a=0,u[0]&&(i=0)),i)try{if(o=1,r&&(e=u[0]&2?r["return"]:u[0]?r["throw"]||((e=r["return"])&&e.call(r),0):r.next)&&!(e=e.call(r,u[1])).done)return e;if(r=0,e)u=[u[0]&2,e.value];switch(u[0]){case 0:case 1:e=u;break;case 4:i.label++;return{value:u[1],done:false};case 5:i.label++;r=u[1];u=[0];continue;case 7:u=i.ops.pop();i.trys.pop();continue;default:if(!(e=i.trys,e=e.length>0&&e[e.length-1])&&(u[0]===6||u[0]===2)){i=0;continue}if(u[0]===3&&(!e||u[1]>e[0]&&u[1]<e[3])){i.label=u[1];break}if(u[0]===6&&i.label<e[1]){i.label=e[1];e=u;break}if(e&&i.label<e[2]){i.label=e[2];i.ops.push(u);break}if(e[2])i.ops.pop();i.trys.pop();continue}u=n.call(t,i)}catch(t){u=[6,t];r=0}finally{o=e=0}if(u[0]&5)throw u[1];return{value:u[0]?u[1]:void 0,done:true}}};import{r as registerInstance,c as createEvent,t as transformTag,h,H as Host,g as getElement}from"./index-DUwG7Zwx.js";import{i as isUaiIcon}from"./uai-icons-CpfEyjiZ.js";import{w as warnOnce}from"./deprecation-B4L0JRQZ.js";import{l as linkRel}from"./link-rel-BLeiWaTr.js";var uaiButtonCss=function(){return':host{display:-ms-inline-flexbox;display:inline-flex;position:relative;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;max-width:100%;vertical-align:middle}:host(.uai-button--block){display:-ms-flexbox;display:flex;width:100%}:host(.uai-button--group){width:auto}.button{--button-height:var(--uai-control-height-medium, 2.5rem);--button-padding-x:var(--uai-spacing-sm, 0.75rem);--button-radius:var(--uai-radius-lg, 0.75rem);--button-icon-size:var(--uai-sizing-lg, 1.5rem);--button-bg:transparent;--button-bg-hover:var(--button-bg);--button-bg-pressed:var(--button-bg);--button-fg:var(--uai-content-primary, #242729);--button-border:transparent;--button-overlay-hover:transparent;--button-overlay-pressed:transparent;position:relative;display:-ms-inline-flexbox;display:inline-flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;gap:var(--uai-spacing-xs, 0.5rem);-webkit-box-sizing:border-box;box-sizing:border-box;min-width:0;min-height:var(--button-height);margin:0;padding:0 var(--button-padding-x);border:var(--uai-border-width-default, 1px) solid var(--button-border);border-radius:var(--button-radius);background-color:var(--button-bg);color:var(--button-fg);white-space:nowrap;text-decoration:none;cursor:pointer;-webkit-appearance:none;-moz-appearance:none;appearance:none;outline:none;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.button{-webkit-transition:none;transition:none}}.button::after{content:"";position:absolute;inset:calc(-1 * var(--uai-border-width-default, 1px));border-radius:inherit;background-color:transparent;pointer-events:none;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.button::after{-webkit-transition:none;transition:none}}.button:hover{background-color:var(--button-bg-hover)}.button:hover::after{background-color:var(--button-overlay-hover)}.button:active,.button.button--active{background-color:var(--button-bg-pressed)}.button:active::after,.button.button--active::after{background-color:var(--button-overlay-pressed)}.button:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}.button:disabled,.button.button--disabled{opacity:var(--uai-opacity-disabled, 0.5);cursor:not-allowed}.button:disabled,.button.button--disabled,.button.button--loading{background-color:var(--button-bg)}.button:disabled::after,.button.button--disabled::after,.button.button--loading::after{background-color:transparent}.button.button--loading{cursor:progress}.button--size-compact{--button-height:var(--uai-control-height-compact, 1.5rem);--button-padding-x:var(--uai-spacing-xs, 0.5rem);--button-radius:var(--uai-radius-md, 0.5rem);--button-icon-size:var(--uai-sizing-sm, 1rem)}.button--size-short{--button-height:var(--uai-control-height-short, 2rem);--button-icon-size:var(--uai-sizing-md, 1.25rem)}.button--size-large{--button-height:var(--uai-control-height-large, 3.5rem);--button-padding-x:var(--uai-spacing-md, 1rem)}.button--icon-only{min-width:var(--button-height);padding:0}.button--solid.button--color-primary{--button-bg:var(--uai-action-primary-default, #242729);--button-bg-hover:var(--uai-action-primary-hover, #181a1b);--button-bg-pressed:var(--uai-action-primary-pressed, #0a0a0a);--button-fg:var(--uai-action-primary-foreground, #ffffff)}.button--solid.button--color-content,.button--solid.button--color-positive,.button--solid.button--color-negative{--button-overlay-hover:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));--button-overlay-pressed:var(--uai-overlay-pressed, rgba(0, 0, 0, 0.16))}.button--solid.button--color-content{--button-bg:var(--uai-content-primary, #242729);--button-fg:var(--uai-surface-background, #f2f3f3)}.button--solid.button--color-positive{--button-bg:var(--uai-action-positive, #047857);--button-fg:var(--uai-action-positive-foreground, #ffffff)}.button--solid.button--color-negative{--button-bg:var(--uai-action-destructive, #cf0022);--button-fg:var(--uai-action-destructive-foreground, #ffffff)}.button--outline,.button--text{--button-bg:transparent;--button-bg-hover:var(--uai-action-outline-hover, #f2f3f3);--button-bg-pressed:var(--uai-action-outline-pressed, #e4e6e7)}.button--outline.button--color-primary,.button--text.button--color-primary{--button-fg:var(--uai-action-primary-default, #242729)}.button--outline.button--color-content,.button--text.button--color-content{--button-fg:var(--uai-content-primary, #242729)}.button--outline.button--color-positive,.button--text.button--color-positive{--button-fg:var(--uai-feedback-success, #047857)}.button--outline.button--color-negative,.button--text.button--color-negative{--button-fg:var(--uai-action-destructive, #cf0022)}.button--outline.button--color-primary,.button--outline.button--color-positive,.button--outline.button--color-negative{--button-border:var(--button-fg)}.button--outline.button--color-content{--button-border:var(--uai-border-input, #adb4b8)}.button--outline.button--color-content:hover:not(:disabled):not(.button--disabled):not(.button--loading),.button--outline.button--color-content:active:not(:disabled):not(.button--disabled):not(.button--loading){--button-border:var(--uai-content-secondary, #5f676d)}.button--outline.button--color-content:disabled,.button--outline.button--color-content.button--disabled{--button-border:var(--uai-border-default, #e4e6e7)}.button--justify-space-between{-ms-flex-pack:justify;justify-content:space-between}.button--position-row-first{border-top-right-radius:0;border-bottom-right-radius:0}.button--position-row-middle,.button--position-column-middle{border-radius:0}.button--position-row-last{border-top-left-radius:0;border-bottom-left-radius:0}.button--position-column-first{border-bottom-left-radius:0;border-bottom-right-radius:0}.button--position-column-last{border-top-left-radius:0;border-top-right-radius:0}.button__typo{--uai-typo-color:currentColor}.button__label{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;min-width:0}.button__label--hidden{display:none}.button__group{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}.button__icon,.button__spinner{-ms-flex-negative:0;flex-shrink:0;pointer-events:none}.button__icon{--uai-icon-size:var(--button-icon-size);color:inherit}.button__spinner{-webkit-box-sizing:border-box;box-sizing:border-box;width:var(--button-icon-size);height:var(--button-icon-size);border:var(--uai-border-width-thick, 2px) solid currentColor;border-right-color:transparent;border-radius:var(--uai-radius-full, 624.9375rem);-webkit-animation:uai-button-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite;animation:uai-button-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite}@media (prefers-reduced-motion: reduce){.button__spinner{-webkit-animation:none;animation:none}}@-webkit-keyframes uai-button-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-button-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}:host(.uai-button--group) .button{--button-border:transparent;border-radius:0}:host(.uai-button--group) .button:focus-visible{outline-offset:calc(-1 * var(--uai-spacing-3xs, 0.125rem))}'};var VARIANTS=["solid","outline","text"];var COLORS=["primary","content","negative","positive"];var SIZES=["compact","short","medium","large"];var JUSTIFY=["center","space-between"];var ICON_SIZE={compact:"x-small",short:"small",medium:"medium",large:"medium"};
// Legacy bds-button values, mapped to the closest current pair (migration guide, table 3.1).
var LEGACY_VARIANTS={primary:{variant:"solid",color:"primary"},secondary:{variant:"outline",color:"content"},"secondary--white":{variant:"outline",color:"content"},tertiary:{variant:"text",color:"content"},ghost:{variant:"text",color:"content"},dashed:{variant:"outline",color:"content"},facebook:{variant:"outline"},delete:{variant:"solid",color:"negative"}};var LEGACY_SIZES={tall:"large",standard:"medium"};var supported=function(t,n,i,o){if(i.includes(n))return n;return o};var hasThemeRoot=function(t){var n=t;while(n){if(n.nodeType===Node.ELEMENT_NODE&&n.hasAttribute("data-uai-theme"))return true;n=n.parentNode||n.host||null}return false};var UaiButton=/** @class */function(){function t(t){var n=this;registerInstance(this,t);this.uaiClick=createEvent(this,"uaiClick");this.direction="row";this.hasLabel=true;
/**
         * If true, the button takes the full width of its container.
         */this.block=false;
/**
         * If true, the button takes the full width of its container with centered content.
         */this.fullWidth=false;
/**
         * Horizontal alignment of the button content. Can be one of:
         * 'center' (default), 'space-between' (left content to the left, right content to the right).
         */this.justifyContent="center";
/**
         * If true, the button is disabled.
         */this.disabled=false;
/**
         * Color of the button. Can be one of:
         * 'primary', 'content', 'negative', 'positive'.
         */this.color="primary";
/**
         * Size of the button. Can be one of:
         * 'compact' (`control-height/compact`), 'short' (`control-height/short`), 'medium' (`control-height/medium`), 'large' (`control-height/large`).
         * The legacy bds-button values are deprecated and still accepted with a warning: 'tall' renders 'large' and 'standard' renders 'medium'.
         */this.size="medium";
/**
         * Visual style of the button. Can be one of:
         * 'solid', 'outline', 'text'.
         * The legacy bds-button values are deprecated and still accepted with a warning, mapped to their current pair:
         * 'primary' (solid primary), 'secondary' and 'secondary--white' (outline content), 'tertiary' and 'ghost' (text content),
         * 'delete' (solid negative), 'dashed' (outline content) and 'facebook' (outline). An explicit color wins over the mapped one.
         */this.variant="solid";
/**
         * Icon rendered before the label. Uses the bds-icon component. Takes precedence over iconLeft.
         */this.icon=null;
/**
         * Icon rendered before the label. Uses the bds-icon component.
         */this.iconLeft=null;
/**
         * Icon rendered after the label. Uses the bds-icon component.
         */this.iconRight=null;
/**
         * If true, renders an 'arrow-right' icon after the label.
         */this.arrow=false;
/**
         * Address the button leads to. With it, the button renders a link (an `a` element) with the same look: it opens in another
         * tab with the browser's own gestures (right click, Ctrl+click, the middle button). Use for navigation; keep the button for
         * actions. uaiClick still fires with the native click, so an app router can call `preventDefault()` on a plain click and
         * navigate itself. Disabled or loading, the link has no address.
         */this.href=null;
/**
         * Where the link opens, such as `_blank` for another tab. Only with href.
         */this.target=null;
/**
         * Relationship of the link to the page it leads to. Only with href; `noopener` is added for `_blank`.
         */this.rel=null;
/**
         * Type of the button. Can be one of:
         * 'button', 'submit', 'reset'. 'submit' and 'reset' act on the enclosing form.
         */this.type="button";
/**
         * Theme of the icons. Can be one of:
         * 'outline', 'solid'.
         */this.iconTheme="outline";
/**
         * Type of the icons. Can be one of:
         * 'icon', 'logo', 'emoji'.
         */this.typeIcon="icon";
/**
         * If true, shows a loading spinner and blocks uaiClick.
         */this.loading=false;
/**
         * Accessible name of the button. Required when the button has no visible label.
         */this.ariaLabel=null;
/**
         * Expansion state of a controlled panel. Use on disclosure actions; pair with an overlay; avoid on unrelated buttons.
         */this.ariaExpanded=null;
/**
         * Type of popup the button opens. Use on activators of menus, listboxes and dialogs, such as uai-dropdown; pair with
         * aria-expanded; avoid on buttons that do not open a popup.
         */this.ariaHaspopup=null;
/**
         * Ids of the elements the button controls, separated by spaces, such as the uai-datepicker it opens. Use on
         * activators of a panel; pair with aria-expanded; avoid on buttons that do not control another element. The ids are
         * looked up in the button's document or shadow root.
         */this.ariaControls=null;
/**
         * Data test is the prop to specifically test the component action object.
         */this.dataTest=null;
/** Whether the consumer chose a color; a legacy variant only sets the color when it did not. */this.colorIsExplicit=false;this.updateHasLabel=function(){n.hasLabel=Array.from(n.el.childNodes).some((function(t){return t.nodeType===Node.ELEMENT_NODE?true:t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!==""}))};this.handleClick=function(t){if(n.disabled||n.isLoading){t.preventDefault();t.stopPropagation();return}n.uaiClick.emit(t);if(!n.href)n.actOnForm()}}
/**
     * Focuses the native button (or link). Use to restore keyboard focus; pair with overlays; avoid accessing the button Shadow DOM.
     */t.prototype.setFocus=function(){return __awaiter(this,void 0,void 0,(function(){var t,n;return __generator(this,(function(i){(n=(t=this.el.shadowRoot)===null||t===void 0?void 0:t.querySelector(".button"))===null||n===void 0?void 0:n.focus();return[2/*return*/]}))}))};
/**
     * Sets the active (pressed) state of the button.
     */t.prototype.isActive=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.active=t;return[2/*return*/]}))}))};
/**
     * Sets the position of the button inside a group.
     */t.prototype.setPosition=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.position=t;return[2/*return*/]}))}))};
/**
     * Sets the direction of the group the button belongs to.
     */t.prototype.setDirection=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.direction=t;return[2/*return*/]}))}))};
/**
     * Sets the size of the button.
     */t.prototype.setSize=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.size=t;return[2/*return*/]}))}))};
/**
     * Sets the color of the button.
     */t.prototype.setColor=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.color=t;return[2/*return*/]}))}))};
/**
     * Sets the variant of the button.
     */t.prototype.setVariant=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.variant=t;return[2/*return*/]}))}))};t.prototype.colorChanged=function(){this.colorIsExplicit=true};t.prototype.warnDeprecated=function(){};t.prototype.componentWillLoad=function(){this.colorIsExplicit=this.el.hasAttribute("color")||this.color!=null&&this.color!=="primary";this.warnDeprecated();this.updateHasLabel()};t.prototype.componentDidLoad=function(){if(!hasThemeRoot(this.el)){warnOnce("uai-button","theme-root","No [data-uai-theme] ancestor found. Wrap UAI components in <uai-theme-provider>.")}};t.prototype.componentDidRender=function(){this.linkControls()};
/**
     * aria-controls on the native button, inside the shadow root, cannot name ids of the page, so the controlled elements
     * are linked by element reference (ARIA element reflection), which may point to elements of an ancestor tree.
     */t.prototype.linkControls=function(){var t;var n=(t=this.el.shadowRoot)===null||t===void 0?void 0:t.querySelector(".button");if(!n||!("ariaControlsElements"in n))return;var i=this.el.getRootNode();var o=(this.ariaControls||"").split(" ").filter(Boolean).map((function(t){var n;return(n=i.getElementById)===null||n===void 0?void 0:n.call(i,t)})).filter(Boolean);n.ariaControlsElements=o.length?o:null};Object.defineProperty(t.prototype,"isLoading",{get:function(){return!!(this.loading||this.bdsLoading)},enumerable:false,configurable:true});
/** Current variant and color; a legacy bds-button variant maps to its pair, and an explicit color wins. */t.prototype.resolveVariantAndColor=function(){var t;var n=supported("color",this.color,COLORS,"primary");var i=String((t=this.variant)!==null&&t!==void 0?t:"solid");if(VARIANTS.includes(i))return{variant:i,color:n};var o=LEGACY_VARIANTS[i];if(!o)return{variant:supported("variant",i,VARIANTS,"solid"),color:n};var r=this.colorIsExplicit?n:o.color||n;return{variant:o.variant,color:r}};
/** Current size; a legacy bds-button size maps to its equivalent. */t.prototype.resolveSize=function(){var t;var n=String((t=this.size)!==null&&t!==void 0?t:"medium");var i=LEGACY_SIZES[n];if(!i)return supported("size",n,SIZES,"medium");return i};
// The native button lives in the shadow root, outside the light-DOM form, so a temporary native button
// inside the form performs the submit or reset (keeping validation and the submit event).
t.prototype.actOnForm=function(){if(this.type==="button")return;var t=this.el.closest("form");if(!t)return;var n=document.createElement(transformTag("button"));n.type=this.type;n.style.display="none";t.appendChild(n);n.click();n.remove()};t.prototype.renderIcon=function(t,n,i){var o;var r=this.iconTheme==="solid"?"solid":"outline";var e=(o={button__icon:true},o["button__icon--".concat(i)]=true,o);if(this.typeIcon==="icon"&&isUaiIcon(r,t)){return h("uai-icon",{class:e,name:t,theme:r,"aria-hidden":"true"})}warnOnce("uai-button","icon:".concat(r,":").concat(this.typeIcon,":").concat(t),'"'.concat(t,'" is not in the UAI icon set (theme "').concat(r,'", type "').concat(this.typeIcon,'"). Falling back to the legacy bds-icon, which is deprecated here.'));return h("bds-icon",{class:e,name:t,theme:this.iconTheme,type:this.typeIcon,color:"inherit",size:ICON_SIZE[n],"aria-hidden":"true"})};t.prototype.render=function(){var t;var n=this.resolveVariantAndColor(),i=n.variant,o=n.color;var r=this.resolveSize();var e=this.isLoading;var a=supported("justifyContent",this.justifyContent,JUSTIFY,"center");var u=this.icon||this.iconLeft;var s=this.arrow?"arrow-right":this.iconRight;var b=!this.hasLabel&&!!(u||s);if(b&&!this.ariaLabel){warnOnce("uai-button","icon-only-accessible-name","Icon-only buttons require an aria-label.")}var c=e?h("span",{class:"button__spinner","aria-hidden":"true"}):u?this.renderIcon(u,r,"left"):null;var l=s&&!(b&&e)?this.renderIcon(s,r,"right"):null;var d=h("span",{class:{button__label:true,"button__label--hidden":!this.hasLabel}},h("uai-typo",{class:"button__typo",tag:"span",variant:r==="compact"?"caption":"body-base",bold:"medium",margin:false,noWrap:true},h("slot",{onSlotchange:this.updateHasLabel})));var f=this.groupIcon&&a==="space-between"&&c;var v=(t={button:true},t["button--".concat(i)]=true,t["button--color-".concat(o)]=true,t["button--size-".concat(r)]=true,t["button--justify-".concat(a)]=true,t["button--position-".concat(this.direction,"-").concat(this.position)]=!!this.position,t["button--icon-only"]=b,t["button--active"]=!!this.active,t["button--loading"]=e,t);var p=[f?h("span",{class:"button__group"},c,d):[c,d],l];var g={"uai-button--block":this.block||this.fullWidth,"uai-button--group":!!this.position};if(this.href){
// A link: no address while disabled or loading (it does not navigate, and says so).
var m=this.disabled||e;var y=linkRel(this.target,this.rel);return h(Host,{class:g},h("a",{class:Object.assign(Object.assign({},v),{"button--disabled":this.disabled}),part:"button",href:m?undefined:this.href,target:m?undefined:this.target||undefined,rel:m?undefined:y,role:m?"link":undefined,"aria-disabled":m?"true":undefined,"aria-busy":e?"true":undefined,"aria-label":this.ariaLabel||undefined,"data-test":this.dataTest,onClick:this.handleClick},p))}return h(Host,{class:g},h("button",{class:v,part:"button",type:"button",disabled:this.disabled,"aria-disabled":e?"true":undefined,"aria-busy":e?"true":undefined,"aria-label":this.ariaLabel||undefined,"aria-expanded":this.ariaExpanded,"aria-haspopup":this.ariaHaspopup||undefined,"aria-pressed":this.active===undefined?undefined:String(this.active),"data-test":this.dataTest,onClick:this.handleClick},p))};Object.defineProperty(t.prototype,"el",{get:function(){return getElement(this)},enumerable:false,configurable:true});Object.defineProperty(t,"watchers",{get:function(){return{color:[{colorChanged:0}],groupIcon:[{warnDeprecated:0}],bdsLoading:[{warnDeprecated:0}],bdsLoadingVariant:[{warnDeprecated:0}],bdsLoadingColor:[{warnDeprecated:0}]}},enumerable:false,configurable:true});return t}();UaiButton.style=uaiButtonCss();export{UaiButton as uai_button};