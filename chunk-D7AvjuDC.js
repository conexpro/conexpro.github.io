import{t as Ee}from"./chunk-DF46NCXY.js";import{$ as Fx,$t as Ut,An as dg,Ar as ug,B as Cx,Bt as Ro,Cn as ce,Cr as sp,D as $r,Dr as te$1,Dt as Nq,En as ct$1,Et as No,Fn as f,Gr as yh,Ht as Se,I as By,It as QT,Kr as yt$1,Kt as TE,Ln as fS,Lt as Qe,Mn as eA,N as BT,Nn as ee,Nr as v,Nt as Px,Ot as Ns,Pn as ep,Pr as vo,Pt as Py,Rt as Qy,St as Mr,T as $R,Tn as cp,Wt as Sx,X as Ey,Z as FT,Zn as ip,_ as b,ar as le,bn as bc,ct as Ie,dn as YT,dt as K,et as Fy,fn as Yo,ft as Ki,gn as a6,gt as Lc,jn as dt$1,jt as Pc,kn as db,ln as Xi,lr as mn,lt as Ir,m as H$1,mr as pp,mt as L,nt as H,ot as Hz,p as o,pr as op,qn as hn,qr as yx,sr as mS,st as Ia,tn as VT,tr as kc,tt as GT,ur as nD,v as v$1,vt as Ly,xn as be,xt as Mo,yn as ap,yr as rp,yt as M6,zn as fp}from"./main-TPEGYDOW.js";import{t as te$2}from"./chunk-DnG78Ds9.js";import"./chunk-CHF9JwqI.js";import{a as Xe$1,r as He,t as $e}from"./chunk-Bp6WgbCs.js";import"./chunk-hUuCIKB0.js";import{a as ht$1,i as hi,o as ut$1}from"./chunk-B5TKOAFb.js";import"./chunk-DBC79Did.js";import{n as o$1}from"./chunk-Cl-ihuvj.js";import{n as He$1}from"./chunk-C6XcAYia.js";var $=class{source;value;constructor(n,e){this.source=n,this.value=e}};var et={provide:He$1,useExisting:Ia(()=>te),multi:!0};var Ze=new v(`MatRadioGroup`);var tt=new v(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})});var te=(()=>{class t{_changeDetector=f(Xi);_value=null;_name=f(Ns).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new ee;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(r=>{r.checked=this.value===r.value,r.checked&&(this._selected=r)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new $(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(r){return new(r||t)};static ɵdir=ce({type:t,selectors:[[`mat-radio-group`]],contentQueries:function(r,s,_){if(r&1&&rp(_,O,5),r&2){let c;ip(c=sp())&&(s._radios=c)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,le],required:[2,`required`,`required`,le],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,le]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[Lc([et,{provide:Ze,useExisting:t}])]})}return t})();var O=(()=>{class t{_elementRef=f(te$1);_changeDetector=f(Xi);_focusMonitor=f(yh);_radioDispatcher=f(o$1);_defaultOptions=f(tt,{optional:!0});_ngZone=f(L);_renderer=f(yt$1);_uniqueId=f(Ns).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new ee;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=Yo();_injector=f(H);constructor(){f(dt$1).load(nD);let e=f(Ze,{optional:!0}),r=f(new Ro(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,r&&(this.tabIndex=Qy(r,0))}focus(e,r){r?this._focusMonitor.focusVia(this._inputElement,r,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,r)=>{e!==this.id&&r===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new $(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let r=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),r&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,r;if(!e||!e.selected||this.disabled?r=this.tabIndex:r=e.selected===this?this.tabIndex:-1,r!==this._previousTabIndex){let s=this._inputElement?.nativeElement;s&&(s.setAttribute(`tabindex`,r+``),this._previousTabIndex=r,Ut(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===s&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===s&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(r){return new(r||t)};static ɵcmp=(function(){let e=[`input`],r=[`formField`];return Se({type:t,selectors:[[`mat-radio-button`]],viewQuery:function(c,l){if(c&1&&op(e,5)(r,7,te$1),c&2){let T;ip(T=sp())&&(l._inputElement=T.first),ip(T=sp())&&(l._rippleTrigger=T.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(c,l){c&1&&Pc(`focus`,function(){return l._inputElement.nativeElement.focus()}),c&2&&(hn(`id`,l.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),ct$1(`mat-primary`,l.color===`primary`)(`mat-accent`,l.color===`accent`)(`mat-warn`,l.color===`warn`)(`mat-mdc-radio-checked`,l.checked)(`mat-mdc-radio-disabled`,l.disabled)(`mat-mdc-radio-disabled-interactive`,l.disabledInteractive)(`_mat-animation-noopable`,l._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,le],tabIndex:[2,`tabIndex`,`tabIndex`,_=>_==null?0:Qy(_)],checked:[2,`checked`,`checked`,le],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,le],required:[2,`required`,`required`,le],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,le]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(c,l){c&1&&(mn(),bc(0,`label`,2,0)(2,`span`,3),kc(3,`span`,4),bc(4,`input`,5,1),Pc(`change`,function(Ke){return l._onInputInteraction(Ke)}),ep(),bc(6,`span`,6),kc(7,`span`,7)(8,`span`,8),ep(),bc(9,`span`,9),kc(10,`span`,10),ep()(),bc(11,`span`,11),Qe(12),ep()()),c&2&&(Ey(`labelPosition`,l.labelPosition)(`for`,l.inputId),Ir(2),ct$1(`mdc-radio--disabled`,l.disabled),Ir(2),Ey(`id`,l.inputId)(`checked`,l.checked)(`disabled`,l.disabled&&!l.disabledInteractive)(`required`,l.required),hn(`name`,l.name)(`value`,l.value)(`aria-label`,l.ariaLabel)(`aria-labelledby`,l.ariaLabelledby)(`aria-describedby`,l.ariaDescribedby)(`aria-disabled`,l.disabled&&l.disabledInteractive?`true`:null),Ir(5),Ey(`matRippleTrigger`,l._rippleTrigger.nativeElement)(`matRippleDisabled`,l._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[Nq,b],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-pressed-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-checked-ripple-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--%NS%mat-radio-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-radio-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-radio-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-radio-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-radio-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-radio-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio--disabled + .mat-internal-form-field-label {
  color: var(--%NS%mat-radio-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-radio-touch-target-size, 48px);
  width: var(--%NS%mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return t})();var Xe=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵmod=Ie({type:t});static ɵinj=be({imports:[O,$r]})}return t})();var ot=(t,n)=>n.prompt;function rt(t,n){if(t&1&&(bc(0,`mat-radio-button`,3),yx(1),ep()),t&2){let e=n.$implicit,r=n.$index,s=YT().$implicit,_=Sx(0);Ey(`value`,r),hn(`data-state`,_===void 0?null:r===s.correct?`right`:_===r?`wrong`:`rest`),Ir(),Py(e)}}function dt(t,n){if(t&1&&(bc(0,`strong`),yx(1),ep(),yx(2)),t&2){let e=YT().$implicit,r=Sx(0);Ki(r===e.correct?`text-success`:`text-error`),Ir(),cp(` `,r===e.correct?`Correct.`:`Not quite.`,` `),Ir(),cp(` `,e.explanation,` `)}}function ct(t,n){if(t&1){let e=GT();By(0),bc(1,`fieldset`,0)(2,`legend`)(3,`span`),yx(4),ep(),yx(5),ep(),bc(6,`mat-radio-group`,2),Pc(`change`,function(s){let _=ug(e).$index,c=YT();return dg(c.answer(_,s.value))}),BT(7,rt,2,3,`mat-radio-button`,3,FT),ep(),bc(9,`p`,4),Mo(10,dt,3,4),ep()()}if(t&2){let e=n.$implicit,r=n.$index,s=Cx(YT().answers()[r]);Ir(4),cp(``,r+1,`.`),Ir(),cp(` `,e.prompt,` `),Ir(),Ey(`value`,s)(`disabled`,s!==void 0),hn(`aria-label`,e.prompt),Ir(),VT(e.options),Ir(3),No(s!==void 0?10:-1)}}function st(t,n){if(t&1){let e=GT();bc(0,`div`,1)(1,`p`)(2,`strong`),yx(3),ep(),yx(4),ep(),bc(5,`button`,5),Pc(`click`,function(){ug(e);let s=YT();return dg(s.answers.set([]))}),yx(6,`Try again`),ep()()}if(t&2){let e=YT();Ir(3),Ly(``,e.score(),`/`,e.questions().length),Ir(),cp(` `,e.score()===e.questions().length?`You know this one.`:`Look at the steps again, then try once more.`,` `)}}var V=class t{questions=Mr.required();passed=Hz();answers=pp({source:this.questions,computation:()=>[]});score=fp(()=>this.questions().filter((n,e)=>this.answers()[e]===n.correct).length);done=fp(()=>this.questions().every((n,e)=>this.answers()[e]!==void 0));answer(n,e){this.answers.update(r=>{let s=[...r];return s[n]=e,s}),this.done()&&this.score()===this.questions().length&&this.passed.emit()}static ɵfac=function(e){return new(e||t)};static ɵcmp=Se({type:t,selectors:[[`cx-quiz`]],hostAttrs:[1,`block`],inputs:{questions:[1,`questions`]},outputs:{passed:`passed`},decls:3,vars:1,consts:[[1,`cx-question`],[`role`,`status`,1,`cx-score`],[3,`change`,`value`,`disabled`],[3,`value`],[`role`,`status`,1,`cx-why`],[`matButton`,`outlined`,`type`,`button`,3,`click`]],template:function(e,r){e&1&&(BT(0,ct,11,7,`fieldset`,0,ot),Mo(2,st,7,3,`div`,1)),e&2&&(VT(r.questions()),Ir(2),No(r.done()?2:-1))},dependencies:[a6,$R,Xe,te,O],encapsulation:2})};var lt=(t,n)=>n.word;var ie=(t,n)=>n.slug;var mt=(t,n)=>n.title;var ut=(t,n)=>n.mistake;var pt=(t,n)=>n.ref;function _t(t,n){if(t&1&&(bc(0,`li`)(1,`a`,29),yx(2),ep()()),t&2){let e=n;Ir(),Ey(`routerLink`,`/phase/`+e.slug),Ir(),Py(e.title)}}function bt(t,n){if(t&1&&(bc(0,`p`,7)(1,`a`,29),yx(2),ep(),bc(3,`span`),yx(4),ep()()),t&2){let e=n;Ir(),Ey(`routerLink`,`/learn/`+e.slug),Ir(),Py(e.title),Ir(2),Ly(`Lesson `,e.step,` of `,e.of)}}function ht(t,n){if(t&1&&(bc(0,`div`)(1,`dt`),yx(2,`When you need it`),ep(),bc(3,`dd`),yx(4),ep()()),t&2){YT();let e=Sx(1);Ir(4),Py(e.when)}}function vt(t,n){if(t&1&&(bc(0,`div`)(1,`dt`),yx(2,`Remember only this`),ep(),bc(3,`dd`,30),yx(4),ep()()),t&2){YT();let e=Sx(1);Ir(4),Py(e.remember)}}function ft(t,n){if(t&1&&(bc(0,`section`,31)(1,`header`,32)(2,`div`)(3,`h2`,33),yx(4),ep(),bc(5,`p`),yx(6,`The orange parts are new in each step. Read one step, look at the picture, go on.`),ep()()(),kc(7,`cx-stepper`,34),ep(),bc(8,`section`,35)(9,`h2`,36),yx(10,`Do you remember it?`),ep(),bc(11,`p`,37),yx(12,`Answer each question in your head. Then tap it to check the step.`),ep(),kc(13,`cx-recall`,34),ep()),t&2){let e=YT();Ir(4),cp(`See it in `,e.steps().length,` steps`),Ir(3),Ey(`steps`,e.steps()),Ir(6),Ey(`steps`,e.steps())}}function yt(t,n){if(t&1&&(bc(0,`p`,39),yx(1),ep()),t&2){let e=YT().$implicit;Ir(),Py(e)}}function gt(t,n){if(t&1&&(kc(0,`div`,40),Px(1,`drawing`)),t&2){let e=YT().$implicit;Ey(`innerHTML`,Fx(1,1,e),fS)}}function xt(t,n){if(t&1&&Mo(0,yt,2,1,`p`,39)(1,gt,2,3,`div`,40),t&2){let e=n.$index,r=n.$count;No(e===r-1?0:1)}}function kt(t,n){if(t&1&&(bc(0,`section`,22)(1,`h2`,38),yx(2),ep(),BT(3,xt,2,1,null,null,FT),ep()),t&2){let e=YT(),r=Sx(1);Ir(2),cp(` `,r.er===`er`?`The ER shapes`:`The EER shapes`,` `),Ir(),VT(e.shapes())}}function Ct(t,n){if(t&1&&(bc(0,`div`)(1,`dt`),yx(2),ep(),bc(3,`dd`),yx(4),ep()()),t&2){let e=n.$implicit;Ir(2),Py(e.word),Ir(2),Py(e.text)}}function St(t,n){if(t&1&&(bc(0,`section`,23)(1,`h2`),yx(2,`Words to know`),ep(),bc(3,`div`)(4,`dl`,41),BT(5,Ct,5,2,`div`,null,lt),ep()()()),t&2){YT();let e=Sx(1);Ir(5),VT(e.notes)}}function It(t,n){if(t&1&&(bc(0,`li`)(1,`a`,29),yx(2),kc(3,`mat-icon`,43),ep(),bc(4,`span`),yx(5),ep()()),t&2){let e=n.$implicit;Ir(),Ey(`routerLink`,`/draw/`+e.slug),Ir(),cp(` How to draw: `,e.title,` `),Ir(3),cp(``,e.steps,` small steps, one example.`)}}function wt(t,n){if(t&1&&(bc(0,`section`,24)(1,`h2`),yx(2,`Draw it yourself`),ep(),bc(3,`div`)(4,`ul`,42),BT(5,It,6,3,`li`,null,ie),ep()()()),t&2){YT();let e=Sx(1);Ir(5),VT(e.draw)}}function Et(t,n){if(t&1&&(bc(0,`section`,25)(1,`h2`),yx(2,`The rest is Pro`),ep(),bc(3,`div`)(4,`p`),yx(5,` The code example, how to do it, the common mistakes and the quiz of this lesson are on our main site. `),ep(),bc(6,`a`,44),yx(7,` Open it on the main site `),kc(8,`mat-icon`,43),ep()()()),t&2){let e=YT(),r=Sx(1);Ir(6),Ey(`href`,e.main+`/c/`+r.ref,db)}}function Nt(t,n){t&1&&kc(0,`cx-code`,53),t&2&&Ey(`code`,n)}function Tt(t,n){if(t&1&&(bc(0,`section`,45)(1,`h2`),yx(2,`See it in code`),ep(),bc(3,`div`)(4,`h3`,51),yx(5),ep(),bc(6,`p`,52),yx(7),ep(),Mo(8,Nt,1,1,`cx-code`,53),ep()()),t&2){let e,r=n,s=YT(2);Ir(5),Py(r.title),Ir(2),Py(r.text),Ir(),No((e=s.code())?8:-1,e)}}function Rt(t,n){if(t&1&&(bc(0,`li`)(1,`span`,54),yx(2),ep(),bc(3,`div`)(4,`h3`),yx(5),ep(),bc(6,`p`),yx(7),ep()()()),t&2){let e=n.$implicit,r=n.$index;Ir(2),Py(r+1),Ir(3),Py(e.title),Ir(2),Py(e.text)}}function zt(t,n){if(t&1&&(bc(0,`li`)(1,`p`)(2,`span`,55),yx(3,`✕`),ep(),bc(4,`span`,56),yx(5,`Mistake: `),ep(),yx(6),ep(),bc(7,`p`)(8,`span`,57),yx(9,`✓`),ep(),bc(10,`span`,56),yx(11,`Do this instead: `),ep(),yx(12),ep()()),t&2){let e=n.$implicit;Ir(6),cp(``,e.mistake,` `),Ir(6),cp(``,e.fix,` `)}}function Lt(t,n){if(t&1){let e=GT();bc(0,`section`,50)(1,`h2`),yx(2,`Now you try`),ep(),bc(3,`div`)(4,`cx-quiz`,58),Pc(`passed`,function(){ug(e);let s=YT(2),_=Sx(1);return dg(s.progress.known.set(_.ref,!0))}),ep()()()}t&2&&(Ir(4),Ey(`questions`,n))}function Mt(t,n){if(t&1&&(Mo(0,Tt,9,3,`section`,45),bc(1,`section`,46)(2,`h2`),yx(3,`How to do it`),ep(),bc(4,`div`)(5,`ol`,47),BT(6,Rt,8,3,`li`,null,mt),ep()()(),bc(8,`section`,48)(9,`h2`),yx(10,`Common mistakes`),ep(),bc(11,`div`)(12,`ul`,49),BT(13,zt,13,2,`li`,null,ut),ep()()(),Mo(15,Lt,5,1,`section`,50)),t&2){let e,r;YT();let s=Sx(1);No((e=s.example)?0:-1,e),Ir(6),VT(s.steps),Ir(7),VT(s.mistakes),Ir(2),No((r=s.quiz)?15:-1,r)}}function Pt(t,n){if(t&1&&(bc(0,`li`),yx(1,` Used in a project at: `),bc(2,`a`,29),yx(3),ep()()),t&2){let e=n.$implicit;Ir(2),Ey(`routerLink`,`/roadmap/`+e.slug),Ir(),Ly(``,e.number,`. `,e.title)}}function Dt(t,n){if(t&1&&(bc(0,`li`),yx(1,` Part of a path: `),bc(2,`a`,29),yx(3),ep()()),t&2){let e=n.$implicit;Ir(2),Ey(`routerLink`,`/learn/`+e.slug),Ir(),Fy(``,e.title,` · step `,e.step,` of `,e.of)}}function qt(t,n){if(t&1&&(bc(0,`section`,26)(1,`h2`),yx(2,`Where it fits`),ep(),bc(3,`div`)(4,`ul`,59),BT(5,Pt,4,3,`li`,null,ie),BT(7,Dt,4,4,`li`,null,ie),ep()()()),t&2){YT();let e=Sx(1);Ir(5),VT(e.stages),Ir(2),VT(e.paths)}}function At(t,n){if(t&1&&(bc(0,`li`)(1,`a`,29),kc(2,`span`,61),Px(3,`drawing`),bc(4,`span`)(5,`strong`),yx(6),ep(),bc(7,`span`),yx(8),ep()()()()),t&2){let e=n.$implicit,r=YT(2);Ir(),Ey(`routerLink`,`/c/`+e.ref),Ir(),Ey(`innerHTML`,Fx(3,4,r.data.tiles()[e.ref]),fS),Ir(4),Py(e.title),Ir(2),Py(e.summary)}}function Ft(t,n){if(t&1&&(bc(0,`section`,27)(1,`h2`),yx(2,`Close concepts`),ep(),bc(3,`div`)(4,`ul`,60),BT(5,At,9,6,`li`,null,pt),ep()()()),t&2){YT();let e=Sx(1);Ir(5),VT(e.close)}}var Je=class t{page=Mr.required();data=f(o);progress=f(v$1);main=H$1;read=K(0);known=fp(()=>this.progress.known.has(this.page().ref));steps=fp(()=>this.page().pictures.map(n=>({title:n.title,text:n.caption,ask:n.ask,svg:n.svg})));code=fp(()=>{let n=this.page().example?.code;return n&&{file:n.language,body:n.source}});shapes=K([]);constructor(){this.data.askForTiles(),vo(()=>{let{ref:n,title:e,er:r}=this.page();this.progress.remember(`lesson`,`${n}|${e}`),this.shapes.set([]),r&&this.data.load(`er`).then(s=>{this.page().ref===n&&this.shapes.set(s[r]??[])})})}onScroll(){let e=document.documentElement.scrollHeight-innerHeight;this.read.set(e>0?Math.min(scrollY/e,1):0)}static ɵfac=function(e){return new(e||t)};static ɵcmp=Se({type:t,selectors:[[`ng-component`]],hostBindings:function(e,r){e&1&&Pc(`scroll`,function(){return r.onScroll()},mS)},inputs:{page:[1,`page`]},decls:62,vars:36,consts:[[`animation`,``],[`aria-hidden`,`true`,1,`cx-read`],[1,`handbook`,`flush`,`lesson`],[1,`lesson-col`],[`aria-label`,`Breadcrumb`],[`routerLink`,`/`],[`aria-current`,`page`],[1,`lesson-course`],[1,`lesson-short`],[1,`lesson-facts`],[3,`level`,`pro`],[`type`,`button`,3,`click`,`matButton`],[`svgIcon`,`check`,1,`size-4`],[`matButton`,`outlined`,`type`,`button`,3,`click`],[`svgIcon`,`play`,1,`size-4`],[1,`draw-facts`],[`id`,`definition`,`rise`,``,1,`lesson-row`],[`id`,`animation`,`aria-labelledby`,`animation-h`,1,`stage`],[`id`,`animation-h`,1,`sr-only`],[1,`stage-box`],[`aria-hidden`,`true`,1,`tag`],[`auto`,``,3,`spec`,`alt`],[`aria-labelledby`,`shapes-h`,1,`lesson-wide`,`space-y-5`],[`id`,`notes`,`rise`,``,1,`lesson-row`],[`id`,`draw`,`rise`,``,1,`lesson-row`],[`id`,`pro`,1,`lesson-row`],[`id`,`where`,`rise`,``,1,`lesson-row`],[`id`,`close`,`rise`,``,1,`lesson-row`],[`base`,`/c`,3,`before`,`after`,`up`,`upTitle`,`end`,`endTitle`],[3,`routerLink`],[1,`draw-remember`],[`aria-labelledby`,`steps`],[1,`band`],[`id`,`steps`],[3,`steps`],[`aria-labelledby`,`forgot`,1,`draw-forgot`],[`id`,`forgot`],[1,`cx-hint`],[`id`,`shapes-h`,1,`font-serif`,`text-2xl`,`sm:text-3xl`],[1,`text-[14px]`,`text-fg-muted`],[3,`innerHTML`],[1,`lesson-notes`],[1,`lesson-draw`],[`svgIcon`,`arrow-right`,1,`size-4`],[`matButton`,`filled`,1,`cx-button`,3,`href`],[`id`,`example`,`rise`,``,1,`lesson-row`],[`id`,`how-it-works`,`rise`,``,1,`lesson-row`],[1,`lesson-steps`],[`id`,`mistakes`,`rise`,``,1,`lesson-row`],[1,`lesson-mistakes`],[`id`,`quiz`,1,`lesson-row`],[1,`text-xl`,`font-semibold`,`tracking-tight`],[1,`mt-2`,`text-[17px]`,`leading-relaxed`,`text-fg-muted`],[1,`mt-5`,3,`code`],[`aria-hidden`,`true`],[`aria-hidden`,`true`,1,`text-error`],[1,`sr-only`],[`aria-hidden`,`true`,1,`text-success`],[3,`passed`,`questions`],[1,`lesson-fits`],[1,`lesson-close`],[1,`tile-art`,3,`innerHTML`]],template:function(e,r){if(e&1){let s=GT();kc(0,`div`,1),By(1),bc(2,`article`,2)(3,`header`,3)(4,`nav`,4)(5,`ol`)(6,`li`)(7,`a`,5),yx(8,`Phases`),ep()(),Mo(9,_t,3,2,`li`),bc(10,`li`,6),yx(11),ep()()(),Mo(12,bt,5,4,`p`,7),bc(13,`h1`),yx(14),ep(),bc(15,`p`,8),yx(16),ep(),bc(17,`div`,9),kc(18,`cx-level`,10),bc(19,`span`),yx(20),ep(),bc(21,`button`,11),Pc(`click`,function(){ug(s);let c=Sx(1);return dg(r.progress.known.toggle(c.ref))}),kc(22,`mat-icon`,12),yx(23),ep(),bc(24,`button`,13),Pc(`click`,function(){ug(s);let c=QT(44);return dg(c.scrollIntoView({block:`center`}))}),kc(25,`mat-icon`,14),yx(26,` Watch the animation `),ep()()(),bc(27,`dl`,15),Mo(28,ht,5,1,`div`),bc(29,`div`)(30,`dt`),yx(31,`Think of it like this`),ep(),bc(32,`dd`)(33,`strong`),yx(34),ep(),yx(35),ep()(),Mo(36,vt,5,1,`div`),ep(),bc(37,`section`,16)(38,`h2`),yx(39,`What it means`),ep(),bc(40,`div`)(41,`p`),yx(42),ep()()(),bc(43,`section`,17,0)(45,`h2`,18),yx(46,`Watch it work`),ep(),bc(47,`div`,19)(48,`span`,20),yx(49),ep(),kc(50,`cx-player`,21),ep(),bc(51,`p`),yx(52),ep()(),Mo(53,ft,14,3),Mo(54,kt,5,1,`section`,22),Mo(55,St,7,0,`section`,23),Mo(56,wt,7,0,`section`,24),Mo(57,Et,9,1,`section`,25)(58,Mt,16,2),Mo(59,qt,9,0,`section`,26),Mo(60,Ft,7,0,`section`,27),kc(61,`cx-turn`,28),ep()}if(e&2){let s,_;ap(`transform`,`scaleX(`+r.read()+`)`),Ir();let c=Cx(r.page());Ir(8),No((s=c.phase)?9:-1,s),Ir(2),Py(c.title),Ir(),No((_=c.course)?12:-1,_),Ir(2),Py(c.title),Ir(2),Py(c.summary),Ir(2),Ey(`level`,c.level)(`pro`,c.pro),Ir(2),cp(``,c.minutes,` min read`),Ir(),Ey(`matButton`,r.known()?`filled`:`outlined`),hn(`aria-pressed`,r.known()),Ir(2),cp(` `,r.known()?`You know this`:`I know this`,` `),Ir(5),No(c.when?28:-1),Ir(6),cp(``,c.analogy.title,`.`),Ir(),cp(` `,c.analogy.text,` `),Ir(),No(c.remember?36:-1),Ir(6),Py(c.definition),Ir(7),Py(c.ref.split(`/`)[1]?.replaceAll(`-`,`_`)),Ir(),Ey(`spec`,c.spec)(`alt`,c.alt),Ir(2),Py(c.intro??`Press play, or use ← and → to go one step at a time.`),Ir(),No(r.steps().length?53:-1),Ir(),No(r.shapes().length?54:-1),Ir(),No(c.notes.length?55:-1),Ir(),No(c.draw.length?56:-1),Ir(),No(c.pro?57:58),Ir(2),No(c.stages.length||c.paths.length?59:-1),Ir(),No(c.close.length?60:-1),Ir(),Ey(`before`,c.before)(`after`,c.after)(`up`,c.course?`/learn/`+c.course.slug:`/library`)(`upTitle`,c.course?.title??`All lessons`)(`end`,c.course?`/learn`:`/library`)(`endTitle`,c.course?`You finished it. Choose the next path`:`All lessons`)}},dependencies:[TE,Ee,te$2,hi,ut$1,Xe$1,$e,He,V,a6,$R,M6,eA,ht$1],encapsulation:2})};export{Je as LessonPage};