import{i as Oe,o as qe}from"./chunk-Bp6WgbCs.js";import{t as On}from"./chunk-B5TKOAFb.js";import{$t as Ut$1,A as Al,An as dg,Ar as ug,Bn as fw,Bt as Ro,Cn as ce,Cr as sp,D as $r,Dr as te$1,Dt as Nq,En as ct,Et as No,Fn as f,Gr as yh,Hr as xh,Ht as Se,It as QT,Jt as Tl,Kr as yt,Kt as TE,L as C,Lr as wh,Lt as Qe,Mn as eA,Mt as Pe,N as BT,Nn as ee$1,Nr as v,Ot as Ns,Pn as ep,Pt as Py,Rt as Qy,St as Mr,T as $R,Tn as cp,Tt as N,Ur as xt,W as Dt,X as Ey,Xr as zr,Xt as Ty,Zn as ip,_n as ae$1,_r as qz,ar as le$1,bn as bc,br as rr,cr as me$1,ct as Ie,dn as YT,dt as K,fn as Yo,fr as oo,gn as a6,ir as l5,jn as dt,jr as ui,jt as Pc,k as $z,ln as Xi,lr as mn,lt as Ir,mn as _e$1,mt as L,nt as H,pr as op,q as Ee,qn as hn,qr as yx,sn as XT,tn as VT,tr as kc,tt as GT,ur as nD,wn as ci,xn as be$1,xt as Mo,yn as ap,yr as rp,yt as M6,zn as fp,zt as R}from"./main-TPEGYDOW.js";import{t as Ae}from"./chunk-DBC79Did.js";import"./chunk-C6XcAYia.js";var at=`mdc-tab-indicator--active`;var Ut=`mdc-tab-indicator--no-transition`;var it=class{_items;_currentItem;constructor(o){this._items=o}hide(){this._items.forEach(o=>o.deactivateInkBar()),this._currentItem=void 0}alignToElement(o){let t=this._items.find(n=>n.elementRef.nativeElement===o),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let n=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(n),this._currentItem=t}}};var ie=(()=>{class a{_elementRef=f(te$1);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(at);return}let n=e.getBoundingClientRect(),i=t.width/n.width,u=t.left-n.left;e.classList.add(Ut),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${u}px) scaleX(${i})`),e.getBoundingClientRect(),e.classList.remove(Ut),e.classList.add(at),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(at)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),n=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,n.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||a)};static ɵdir=ce({type:a,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,le$1]}})}return a})();var Xt={passive:!0};var oe=650;var re=100;function se(a){let o=a+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(o)?`${a}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(o)?o:``}var de=(()=>{class a{_elementRef=f(te$1);_changeDetectorRef=f(Xi);_viewportRuler=f(zr);_dir=f(Al,{optional:!0});_ngZone=f(L);_platform=f(me$1);_sharedResizeObserver=f(Ae);_injector=f(H);_renderer=f(yt);_animationsDisabled=Yo();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new R;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new R;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new ee$1;indexFocused=new ee$1;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),Xt),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),Xt))}ngAfterContentInit(){let t=this._dir?this._dir.change:C(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(rr(32),xt(this._destroyed)),n=this._viewportRuler.change(150).pipe(xt(this._destroyed)),i=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new wh(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),Ut$1(i,{injector:this._injector}),fw(t,n,e,this._items.changes,this._itemsResized()).pipe(xt(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),i()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(u=>{this.indexFocused.emit(u),this._setTabFocus(u)})}_itemsResized(){return typeof ResizeObserver!=`function`?Ee:this._items.changes.pipe(oo(this._items),Pe(t=>new N(e=>this._ngZone.runOutsideAngular(()=>{let n=new ResizeObserver(i=>e.next(i));return t.forEach(i=>n.observe(i.elementRef.nativeElement)),()=>{n.disconnect()}}))),ui(1),ae$1(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!Tl(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,n=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+n)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let n=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:i,offsetWidth:u}=e.elementRef.nativeElement,g,f;this._getLayoutDirection()==`ltr`?(g=i,f=g+u):(f=this._tabListInner.nativeElement.offsetWidth-i,g=f-u);let p=this.scrollDistance,r=this.scrollDistance+n;g<p?this.scrollDistance-=p-g:f>r&&(this.scrollDistance+=Math.min(f-r,g-p))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let n=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;n||(this.scrollDistance=0),n!==this._showPaginationControls&&(this._showPaginationControls=n,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),ci(oe,re).pipe(xt(fw(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:n,distance:i}=this._scrollHeader(t);(i===0||i>=n)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||a)};static ɵdir=ce({type:a,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,le$1],selectedIndex:[2,`selectedIndex`,`selectedIndex`,Qy]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return a})();var le=new v(`MAT_TABS_CONFIG`);var P=(()=>{class a extends de{_focusedItem=K(null);get fitInkBarToContent(){return this._fitInkBarToContent.value}set fitInkBarToContent(t){this._fitInkBarToContent.next(t),this._changeDetectorRef.markForCheck()}_fitInkBarToContent=new _e$1(!1);stretchTabs=!0;animationDuration=``;_items;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;get disableRipple(){return this._disableRipple()}set disableRipple(t){this._disableRipple.set(t)}_disableRipple=K(!1);color=`primary`;tabPanel;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;constructor(){let t=f(le,{optional:!0});super(),this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0}_itemSelected(){}ngAfterContentInit(){this._inkBar=new it(this._items),this._items.changes.pipe(oo(null),xt(this._destroyed)).subscribe(()=>this.updateActiveLink()),super.ngAfterContentInit(),this._keyManager.change.pipe(oo(null),xt(this._destroyed)).subscribe(()=>this._focusedItem.set(this._keyManager?.activeItem||null))}ngAfterViewInit(){this.tabPanel,super.ngAfterViewInit()}updateActiveLink(){if(!this._items)return;let t=this._items.toArray();for(let e=0;e<t.length;e++)if(t[e].active){this.selectedIndex=e,this.tabPanel&&(this.tabPanel._activeTabId=t[e].id),this._focusedItem.set(t[e]),this._changeDetectorRef.markForCheck();return}this.selectedIndex=-1}_getRole(){return this.tabPanel?`tablist`:this._elementRef.nativeElement.getAttribute(`role`)}_hasFocus(t){return this._keyManager?.activeItem===t}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],n=[`tabListInner`],i=[`nextPaginator`],u=[`previousPaginator`];return Se({type:a,selectors:[[``,`mat-tab-nav-bar`,``]],contentQueries:function(p,r,m){if(p&1&&rp(m,ot,5),p&2){let x;ip(x=sp())&&(r._items=x)}},viewQuery:function(p,r){if(p&1&&op(t,7)(e,7)(n,7)(i,5)(u,5),p&2){let m;ip(m=sp())&&(r._tabListContainer=m.first),ip(m=sp())&&(r._tabList=m.first),ip(m=sp())&&(r._tabListInner=m.first),ip(m=sp())&&(r._nextPaginator=m.first),ip(m=sp())&&(r._previousPaginator=m.first)}},hostAttrs:[1,`mat-mdc-tab-nav-bar`,`mat-mdc-tab-header`],hostVars:17,hostBindings:function(p,r){p&2&&(hn(`role`,r._getRole()),ap(`--%NS%mat-tab-header-animation-duration`,r.animationDuration),ct(`mat-mdc-tab-header-pagination-controls-enabled`,r._showPaginationControls)(`mat-mdc-tab-header-rtl`,r._getLayoutDirection()==`rtl`)(`mat-mdc-tab-nav-bar-stretch-tabs`,r.stretchTabs)(`mat-primary`,r.color!==`warn`&&r.color!==`accent`)(`mat-accent`,r.color===`accent`)(`mat-warn`,r.color===`warn`)(`_mat-animation-noopable`,r._animationsDisabled))},inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,le$1],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,le$1],animationDuration:[2,`animationDuration`,`animationDuration`,se],backgroundColor:`backgroundColor`,disableRipple:[2,`disableRipple`,`disableRipple`,le$1],color:`color`,tabPanel:`tabPanel`},exportAs:[`matTabNavBar`,`matTabNav`],features:[Dt],ngContentSelectors:[`*`],decls:13,vars:6,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-link-container`,3,`keydown`],[1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-links`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(p,r){p&1&&(mn(),bc(0,`div`,5,0),Pc(`click`,function(){return r._handlePaginatorClick(`before`)})(`mousedown`,function(x){return r._handlePaginatorPress(`before`,x)})(`touchend`,function(){return r._stopInterval()}),kc(2,`div`,6),ep(),bc(3,`div`,7,1),Pc(`keydown`,function(x){return r._handleKeydown(x)}),bc(5,`div`,8,2),Pc(`cdkObserveContent`,function(){return r._onContentChanges()}),bc(7,`div`,9,3),Qe(9),ep()()(),bc(10,`div`,10,4),Pc(`mousedown`,function(x){return r._handlePaginatorPress(`after`,x)})(`click`,function(){return r._handlePaginatorClick(`after`)})(`touchend`,function(){return r._stopInterval()}),kc(12,`div`,6),ep()),p&2&&(ct(`mat-mdc-tab-header-pagination-disabled`,r._disableScrollBefore),Ey(`matRippleDisabled`,r._disableScrollBefore||r.disableRipple),Ir(10),ct(`mat-mdc-tab-header-pagination-disabled`,r._disableScrollAfter),Ey(`matRippleDisabled`,r._disableScrollAfter||r.disableRipple))},dependencies:[Nq,l5],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--%NS%mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--%NS%mat-tab-header-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--%NS%mat-tab-pagination-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-links {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-link-container .mat-mdc-tab-links {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-link-container .mat-mdc-tab-links {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-links, .mat-mdc-tab-links.cdk-drop-list {
  min-height: var(--%NS%mat-tab-container-height, 48px);
}

.mat-mdc-tab-link-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--%NS%mat-tab-divider-height, 1px);
  border-bottom-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}

.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--%NS%mat-tab-background-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background.mat-primary > .mat-mdc-tab-link-container .mat-mdc-tab-link .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background.mat-primary > .mat-mdc-tab-link-container .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-link-container .mat-mdc-tab-link:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-link-container .mat-mdc-tab-link:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-focus-indicator::before, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-ripple-element, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mdc-tab__ripple::before, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--%NS%mat-tab-foreground-color);
}
`],encapsulation:2,changeDetection:1})})()}return a})();var ot=(()=>{class a extends ie{_tabNavBar=f(P);elementRef=f(te$1);_focusMonitor=f(yh);_destroyed=new R;_isActive=!1;_tabIndex=fp(()=>this._tabNavBar._focusedItem()===this?this.tabIndex:-1);get active(){return this._isActive}set active(t){t!==this._isActive&&(this._isActive=t,this._tabNavBar.updateActiveLink())}disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(t){this._disableRipple.set(t)}_disableRipple=K(!1);tabIndex=0;rippleConfig;get rippleDisabled(){return this.disabled||this.disableRipple||this._tabNavBar.disableRipple||!!this.rippleConfig.disabled}id=f(Ns).getId(`mat-tab-link-`);constructor(){super(),f(dt).load(nD);let t=f(xh,{optional:!0}),e=f(new Ro(`tabindex`),{optional:!0});this.rippleConfig=t||{},this.tabIndex=e==null?0:parseInt(e)||0,Yo()&&(this.rippleConfig.animation={enterDuration:0,exitDuration:0}),this._tabNavBar._fitInkBarToContent.pipe(xt(this._destroyed)).subscribe(n=>{this.fitInkBarToContent=n})}focus(){this.elementRef.nativeElement.focus()}ngAfterViewInit(){this._focusMonitor.monitor(this.elementRef)}ngOnDestroy(){this._destroyed.next(),this._destroyed.complete(),super.ngOnDestroy(),this._focusMonitor.stopMonitoring(this.elementRef)}_handleFocus(){this._tabNavBar.focusIndex=this._tabNavBar._items.toArray().indexOf(this)}_handleKeydown(t){(t.keyCode===32||t.keyCode===13)&&(this.disabled?t.preventDefault():this._tabNavBar.tabPanel&&(t.keyCode===32&&t.preventDefault(),this.elementRef.nativeElement.click()))}_getAriaControls(){return this._tabNavBar.tabPanel?this._tabNavBar.tabPanel?.id:this.elementRef.nativeElement.getAttribute(`aria-controls`)}_getAriaSelected(){return this._tabNavBar.tabPanel?this.active?`true`:`false`:this.elementRef.nativeElement.getAttribute(`aria-selected`)}_getAriaCurrent(){return this.active&&!this._tabNavBar.tabPanel?`page`:null}_getRole(){return this._tabNavBar.tabPanel?`tab`:this.elementRef.nativeElement.getAttribute(`role`)}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){return Se({type:a,selectors:[[``,`mat-tab-link`,``],[``,`matTabLink`,``]],hostAttrs:[1,`mdc-tab`,`mat-mdc-tab-link`,`mat-focus-indicator`],hostVars:11,hostBindings:function(n,i){n&1&&Pc(`focus`,function(){return i._handleFocus()})(`keydown`,function(g){return i._handleKeydown(g)}),n&2&&(hn(`aria-controls`,i._getAriaControls())(`aria-current`,i._getAriaCurrent())(`aria-disabled`,i.disabled)(`aria-selected`,i._getAriaSelected())(`id`,i.id)(`tabIndex`,i._tabIndex())(`role`,i._getRole()),ct(`mat-mdc-tab-disabled`,i.disabled)(`mdc-tab--active`,i.active))},inputs:{active:[2,`active`,`active`,le$1],disabled:[2,`disabled`,`disabled`,le$1],disableRipple:[2,`disableRipple`,`disableRipple`,le$1],tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:Qy(e)],id:`id`},exportAs:[`matTabLink`],features:[Dt],ngContentSelectors:[`*`],decls:5,vars:2,consts:[[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`]],template:function(n,i){n&1&&(mn(),kc(0,`span`,0)(1,`div`,1),bc(2,`span`,2)(3,`span`,3),Qe(4),ep()()),n&2&&(Ir(),Ey(`matRippleTrigger`,i.elementRef.nativeElement)(`matRippleDisabled`,i.rippleDisabled))},dependencies:[Nq],styles:[`.mat-mdc-tab-link {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--%NS%mat-tab-container-height, 48px);
  font-family: var(--%NS%mat-tab-label-text-font, var(--%NS%mat-sys-title-small-font));
  font-size: var(--%NS%mat-tab-label-text-size, var(--%NS%mat-sys-title-small-size));
  letter-spacing: var(--%NS%mat-tab-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));
  line-height: var(--%NS%mat-tab-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-weight: var(--%NS%mat-tab-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}
.mat-mdc-tab-link.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab-link .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-tab-active-indicator-height, 2px);
  border-radius: var(--%NS%mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab-link:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--active .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab-link.mdc-tab--active .mat-ripple-element {
  background-color: var(--%NS%mat-tab-active-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--%NS%active:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--%NS%active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-hover-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab-link.mdc-tab--%NS%active:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--%NS%active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-focus-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab-link.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab-link.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab-link.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab-link.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--%NS%mat-tab-disabled-ripple-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-tab-link .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-link .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-label-text-color, var(--%NS%mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab-link .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab-link:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab-link.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab-link.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab-link .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-header.mat-mdc-tab-nav-bar-stretch-tabs .mat-mdc-tab-link {
  flex-grow: 1;
}
.mat-mdc-tab-link::before {
  margin: 5px;
}

@media (max-width: 599px) {
  .mat-mdc-tab-link {
    min-width: 72px;
  }
}
`],encapsulation:2})})()}return a})();var te=(()=>{class a{id=f(Ns).getId(`mat-tab-nav-panel-`);_activeTabId;static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){return Se({type:a,selectors:[[`mat-tab-nav-panel`]],hostAttrs:[`role`,`tabpanel`,1,`mat-mdc-tab-nav-panel`],hostVars:2,hostBindings:function(n,i){n&2&&hn(`aria-labelledby`,i._activeTabId)(`id`,i.id)},inputs:{id:`id`},exportAs:[`matTabNavPanel`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,i){n&1&&(mn(),Qe(0))},encapsulation:2})})()}return a})();var ee=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=Ie({type:a});static ɵinj=be$1({imports:[$r]})}return a})();var me=(a,o)=>o.slug;var be=(a,o)=>o.title;var pe=(a,o)=>o.ref;function he(a,o){if(a&1&&(bc(0,`a`,4),kc(1,`mat-icon`,19),yx(2),ep()),a&2){let t=o.$implicit,e=YT();Ey(`routerLink`,`/phase/`+t.slug)(`active`,t===e),Ir(),Ey(`svgIcon`,t.icon),Ir(),cp(` `,t.title,` `)}}function ue(a,o){if(a&1&&kc(0,`li`,22),a&2){let t=o.$implicit;Ey(`tile`,t)(`kicker`,t.kicker)}}function _e(a,o){if(a&1&&(bc(0,`section`)(1,`header`,20)(2,`h2`),yx(3),ep()(),bc(4,`ul`,21),BT(5,ue,1,2,`li`,22,pe),ep()()),a&2){let t=o.$implicit;hn(`aria-label`,t.title),Ir(3),Py(t.title),Ir(2),VT(t.lessons)}}function ge(a,o){if(a&1&&(bc(0,`a`,16)(1,`strong`),yx(2),ep(),bc(3,`span`),yx(4),ep(),kc(5,`mat-icon`,17),ep()),a&2){let t=o;Ey(`routerLink`,`/phase/`+t.slug),Ir(2),cp(`Next: `,t.title),Ir(2),Py(t.goal)}}function fe(a,o){a&1&&(bc(0,`a`,18)(1,`strong`),yx(2,`Build systems`),ep(),bc(3,`span`),yx(4,`Login, roles, an LMS and card payments, with the code.`),ep(),kc(5,`mat-icon`,17),ep())}function ve(a,o){if(a&1){let t=GT();bc(0,`div`,1)(1,`nav`,3),BT(2,he,3,4,`a`,4,me),ep(),bc(4,`mat-tab-nav-panel`,null,0)(6,`header`,5)(7,`h1`),yx(8),ep(),bc(9,`span`,6),yx(10),ep(),bc(11,`p`),yx(12),ep()(),bc(13,`div`,7)(14,`section`,8)(15,`h2`,9),yx(16,`Ask your AI`),ep(),bc(17,`p`),yx(18),ep(),bc(19,`div`,10)(20,`button`,11),Pc(`click`,function(){let n=ug(t),i=YT();return dg(i.copy(n.prompt))}),yx(21,` Copy prompt `),ep()()(),bc(22,`section`,12)(23,`h2`,13),yx(24,`Check before you move on`),ep(),bc(25,`p`),yx(26),ep(),kc(27,`cx-checks`,14),ep()(),BT(28,_e,7,2,`section`,null,be),bc(30,`nav`,15)(31,`a`,16)(32,`strong`),yx(33),ep(),bc(34,`span`),yx(35,`Do this phase in the shop project.`),ep(),kc(36,`mat-icon`,17),ep(),Mo(37,ge,6,3,`a`,16)(38,fe,6,0,`a`,18),ep()()()}if(a&2){let t,e=o,n=QT(5),i=YT();Ir(),Ey(`tabPanel`,n),Ir(),VT(i.page()),Ir(6),Py(e.title),Ir(2),cp(``,i.total(),` concepts`),Ir(2),Py(e.goal),Ir(6),Py(e.prompt),Ir(8),Py(e.why),Ir(),Ey(`name`,e.slug)(`items`,e.checks),Ir(),VT(e.groups),Ir(3),Ey(`routerLink`,e.practice.href),Ir(2),Py(e.practice.label),Ir(4),No((t=i.next())?37:38,t)}}function ye(a,o){a&1&&(bc(0,`div`,2)(1,`h1`),yx(2,`No such phase`),ep(),bc(3,`a`,23),yx(4,`Go home`),ep()())}var ae=class a{page=Mr.required();phase=Mr.required();copy=On();tabs=$z(P);root=f(te$1).nativeElement;at=fp(()=>this.page().findIndex(o=>o.slug===this.phase()));shown=fp(()=>this.page()[this.at()]);next=fp(()=>this.page()[this.at()+1]);total=fp(()=>this.shown()?.groups.reduce((o,t)=>o+t.lessons.length,0)??0);constructor(){qz(()=>{this.shown();let o=this.tabs();o&&document.fonts.ready.then(()=>{let t=this.root.querySelector(`.mdc-tab--active`);o.updatePagination(),t&&(o.scrollDistance=t.offsetLeft-24)})})}static ɵfac=function(t){return new(t||a)};static ɵcmp=Se({type:a,selectors:[[`ng-component`]],viewQuery:function(t,e){t&1&&Ty(e.tabs,P,5),t&2&&XT()},inputs:{page:[1,`page`],phase:[1,`phase`]},decls:2,vars:1,consts:[[`panel`,``],[1,`handbook`,`flush`],[1,`handbook`],[`mat-tab-nav-bar`,``,`aria-label`,`Phases`,1,`cx-phases`,3,`tabPanel`],[`mat-tab-link`,``,3,`routerLink`,`active`],[1,`subject`],[1,`tag`],[1,`phase-help`],[`aria-labelledby`,`ask-h`],[`id`,`ask-h`],[1,`cx-copy`],[`matButton`,`filled`,`type`,`button`,3,`click`],[`aria-labelledby`,`check-h`],[`id`,`check-h`],[3,`name`,`items`],[`aria-label`,`Continue`,1,`projects`],[3,`routerLink`],[`svgIcon`,`arrow-right`],[`routerLink`,`/systems`],[1,`size-4`,3,`svgIcon`],[1,`band`],[1,`tiles`],[3,`tile`,`kicker`],[`routerLink`,`/`]],template:function(t,e){if(t&1&&Mo(0,ve,39,11,`div`,1)(1,ye,5,0,`div`,2),t&2){let n;No((n=e.shown())?0:1,n)}},dependencies:[TE,qe,Oe,a6,$R,M6,eA,ee,P,te,ot],encapsulation:2})};export{ae as PhasePage};