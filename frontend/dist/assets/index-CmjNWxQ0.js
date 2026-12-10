(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var Yh={exports:{}},Qo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F_;function xM(){if(F_)return Qo;F_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function a(r,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:h,ref:u!==void 0?u:null,props:f}}return Qo.Fragment=e,Qo.jsx=a,Qo.jsxs=a,Qo}var H_;function yM(){return H_||(H_=1,Yh.exports=xM()),Yh.exports}var et=yM(),jh={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G_;function SM(){if(G_)return ie;G_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(D){return D===null||typeof D!="object"?null:(D=M&&D[M]||D["@@iterator"],typeof D=="function"?D:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function L(D,W,gt){this.props=D,this.context=W,this.refs=x,this.updater=gt||C}L.prototype.isReactComponent={},L.prototype.setState=function(D,W){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,W,"setState")},L.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function U(){}U.prototype=L.prototype;function b(D,W,gt){this.props=D,this.context=W,this.refs=x,this.updater=gt||C}var V=b.prototype=new U;V.constructor=b,S(V,L.prototype),V.isPureReactComponent=!0;var P=Array.isArray;function z(){}var B={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function R(D,W,gt){var ct=gt.ref;return{$$typeof:o,type:D,key:W,ref:ct!==void 0?ct:null,props:gt}}function F(D,W){return R(D.type,W,D.props)}function lt(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function st(D){var W={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(gt){return W[gt]})}var vt=/\/+/g;function dt(D,W){return typeof D=="object"&&D!==null&&D.key!=null?st(""+D.key):W.toString(36)}function k(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(z,z):(D.status="pending",D.then(function(W){D.status==="pending"&&(D.status="fulfilled",D.value=W)},function(W){D.status==="pending"&&(D.status="rejected",D.reason=W)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function at(D,W,gt,ct,bt){var wt=typeof D;(wt==="undefined"||wt==="boolean")&&(D=null);var Ft=!1;if(D===null)Ft=!0;else switch(wt){case"bigint":case"string":case"number":Ft=!0;break;case"object":switch(D.$$typeof){case o:case e:Ft=!0;break;case v:return Ft=D._init,at(Ft(D._payload),W,gt,ct,bt)}}if(Ft)return bt=bt(D),Ft=ct===""?"."+dt(D,0):ct,P(bt)?(gt="",Ft!=null&&(gt=Ft.replace(vt,"$&/")+"/"),at(bt,W,gt,"",function(De){return De})):bt!=null&&(lt(bt)&&(bt=F(bt,gt+(bt.key==null||D&&D.key===bt.key?"":(""+bt.key).replace(vt,"$&/")+"/")+Ft)),W.push(bt)),1;Ft=0;var Tt=ct===""?".":ct+":";if(P(D))for(var At=0;At<D.length;At++)ct=D[At],wt=Tt+dt(ct,At),Ft+=at(ct,W,gt,wt,bt);else if(At=T(D),typeof At=="function")for(D=At.call(D),At=0;!(ct=D.next()).done;)ct=ct.value,wt=Tt+dt(ct,At++),Ft+=at(ct,W,gt,wt,bt);else if(wt==="object"){if(typeof D.then=="function")return at(k(D),W,gt,ct,bt);throw W=String(D),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Ft}function q(D,W,gt){if(D==null)return D;var ct=[],bt=0;return at(D,ct,"","",function(wt){return W.call(gt,wt,bt++)}),ct}function yt(D){if(D._status===-1){var W=D._result,gt=W();gt.then(function(ct){(D._status===0||D._status===-1)&&(D._status=1,D._result=ct,gt.status===void 0&&(gt.status="fulfilled",gt.value=ct))},function(ct){(D._status===0||D._status===-1)&&(D._status=2,D._result=ct,gt.status===void 0&&(gt.status="rejected",gt.reason=ct))}),D._status===-1&&(D._status=0,D._result=gt)}if(D._status===1)return D._result.default;throw D._result}var pt=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Bt(D){var W=B.T,gt={};gt.types=W!==null?W.types:null,B.T=gt;try{var ct=D(),bt=B.S;bt!==null&&bt(gt,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(z,pt)}catch(wt){pt(wt)}finally{W!==null&&gt.types!==null&&(W.types=gt.types),B.T=W}}function $t(D){var W=B.T;if(W!==null){var gt=W.types;gt===null?W.types=[D]:gt.indexOf(D)===-1&&gt.push(D)}else Bt($t.bind(null,D))}var fe={map:q,forEach:function(D,W,gt){q(D,function(){W.apply(this,arguments)},gt)},count:function(D){var W=0;return q(D,function(){W++}),W},toArray:function(D){return q(D,function(W){return W})||[]},only:function(D){if(!lt(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return ie.Activity=p,ie.Children=fe,ie.Component=L,ie.Fragment=a,ie.Profiler=u,ie.PureComponent=b,ie.StrictMode=r,ie.Suspense=g,ie.ViewTransition=y,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,ie.__COMPILER_RUNTIME={__proto__:null,c:function(D){return B.H.useMemoCache(D)}},ie.addTransitionType=$t,ie.cache=function(D){return function(){return D.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(D,W,gt){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var ct=S({},D.props),bt=D.key;if(W!=null)for(wt in W.key!==void 0&&(bt=""+W.key),W)!N.call(W,wt)||wt==="key"||wt==="__self"||wt==="__source"||wt==="ref"&&W.ref===void 0||(ct[wt]=W[wt]);var wt=arguments.length-2;if(wt===1)ct.children=gt;else if(1<wt){for(var Ft=Array(wt),Tt=0;Tt<wt;Tt++)Ft[Tt]=arguments[Tt+2];ct.children=Ft}return R(D.type,bt,ct)},ie.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},ie.createElement=function(D,W,gt){var ct,bt={},wt=null;if(W!=null)for(ct in W.key!==void 0&&(wt=""+W.key),W)N.call(W,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(bt[ct]=W[ct]);var Ft=arguments.length-2;if(Ft===1)bt.children=gt;else if(1<Ft){for(var Tt=Array(Ft),At=0;At<Ft;At++)Tt[At]=arguments[At+2];bt.children=Tt}if(D&&D.defaultProps)for(ct in Ft=D.defaultProps,Ft)bt[ct]===void 0&&(bt[ct]=Ft[ct]);return R(D,wt,bt)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(D){return{$$typeof:d,render:D}},ie.isValidElement=lt,ie.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:yt}},ie.memo=function(D,W){return{$$typeof:_,type:D,compare:W===void 0?null:W}},ie.startTransition=Bt,ie.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},ie.use=function(D){return B.H.use(D)},ie.useActionState=function(D,W,gt){return B.H.useActionState(D,W,gt)},ie.useCallback=function(D,W){return B.H.useCallback(D,W)},ie.useContext=function(D){return B.H.useContext(D)},ie.useDebugValue=function(){},ie.useDeferredValue=function(D,W){return B.H.useDeferredValue(D,W)},ie.useEffect=function(D,W){return B.H.useEffect(D,W)},ie.useEffectEvent=function(D){return B.H.useEffectEvent(D)},ie.useId=function(){return B.H.useId()},ie.useImperativeHandle=function(D,W,gt){return B.H.useImperativeHandle(D,W,gt)},ie.useInsertionEffect=function(D,W){return B.H.useInsertionEffect(D,W)},ie.useLayoutEffect=function(D,W){return B.H.useLayoutEffect(D,W)},ie.useMemo=function(D,W){return B.H.useMemo(D,W)},ie.useOptimistic=function(D,W){return B.H.useOptimistic(D,W)},ie.useReducer=function(D,W,gt){return B.H.useReducer(D,W,gt)},ie.useRef=function(D){return B.H.useRef(D)},ie.useState=function(D){return B.H.useState(D)},ie.useSyncExternalStore=function(D,W,gt){return B.H.useSyncExternalStore(D,W,gt)},ie.useTransition=function(){return B.H.useTransition()},ie.version="19.3.1",ie}var V_;function vp(){return V_||(V_=1,jh.exports=SM()),jh.exports}var Ie=vp(),Wh={exports:{}},Jo={},Zh={exports:{}},Kh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X_;function MM(){return X_||(X_=1,(function(o){function e(k,at){var q=k.length;k.push(at);t:for(;0<q;){var yt=q-1>>>1,pt=k[yt];if(0<u(pt,at))k[yt]=at,k[q]=pt,q=yt;else break t}}function a(k){return k.length===0?null:k[0]}function r(k){if(k.length===0)return null;var at=k[0],q=k.pop();if(q!==at){k[0]=q;t:for(var yt=0,pt=k.length,Bt=pt>>>1;yt<Bt;){var $t=2*(yt+1)-1,fe=k[$t],D=$t+1,W=k[D];if(0>u(fe,q))D<pt&&0>u(W,fe)?(k[yt]=W,k[D]=q,yt=D):(k[yt]=fe,k[$t]=q,yt=$t);else if(D<pt&&0>u(W,q))k[yt]=W,k[D]=q,yt=D;else break t}}return at}function u(k,at){var q=k.sortIndex-at.sortIndex;return q!==0?q:k.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],_=[],v=1,p=null,y=3,M=!1,T=!1,C=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function b(k){for(var at=a(_);at!==null;){if(at.callback===null)r(_);else if(at.startTime<=k)r(_),at.sortIndex=at.expirationTime,e(g,at);else break;at=a(_)}}function V(k){if(C=!1,b(k),!T)if(a(g)!==null)T=!0,P||(P=!0,lt());else{var at=a(_);at!==null&&dt(V,at.startTime-k)}}var P=!1,z=-1,B=5,N=-1;function R(){return S?!0:!(o.unstable_now()-N<B)}function F(){if(S=!1,P){var k=o.unstable_now();N=k;var at=!0;try{t:{T=!1,C&&(C=!1,L(z),z=-1),M=!0;var q=y;try{e:{for(b(k),p=a(g);p!==null&&!(p.expirationTime>k&&R());){var yt=p.callback;if(typeof yt=="function"){p.callback=null,y=p.priorityLevel;var pt=yt(p.expirationTime<=k);if(k=o.unstable_now(),typeof pt=="function"){p.callback=pt,b(k),at=!0;break e}p===a(g)&&r(g),b(k)}else r(g);p=a(g)}if(p!==null)at=!0;else{var Bt=a(_);Bt!==null&&dt(V,Bt.startTime-k),at=!1}}break t}finally{p=null,y=q,M=!1}at=void 0}}finally{at?lt():P=!1}}}var lt;if(typeof U=="function")lt=function(){U(F)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,vt=st.port2;st.port1.onmessage=F,lt=function(){vt.postMessage(null)}}else lt=function(){x(F,0)};function dt(k,at){z=x(function(){k(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(k){switch(y){case 1:case 2:case 3:var at=3;break;default:at=y}var q=y;y=at;try{return k()}finally{y=q}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(k,at){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var q=y;y=k;try{return at()}finally{y=q}},o.unstable_scheduleCallback=function(k,at,q){var yt=o.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?yt+q:yt):q=yt,k){case 1:var pt=-1;break;case 2:pt=250;break;case 5:pt=1073741823;break;case 4:pt=1e4;break;default:pt=5e3}return pt=q+pt,k={id:v++,callback:at,priorityLevel:k,startTime:q,expirationTime:pt,sortIndex:-1},q>yt?(k.sortIndex=q,e(_,k),a(g)===null&&k===a(_)&&(C?(L(z),z=-1):C=!0,dt(V,q-yt))):(k.sortIndex=pt,e(g,k),T||M||(T=!0,P||(P=!0,lt()))),k},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(k){var at=y;return function(){var q=y;y=at;try{return k.apply(this,arguments)}finally{y=q}}}})(Kh)),Kh}var k_;function EM(){return k_||(k_=1,Zh.exports=MM()),Zh.exports}var Qh={exports:{}},En={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q_;function TM(){if(q_)return En;q_=1;var o=vp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var r={d:{f:a,r:function(){throw Error(e(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,p,y){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:v,containerInfo:p,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return En.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,En.browser=function(v){return{$$typeof:f,_reason:v}},En.createPortal=function(v,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(v,p,null,y)},En.flushSync=function(v){var p=g.T,y=r.p;try{if(g.T=null,r.p=2,v)return v()}finally{g.T=p,r.p=y,r.d.f()}},En.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(v,p))},En.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},En.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var y=p.as,M=_(y,p.crossOrigin),T=typeof p.integrity=="string"?p.integrity:void 0,C=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?r.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:C}):y==="script"&&r.d.X(v,{crossOrigin:M,integrity:T,fetchPriority:C,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},En.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=_(p.as,p.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(v)},En.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,M=_(y,p.crossOrigin);r.d.L(v,y,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},En.preloadModule=function(v,p){if(typeof v=="string")if(p){var y=_(p.as,p.crossOrigin);r.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(v)},En.requestFormReset=function(v){r.d.r(v)},En.unstable_batchedUpdates=function(v,p){return v(p)},En.useFormState=function(v,p,y){return g.H.useFormState(v,p,y)},En.useFormStatus=function(){return g.H.useHostTransitionStatus()},En.version="19.3.1",En}var Y_;function bM(){if(Y_)return Qh.exports;Y_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Qh.exports=TM(),Qh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j_;function AM(){if(j_)return Jo;j_=1;var o=EM(),e=vp(),a=bM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,i=n;i&&!i.alternate;)n=i,(n.flags&4098)!==0&&(t=n.return),i=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function _(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var i=t,s=n;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){i=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return g(l),t;if(c===s)return g(l),n;c=c.sibling}throw Error(r(188))}if(i.return!==s.return)i=l,s=c;else{for(var m=!1,E=l.child;E;){if(E===i){m=!0,i=l,s=c;break}if(E===s){m=!0,s=l,i=c;break}E=E.sibling}if(!m){for(E=c.child;E;){if(E===i){m=!0,i=c,s=l;break}if(E===s){m=!0,s=c,i=l;break}E=E.sibling}if(!m)throw Error(r(189))}}if(i.alternate!==s)throw Error(r(190))}if(i.tag!==3)throw Error(r(188));return i.stateNode.current===i?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,i,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,i,s,l,c))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],i=y(t);return i===null||C(n,t,i.child,{foundSelf:!1}),n}function C(t,n,i,s){for(;i!==null;){if(i===n)s.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(s.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&C(t,n,i.child,s))return!0;i=i.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,L=null;function U(t,n,i){return t===i?!0:t===n?(x=t,!0):!1}function b(t,n,i){return t===i?(L=t,!1):t===n?(L!==null&&(x=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,i){for(var s=0,l=t;l;l=i(l))s++;l=0;for(var c=n;c;c=i(c))l++;for(;0<s-l;)t=i(t),s--;for(;0<l-s;)n=i(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=i(t),n=i(n)}return null}var z=Object.assign,B=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),lt=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),vt=Symbol.for("react.consumer"),dt=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),pt=Symbol.for("react.lazy"),Bt=Symbol.for("react.activity"),$t=Symbol.for("react.legacy_hidden"),fe=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),gt=Symbol.iterator;function ct(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function wt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case st:return"Profiler";case lt:return"StrictMode";case at:return"Suspense";case q:return"SuspenseList";case Bt:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case dt:return t.displayName||"Context";case vt:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:wt(t.type)||"Memo";case pt:n=t._payload,t=t._init;try{return wt(t(n))}catch{}}return null}var Ft=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,At=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De={pending:!1,data:null,method:null,action:null},Q=[],rn=-1;function ae(t){return{current:t}}function Jt(t){0>rn||(t.current=Q[rn],Q[rn]=null,rn--)}function Ct(t,n){rn++,Q[rn]=t.current,t.current=n}var xe=ae(null),Kt=ae(null),O=ae(null),A=ae(null);function nt(t,n){switch(Ct(O,n),Ct(Kt,t),Ct(xe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?W0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=W0(n),t=Z0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(xe),Ct(xe,t)}function _t(){Jt(xe),Jt(Kt),Jt(O)}function St(t){var n=t.memoizedState;n!==null&&(Cr._currentValue=n.memoizedState,Ct(A,t)),n=xe.current;var i=Z0(n,t.type);n!==i&&(Ct(Kt,t),Ct(xe,i))}function mt(t){Kt.current===t&&(Jt(xe),Jt(Kt)),A.current===t&&(Jt(A),Cr._currentValue=De)}var jt,Nt;function zt(t){if(jt===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",Nt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+Nt}var ge=!1;function Mt(t,n){if(!t||ge)return"";ge=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var ht=function(){throw Error()};if(Object.defineProperty(ht.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ht,[])}catch(Rt){var X=Rt}Reflect.construct(t,[],ht)}else{try{ht.call()}catch(Rt){X=Rt}ht=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ht=!0,new t}finally{ht&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(Rt){X=Rt}(ht=t())&&typeof ht.catch=="function"&&ht.catch(function(){})}}catch(Rt){if(Rt&&X&&typeof Rt.stack=="string")return[Rt.stack,X.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),m=c[0],E=c[1];if(m&&E){var I=m.split(`
`),j=E.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===j.length)for(s=I.length-1,l=j.length-1;1<=s&&0<=l&&I[s]!==j[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==j[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==j[l]){var it=`
`+I[s].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=s&&0<=l);break}}}finally{ge=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?zt(i):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return zt(t.type);case 16:return zt("Lazy");case 13:return t.child!==n&&n!==null?zt("Suspense Fallback"):zt("Suspense");case 19:return zt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return zt("Activity");case 30:return zt("ViewTransition");default:return""}}function te(t){try{var n="",i=null;do n+=Vt(t,i),i=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ne=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,me=o.unstable_cancelCallback,oe=o.unstable_shouldYield,Be=o.unstable_requestPaint,G=o.unstable_now,Ut=o.unstable_getCurrentPriorityLevel,ut=o.unstable_ImmediatePriority,xt=o.unstable_UserBlockingPriority,Lt=o.unstable_NormalPriority,It=o.unstable_LowPriority,se=o.unstable_IdlePriority,Ye=o.log,hn=o.unstable_setDisableYieldValue,Ee=null,qe=null;function dn(t){if(typeof Ye=="function"&&hn(t),qe&&typeof qe.setStrictMode=="function")try{qe.setStrictMode(Ee,t)}catch{}}var bn=Math.clz32?Math.clz32:so,dl=Math.log,Qi=Math.LN2;function so(t){return t>>>=0,t===0?32:31-(dl(t)/Qi|0)|0}var cs=256,fs=262144,Ji=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function $i(t,n,i){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~c,s!==0?l=Pi(s):(m&=E,m!==0?l=Pi(m):i||(i=E&~t,i!==0&&(l=Pi(i))))):(E=s&~c,E!==0?l=Pi(E):m!==0?l=Pi(m):i||(i=s&~t,i!==0&&(l=Pi(i)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,i=n&-n,c>=i||c===32&&(i&4194048)!==0)?n:l}function ba(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ro(t,n){(n&8)!==0&&(n|=n&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=n;0<i;){var s=31-bn(i),l=1<<s;n|=t[s],i&=~l}return n}function yc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pl(){var t=Ji;return Ji<<=1,(Ji&62914560)===0&&(Ji=4194304),t}function oo(t){for(var n=[],i=0;31>i;i++)n.push(t);return n}function w(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Z(t,n,i,s,l,c){var m=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,j=t.hiddenUpdates;for(i=m&~i;0<i;){var it=31-bn(i),ht=1<<it;E[it]=0,I[it]=-1;var X=j[it];if(X!==null)for(j[it]=null,it=0;it<X.length;it++){var $=X[it];$!==null&&($.lane&=-536870913)}i&=~ht}s!==0&&rt(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~n))}function rt(t,n,i){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-bn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|i&261930}function ot(t,n){var i=t.entangledLanes|=n;for(t=t.entanglements;i;){var s=31-bn(i),l=1<<s;l&n|t[s]&n&&(t[s]|=n),i&=~l}}function K(t,n){var i=n&-n;return i=(i&42)!==0?1:Et(i),(i&(t.suspendedLanes|n))!==0?0:i}function Et(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ot(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function qt(){var t=At.p;return t!==0?t:(t=window.event,t===void 0?32:U_(t.type))}function Yt(t,n){var i=At.p;try{return At.p=t,n()}finally{At.p=i}}var Qt=Math.random().toString(36).slice(2),Wt="__reactFiber$"+Qt,Pt="__reactProps$"+Qt,de="__reactContainer$"+Qt,Le="__reactEvents$"+Qt,Ge="__reactListeners$"+Qt,An="__reactHandles$"+Qt,Re="__reactResources$"+Qt,kt="__reactMarker$"+Qt,Hn="__reactLoad$"+Qt;function Te(t){delete t[Wt],delete t[Pt],delete t[Ge],delete t[An]}function on(t){var n;if(n=t[Wt])return n;for(var i=t.parentNode;i;){if(n=i[de]||i[Wt]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(t=h_(t);t!==null;){if(i=t[Wt])return i;t=h_(t)}return n}t=i,i=t.parentNode}return null}function Zn(t){if(t=t[Wt]||t[de]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ln(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ui(t){var n=t[Re];return n||(n=t[Re]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function re(t){t[kt]=!0}function Kn(t){t[Hn]=void 0}var Aa=new Set,Un={};function Rn(t,n){Ln(t,n),Ln(t+"Capture",n)}function Ln(t,n){for(Un[t]=n,t=0;t<n.length;t++)Aa.add(n[t])}var ml=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Up={},Lp={};function Bx(t){return ne.call(Lp,t)?!0:ne.call(Up,t)?!1:ml.test(t)?Lp[t]=!0:(Up[t]=!0,!1)}var we=!1;function Op(){var t=we;return we=!1,t}function gl(t,n,i){if(Bx(n))if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,i)}}function _l(t,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,i)}}function ta(t,n,i,s){if(s===null)t.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(n,i,s)}}function Qn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function zp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Fx(t,n,i){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){i=""+m,c.call(this,m)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return i},setValue:function(m){i=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Sc(t){if(!t._valueTracker){var n=zp(t)?"checked":"value";t._valueTracker=Fx(t,n,""+t[n])}}function Pp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var i=n.getValue(),s="";return t&&(s=zp(t)?t.checked?"true":"false":t.value),t=s,t!==i?(n.setValue(t),!0):!1}var Hx=/[\n"\\]/g;function ci(t){return t.replace(Hx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Mc(t,n,i,s,l,c,m,E){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Qn(n)):t.value!==""+Qn(n)&&(t.value=""+Qn(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?Ec(t,Qn(t.value)):Ec(t,Qn(n)):i!=null?Ec(t,Qn(i)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Qn(E):t.removeAttribute("name")}function Ip(t,n,i,s,l,c,m,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Sc(t);return}i=i!=null?""+Qn(i):"",n=n!=null?""+Qn(n):i,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),Sc(t)}function Ec(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Ys(t,n,i,s){if(t=t.options,n){n={};for(var l=0;l<i.length;l++)n["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=n.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&s&&(t[i].defaultSelected=!0)}else{for(i=""+Qn(i),n=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Bp(t,n,i){if(n!=null&&(n=""+Qn(n),n!==t.value&&(t.value=n),i==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=i!=null?""+Qn(i):""}function Fp(t,n,i,s){if(n==null){if(s!=null){if(i!=null)throw Error(r(92));if(Ft(s)){if(1<s.length)throw Error(r(93));s=s[0]}i=s}i==null&&(i=""),n=i}i=Qn(n),t.defaultValue=i,s=t.textContent,s===i&&s!==""&&s!==null&&(t.value=s),Sc(t)}function js(t,n){if(n){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=n;return}}t.textContent=n}var Gx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Hp(t,n,i){var s=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,i):typeof i!="number"||i===0||Gx.has(n)?n==="float"?t.cssFloat=i:t[n]=(""+i).trim():t[n]=i+"px"}function Gp(t,n,i){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,i!=null){for(var s in i)!i.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",we=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&i[l]!==s&&(Hp(t,l,s),we=!0)}else for(var c in n)n.hasOwnProperty(c)&&Hp(t,c,n[c])}function Tc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Xx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function vl(t){return Xx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ii(){}var bc=null;function Ac(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ws=null,Zs=null;function Vp(t){var n=Zn(t);if(n&&(t=n.stateNode)){var i=t[Pt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Mc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ci(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var s=i[n];if(s!==t&&s.form===t.form){var l=s[Pt]||null;if(!l)throw Error(r(90));Mc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<i.length;n++)s=i[n],s.form===t.form&&Pp(s)}break t;case"textarea":Bp(t,i.value,i.defaultValue);break t;case"select":n=i.value,n!=null&&Ys(t,!!i.multiple,n,!1)}}}var Rc=!1;function Xp(t,n,i){if(Rc)return t(n,i);Rc=!0;try{var s=t(n);return s}finally{if(Rc=!1,(Ws!==null||Zs!==null)&&(vu(),Ws&&(n=Ws,t=Zs,Zs=Ws=null,Vp(n),t)))for(n=0;n<t.length;n++)Vp(t[n])}}function lo(t,n){var i=t.stateNode;if(i===null)return null;var s=i[Pt]||null;if(s===null)return null;i=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(r(231,n,typeof i));return i}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cc=!1;if(ea)try{var uo={};Object.defineProperty(uo,"passive",{get:function(){Cc=!0}}),window.addEventListener("test",uo,uo),window.removeEventListener("test",uo,uo)}catch{Cc=!1}var Ra=null,wc=null,xl=null;function kp(){if(xl)return xl;var t,n=wc,i=n.length,s,l="value"in Ra?Ra.value:Ra.textContent,c=l.length;for(t=0;t<i&&n[t]===l[t];t++);var m=i-t;for(s=1;s<=m&&n[i-s]===l[c-s];s++);return xl=l.slice(t,1<s?1-s:void 0)}function yl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Sl(){return!0}function qp(){return!1}function On(t){function n(i,s,l,c,m){this._reactName=i,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Sl:qp,this.isPropagationStopped=qp,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Sl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Sl)},persist:function(){},isPersistent:Sl}),n}var Ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ml=On(Ca),co=z({},Ca,{view:0,detail:0}),kx=On(co),Dc,Nc,fo,El=z({},co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Lc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==fo&&(fo&&t.type==="mousemove"?(Dc=t.screenX-fo.screenX,Nc=t.screenY-fo.screenY):Nc=Dc=0,fo=t),Dc)},movementY:function(t){return"movementY"in t?t.movementY:Nc}}),Yp=On(El),qx=z({},El,{dataTransfer:0}),Yx=On(qx),jx=z({},co,{relatedTarget:0}),Uc=On(jx),Wx=z({},Ca,{animationName:0,elapsedTime:0,pseudoElement:0}),Zx=On(Wx),Kx=z({},Ca,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Qx=On(Kx),Jx=z({},Ca,{data:0}),jp=On(Jx),$x={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ty={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ey={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ny(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ey[t])?!!n[t]:!1}function Lc(){return ny}var iy=z({},co,{key:function(t){if(t.key){var n=$x[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=yl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ty[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Lc,charCode:function(t){return t.type==="keypress"?yl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?yl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ay=On(iy),sy=z({},El,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wp=On(sy),ry=z({},Ca,{submitter:0}),oy=On(ry),ly=z({},co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Lc}),uy=On(ly),cy=z({},Ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),fy=On(cy),hy=z({},El,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),dy=On(hy),py=z({},Ca,{newState:0,oldState:0,source:0}),my=On(py),gy=[9,13,27,32],Oc=ea&&"CompositionEvent"in window,ho=null;ea&&"documentMode"in document&&(ho=document.documentMode);var _y=ea&&"TextEvent"in window&&!ho,Zp=ea&&(!Oc||ho&&8<ho&&11>=ho),Kp=" ",Qp=!1;function Jp(t,n){switch(t){case"keyup":return gy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $p(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ks=!1;function vy(t,n){switch(t){case"compositionend":return $p(n);case"keypress":return n.which!==32?null:(Qp=!0,Kp);case"textInput":return t=n.data,t===Kp&&Qp?null:t;default:return null}}function xy(t,n){if(Ks)return t==="compositionend"||!Oc&&Jp(t,n)?(t=kp(),xl=wc=Ra=null,Ks=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Zp&&n.locale!=="ko"?null:n.data;default:return null}}var yy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!yy[t.type]:n==="textarea"}function em(t,n,i,s){Ws?Zs?Zs.push(s):Zs=[s]:Ws=s,n=Tu(n,"onChange"),0<n.length&&(i=new Ml("onChange","change",null,i,s),t.push({event:i,listeners:n}))}var po=null,mo=null;function Sy(t){V0(t,0)}function Tl(t){var n=ln(t);if(Pp(n))return t}function nm(t,n){if(t==="change")return n}var im=!1;if(ea){var zc;if(ea){var Pc="oninput"in document;if(!Pc){var am=document.createElement("div");am.setAttribute("oninput","return;"),Pc=typeof am.oninput=="function"}zc=Pc}else zc=!1;im=zc&&(!document.documentMode||9<document.documentMode)}function sm(){po&&(po.detachEvent("onpropertychange",rm),mo=po=null)}function rm(t){if(t.propertyName==="value"&&Tl(mo)){var n=[];em(n,mo,t,Ac(t)),Xp(Sy,n)}}function My(t,n,i){t==="focusin"?(sm(),po=n,mo=i,po.attachEvent("onpropertychange",rm)):t==="focusout"&&sm()}function Ey(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Tl(mo)}function Ty(t,n){if(t==="click")return Tl(n)}function by(t,n){if(t==="input"||t==="change")return Tl(n)}function Ay(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Jn=typeof Object.is=="function"?Object.is:Ay;function go(t,n){if(Jn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var i=Object.keys(t),s=Object.keys(n);if(i.length!==s.length)return!1;for(s=0;s<i.length;s++){var l=i[s];if(!ne.call(n,l)||!Jn(t[l],n[l]))return!1}return!0}function Ic(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function om(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function lm(t,n){var i=om(t);t=0;for(var s;i;){if(i.nodeType===3){if(s=t+i.textContent.length,t<=n&&s>=n)return{node:i,offset:n-t};t=s}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=om(i)}}function um(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?um(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function cm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Ic(t.document);n instanceof t.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)t=n.contentWindow;else break;n=Ic(t.document)}return n}function Bc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Ry=ea&&"documentMode"in document&&11>=document.documentMode,Qs=null,Fc=null,_o=null,Hc=!1;function fm(t,n,i){var s=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Hc||Qs==null||Qs!==Ic(s)||(s=Qs,"selectionStart"in s&&Bc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),_o&&go(_o,s)||(_o=s,s=Tu(Fc,"onSelect"),0<s.length&&(n=new Ml("onSelect","select",null,n,i),t.push({event:n,listeners:s}),n.target=Qs)))}function hs(t,n){var i={};return i[t.toLowerCase()]=n.toLowerCase(),i["Webkit"+t]="webkit"+n,i["Moz"+t]="moz"+n,i}var Js={animationend:hs("Animation","AnimationEnd"),animationiteration:hs("Animation","AnimationIteration"),animationstart:hs("Animation","AnimationStart"),transitionrun:hs("Transition","TransitionRun"),transitionstart:hs("Transition","TransitionStart"),transitioncancel:hs("Transition","TransitionCancel"),transitionend:hs("Transition","TransitionEnd")},Gc={},hm={};ea&&(hm=document.createElement("div").style,"AnimationEvent"in window||(delete Js.animationend.animation,delete Js.animationiteration.animation,delete Js.animationstart.animation),"TransitionEvent"in window||delete Js.transitionend.transition);function ds(t){if(Gc[t])return Gc[t];if(!Js[t])return t;var n=Js[t],i;for(i in n)if(n.hasOwnProperty(i)&&i in hm)return Gc[t]=n[i];return t}var dm=ds("animationend"),pm=ds("animationiteration"),mm=ds("animationstart"),Cy=ds("transitionrun"),wy=ds("transitionstart"),Dy=ds("transitioncancel"),gm=ds("transitionend"),_m=new Map,Vc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Vc.push("scrollEnd");function Ei(t,n){_m.set(t,n),Rn(n,[t])}var Ny=0;function na(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var i=Ny++;return t="_"+t+"t_"+i.toString(32)+"_",n.autoName=t}function vm(t){if(t==null||typeof t=="string")return t;var n=null,i=vr;if(i!==null)for(var s=0;s<i.length;s++){var l=t[i[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ia(t,n){return t=vm(t),n=vm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var bl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},fi=[],$s=0,Xc=0;function Al(){for(var t=$s,n=Xc=$s=0;n<t;){var i=fi[n];fi[n++]=null;var s=fi[n];fi[n++]=null;var l=fi[n];fi[n++]=null;var c=fi[n];if(fi[n++]=null,s!==null&&l!==null){var m=s.pending;m===null?l.next=l:(l.next=m.next,m.next=l),s.pending=l}c!==0&&xm(i,l,c)}}function Rl(t,n,i,s){fi[$s++]=t,fi[$s++]=n,fi[$s++]=i,fi[$s++]=s,Xc|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function kc(t,n,i,s){return Rl(t,n,i,s),Cl(t)}function ps(t,n){return Rl(t,null,null,n),Cl(t)}function xm(t,n,i){t.lanes|=i;var s=t.alternate;s!==null&&(s.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,s=c.alternate,s!==null&&(s.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-bn(i),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=i|536870912),c):null}function Cl(t){if(50<Fo)throw Fo=0,_u=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var tr={};function Uy(t,n,i,s){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(t,n,i,s){return new Uy(t,n,i,s)}function qc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function aa(t,n){var i=t.alternate;return i===null?(i=Gn(t.tag,n,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=n,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,n=t.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function ym(t,n){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,n=i.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function wl(t,n,i,s,l,c){var m=0;if(s=t,typeof s=="function")qc(s)&&(m=1);else if(typeof s=="string")m=rM(t,i,xe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Bt:return t=Gn(31,i,n,l),t.elementType=Bt,t.lanes=c,t;case F:return ms(i.children,l,c,n);case lt:m=8,l|=24;break;case st:return t=Gn(12,i,n,l|2),t.elementType=st,t.lanes=c,t;case at:return t=Gn(13,i,n,l),t.elementType=at,t.lanes=c,t;case q:return t=Gn(19,i,n,l),t.elementType=q,t.lanes=c,t;case $t:case D:return t=l|32,t=Gn(30,i,n,t),t.elementType=D,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case dt:m=10;break t;case vt:m=9;break t;case k:m=11;break t;case yt:m=14;break t;case pt:m=16,s=null;break t}m=29,i=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Gn(m,i,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function ms(t,n,i,s){return t=Gn(7,t,s,n),t.lanes=i,t}function Yc(t,n,i){return t=Gn(6,t,null,n),t.lanes=i,t}function Sm(t){var n=Gn(18,null,null,0);return n.stateNode=t,n}function jc(t,n,i){return n=Gn(4,t.children!==null?t.children:[],t.key,n),n.lanes=i,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Mm=new WeakMap;function hi(t,n){if(typeof t=="object"&&t!==null){var i=Mm.get(t);return i!==void 0?i:(n={value:t,source:n,stack:te(n)},Mm.set(t,n),n)}return{value:t,source:n,stack:te(n)}}var er=[],nr=0,Dl=null,vo=0,di=[],pi=0,wa=null,Bi=1,Fi="";function sa(t,n){er[nr++]=vo,er[nr++]=Dl,Dl=t,vo=n}function Em(t,n,i){di[pi++]=Bi,di[pi++]=Fi,di[pi++]=wa,wa=t;var s=Bi;t=Fi;var l=32-bn(s)-1;s&=~(1<<l),i+=1;var c=32-bn(n)+l;if(30<c){var m=l-l%5;c=(s&(1<<m)-1).toString(32),s>>=m,l-=m,Bi=1<<32-bn(n)+l|i<<l|s,Fi=c+t}else Bi=1<<c|i<<l|s,Fi=t}function Nl(t){t.return!==null&&(sa(t,1),Em(t,1,0))}function Wc(t){for(;t===Dl;)Dl=er[--nr],er[nr]=null,vo=er[--nr],er[nr]=null;for(;t===wa;)wa=di[--pi],di[pi]=null,Fi=di[--pi],di[pi]=null,Bi=di[--pi],di[pi]=null}function Tm(t,n){di[pi++]=Bi,di[pi++]=Fi,di[pi++]=wa,Bi=n.id,Fi=n.overflow,wa=t}var pn=null,Xe=null,pe=!1,Da=null,mi=!1,Zc=Error(r(519));function Na(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xo(hi(n,t)),Zc}function bm(t){var n=t.stateNode,i=t.type,s=t.memoizedProps;switch(n[Wt]=t,n[Pt]=s,i){case"dialog":ve("cancel",n),ve("close",n);break;case"iframe":case"object":case"embed":ve("load",n);break;case"video":case"audio":for(i=0;i<Go.length;i++)ve(Go[i],n);break;case"source":ve("error",n);break;case"img":case"image":case"link":ve("error",n),ve("load",n);break;case"details":ve("toggle",n);break;case"input":ve("invalid",n),Ip(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":ve("invalid",n);break;case"textarea":ve("invalid",n),Fp(n,s.value,s.defaultValue,s.children)}i=s.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||s.suppressHydrationWarning===!0||Y0(n.textContent,i)?(s.popover!=null&&(ve("beforetoggle",n),ve("toggle",n)),s.onScroll!=null&&ve("scroll",n),s.onScrollEnd!=null&&ve("scrollend",n),s.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||Na(t,!0)}function Ul(t){for(pn=t.return;pn;)switch(pn.tag){case 5:case 31:case 13:mi=!1;return;case 27:case 3:mi=!0;return;default:pn=pn.return}}function ir(t){if(t!==pn)return!1;if(!pe)return Ul(t),pe=!0,!1;var n=t.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Ah(t.type,t.memoizedProps)),i=!i),i&&Xe&&Na(t),Ul(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Xe=f_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Xe=f_(t)}else n===27?(n=Xe,ja(t.type)?(t=zh,zh=null,Xe=t):Xe=n):Xe=pn?_i(t.stateNode.nextSibling):null;return!0}function gs(){Xe=pn=null,pe=!1}function Kc(){var t=Da;return t!==null&&(kn===null?kn=t:kn.push.apply(kn,t),Da=null),t}function xo(t){Da===null?Da=[t]:Da.push(t)}var Qc=ae(null),_s=null,ra=null;function Ua(t,n,i){Ct(Qc,n._currentValue),n._currentValue=i}function oa(t){t._currentValue=Qc.current,Jt(Qc)}function Ll(t,n,i){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===i)break;t=t.return}}function Jc(t,n,i,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var I=0;I<n.length;I++)if(E.context===n[I]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Ll(c.return,i,t),s||(m=null);break t}c=E.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(r(341));m.lanes|=i,c=m.alternate,c!==null&&(c.lanes|=i),Ll(m,i,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,m=l.alternate,m!==null&&(m.lanes|=i),Ll(l.return,i,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function vs(t,n,i,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(r(387));if(m=m.memoizedProps,m!==null){var E=l.type;Jn(l.pendingProps.value,m.value)||(t!==null?t.push(E):t=[E])}}else if(l===A.current){if(m=l.alternate,m===null)throw Error(r(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Cr):t=[Cr])}l=l.return}return t!==null&&Jc(n,t,i,s),n.flags|=262144,t!==null}function Ol(t){for(t=t.firstContext;t!==null;){if(!Jn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function xs(t){_s=t,ra=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function vn(t){return Am(_s,t)}function zl(t,n){return _s===null&&xs(t),Am(t,n)}function Am(t,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},ra===null){if(t===null)throw Error(r(308));ra=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ra=ra.next=n;return i}var Ly=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(i,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(i){return i()})}},Oy=o.unstable_scheduleCallback,zy=o.unstable_NormalPriority,tn={$$typeof:dt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $c(){return{controller:new Ly,data:new Map,refCount:0}}function yo(t){t.refCount--,t.refCount===0&&Oy(zy,function(){t.controller.abort()})}function Rm(t,n){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];i.indexOf(s)===-1&&i.push(s)}}}var So=null;function Py(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Mo=null,tf=0,ys=0,ar=null;function Iy(t,n){if(Mo===null){var i=Mo=[];tf=0,ys=_h(),ar={status:"pending",value:void 0,then:function(s){i.push(s)}}}return tf++,n.then(Cm,Cm),n}function Cm(){if(--tf===0&&(So=null,Mo!==null)){ar!==null&&(ar.status="fulfilled");var t=Mo;Mo=null,ys=0,ar=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function By(t,n){var i=[],s={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<i.length;l++)(0,i[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),s}var wm=Tt.S;Tt.S=function(t,n){if(S0=G(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Iy(t,n),So!==null)for(var i=Mr;i!==null;)Rm(i,So),i=i.next;if(i=t.types,i!==null){for(var s=Mr;s!==null;)Rm(s,i),s=s.next;if(ys!==0){s=So,s===null&&(s=So=[]);for(var l=0;l<i.length;l++){var c=i[l];s.indexOf(c)===-1&&s.push(c)}}}wm!==null&&wm(t,n)};var Ss=ae(null);function ef(){var t=Ss.current;return t!==null?t:Ve.pooledCache}function Pl(t,n){n===null?Ct(Ss,Ss.current):Ct(Ss,n.pool)}function Dm(){var t=ef();return t===null?null:{parent:tn._currentValue,pool:t}}var sr=Error(r(460)),nf=Error(r(474)),Il=Error(r(542)),Bl={then:function(){}};function Nm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Um(t,n,i){switch(i=t[i],i===void 0?t.push(n):i!==n&&(n.then(Ii,Ii),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Om(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(t=Ve,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Om(t),t}throw Es=n,sr}}function Ms(t){try{var n=t._init;return n(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Es=i,sr):i}}var Es=null;function Lm(){if(Es===null)throw Error(r(459));var t=Es;return Es=null,t}function Om(t){if(t===sr||t===Il)throw Error(r(483))}var rr=null,Eo=0;function Fl(t){var n=Eo;return Eo+=1,rr===null&&(rr=[]),Um(rr,t,n)}function La(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Hl(t,n){throw n.$$typeof===B?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function zm(t){function n(Y,H){if(t){var J=Y.deletions;J===null?(Y.deletions=[H],Y.flags|=16):J.push(H)}}function i(Y,H){if(!t)return null;for(;H!==null;)n(Y,H),H=H.sibling;return null}function s(Y){for(var H=new Map;Y!==null;)Y.key===null?H.set(Y.index,Y):H.set(Y.key,Y),Y=Y.sibling;return H}function l(Y,H){return Y=aa(Y,H),Y.index=0,Y.sibling=null,Y}function c(Y,H,J){return Y.index=J,t?(J=Y.alternate,J!==null?(J=J.index,J<H?(Y.flags|=2,H):J):(Y.flags|=134217730,H)):(Y.flags|=1048576,H)}function m(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function E(Y,H,J,ft){return H===null||H.tag!==6?(H=Yc(J,Y.mode,ft),H.return=Y,H):(H=l(H,J),H.return=Y,H)}function I(Y,H,J,ft){var Ht=J.type;return Ht===F?(Y=it(Y,H,J.props.children,ft,J.key),La(Y,J),Y):H!==null&&(H.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===pt&&Ms(Ht)===H.type)?(H=l(H,J.props),La(H,J),H.return=Y,H):(H=wl(J.type,J.key,J.props,null,Y.mode,ft),La(H,J),H.return=Y,H)}function j(Y,H,J,ft){return H===null||H.tag!==4||H.stateNode.containerInfo!==J.containerInfo||H.stateNode.implementation!==J.implementation?(H=jc(J,Y.mode,ft),H.return=Y,H):(H=l(H,J.children||[]),H.return=Y,H)}function it(Y,H,J,ft,Ht){return H===null||H.tag!==7?(H=ms(J,Y.mode,ft,Ht),H.return=Y,H):(H=l(H,J),H.return=Y,H)}function ht(Y,H,J){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=Yc(""+H,Y.mode,J),H.return=Y,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case N:return J=wl(H.type,H.key,H.props,null,Y.mode,J),La(J,H),J.return=Y,J;case R:return H=jc(H,Y.mode,J),H.return=Y,H;case pt:return H=Ms(H),ht(Y,H,J)}if(Ft(H)||ct(H))return H=ms(H,Y.mode,J,null),H.return=Y,H;if(typeof H.then=="function")return ht(Y,Fl(H),J);if(H.$$typeof===dt)return ht(Y,zl(Y,H),J);Hl(Y,H)}return null}function X(Y,H,J,ft){var Ht=H!==null?H.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ht!==null?null:E(Y,H,""+J,ft);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case N:return J.key===Ht?I(Y,H,J,ft):null;case R:return J.key===Ht?j(Y,H,J,ft):null;case pt:return J=Ms(J),X(Y,H,J,ft)}if(Ft(J)||ct(J))return Ht!==null?null:it(Y,H,J,ft,null);if(typeof J.then=="function")return X(Y,H,Fl(J),ft);if(J.$$typeof===dt)return X(Y,H,zl(Y,J),ft);Hl(Y,J)}return null}function $(Y,H,J,ft,Ht){if(typeof ft=="string"&&ft!==""||typeof ft=="number"||typeof ft=="bigint")return Y=Y.get(J)||null,E(H,Y,""+ft,Ht);if(typeof ft=="object"&&ft!==null){switch(ft.$$typeof){case N:return Y=Y.get(ft.key===null?J:ft.key)||null,I(H,Y,ft,Ht);case R:return Y=Y.get(ft.key===null?J:ft.key)||null,j(H,Y,ft,Ht);case pt:return ft=Ms(ft),$(Y,H,J,ft,Ht)}if(Ft(ft)||ct(ft))return Y=Y.get(J)||null,it(H,Y,ft,Ht,null);if(typeof ft.then=="function")return $(Y,H,J,Fl(ft),Ht);if(ft.$$typeof===dt)return $(Y,H,J,zl(H,ft),Ht);Hl(H,ft)}return null}function Rt(Y,H,J,ft){for(var Ht=null,Se=null,Zt=H,ee=H=0,an=null;Zt!==null&&ee<J.length;ee++){Zt.index>ee?(an=Zt,Zt=null):an=Zt.sibling;var be=X(Y,Zt,J[ee],ft);if(be===null){Zt===null&&(Zt=an);break}t&&Zt&&be.alternate===null&&n(Y,Zt),H=c(be,H,ee),Se===null?Ht=be:Se.sibling=be,Se=be,Zt=an}if(ee===J.length)return i(Y,Zt),pe&&sa(Y,ee),Ht;if(Zt===null){for(;ee<J.length;ee++)Zt=ht(Y,J[ee],ft),Zt!==null&&(H=c(Zt,H,ee),Se===null?Ht=Zt:Se.sibling=Zt,Se=Zt);return pe&&sa(Y,ee),Ht}for(Zt=s(Zt);ee<J.length;ee++)an=$(Zt,Y,ee,J[ee],ft),an!==null&&(t&&(be=an.alternate,be!==null&&Zt.delete(be.key===null?ee:be.key)),H=c(an,H,ee),Se===null?Ht=an:Se.sibling=an,Se=an);return t&&Zt.forEach(function(Ja){return n(Y,Ja)}),pe&&sa(Y,ee),Ht}function Xt(Y,H,J,ft){if(J==null)throw Error(r(151));for(var Ht=null,Se=null,Zt=H,ee=H=0,an=null,be=J.next();Zt!==null&&!be.done;ee++,be=J.next()){Zt.index>ee?(an=Zt,Zt=null):an=Zt.sibling;var Ja=X(Y,Zt,be.value,ft);if(Ja===null){Zt===null&&(Zt=an);break}t&&Zt&&Ja.alternate===null&&n(Y,Zt),H=c(Ja,H,ee),Se===null?Ht=Ja:Se.sibling=Ja,Se=Ja,Zt=an}if(be.done)return i(Y,Zt),pe&&sa(Y,ee),Ht;if(Zt===null){for(;!be.done;ee++,be=J.next())be=ht(Y,be.value,ft),be!==null&&(H=c(be,H,ee),Se===null?Ht=be:Se.sibling=be,Se=be);return pe&&sa(Y,ee),Ht}for(Zt=s(Zt);!be.done;ee++,be=J.next())be=$(Zt,Y,ee,be.value,ft),be!==null&&(t&&(an=be.alternate,an!==null&&Zt.delete(an.key===null?ee:an.key)),H=c(be,H,ee),Se===null?Ht=be:Se.sibling=be,Se=be);return t&&Zt.forEach(function(vM){return n(Y,vM)}),pe&&sa(Y,ee),Ht}function ue(Y,H,J,ft){if(typeof J=="object"&&J!==null&&J.type===F&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case N:t:{for(var Ht=J.key;H!==null;){if(H.key===Ht){if(Ht=J.type,Ht===F){if(H.tag===7){i(Y,H.sibling),ft=l(H,J.props.children),La(ft,J),ft.return=Y,Y=ft;break t}}else if(H.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===pt&&Ms(Ht)===H.type){i(Y,H.sibling),ft=l(H,J.props),La(ft,J),ft.return=Y,Y=ft;break t}i(Y,H);break}else n(Y,H);H=H.sibling}J.type===F?(ft=ms(J.props.children,Y.mode,ft,J.key),La(ft,J),ft.return=Y,Y=ft):(ft=wl(J.type,J.key,J.props,null,Y.mode,ft),La(ft,J),ft.return=Y,Y=ft)}return m(Y);case R:t:{for(Ht=J.key;H!==null;){if(H.key===Ht)if(H.tag===4&&H.stateNode.containerInfo===J.containerInfo&&H.stateNode.implementation===J.implementation){i(Y,H.sibling),ft=l(H,J.children||[]),ft.return=Y,Y=ft;break t}else{i(Y,H);break}else n(Y,H);H=H.sibling}ft=jc(J,Y.mode,ft),ft.return=Y,Y=ft}return m(Y);case pt:return J=Ms(J),ue(Y,H,J,ft)}if(Ft(J))return Rt(Y,H,J,ft);if(ct(J)){if(Ht=ct(J),typeof Ht!="function")throw Error(r(150));return J=Ht.call(J),Xt(Y,H,J,ft)}if(typeof J.then=="function")return ue(Y,H,Fl(J),ft);if(J.$$typeof===dt)return ue(Y,H,zl(Y,J),ft);Hl(Y,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,H!==null&&H.tag===6?(i(Y,H.sibling),ft=l(H,J),ft.return=Y,Y=ft):(i(Y,H),ft=Yc(J,Y.mode,ft),ft.return=Y,Y=ft),m(Y)):i(Y,H)}return function(Y,H,J,ft){try{Eo=0;var Ht=ue(Y,H,J,ft);return rr=null,Ht}catch(Zt){if(Zt===sr||Zt===Il)throw Zt;var Se=Gn(29,Zt,null,Y.mode);return Se.lanes=ft,Se.return=Y,Se}finally{}}}var Ts=zm(!0),Pm=zm(!1),Oa=!1;function af(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Pa(t,n,i){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ne&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Cl(t),xm(t,null,i),n}return Rl(t,s,n,i),Cl(t)}function To(t,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,i|=s,n.lanes=i,ot(t,i)}}function rf(t,n){var i=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,i===s)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var m={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,i=i.next}while(i!==null);c===null?l=c=n:c=c.next=n}else l=c=n;i={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=n:t.next=n,i.lastBaseUpdate=n}var of=!1;function bo(){if(of){var t=ar;if(t!==null)throw t}}function Ao(t,n,i,s){of=!1;var l=t.updateQueue;Oa=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var I=E,j=I.next;I.next=null,m===null?c=j:m.next=j,m=I;var it=t.alternate;it!==null&&(it=it.updateQueue,E=it.lastBaseUpdate,E!==m&&(E===null?it.firstBaseUpdate=j:E.next=j,it.lastBaseUpdate=I))}if(c!==null){var ht=l.baseState;m=0,it=j=I=null,E=c;do{var X=E.lane&-536870913,$=X!==E.lane;if($?(ye&X)===X:(s&X)===X){X!==0&&X===ys&&(of=!0),it!==null&&(it=it.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Rt=t,Xt=E;X=n;var ue=i;switch(Xt.tag){case 1:if(Rt=Xt.payload,typeof Rt=="function"){ht=Rt.call(ue,ht,X);break t}ht=Rt;break t;case 3:Rt.flags=Rt.flags&-65537|128;case 0:if(Rt=Xt.payload,X=typeof Rt=="function"?Rt.call(ue,ht,X):Rt,X==null)break t;ht=z({},ht,X);break t;case 2:Oa=!0}}X=E.callback,X!==null&&(t.flags|=64,$&&(t.flags|=8192),$=l.callbacks,$===null?l.callbacks=[X]:$.push(X))}else $={lane:X,tag:E.tag,payload:E.payload,callback:E.callback,next:null},it===null?(j=it=$,I=ht):it=it.next=$,m|=X;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;$=E,E=$.next,$.next=null,l.lastBaseUpdate=$,l.shared.pending=null}}while(!0);it===null&&(I=ht),l.baseState=I,l.firstBaseUpdate=j,l.lastBaseUpdate=it,c===null&&(l.shared.lanes=0),Xa|=m,t.lanes=m,t.memoizedState=ht}}function Im(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Bm(t,n){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Im(i[t],n)}var Ia=ae(null),Gl=ae(0);function Fm(t,n){t=ha,Ct(Gl,t),Ct(Ia,n),ha=t|n.baseLanes}function lf(){Ct(Gl,ha),Ct(Ia,Ia.current)}function uf(){ha=Gl.current,Jt(Ia),Jt(Gl)}var xn=ae(null),Cn=null;function Ba(t){var n=t.alternate;Ct(yn,yn.current&1),Ct(xn,t),Cn===null&&(n===null||Ia.current!==null||n.memoizedState!==null)&&(Cn=t)}function cf(t){Ct(yn,yn.current),Ct(xn,t),Cn===null&&(Cn=t)}function Hm(t){t.tag===22?(Ct(yn,yn.current),Ct(xn,t),Cn===null&&(Cn=t)):Fa()}function Fa(){Ct(yn,yn.current),Ct(xn,xn.current)}function $n(t){Jt(xn),Cn===t&&(Cn=null),Jt(yn)}var yn=ae(0);function Ro(t,n){Ct(xn,xn.current),Ct(yn,n)}function ff(t){Jt(yn),Jt(xn),Cn===t&&(Cn=null)}function Vl(t){for(var n=t;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Lh(i)||Oh(i)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var la=0,le=null,Fe=null,en=null,Xl=!1,or=!1,bs=!1,kl=0,Co=0,lr=null,Fy=0;function Ke(){throw Error(r(321))}function hf(t,n){if(n===null)return!1;for(var i=0;i<n.length&&i<t.length;i++)if(!Jn(t[i],n[i]))return!1;return!0}function df(t,n,i,s,l,c){return la=c,le=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?Eg:Tg,bs=!1,c=i(s,l),bs=!1,or&&(c=Vm(n,i,s,l)),Gm(t),c}function Gm(t){Tt.H=Ql;var n=Fe!==null&&Fe.next!==null;if(la=0,en=Fe=le=null,Xl=!1,Co=0,lr=null,n)throw Error(r(300));t===null||nn||(t=t.dependencies,t!==null&&Ol(t)&&(nn=!0))}function Vm(t,n,i,s){le=t;var l=0;do{if(or&&(lr=null),Co=0,or=!1,25<=l)throw Error(r(301));if(l+=1,en=Fe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Tt.H=jy,c=n(i,s)}while(or);return c}function Hy(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?wo(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(le.flags|=1024),n}function pf(){var t=kl!==0;return kl=0,t}function mf(t,n,i){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~i}function gf(t){if(Xl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Xl=!1}la=0,en=Fe=le=null,or=!1,Co=kl=0,lr=null}function zn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?le.memoizedState=en=t:en=en.next=t,en}function $e(){if(Fe===null){var t=le.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=en===null?le.memoizedState:en.next;if(n!==null)en=n,Fe=t;else{if(t===null)throw le.alternate===null?Error(r(467)):Error(r(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},en===null?le.memoizedState=en=t:en=en.next=t}return en}function ql(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function wo(t){var n=Co;return Co+=1,lr===null&&(lr=[]),t=Um(lr,t,n),n=le,(en===null?n.memoizedState:en.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?Eg:Tg),t}function Yl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return wo(t);if(t.$$typeof===W)return;if(t.$$typeof===dt)return vn(t)}throw Error(r(438,String(t)))}function _f(t){var n=null,i=le.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var s=le.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=ql(),le.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(t),s=0;s<t;s++)i[s]=fe;return n.index++,i}function ua(t,n){return typeof n=="function"?n(t):n}function jl(t){var n=$e();return vf(n,Fe,t)}function vf(t,n,i){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=i;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var E=m=null,I=null,j=n,it=!1;do{var ht=j.lane&-536870913;if(ht!==j.lane?(ye&ht)===ht:(la&ht)===ht){var X=j.revertLane;if(X===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),ht===ys&&(it=!0);else if((la&X)===X){j=j.next,X===ys&&(it=!0);continue}else ht={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(E=I=ht,m=c):I=I.next=ht,le.lanes|=X,Xa|=X;ht=j.action,bs&&i(c,ht),c=j.hasEagerState?j.eagerState:i(c,ht)}else X={lane:ht,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(E=I=X,m=c):I=I.next=X,le.lanes|=ht,Xa|=ht;j=j.next}while(j!==null&&j!==n);if(I===null?m=c:I.next=E,!Jn(c,t.memoizedState)&&(nn=!0,it&&(i=ar,i!==null)))throw i;t.memoizedState=c,t.baseState=m,t.baseQueue=I,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function xf(t){var n=$e(),i=n.queue;if(i===null)throw Error(r(311));i.lastRenderedReducer=t;var s=i.dispatch,l=i.pending,c=n.memoizedState;if(l!==null){i.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);Jn(c,n.memoizedState)||(nn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),i.lastRenderedState=c}return[c,s]}function Xm(t,n,i){var s=le,l=$e(),c=pe;if(c){if(i===void 0)throw Error(r(407));i=i()}else i=n();var m=!Jn((Fe||l).memoizedState,i);if(m&&(l.memoizedState=i,nn=!0),l=l.queue,Mf(Ym.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||m||en!==null&&(en.memoizedState.tag&1)!==0,ur(t?9:8,{destroy:void 0},qm.bind(null,s,l,i,n),null),t){if(s.flags|=2048,Ve===null)throw Error(r(349));c||(la&127)!==0||km(s,n,i)}return i}function km(t,n,i){t.flags|=16384,t={getSnapshot:n,value:i},n=le.updateQueue,n===null?(n=ql(),le.updateQueue=n,n.stores=[t]):(i=n.stores,i===null?n.stores=[t]:i.push(t))}function qm(t,n,i,s){n.value=i,n.getSnapshot=s,jm(n)&&Wm(t)}function Ym(t,n,i){return i(function(){jm(n)&&Wm(t)})}function jm(t){var n=t.getSnapshot;t=t.value;try{var i=n();return!Jn(t,i)}catch{return!0}}function Wm(t){var n=ps(t,2);n!==null&&qn(n,t,2)}function yf(t){var n=zn();if(typeof t=="function"){var i=t;if(t=i(),bs){dn(!0);try{i()}finally{dn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:t},n}function Zm(t,n,i,s){return t.baseState=i,vf(t,Fe,typeof s=="function"?s:ua)}function Gy(t,n,i,s,l){if(Kl(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};Tt.T!==null?i(!0):c.isTransition=!1,s(c),i=n.pending,i===null?(c.next=n.pending=c,Km(n,c)):(c.next=i.next,n.pending=i.next=c)}}function Km(t,n){var i=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=Tt.T,m={};m.types=c!==null?c.types:null,Tt.T=m;try{var E=i(l,s),I=Tt.S;I!==null&&I(m,E),Qm(t,n,E)}catch(j){Sf(t,n,j)}finally{c!==null&&m.types!==null&&(c.types=m.types),Tt.T=c}}else try{c=i(l,s),Qm(t,n,c)}catch(j){Sf(t,n,j)}}function Qm(t,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(s){Jm(t,n,s)},function(s){return Sf(t,n,s)}):Jm(t,n,i)}function Jm(t,n,i){n.status="fulfilled",n.value=i,$m(n),t.state=i,n=t.pending,n!==null&&(i=n.next,i===n?t.pending=null:(i=i.next,n.next=i,Km(t,i)))}function Sf(t,n,i){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=i,$m(n),n=n.next;while(n!==s)}t.action=null}function $m(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function tg(t,n){return n}function eg(t,n){if(pe){var i=Ve.formState;if(i!==null){t:{var s=le;if(pe){if(Xe){e:{for(var l=Xe,c=mi;l.nodeType!==8;){if(!c){l=null;break e}if(l=_i(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Xe=_i(l.nextSibling),s=l.data==="F!";break t}}Na(s)}s=!1}s&&(n=i[0])}}return i=zn(),i.memoizedState=i.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tg,lastRenderedState:n},i.queue=s,i=yg.bind(null,le,s),s.dispatch=i,s=yf(!1),c=Rf.bind(null,le,!1,s.queue),s=zn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,i=Gy.bind(null,le,l,c,i),l.dispatch=i,s.memoizedState=t,[n,i,!1]}function ng(t){var n=$e();return ig(n,Fe,t)}function ig(t,n,i){if(n=vf(t,n,tg)[0],t=jl(ua)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=wo(n)}catch(m){throw m===sr?Il:m}else s=n;n=$e();var l=n.queue,c=l.dispatch;return i!==n.memoizedState&&(le.flags|=2048,ur(9,{destroy:void 0},Vy.bind(null,l,i),null)),[s,c,t]}function Vy(t,n){t.action=n}function ag(t){var n=$e(),i=Fe;if(i!==null)return ig(n,i,t);$e(),n=n.memoizedState,i=$e();var s=i.queue.dispatch;return i.memoizedState=t,[n,s,!1]}function ur(t,n,i,s){return t={tag:t,create:i,deps:s,inst:n,next:null},n=le.updateQueue,n===null&&(n=ql(),le.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=t.next=t:(s=i.next,i.next=t,t.next=s,n.lastEffect=t),t}function sg(){return $e().memoizedState}function Wl(t,n,i,s){var l=zn();le.flags|=t,l.memoizedState=ur(1|n,{destroy:void 0},i,s===void 0?null:s)}function Zl(t,n,i,s){var l=$e();s=s===void 0?null:s;var c=l.memoizedState.inst;Fe!==null&&s!==null&&hf(s,Fe.memoizedState.deps)?l.memoizedState=ur(n,c,i,s):(le.flags|=t,l.memoizedState=ur(1|n,c,i,s))}function rg(t,n){Wl(8390656,8,t,n)}function Mf(t,n){Zl(2048,8,t,n)}function Xy(t){le.flags|=4;var n=le.updateQueue;if(n===null)n=ql(),le.updateQueue=n,n.events=[t];else{var i=n.events;i===null?n.events=[t]:i.push(t)}}function og(t){var n=$e().memoizedState;return Xy({ref:n,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function lg(t,n){return Zl(4,2,t,n)}function ug(t,n){return Zl(4,4,t,n)}function cg(t,n){if(typeof n=="function"){t=t();var i=n(t);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function fg(t,n,i){i=i!=null?i.concat([t]):null,Zl(4,4,cg.bind(null,n,t),i)}function Ef(){}function hg(t,n){var i=$e();n=n===void 0?null:n;var s=i.memoizedState;return n!==null&&hf(n,s[1])?s[0]:(i.memoizedState=[t,n],t)}function dg(t,n){var i=$e();n=n===void 0?null:n;var s=i.memoizedState;if(n!==null&&hf(n,s[1]))return s[0];if(s=t(),bs){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[s,n],s}function Tf(t,n,i){return i===void 0||(la&1073741824)!==0&&(ye&261930)===0?t.memoizedState=n:(t.memoizedState=i,t=E0(),le.lanes|=t,Xa|=t,i)}function pg(t,n,i,s){return Jn(i,n)?i:Ia.current!==null?(t=Tf(t,i,s),Jn(t,n)||(nn=!0),t):(la&106)===0||(la&1073741824)!==0&&(ye&261930)===0?(nn=!0,t.memoizedState=i):(t=E0(),le.lanes|=t,Xa|=t,n)}function mg(t,n,i,s,l){var c=At.p;At.p=c!==0&&8>c?c:8;var m=Tt.T,E={};E.types=m!==null?m.types:null,Tt.T=E,Rf(t,!1,n,i);try{var I=l(),j=Tt.S;if(j!==null&&j(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var it=By(I,s);Do(t,n,it,ii(t))}else Do(t,n,s,ii(t))}catch(ht){Do(t,n,{then:function(){},status:"rejected",reason:ht},ii())}finally{At.p=c,m!==null&&E.types!==null&&(m.types=E.types),Tt.T=m}}function ky(){}function bf(t,n,i,s){if(t.tag!==5)throw Error(r(476));var l=gg(t).queue;mg(t,l,n,De,i===null?ky:function(){return _g(t),i(s)})}function gg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:De,baseState:De,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:De},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:i},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function _g(t){var n=gg(t);n.next===null&&(n=t.alternate.memoizedState),Do(t,n.next.queue,{},ii())}function Af(){return vn(Cr)}function vg(){return $e().memoizedState}function xg(){return $e().memoizedState}function qy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var i=ii();t=za(i);var s=Pa(n,t,i);s!==null&&(qn(s,n,i),To(s,n,i)),n={cache:$c()},t.payload=n;return}n=n.return}}function Yy(t,n,i){var s=ii();i={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Kl(t)?Sg(n,i):(i=kc(t,n,i,s),i!==null&&(qn(i,t,s),Mg(i,n,s)))}function yg(t,n,i){var s=ii();Do(t,n,i,s)}function Do(t,n,i,s){var l={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Kl(t))Sg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var m=n.lastRenderedState,E=c(m,i);if(l.hasEagerState=!0,l.eagerState=E,Jn(E,m))return Rl(t,n,l,0),Ve===null&&Al(),!1}catch{}finally{}if(i=kc(t,n,l,s),i!==null)return qn(i,t,s),Mg(i,n,s),!0}return!1}function Rf(t,n,i,s){if(s={lane:2,revertLane:_h(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Kl(t)){if(n)throw Error(r(479))}else n=kc(t,i,s,2),n!==null&&qn(n,t,2)}function Kl(t){var n=t.alternate;return t===le||n!==null&&n===le}function Sg(t,n){or=Xl=!0;var i=t.pending;i===null?n.next=n:(n.next=i.next,i.next=n),t.pending=n}function Mg(t,n,i){if((i&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,i|=s,n.lanes=i,ot(t,i)}}var Ql={readContext:vn,use:Yl,useCallback:Ke,useContext:Ke,useEffect:Ke,useImperativeHandle:Ke,useLayoutEffect:Ke,useInsertionEffect:Ke,useMemo:Ke,useReducer:Ke,useRef:Ke,useState:Ke,useDebugValue:Ke,useDeferredValue:Ke,useTransition:Ke,useSyncExternalStore:Ke,useId:Ke,useHostTransitionStatus:Ke,useFormState:Ke,useActionState:Ke,useOptimistic:Ke,useMemoCache:Ke,useCacheRefresh:Ke,useEffectEvent:Ke},Eg={readContext:vn,use:Yl,useCallback:function(t,n){return zn().memoizedState=[t,n===void 0?null:n],t},useContext:vn,useEffect:rg,useImperativeHandle:function(t,n,i){i=i!=null?i.concat([t]):null,Wl(4194308,4,cg.bind(null,n,t),i)},useLayoutEffect:function(t,n){return Wl(4194308,4,t,n)},useInsertionEffect:function(t,n){Wl(4,2,t,n)},useMemo:function(t,n){var i=zn();n=n===void 0?null:n;var s=t();if(bs){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[s,n],s},useReducer:function(t,n,i){var s=zn();if(i!==void 0){var l=i(n);if(bs){dn(!0);try{i(n)}finally{dn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=Yy.bind(null,le,t),[s.memoizedState,t]},useRef:function(t){var n=zn();return t={current:t},n.memoizedState=t},useState:function(t){t=yf(t);var n=t.queue,i=yg.bind(null,le,n);return n.dispatch=i,[t.memoizedState,i]},useDebugValue:Ef,useDeferredValue:function(t,n){var i=zn();return Tf(i,t,n)},useTransition:function(){var t=yf(!1);return t=mg.bind(null,le,t.queue,!0,!1),zn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,i){var s=le,l=zn();if(pe){if(i===void 0)throw Error(r(407));i=i()}else{if(i=n(),Ve===null)throw Error(r(349));(ye&127)!==0||km(s,n,i)}l.memoizedState=i;var c={value:i,getSnapshot:n};return l.queue=c,rg(Ym.bind(null,s,c,t),[t]),s.flags|=2048,ur(9,{destroy:void 0},qm.bind(null,s,c,i,n),null),i},useId:function(){var t=zn(),n=Ve.identifierPrefix;if(pe){var i=Fi,s=Bi;i=(s&~(1<<32-bn(s)-1)).toString(32)+i,n="_"+n+"R_"+i,i=kl++,0<i&&(n+="H"+i.toString(32)),n+="_"}else i=Fy++,n="_"+n+"r_"+i.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Af,useFormState:eg,useActionState:eg,useOptimistic:function(t){var n=zn();n.memoizedState=n.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=Rf.bind(null,le,!0,i),i.dispatch=n,[t,n]},useMemoCache:_f,useCacheRefresh:function(){return zn().memoizedState=qy.bind(null,le)},useEffectEvent:function(t){var n=zn(),i={impl:t};return n.memoizedState=i,function(){if((Ne&2)!==0)throw Error(r(440));return i.impl.apply(void 0,arguments)}}},Tg={readContext:vn,use:Yl,useCallback:hg,useContext:vn,useEffect:Mf,useImperativeHandle:fg,useInsertionEffect:lg,useLayoutEffect:ug,useMemo:dg,useReducer:jl,useRef:sg,useState:function(){return jl(ua)},useDebugValue:Ef,useDeferredValue:function(t,n){var i=$e();return pg(i,Fe.memoizedState,t,n)},useTransition:function(){var t=jl(ua)[0],n=$e().memoizedState;return[typeof t=="boolean"?t:wo(t),n]},useSyncExternalStore:Xm,useId:vg,useHostTransitionStatus:Af,useFormState:ng,useActionState:ng,useOptimistic:function(t,n){var i=$e();return Zm(i,Fe,t,n)},useMemoCache:_f,useCacheRefresh:xg,useEffectEvent:og},jy={readContext:vn,use:Yl,useCallback:hg,useContext:vn,useEffect:Mf,useImperativeHandle:fg,useInsertionEffect:lg,useLayoutEffect:ug,useMemo:dg,useReducer:xf,useRef:sg,useState:function(){return xf(ua)},useDebugValue:Ef,useDeferredValue:function(t,n){var i=$e();return Fe===null?Tf(i,t,n):pg(i,Fe.memoizedState,t,n)},useTransition:function(){var t=xf(ua)[0],n=$e().memoizedState;return[typeof t=="boolean"?t:wo(t),n]},useSyncExternalStore:Xm,useId:vg,useHostTransitionStatus:Af,useFormState:ag,useActionState:ag,useOptimistic:function(t,n){var i=$e();return Fe!==null?Zm(i,Fe,t,n):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:_f,useCacheRefresh:xg,useEffectEvent:og};function Cf(t,n,i,s){n=t.memoizedState,i=i(s,n),i=i==null?n:z({},n,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var wf={enqueueSetState:function(t,n,i){t=t._reactInternals;var s=ii(),l=za(s);l.payload=n,i!=null&&(l.callback=i),n=Pa(t,l,s),n!==null&&(qn(n,t,s),To(n,t,s))},enqueueReplaceState:function(t,n,i){t=t._reactInternals;var s=ii(),l=za(s);l.tag=1,l.payload=n,i!=null&&(l.callback=i),n=Pa(t,l,s),n!==null&&(qn(n,t,s),To(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var i=ii(),s=za(i);s.tag=2,n!=null&&(s.callback=n),n=Pa(t,s,i),n!==null&&(qn(n,t,i),To(n,t,i))}};function bg(t,n,i,s,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,m):n.prototype&&n.prototype.isPureReactComponent?!go(i,s)||!go(l,c):!0}function Ag(t,n,i,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,s),n.state!==t&&wf.enqueueReplaceState(n,n.state,null)}function As(t,n){var i=n;if("ref"in n){i={};for(var s in n)s!=="ref"&&(i[s]=n[s])}if(t=t.defaultProps){i===n&&(i=z({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Rg(t){bl(t)}function Cg(t){console.error(t)}function wg(t){bl(t)}function Jl(t,n){try{var i=t.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Dg(t,n,i){try{var s=t.onCaughtError;s(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Df(t,n,i){return i=za(i),i.tag=3,i.payload={element:null},i.callback=function(){Jl(t,n)},i}function Ng(t){return t=za(t),t.tag=3,t}function Ug(t,n,i,s){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){Dg(n,i,s)}}var m=i.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){Dg(n,i,s),typeof l!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function Wy(t,n,i,s,l){if(i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=i.alternate,n!==null&&vs(n,i,l,!0),i=xn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Cn===null?xu():i.alternate===null&&Qe===0&&(Qe=3),i.flags&=-257,i.flags|=65536,i.lanes=l,s===Bl?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([s]):n.add(s),ph(t,s,l)),!1;case 22:return i.flags|=65536,s===Bl?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([s]):i.add(s)),ph(t,s,l)),!1}throw Error(r(435,i.tag))}return ph(t,s,l),xu(),!1}if(pe)return n=xn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==Zc&&(t=Error(r(422),{cause:s}),xo(hi(t,i)))):(s!==Zc&&(n=Error(r(423),{cause:s}),xo(hi(n,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=hi(s,i),l=Df(t.stateNode,s,l),rf(t,l),Qe!==4&&(Qe=2)),!1;var c=Error(r(520),{cause:s});if(c=hi(c,i),Bo===null?Bo=[c]:Bo.push(c),Qe!==4&&(Qe=2),n===null)return!0;s=hi(s,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Df(i.stateNode,s,t),rf(i,t),!1;case 1:if(n=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ka===null||!ka.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Ng(l),Ug(l,t,i,s),rf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Nf=Error(r(461)),nn=!1;function un(t,n,i,s){n.child=t===null?Pm(n,null,i,s):Ts(n,t.child,i,s)}function Lg(t,n,i,s,l){i=i.render;var c=n.ref;if("ref"in s){var m={};for(var E in s)E!=="ref"&&(m[E]=s[E])}else m=s;return xs(n),s=df(t,n,i,m,c,l),E=pf(),t!==null&&!nn?(mf(t,n,l),ca(t,n,l)):(pe&&E&&Nl(n),n.flags|=1,un(t,n,s,l),n.child)}function Og(t,n,i,s,l){if(t===null){var c=i.type;return typeof c=="function"&&!qc(c)&&c.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=c,zg(t,n,c,s,l)):(t=wl(i.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Ff(t,l)){var m=c.memoizedProps;if(i=i.compare,i=i!==null?i:go,i(m,s)&&t.ref===n.ref)return ca(t,n,l)}return n.flags|=1,t=aa(c,s),t.ref=n.ref,t.return=n,n.child=t}function zg(t,n,i,s,l){if(t!==null){var c=t.memoizedProps;if(go(c,s)&&t.ref===n.ref)if(nn=!1,n.pendingProps=s=c,Ff(t,l))(t.flags&131072)!==0&&(nn=!0);else return n.lanes=t.lanes,ca(t,n,l)}return Uf(t,n,i,s,l)}function Pg(t,n,i,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return Ig(t,n,c,i,s)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Pl(n,c!==null?c.cachePool:null),c!==null?Fm(n,c):lf(),Hm(n);else return s=n.lanes=536870912,Ig(t,n,c!==null?c.baseLanes|i:i,i,s)}else c!==null?(Pl(n,c.cachePool),Fm(n,c),Fa(),n.memoizedState=null):(t!==null&&Pl(n,null),lf(),Fa());return un(t,n,l,i),n.child}function No(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Ig(t,n,i,s,l){var c=ef();return c=c===null?null:{parent:tn._currentValue,pool:c},n.memoizedState={baseLanes:i,cachePool:c},t!==null&&Pl(n,null),lf(),Hm(n),t!==null&&vs(t,n,s,!0),n.childLanes=l,null}function $l(t,n){return n=tu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Bg(t,n,i){return Ts(n,t.child,null,i),t=$l(n,n.pendingProps),t.flags|=2,$n(n),n.memoizedState=null,t}function Zy(t,n,i){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(pe){if(s.mode==="hidden")return t=$l(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},No(null,t);if(cf(n),(t=Xe)?(t=c_(t,mi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:wa!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},i=Sm(t),i.return=n,n.child=i,pn=n,Xe=null)):t=null,t===null)throw Na(n);return n.lanes=536870912,null}return $l(n,s)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(cf(n),l)if(n.flags&256)n.flags&=-257,n=Bg(t,n,i);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(nn||vs(t,n,i,!1),l=(i&t.childLanes)!==0,nn||l){if(Ia.current===null){if(s=Ve,s!==null&&(m=K(s,i),m!==0&&m!==c.retryLane))throw c.retryLane=m,ps(t,m),qn(s,t,m),Nf;xu()}n=Bg(t,n,i)}else t=c.treeContext,Xe=_i(m.nextSibling),pn=n,pe=!0,Da=null,mi=!1,t!==null&&Tm(n,t),n=$l(n,s),n.flags|=134221824;return n}return t=aa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function cr(t,n){var i=n.ref;if(i===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(r(284));(t===null||t.ref!==i)&&(n.flags|=4194816)}}function Uf(t,n,i,s,l){return xs(n),i=df(t,n,i,s,void 0,l),s=pf(),t!==null&&!nn?(mf(t,n,l),ca(t,n,l)):(pe&&s&&Nl(n),n.flags|=1,un(t,n,i,l),n.child)}function Fg(t,n,i,s,l,c){return xs(n),n.updateQueue=null,i=Vm(n,s,i,l),Gm(t),s=pf(),t!==null&&!nn?(mf(t,n,c),ca(t,n,c)):(pe&&s&&Nl(n),n.flags|=1,un(t,n,i,c),n.child)}function Hg(t,n,i,s,l){if(xs(n),n.stateNode===null){var c=tr,m=i.contextType;typeof m=="object"&&m!==null&&(c=vn(m)),c=new i(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=wf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},af(n),m=i.contextType,c.context=typeof m=="object"&&m!==null?vn(m):tr,c.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Cf(n,i,m,s),c.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&wf.enqueueReplaceState(c,c.state,null),Ao(n,s,c,l),bo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,I=As(i,E);c.props=I;var j=c.context,it=i.contextType;m=tr,typeof it=="object"&&it!==null&&(m=vn(it));var ht=i.getDerivedStateFromProps;it=typeof ht=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,it||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||j!==m)&&Ag(n,c,s,m),Oa=!1;var X=n.memoizedState;c.state=X,Ao(n,s,c,l),bo(),j=n.memoizedState,E||X!==j||Oa?(typeof ht=="function"&&(Cf(n,i,ht,s),j=n.memoizedState),(I=Oa||bg(n,i,I,s,X,j,m))?(it||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=j),c.props=s,c.state=j,c.context=m,s=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,sf(t,n),m=n.memoizedProps,it=As(i,m),c.props=it,ht=n.pendingProps,X=c.context,j=i.contextType,I=tr,typeof j=="object"&&j!==null&&(I=vn(j)),E=i.getDerivedStateFromProps,(j=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==ht||X!==I)&&Ag(n,c,s,I),Oa=!1,X=n.memoizedState,c.state=X,Ao(n,s,c,l),bo();var $=n.memoizedState;m!==ht||X!==$||Oa||t!==null&&t.dependencies!==null&&Ol(t.dependencies)?(typeof E=="function"&&(Cf(n,i,E,s),$=n.memoizedState),(it=Oa||bg(n,i,it,s,X,$,I)||t!==null&&t.dependencies!==null&&Ol(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,$,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,$,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=$),c.props=s,c.state=$,c.context=I,s=it):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,cr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,i=s&&typeof i.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Ts(n,t.child,null,l),n.child=Ts(n,null,i,l)):un(t,n,i,l),n.memoizedState=c.state,t=n.child):t=ca(t,n,l),t}function Gg(t,n,i,s){return gs(),n.flags|=256,un(t,n,i,s),n.child}var Lf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Of(t){return{baseLanes:t,cachePool:Dm()}}function zf(t,n,i){return t=t!==null?t.childLanes&~i:0,n&&(t|=ni),t}function Vg(t,n,i){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(yn.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(pe){if(l?Ba(n):Fa(),(t=Xe)?(t=c_(t,mi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:wa!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},i=Sm(t),i.return=n,n.child=i,pn=n,Xe=null)):t=null,t===null)throw Na(n);return Oh(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(Fa(),l=n.mode,c=tu({mode:"hidden",children:c},l),s=ms(s,l,i,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=Of(i),s.childLanes=zf(t,m,i),n.memoizedState=Lf,No(null,s)):(Ba(n),Pf(n,c))}var E=t.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return Ky(t,n,c,m,s,I,E,i)}return l?(Fa(),l=s.fallback,c=n.mode,E=t.child,I=E.sibling,s=aa(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,I!==null?l=aa(I,l):(l=ms(l,c,i,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,No(null,s),s=n.child,l=t.child.memoizedState,l===null?l=Of(i):(c=l.cachePool,c!==null?(E=tn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Dm(),l={baseLanes:l.baseLanes|i,cachePool:c}),s.memoizedState=l,s.childLanes=zf(t,m,i),n.memoizedState=Lf,No(t.child,s)):(Ba(n),i=t.child,t=i.sibling,i=aa(i,{mode:"visible",children:s.children}),i.return=n,i.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=i,n.memoizedState=null,i)}function Pf(t,n){return n=tu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function tu(t,n){return t=Gn(22,t,null,n),t.lanes=0,t}function eu(t,n,i){return Ts(n,t.child,null,i),t=Pf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Ky(t,n,i,s,l,c,m,E){if(i)return n.flags&256?(Ba(n),n.flags&=-257,eu(t,n,E)):n.memoizedState!==null?(Fa(),n.child=t.child,n.flags|=128,null):(Fa(),c=l.fallback,m=n.mode,l=tu({mode:"visible",children:l.children},m),c=ms(c,m,E,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Ts(n,t.child,null,E),l=n.child,l.memoizedState=Of(E),l.childLanes=zf(t,s,E),n.memoizedState=Lf,No(null,l));if(Ba(n),Oh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,xo({value:l,source:null,stack:null})),eu(t,n,E)}if(nn||vs(t,n,E,!1),s=(E&t.childLanes)!==0,nn||s){if(Ia.current!==null)return eu(t,n,E);if(s=Ve,s!==null&&(l=K(s,E),l!==0&&l!==m.retryLane))throw m.retryLane=l,ps(t,l),qn(s,t,l),Nf;return Lh(c)||xu(),eu(t,n,E)}return Lh(c)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,Xe=_i(c.nextSibling),pn=n,pe=!0,Da=null,mi=!1,t!==null&&Tm(n,t),n=Pf(n,l.children),n.flags|=134221824,n)}function Xg(t,n,i){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Ll(t.return,n,i)}function kg(t){for(var n=null;t!==null;){var i=t.alternate;i!==null&&Vl(i)===null&&(n=t),t=t.sibling}return n}function nu(t,n,i,s,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:i,tailMode:l,treeForkCount:c}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=s,m.tail=i,m.tailMode=l,m.treeForkCount=c)}function If(t){var n=t.child;for(t.child=null;n!==null;){var i=n.sibling;n.sibling=t.child,t.child=n,n=i}}function Bf(t,n,i){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var m=yn.current;if(n.flags&128)return Ro(n,m),null;var E=(m&2)!==0;if(E?(m=m&1|2,n.flags|=128):m&=1,Ro(n,m),l==="backwards"&&t!==null?(If(t),un(t,n,s,i),If(t)):un(t,n,s,i),s=pe?vo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Xg(t,i,n);else if(t.tag===19)Xg(t,i,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=kg(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null,If(n)),nu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(i=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Vl(t)===null){n.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}nu(n,!0,i,null,c,s);break;case"together":nu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:i=kg(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null),nu(n,!1,l,i,c,s)}return n.child}function qg(t,n,i){var s=n.pendingProps;return Ua(n,n.type,s.value),un(t,n,s.children,i),n.child}function ca(t,n,i){if(t!==null&&(n.dependencies=t.dependencies),Xa|=n.lanes,(i&n.childLanes)===0)if(t!==null){if(vs(t,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,i=aa(t,t.pendingProps),n.child=i,i.return=n;t.sibling!==null;)t=t.sibling,i=i.sibling=aa(t,t.pendingProps),i.return=n;i.sibling=null}return n.child}function Ff(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Ol(t)))}function Qy(t,n,i){switch(n.tag){case 3:nt(n,n.stateNode.containerInfo),Ua(n,tn,t.memoizedState.cache),gs();break;case 27:case 5:St(n);break;case 4:nt(n,n.stateNode.containerInfo);break;case 10:Ua(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,cf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ba(n),n.flags|=128,null;s=vs(t,n,i,!1);var l=n.child.childLanes;return s||(i&l)!==0?Vg(t,n,i):(Ba(n),t=ca(t,n,i),t!==null?t.sibling:null)}Ba(n);break;case 19:if(n.flags&128)return Bf(t,n,i);if(l=(t.flags&128)!==0,s=(i&n.childLanes)!==0,s||(vs(t,n,i,!1),s=(i&n.childLanes)!==0),l){if(s)return Bf(t,n,i);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Ro(n,yn.current),s)break;return null;case 22:return n.lanes=0,Pg(t,n,i,n.pendingProps);case 24:Ua(n,tn,t.memoizedState.cache)}return ca(t,n,i)}function Yg(t,n,i){if(t!==null)if(t.memoizedProps!==n.pendingProps)nn=!0;else{if(!Ff(t,i)&&(n.flags&128)===0)return nn=!1,Qy(t,n,i);nn=(t.flags&131072)!==0}else nn=!1,pe&&(n.flags&1048576)!==0&&Em(n,vo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Ms(n.elementType),n.type=t,typeof t=="function")qc(t)?(s=As(t,s),n.tag=1,n=Hg(null,n,t,s,i)):(n.tag=0,n=Uf(null,n,t,s,i));else{if(t!=null){var l=t.$$typeof;if(l===k){n.tag=11,n=Lg(null,n,t,s,i);break t}else if(l===yt){n.tag=14,n=Og(null,n,t,s,i);break t}else if(l===dt){n.tag=10,n.type=t,n=qg(null,n,i);break t}}throw n=wt(t)||t,Error(r(306,n,""))}}return n;case 0:return Uf(t,n,n.type,n.pendingProps,i);case 1:return s=n.type,l=As(s,n.pendingProps),Hg(t,n,s,l,i);case 3:t:{if(nt(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,sf(t,n),Ao(n,s,null,i);var m=n.memoizedState;if(s=m.cache,Ua(n,tn,s),s!==c.cache&&Jc(n,[tn],i,!0),bo(),s=m.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=Gg(t,n,s,i);break t}else if(s!==l){l=hi(Error(r(424)),n),xo(l),n=Gg(t,n,s,i);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Xe=_i(t.firstChild),pn=n,pe=!0,Da=null,mi=!0,i=Pm(n,null,s,i),n.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(gs(),s===l){n=ca(t,n,i);break t}un(t,n,s,i)}n=n.child}return n;case 26:return cr(t,n),t===null?(i=__(n.type,null,n.pendingProps,null))?n.memoizedState=i:pe||(n.stateNode=K0(n.type,n.pendingProps,O.current,n)):n.memoizedState=__(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&pe&&(s=n.stateNode=d_(n.type,n.pendingProps,O.current),pn=n,mi=!0,l=Xe,ja(n.type)?(zh=l,Xe=_i(s.firstChild)):Xe=l),un(t,n,n.pendingProps.children,i),cr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&pe&&((l=s=Xe)&&(s=qS(s,n.type,n.pendingProps,mi),s!==null?(n.stateNode=s,pn=n,Xe=_i(s.firstChild),mi=!1,l=!0):l=!1),l||Na(n)),St(n),l=n.type,c=n.pendingProps,m=t!==null?t.memoizedProps:null,s=c.children,Ah(l,c)?s=null:m!==null&&Ah(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=df(t,n,Hy,null,null,i),Cr._currentValue=l),cr(t,n),un(t,n,s,i),n.child;case 6:return t===null&&pe&&((t=i=Xe)&&(i=YS(i,n.pendingProps,mi),i!==null?(n.stateNode=i,pn=n,Xe=null,t=!0):t=!1),t||Na(n)),null;case 13:return Vg(t,n,i);case 4:return nt(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Ts(n,null,s,i):un(t,n,s,i),n.child;case 11:return Lg(t,n,n.type,n.pendingProps,i);case 7:return s=n.pendingProps,cr(t,n),un(t,n,s,i),n.child;case 8:return un(t,n,n.pendingProps.children,i),n.child;case 12:return un(t,n,n.pendingProps.children,i),n.child;case 10:return qg(t,n,i);case 9:return l=n.type._context,s=n.pendingProps.children,xs(n),l=vn(l),s=s(l),n.flags|=1,un(t,n,s,i),n.child;case 14:return Og(t,n,n.type,n.pendingProps,i);case 15:return zg(t,n,n.type,n.pendingProps,i);case 19:return Bf(t,n,i);case 31:return Zy(t,n,i);case 22:return Pg(t,n,i,n.pendingProps);case 24:return xs(n),s=vn(tn),t===null?(l=ef(),l===null&&(l=Ve,c=$c(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),n.memoizedState={parent:s,cache:l},af(n),Ua(n,tn,l)):((t.lanes&i)!==0&&(sf(t,n),Ao(n,null,null,i),bo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ua(n,tn,s)):(s=c.cache,Ua(n,tn,s),s!==l.cache&&Jc(n,[tn],i,!0))),un(t,n,n.pendingProps.children,i),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:pe&&Nl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:cr(t,n),un(t,n,s.children,i),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function fa(t){t.flags|=4}function Hf(t,n,i,s,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?S_(n,s):S_(n,s)&&(s.src!==i.src||s.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(R0())t.flags|=8192;else throw Es=Bl,nf}else t.flags&=-16777217}function jg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!M_(n))if(R0())t.flags|=8192;else throw Es=Bl,nf}function iu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?pl():536870912,t.lanes|=n,mr|=n)}function Uo(t,n){if(!pe)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t.tail=null:i.sibling=null}}function ke(t){var n=t.alternate!==null&&t.alternate.child===t.child,i=0,s=0;if(n)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=i,n}function Jy(t,n,i){var s=n.pendingProps;switch(Wc(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(n),null;case 1:return ke(n),null;case 3:return i=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),oa(tn),_t(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ir(n)?fa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Kc())),ke(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(fa(n),c!==null?(ke(n),jg(n,c)):(ke(n),Hf(n,l,null,s,i))):c?c!==t.memoizedState?(fa(n),ke(n),jg(n,c)):(ke(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&fa(n),ke(n),Hf(n,l,t,s,i)),null;case 27:if(mt(n),i=O.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&fa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return ke(n),n.subtreeFlags&=-33554433,null}t=xe.current,ir(n)?bm(n):(t=d_(l,s,i),n.stateNode=t,fa(n))}return ke(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&fa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return ke(n),n.subtreeFlags&=-33554433,null}if(c=xe.current,ir(n))bm(n);else{var m=Xo(O.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?m.createElement("select",{is:s.is}):m.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?m.createElement(l,{is:s.is}):m.createElement(l)}}c[Wt]=n,c[Pt]=s;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=c;t:switch(Mn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&fa(n)}}return ke(n),n.subtreeFlags&=-33554433,Hf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,i),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&fa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=O.current,ir(n)){if(t=n.stateNode,i=n.memoizedProps,s=null,l=pn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Wt]=n,t=!!(t.nodeValue===i||s!==null&&s.suppressHydrationWarning===!0||Y0(t.nodeValue,i)),t||Na(n,!0)}else t=Xo(t).createTextNode(s),t[Wt]=n,n.stateNode=t}return ke(n),null;case 31:if(i=n.memoizedState,t===null||t.memoizedState!==null){if(s=ir(n),i!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Wt]=n}else gs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ke(n),t=!1}else i=Kc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return n.flags&256?($n(n),n):($n(n),null);if((n.flags&128)!==0)throw Error(r(558))}return ke(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=ir(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Wt]=n}else gs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ke(n),l=!1}else l=Kc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?($n(n),n):($n(n),null)}return $n(n),(n.flags&128)!==0?(n.lanes=i,n):(i=s!==null,t=t!==null&&t.memoizedState!==null,i&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),i!==t&&i&&(n.child.flags|=8192),iu(n,n.updateQueue),ke(n),null);case 4:return _t(),t===null&&Sh(n.stateNode.containerInfo),n.flags|=67108864,ke(n),null;case 10:return oa(n.type),ke(n),null;case 19:if(ff(n),s=n.memoizedState,s===null)return ke(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)Uo(s,!1);else{if(Qe!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=Vl(t),c!==null){for(n.flags|=128,Uo(s,!1),t=c.updateQueue,n.updateQueue=t,iu(n,t),n.subtreeFlags=0,t=i,i=n.child;i!==null;)ym(i,t),i=i.sibling;return Ro(n,yn.current&1|2),pe&&sa(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&G()>mu&&(n.flags|=128,l=!0,Uo(s,!1),n.lanes=4194304)}else{if(!l)if(t=Vl(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,iu(n,t),Uo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!pe)return ke(n),null}else 2*G()-s.renderingStartTime>mu&&i!==536870912&&(n.flags|=128,l=!0,Uo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=G(),t.sibling=null,c=yn.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!i||pe?Ro(n,c):(i=c,Ct(xn,n),Ct(yn,i),Cn===null&&(Cn=n)),pe&&sa(n,s.treeForkCount),t}return ke(n),null;case 22:case 23:return $n(n),uf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(i&536870912)!==0&&(n.flags&128)===0&&(ke(n),n.subtreeFlags&6&&(n.flags|=8192)):ke(n),i=n.updateQueue,i!==null&&iu(n,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048),t!==null&&Jt(Ss),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),oa(tn),ke(n),null;case 25:return null;case 30:return n.flags|=33554432,ke(n),null}throw Error(r(156,n.tag))}function $y(t,n){switch(Wc(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return oa(tn),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if($n(n),n.alternate===null)throw Error(r(340));gs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if($n(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));gs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ff(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return oa(n.type),null;case 22:case 23:return $n(n),uf(),t!==null&&Jt(Ss),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return oa(tn),null;case 25:return null;default:return null}}function Wg(t,n){switch(Wc(n),n.tag){case 3:oa(tn),_t();break;case 26:case 27:case 5:mt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&$n(n);break;case 13:$n(n);break;case 19:ff(n);break;case 10:oa(n.type);break;case 22:case 23:$n(n),uf(),t!==null&&Jt(Ss);break;case 24:oa(tn)}}function Lo(t,n){try{var i=n.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var l=s.next;i=l;do{if((i.tag&t)===t){s=void 0;var c=i.create,m=i.inst;s=c(),m.destroy=s}i=i.next}while(i!==l)}}catch(E){ze(n,n.return,E)}}function Ha(t,n,i){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var m=s.inst,E=m.destroy;if(E!==void 0){m.destroy=void 0,l=n;var I=i,j=E;try{j()}catch(it){ze(l,I,it)}}}s=s.next}while(s!==c)}}catch(it){ze(n,n.return,it)}}function Zg(t){var n=t.updateQueue;if(n!==null){var i=t.stateNode;try{Bm(n,i)}catch(s){ze(t,t.return,s)}}}function Kg(t,n,i){i.props=As(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(s){ze(t,n,s)}}function Hi(t,n){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=na(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=i_(c)),s=l.ref;break;case 7:if(t.stateNode===null){var m=new ai(t);p(t.child,!1,XS,m,void 0,void 0),t.stateNode=m}s=t.stateNode;break;default:s=t.stateNode}typeof i=="function"?t.refCleanup=i(s):i.current=s}}catch(E){ze(t,n,E)}}function Sn(t,n){var i=t.ref,s=t.refCleanup;if(i!==null)if(typeof s=="function")try{s()}catch(l){ze(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){ze(t,n,l)}else i.current=null}function au(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var i=0;i<n.length;i++)u_(t.stateNode,n[i])}function Qg(t){for(var n=t.return;n!==null&&(Vf(n)&&u_(t.stateNode,n.stateNode),!Gf(n));)n=n.return}function Oo(t){for(var n=t.return;n!==null&&(Vf(n)&&kS(t.stateNode,n.stateNode),!Gf(n));)n=n.return}function Gf(t){return t.tag===5||t.tag===3||t.tag===27}function Vf(t){return t&&t.tag===7&&t.stateNode!==null}function Xf(t){var n=t.type,i=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&s.focus();break t;case"img":i.src?s.src=i.src:i.srcSet&&(s.srcset=i.srcSet)}}catch(l){ze(t,t.return,l)}}function kf(t,n,i){try{var s=t.stateNode;bS(s,t.type,i,n),s[Pt]=n}catch(l){ze(t,t.return,l)}}function Jg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ja(t.type)||t.tag===4}function qf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Jg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Yf(t,n,i,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(l),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=Ii)),au(t,s),we=!0;else if(l!==4&&(l===27&&(au(t,s),s=null,ja(t.type)&&(i=t.stateNode,n=null)),t=t.child,t!==null))for(Yf(t,n,i,s),t=t.sibling;t!==null;)Yf(t,n,i,s),t=t.sibling}function su(t,n,i,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?i.insertBefore(l,n):i.appendChild(l),au(t,s),we=!0;else if(l!==4&&(l===27&&(au(t,s),s=null,ja(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(su(t,n,i,s),t=t.sibling;t!==null;)su(t,n,i,s),t=t.sibling}function $g(t){var n=t.stateNode,i=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Mn(n,s,i),n[Wt]=t,n[Pt]=i}catch(c){ze(t,t.return,c)}}var ru=!1,ti=null;function t0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(ru=!0)}var Gi=null;function e0(){var t=Gi;return Gi=null,t}var Vn=0;function fr(t,n,i,s,l){return Vn=0,n0(t.child,n,i,s,l)}function n0(t,n,i,s,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(s!==null){var E=wh(m);s.push(E),E.view&&(c=!0)}else c||wh(m).view&&(c=!0);ru=!0,e_(m,Vn===0?n:n+"_"+Vn,i),Vn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||n0(t.child,n,i,s,l)&&(c=!0));t=t.sibling}return c}function Vi(t,n){for(;t!==null;)t.tag===5?n_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function ou(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(ou(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var i=n.name;n=ia(n.default,n.share),n!=="none"&&(fr(t,i,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function jf(t,n){if(t.tag===30){var i=t.stateNode,s=t.memoizedProps,l=na(s,i),c=ia(s.default,i.paired?s.share:s.enter);c!=="none"?fr(t,l,c,null,!1)?(ou(t),i.paired||n||xr(t,s.onEnter)):Vi(t.child,!1):ou(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)jf(t,n),t=t.sibling;else ou(t)}function Wf(t){if(ti!==null&&ti.size!==0){var n=ti;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,s=i.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=ia(i.default,i.share);if(c!=="none"&&(fr(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,xr(t,i.onShare)):Vi(t.child,!1)),n.delete(s),n.size===0)break}}}Wf(t)}t=t.sibling}}}function Zf(t){if(t.tag===30){var n=t.memoizedProps,i=na(n,t.stateNode),s=ti!==null?ti.get(i):void 0,l=ia(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(fr(t,i,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ti.delete(i),xr(t,n.onShare)):xr(t,n.onExit):Vi(t.child,!1)),ti!==null&&Wf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Zf(t),t=t.sibling;else ti!==null&&Wf(t)}function i0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,i=na(n,t.stateNode);n=ia(n.default,n.update),t.flags&=-5,n!=="none"&&fr(t,i,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&i0(t);t=t.sibling}}function Kf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}Kf(t)}t=t.sibling}}function lu(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),Kf(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)lu(t),t=t.sibling;else Kf(t)}function a0(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&a0(t),t=t.sibling}function Qf(t,n,i,s,l,c,m){for(var E=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&Vn<c.length){var j=c[Vn],it=wh(I);(j.view||it.view)&&(E=!0);var ht;if(ht=(t.flags&4)===0)if(it.clip)ht=!0;else{ht=j.rect;var X=it.rect;ht=ht.y!==X.y||ht.x!==X.x||ht.height!==X.height||ht.width!==X.width}ht&&(t.flags|=4),it.abs?it=!j.abs:(j=j.rect,it=it.rect,it=j.height!==it.height||j.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&e_(I,Vn===0?i:i+"_"+Vn,l),E&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(I,Vn===0?s:s+"_"+Vn,n.memoizedProps)),Vn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:Qf(t,n.child,i,s,l,c,m)&&(E=!0));n=n.sibling}return E}function s0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,s=t.stateNode,l=na(i,s),c=ia(i.default,i.update),m;m=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Vn=0,l=Qf(s,E,l,l,c,m,!1),(t.flags&4)!==0&&l&&xr(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&s0(t);t=t.sibling}}var mn=!1,Ue=!1,Xi=!1,Jf=!1,r0=typeof WeakSet=="function"?WeakSet:Set,gn=null,ki=!1,zo=!1,uu=!1,$f=!1;function tS(t,n,i){if(t=t.containerInfo,Th=wr,t=cm(t),Bc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break t}var E=0,I=-1,j=-1,it=0,ht=0,X=t,$=null;e:for(;;){for(var Rt;X!==s||c!==0&&X.nodeType!==3||(I=E+c),X!==m||l!==0&&X.nodeType!==3||(j=E+l),X.nodeType===3&&(E+=X.nodeValue.length),(Rt=X.firstChild)!==null;)$=X,X=Rt;for(;;){if(X===t)break e;if($===s&&++it===c&&(I=E),$===m&&++ht===l&&(j=E),(Rt=X.nextSibling)!==null)break;X=$,$=X.parentNode}X=Rt}s=I===-1||j===-1?null:{start:I,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(bh={focusedElem:t,selectionRange:s},wr=!1,i=(i&335544064)===i,gn=n,n=i?9270:1024;gn!==null;){if(t=gn,i&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)i&&Zf(s[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&t0(t),cu(i);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&i&&Zf(s),cu(i);continue}else if(s!==null&&s.memoizedState!==null){i&&t0(t),cu(i);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,gn=s):(i&&i0(t),cu(i))}}ti=null}function cu(t){for(;gn!==null;){var n=gn,i=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){i=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var m=As(n.type,l);i=c.getSnapshotBeforeUpdate(m,s),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){ze(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,i=s.nodeType,i===9)Uh(s);else if(i===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Uh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&s!==null&&(i=na(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=ia(l.default,l.update),l!=="none"&&fr(s,i,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,gn=s;break}gn=n.return}}function o0(t,n,i){var s=i.flags;switch(i.tag){case 0:case 11:case 15:qi(t,i),s&4&&Lo(5,i);break;case 1:if(qi(t,i),s&4)if(t=i.stateNode,n===null)try{t.componentDidMount()}catch(m){ze(i,i.return,m)}else{var l=As(i.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){ze(i,i.return,m)}}s&64&&Zg(i),s&512&&Hi(i,i.return);break;case 3:if(qi(t,i),s&64&&(t=i.updateQueue,t!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{Bm(t,n)}catch(m){ze(i,i.return,m)}}break;case 27:n===null&&s&4&&$g(i);case 26:case 5:qi(t,i),n===null&&s&4&&Xf(i),s&512&&Hi(i,i.return);break;case 12:qi(t,i);break;case 31:qi(t,i),s&4&&f0(t,i);break;case 13:qi(t,i),s&4&&h0(t,i),s&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=hS.bind(null,i),jS(t,i))));break;case 22:if(s=i.memoizedState!==null||mn,!s){var c=n!==null&&n.memoizedState!==null||Ue;n=mn,l=Ue,mn=s,(Ue=c)&&!l?(s=2,(i.subtreeFlags&8772)!==0&&(s|=1),Ai(t,i,s)):qi(t,i),mn=n,Ue=l}break;case 30:qi(t,i),s&512&&Hi(i,i.return);break;case 7:s&512&&Hi(i,i.return);default:qi(t,i)}}function th(t,n){for(t=t.child;t!==null;)l0(t,n),t=t.sibling}function l0(t,n){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(n){var s=i.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(I){ze(t,t.return,I)}eh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,we=!0}catch(I){ze(t,t.return,I)}break;case 18:try{var E=t.stateNode;n?t_(E,!0):t_(t.stateNode,!1)}catch(I){ze(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&th(t,n);break;default:th(t,n)}}function eh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,s=n;switch(i.tag){case 4:l0(i,s);break t;case 22:i.memoizedState===null&&eh(i,s);break t;default:eh(i,s)}}t=t.sibling}}function u0(t){var n=t.alternate;n!==null&&(t.alternate=null,u0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Te(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var je=null,Xn=!1;function Ti(t,n,i){for(i=i.child;i!==null;)c0(t,n,i),i=i.sibling}function c0(t,n,i){if(qe&&typeof qe.onCommitFiberUnmount=="function")try{qe.onCommitFiberUnmount(Ee,i)}catch{}switch(i.tag){case 26:Ue||Sn(i,n),Ti(t,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Ue&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ue||Sn(i,n),Oo(i);var s=je,l=Xn;ja(i.type)&&(je=i.stateNode,Xn=!1),Ti(t,n,i),p_(i.stateNode,i.type,i.memoizedProps),je=s,Xn=l;break;case 5:Ue||Sn(i,n),Oo(i);case 6:if(i.tag===6&&Oo(i),s=je,l=Xn,je=null,Ti(t,n,i),je=s,Xn=l,je!==null)if(Xn)try{(je.nodeType===9?je.body:je.nodeName==="HTML"?je.ownerDocument.body:je).removeChild(i.stateNode),we=!0}catch(c){ze(i,n,c)}else try{je.removeChild(i.stateNode),we=!0}catch(c){ze(i,n,c)}break;case 18:je!==null&&(Xn?(t=je,$0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Dr(t)):$0(je,i.stateNode));break;case 4:s=je,l=Xn,je=i.stateNode.containerInfo,Xn=!0,Ti(t,n,i),je=s,Xn=l;break;case 0:case 11:case 14:case 15:Ha(2,i,n),Ue||Ha(4,i,n),Ti(t,n,i);break;case 1:Ue||(Sn(i,n),s=i.stateNode,typeof s.componentWillUnmount=="function"&&Kg(i,n,s)),Ti(t,n,i);break;case 21:Ti(t,n,i);break;case 22:Ue=(s=Ue)||i.memoizedState!==null,Ti(t,n,i),Ue=s;break;case 30:Sn(i,n),Ti(t,n,i);break;case 7:Ue||Sn(i,n),Ti(t,n,i);break;default:Ti(t,n,i)}}function f0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Dr(t)}catch(i){ze(n,n.return,i)}}}function h0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Dr(t)}catch(i){ze(n,n.return,i)}}function eS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new r0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new r0),n;default:throw Error(r(435,t.tag))}}function fu(t,n){var i=eS(t);n.forEach(function(s){if(!i.has(s)){i.add(s);var l=dS.bind(null,t,s);s.then(l,l)}})}function Pn(t,n,i){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],m=t,E=n,I=E;t:for(;I!==null;){switch(I.tag){case 27:if(ja(I.type)){je=I.stateNode,Xn=!1;break t}break;case 5:je=I.stateNode,Xn=!1;break t;case 3:case 4:je=I.stateNode.containerInfo,Xn=!0;break t}I=I.return}if(je===null)throw Error(r(160));c0(m,E,c),je=null,Xn=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)d0(n,t,i),n=n.sibling}var bi=null;function d0(t,n,i){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var m=s[c];m.ref.impl=m.nextImpl}Pn(n,t,i),In(t),l&4&&(Ha(3,t,t.return),Lo(3,t),Ha(5,t,t.return));break;case 1:Pn(n,t,i),In(t),l&512&&(Ue||s===null||Sn(s,s.return)),l&64&&mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:if(c=bi,Pn(n,t,i),In(t),l&512&&(Ue||s===null||Sn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,i=t.memoizedState,s===null)if(i===null)if(t.stateNode===null)if(mn)t.stateNode=K0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[kt]||s[Wt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Mn(s,n,i),s[Wt]=t,re(s),n=s;break t;case"link":if(c=y_("link","href",l).get(n+(i.href||""))){for(m=0;m<c.length;m++)if(s=c[m],s.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&s.getAttribute("rel")===(i.rel==null?null:i.rel)&&s.getAttribute("title")===(i.title==null?null:i.title)&&s.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(m,1);break e}}s=l.createElement(n),Mn(s,n,i),l.head.appendChild(s);break;case"meta":if(c=y_("meta","content",l).get(n+(i.content||""))){for(m=0;m<c.length;m++)if(s=c[m],s.getAttribute("content")===(i.content==null?null:""+i.content)&&s.getAttribute("name")===(i.name==null?null:i.name)&&s.getAttribute("property")===(i.property==null?null:i.property)&&s.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&s.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(m,1);break e}}s=l.createElement(n),Mn(s,n,i),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Wt]=t,re(s),n=s}t.stateNode=n}else mn||Fh(c,t.type,t.stateNode);else t.stateNode=x_(c,i,t.memoizedProps);else l!==i?(l===null?(n=s.stateNode,n===null||Ue||n.parentNode.removeChild(n)):l.count--,i===null?mn||Fh(c,t.type,t.stateNode):x_(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&kf(t,t.memoizedProps,s.memoizedProps);break;case 27:Pn(n,t,i),In(t),l&512&&(Ue||s===null||Sn(s,s.return)),s!==null&&l&4&&kf(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=Xi,Xi=!1,Pn(n,t,i),Xi=c,In(t),l&512&&(Ue||s===null||Sn(s,s.return)),t.flags&32){n=t.stateNode;try{js(n,""),we=!0}catch(it){ze(t,t.return,it)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,kf(t,n,s!==null?s.memoizedProps:n)),l&1024&&(Jf=!0);break;case 6:if(Pn(n,t,i),In(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,i=t.stateNode;try{i.nodeValue=n,we=!0}catch(it){ze(t,t.return,it)}}break;case 3:if(we=!1,Au=null,c=bi,bi=ko(n.containerInfo),Pn(n,t,i),bi=c,In(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Dr(n.containerInfo)}catch(it){ze(t,t.return,it)}Jf&&(Jf=!1,p0(t)),we=!1;break;case 4:l=Xi,Xi=mn,s=Op(),c=bi,bi=ko(t.stateNode.containerInfo),Pn(n,t,i),In(t),bi=c,we&&zo&&(uu=!0),we=s,Xi=l;break;case 12:Pn(n,t,i),In(t);break;case 31:Pn(n,t,i),In(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,fu(t,n)));break;case 13:Pn(n,t,i),In(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(pu=G()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,fu(t,n)));break;case 22:c=t.memoizedState!==null,m=s!==null&&s.memoizedState!==null;var E=mn,I=Ue,j=Xi;mn=E||c,Xi=j||c,Ue=I||m,Pn(n,t,i),Ue=I,Xi=j,mn=E,In(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||m||mn||Ue||(n=m||Ue,i=mn,s=Ue,mn=c||mn,Ue=n,Ga(t,2),mn=i,Ue=s),!c&&Xi||th(t,c)),l&4&&(n=t.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,fu(t,i))));break;case 19:Pn(n,t,i),In(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,fu(t,n)));break;case 30:l&512&&(Ue||s===null||Sn(s,s.return)),l=Op(),c=zo,m=(i&335544064)===i,E=t.memoizedProps,zo=m&&ia(E.default,E.update)!=="none",Pn(n,t,i),In(t),m&&s!==null&&we&&(t.flags|=4),zo=c,we=l;break;case 21:break;case 7:l&512&&(Ue||s===null||Sn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Pn(n,t,i),In(t)}}function In(t){var n=t.flags;if(n&2){try{for(var i,s=t.return;s!==null;){if(Jg(s)){i=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(Vf(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(Gf(l))break;l=l.return}var m=s;if(i==null)throw Error(r(160));switch(i.tag){case 27:var E=i.stateNode,I=qf(t);su(t,I,E,m);break;case 5:var j=i.stateNode;i.flags&32&&(js(j,""),i.flags&=-33);var it=qf(t);su(t,it,j,m);break;case 3:case 4:var ht=i.stateNode.containerInfo,X=qf(t);Yf(t,X,ht,m);break;default:throw Error(r(161))}}catch($){ze(t,t.return,$)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function p0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;p0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,wr=!0,n.reset(),wr=!1),t=t.sibling}}function hr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)m0(n,t),n=n.sibling;else s0(n)}function m0(t,n){var i=t.alternate;if(i===null)jf(t,!1);else switch(t.tag){case 3:if($f=ki=!1,e0(),hr(n,t),!ki&&!uu){if(t=Gi,t!==null)for(var s=0;s<t.length;s+=3){i=t[s];var l=t[s+1];n_(i,t[s+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),$f=!0}Gi=null;break;case 5:hr(n,t);break;case 4:s=ki,ki=!1,hr(n,t),ki&&(uu=!0),ki=s;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?jf(t,!1):hr(n,t));break;case 30:s=ki,l=e0(),ki=!1,hr(n,t),ki&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;n=na(c,m),m=na(i.memoizedProps,m);var E=ia(c.default,c.update);E==="none"?n=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Vn=0,n=Qf(t,i,n,m,E,c,!0),Vn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(xr(t,t.memoizedProps.onUpdate),Gi=l):l!==null&&(l.push.apply(l,Gi),Gi=l),ki=(t.flags&32)!==0?!0:s;break;default:hr(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)o0(t,n.alternate,n),n=n.sibling}function Ga(t,n){for(t=t.child;t!==null;){var i=t,s=n;switch(i.tag){case 0:case 11:case 14:case 15:Ha(4,i,i.return),Ga(i,s);break;case 1:Sn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&Kg(i,i.return,l),Ga(i,s);break;case 27:(s&2)!==0&&p_(i.stateNode,i.type,i.memoizedProps);case 5:Sn(i,i.return),i.tag!==5&&i.tag!==27||Oo(i),Ga(i,s);break;case 6:Oo(i);break;case 26:Sn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Ue||l.parentNode.removeChild(l),Ga(i,s);break;case 22:i.memoizedState===null&&Ga(i,s);break;case 30:Sn(i,i.return),Ga(i,s);break;case 7:Sn(i,i.return);default:Ga(i,s)}t=t.sibling}}function Ai(t,n,i){for(i=(n.subtreeFlags&8772)!==0?i:i&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,m=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Ai(l,c,i),Lo(4,c);break;case 1:if(Ai(l,c,i),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(it){ze(s,s.return,it)}if(s=c,l=s.updateQueue,l!==null){var I=s.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)Im(j[l],I)}catch(it){ze(s,s.return,it)}}E&&m&64&&Zg(c),Hi(c,c.return);break;case 27:(i&2)!==0&&$g(c);case 5:c.tag!==5&&c.tag!==27||Qg(c),Ai(l,c,i),E&&s===null&&m&4&&Xf(c),Hi(c,c.return);break;case 6:Qg(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||mn||Fh(ko(I.ownerDocument),c.type,I),Ai(l,c,i),E&&s===null&&m&4&&Xf(c),Hi(c,c.return);break;case 12:Ai(l,c,i);break;case 31:Ai(l,c,i),E&&m&4&&f0(l,c);break;case 13:Ai(l,c,i),E&&m&4&&h0(l,c);break;case 22:c.memoizedState===null&&Ai(l,c,i),Hi(c,c.return);break;case 30:Ai(l,c,i),Hi(c,c.return);break;case 7:Hi(c,c.return);default:Ai(l,c,i)}n=n.sibling}}function nh(t,n){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&yo(i))}function ih(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&yo(t))}function gi(t,n,i,s){var l=(i&335544064)===i;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)g0(t,n,i,s),n=n.sibling;else l&&a0(n)}function g0(t,n,i,s){var l=(i&335544064)===i;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&lu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:gi(t,n,i,s),c&2048&&Lo(9,n);break;case 1:gi(t,n,i,s);break;case 3:gi(t,n,i,s),l&&$f&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&yo(c)));break;case 12:if(c&2048){gi(t,n,i,s),c=n.stateNode;try{var m=n.memoizedProps,E=m.id,I=m.onPostCommit;typeof I=="function"&&I(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){ze(n,n.return,j)}}else gi(t,n,i,s);break;case 31:gi(t,n,i,s);break;case 13:gi(t,n,i,s);break;case 23:break;case 22:m=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&lu(E),m._visibility&2?gi(t,n,i,s):Po(t,n)):(l&&E!==null&&E.memoizedState!==null&&lu(n),m._visibility&2?gi(t,n,i,s):(m._visibility|=2,dr(t,n,i,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&nh(E,n);break;case 24:gi(t,n,i,s),c&2048&&ih(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Vi(c.child,!0),Vi(n.child,!0))),gi(t,n,i,s);break;default:gi(t,n,i,s)}}function dr(t,n,i,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,m=n,E=i,I=s,j=m.flags;switch(m.tag){case 0:case 11:case 15:dr(c,m,E,I,l),Lo(8,m);break;case 23:break;case 22:var it=m.stateNode;m.memoizedState!==null?it._visibility&2?dr(c,m,E,I,l):Po(c,m):(it._visibility|=2,dr(c,m,E,I,l)),l&&j&2048&&nh(m.alternate,m);break;case 24:dr(c,m,E,I,l),l&&j&2048&&ih(m.alternate,m);break;default:dr(c,m,E,I,l)}n=n.sibling}}function Po(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=t,s=n,l=s.flags;switch(s.tag){case 22:Po(i,s),l&2048&&nh(s.alternate,s);break;case 24:Po(i,s),l&2048&&ih(s.alternate,s);break;default:Po(i,s)}n=n.sibling}}var Rs=8192;function Cs(t,n,i){if(t.subtreeFlags&Rs)for(t=t.child;t!==null;)_0(t,n,i),t=t.sibling}function _0(t,n,i){switch(t.tag){case 26:Cs(t,n,i),t.flags&Rs&&(t.memoizedState!==null?oM(i,bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&T_(i,t)));break;case 5:Cs(t,n,i),t.flags&Rs&&(t=t.stateNode,(n&335544128)===n&&T_(i,t));break;case 3:case 4:var s=bi;bi=ko(t.stateNode.containerInfo),Cs(t,n,i),bi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Rs,Rs=16777216,Cs(t,n,i),Rs=s):Cs(t,n,i));break;case 30:if((t.flags&Rs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ti===null&&(ti=new Map),ti.set(s,l)}Cs(t,n,i);break;default:Cs(t,n,i)}}function v0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Io(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];gn=s,y0(s,t)}v0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)x0(t),t=t.sibling}function x0(t){switch(t.tag){case 0:case 11:case 15:Io(t),t.flags&2048&&Ha(9,t,t.return);break;case 3:Io(t);break;case 12:Io(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,hu(t)):Io(t);break;default:Io(t)}}function hu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];gn=s,y0(s,t)}v0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ha(8,n,n.return),hu(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,hu(n));break;default:hu(n)}t=t.sibling}}function y0(t,n){for(;gn!==null;){var i=gn;switch(i.tag){case 0:case 11:case 15:Ha(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var s=i.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:yo(i.memoizedState.cache)}if(s=i.child,s!==null)s.return=i,gn=s;else t:for(i=t;gn!==null;){s=gn;var l=s.sibling,c=s.return;if(u0(s),s===i){gn=null;break t}if(l!==null){l.return=c,gn=l;break t}gn=c}}}var nS={getCacheForType:function(t){var n=vn(tn),i=n.data.get(t);return i===void 0&&(i=t(),n.data.set(t,i)),i},cacheSignal:function(){return vn(tn).controller.signal}},iS=typeof WeakMap=="function"?WeakMap:Map,Ne=0,Ve=null,_e=null,ye=0,Oe=0,ei=null,Va=!1,pr=!1,ah=!1,ha=0,Qe=0,Xa=0,ws=0,du=0,ni=0,mr=0,Bo=null,kn=null,sh=!1,pu=0,S0=0,mu=1/0,gu=null,ka=null,We=0,Ri=null,Ds=null,Yi=0,rh=0,oh=null,M0=null,gr=null,_r=null,vr=null,Fo=0,_u=null;function ii(){return(Ne&2)!==0&&ye!==0?ye&-ye:Tt.T!==null?_h():qt()}function E0(){if(ni===0)if((ye&536870912)===0||pe){var t=fs;fs<<=1,(fs&3932160)===0&&(fs=262144),ni=t}else ni=536870912;return t=xn.current,t!==null&&(t.flags|=32),ni}function xr(t,n){if(n!=null){var i=t.stateNode,s=i.ref;s===null&&(s=i.ref=i_(na(t.memoizedProps,i))),_r===null&&(_r=[]),_r.push(n.bind(null,s))}}function qn(t,n,i){(t===Ve&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)&&(yr(t,0),qa(t,ye,ni,!1)),w(t,i),((Ne&2)===0||t!==Ve)&&(t===Ve&&((Ne&2)===0&&(ws|=i),Qe===4&&qa(t,ye,ni,!1)),ji(t))}function T0(t,n,i){if((Ne&6)!==0)throw Error(r(327));var s=!i&&(n&127)===0&&(n&t.expiredLanes)===0||ba(t,n),l=s?rS(t,n):uh(t,n,!0),c=s;do{if(l===0){pr&&!s&&qa(t,n,0,!1);break}else{if(i=t.current.alternate,c&&!aS(i)){l=uh(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var E=t;l=Bo;var I=E.current.memoizedState.isDehydrated;if(I&&(yr(E,m).flags|=256),m=uh(E,m,!1),m!==2&&m!==6){if(ah&&!I){E.errorRecoveryDisabledLanes|=c,ws|=c,l=4;break t}c=kn,kn=l,c!==null&&(kn===null?kn=c:kn.push.apply(kn,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){yr(t,0),qa(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:qa(s,n,ni,!Va);break t;case 2:kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=pu+300-G(),10<l)){if(qa(s,n,ni,!Va),$i(s,0,!0)!==0)break t;Yi=n,s.timeoutHandle=Ch(b0.bind(null,s,i,kn,gu,sh,n,ni,ws,mr,Va,c,"Throttled",-0,0),l);break t}b0(s,i,kn,gu,sh,n,ni,ws,mr,Va,c,null,-0,0)}}break}while(!0);ji(t)}function b0(t,n,i,s,l,c,m,E,I,j,it,ht,X,$){t.timeoutHandle=-1;var Rt=n.subtreeFlags,Xt=(c&335544064)===c;if(ht=null,(Xt||Rt&8192||(Rt&16785408)===16785408)&&(ht={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},ti=null,_0(n,c,ht),Xt&&(Rt=ht,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(Rt.count++,Rt.waitingForViewTransition=!0,Rt=jo.bind(Rt),Xt.finished.then(Rt,Rt))),Rt=(c&62914560)===c?pu-G():(c&4194048)===c?S0-G():0,Rt=lM(ht,Rt),Rt!==null)){Yi=c,t.cancelPendingCommit=Rt(L0.bind(null,t,n,c,i,s,l,m,E,I,j,it,ht,null,X,$)),qa(t,c,m,!j);return}L0(t,n,c,i,s,l,m,E,I,j,it,ht)}function aS(t){for(var n=t;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var s=0;s<i.length;s++){var l=i[s],c=l.getSnapshot;l=l.value;try{if(!Jn(c(),l))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function qa(t,n,i,s){n=ro(t,n),n&=~du,n&=~ws,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-bn(l),m=1<<c;s[c]=-1,l&=~m}i!==0&&rt(t,i,n)}function vu(){return(Ne&6)===0?(Ho(0),!1):!0}function lh(){if(_e!==null){if(Oe===0)var t=_e.return;else t=_e,ra=_s=null,gf(t),rr=null,Eo=0,t=_e;for(;t!==null;)Wg(t.alternate,t),t=t.return;_e=null}}function yr(t,n){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,CS(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Yi=0,lh(),Ve=t,_e=i=aa(t.current,null),ye=n,Oe=0,ei=null,Va=!1,pr=ba(t,n),ah=!1,mr=ni=du=ws=Xa=Qe=0,kn=Bo=null,sh=!1,ha=ro(t,n),Al(),i}function A0(t,n){le=null,Tt.H=Ql,n===sr||n===Il?(n=Lm(),Oe=3):n===nf?(n=Lm(),Oe=4):Oe=n===Nf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ei=n,_e===null&&(Qe=1,Jl(t,hi(n,t.current)))}function R0(){var t=xn.current;return t===null?!0:(ye&4194048)===ye?Cn===null:(ye&62914560)===ye||(ye&536870912)!==0?t===Cn:!1}function C0(){var t=Tt.H;return Tt.H=Ql,t===null?Ql:t}function w0(){var t=Tt.A;return Tt.A=nS,t}function xu(){Qe=4,Va||(ye&4194048)!==ye&&xn.current!==null||(pr=!0),(Xa&134217727)===0&&(ws&134217727)===0||Ve===null||qa(Ve,ye,ni,!1)}function uh(t,n,i){var s=Ne;Ne|=2;var l=C0(),c=w0();(Ve!==t||ye!==n)&&(gu=null,yr(t,n)),n=!1;var m=Qe;t:do try{if(Oe!==0&&_e!==null){var E=_e,I=ei;switch(Oe){case 8:lh(),m=6;break t;case 3:case 2:case 9:case 6:xn.current===null&&(n=!0);var j=Oe;if(Oe=0,ei=null,Sr(t,E,I,j),i&&pr){m=0;break t}break;default:j=Oe,Oe=0,ei=null,Sr(t,E,I,j)}}sS(),m=Qe;break}catch(it){A0(t,it)}while(!0);return n&&t.shellSuspendCounter++,ra=_s=null,Ne=s,Tt.H=l,Tt.A=c,_e===null&&(Ve=null,ye=0,Al()),m}function sS(){for(;_e!==null;)D0(_e)}function rS(t,n){var i=Ne;Ne|=2;var s=C0(),l=w0();Ve!==t||ye!==n?(gu=null,mu=G()+500,yr(t,n)):pr=ba(t,n);t:do try{if(Oe!==0&&_e!==null){n=_e;var c=ei;e:switch(Oe){case 1:Oe=0,ei=null,Sr(t,n,c,1);break;case 2:case 9:if(Nm(c)){Oe=0,ei=null,N0(n);break}n=function(){Oe!==2&&Oe!==9||Ve!==t||(Oe=7),ji(t)},c.then(n,n);break t;case 3:Oe=7;break t;case 4:Oe=5;break t;case 7:Nm(c)?(Oe=0,ei=null,N0(n)):(Oe=0,ei=null,Sr(t,n,c,7));break;case 5:var m=null;switch(_e.tag){case 26:m=_e.memoizedState;case 5:case 27:var E=_e;if(m?M_(m):E.stateNode.complete){Oe=0,ei=null;var I=E.sibling;if(I!==null)_e=I;else{var j=E.return;j!==null?(_e=j,yu(j)):_e=null}break e}}Oe=0,ei=null,Sr(t,n,c,5);break;case 6:Oe=0,ei=null,Sr(t,n,c,6);break;case 8:lh(),Qe=6;break t;default:throw Error(r(462))}}oS();break}catch(it){A0(t,it)}while(!0);return ra=_s=null,Tt.H=s,Tt.A=l,Ne=i,_e!==null?0:(Ve=null,ye=0,Al(),Qe)}function oS(){for(;_e!==null&&!oe();)D0(_e)}function D0(t){var n=Yg(t.alternate,t,ha);t.memoizedProps=t.pendingProps,n===null?yu(t):_e=n}function N0(t){var n=t,i=n.alternate;switch(n.tag){case 15:case 0:n=Fg(i,n,n.pendingProps,n.type,void 0,ye);break;case 11:n=Fg(i,n,n.pendingProps,n.type.render,n.ref,ye);break;case 5:gf(n);var s=n;s===pn&&(pe?(Ul(s),s.tag===5&&s.stateNode!=null&&(Xe=s.stateNode)):(Ul(s),pe=!0));default:Wg(i,n),n=_e=ym(n,ha),n=Yg(i,n,ha)}t.memoizedProps=t.pendingProps,n===null?yu(t):_e=n}function Sr(t,n,i,s){ra=_s=null,gf(n),rr=null,Eo=0;var l=n.return;try{if(Wy(t,l,n,i,ye)){Qe=1,Jl(t,hi(i,t.current)),_e=null;return}}catch(c){if(l!==null)throw _e=l,c;Qe=1,Jl(t,hi(i,t.current)),_e=null;return}n.flags&32768?(pe||s===1?t=!0:pr||(ye&536870912)!==0?t=!1:(Va=t=!0,(s===2||s===9||s===3||s===6)&&(s=xn.current,s!==null&&s.tag===13&&(s.flags|=16384))),U0(n,t)):yu(n)}function yu(t){var n=t;do{if((n.flags&32768)!==0){U0(n,Va);return}t=n.return;var i=Jy(n.alternate,n,ha);if(i!==null){_e=i;return}if(n=n.sibling,n!==null){_e=n;return}_e=n=t}while(n!==null);Qe===0&&(Qe=5)}function U0(t,n){do{var i=$y(t.alternate,t);if(i!==null){i.flags&=32767,_e=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(t=t.sibling,t!==null)){_e=t;return}_e=t=i}while(t!==null);Qe=6,_e=null}function L0(t,n,i,s,l,c,m,E,I,j,it,ht){t.cancelPendingCommit=null;do Su();while(We!==0);if((Ne&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Ve&&(_e=Ve=null,ye=0),Ds=n,Ri=t,Yi=i,oh=l,M0=s,lS(t,n,i,m,E,I,ht)}}function lS(t,n,i,s,l,c,m){var E=n.lanes|n.childLanes;if(rh=E,E|=Xc,Z(t,i,E,s,l,c),_r=null,(i&335544064)===i?(vr=Py(t),s=10262):(vr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,pS(Lt,function(){return dh(),null})):(t.callbackNode=null,t.callbackPriority=0),ru=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null,l=At.p,At.p=2,c=Ne,Ne|=4;try{tS(t,n,i)}finally{Ne=c,At.p=l,Tt.T=s}}We=1,ru?gr=OS(m,t.containerInfo,vr,ch,fh,cS,hh,dh,uS):(ch(),fh(),hh())}function uS(t){if(We!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function cS(){We===3&&(We=0,m0(Ds,Ri),We=4)}function ch(){if(We===1){We=0;var t=Ri,n=Ds,i=Yi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null;var l=At.p;At.p=2;var c=Ne;Ne|=4;try{zo=uu=!1,d0(n,t,i),i=bh;var m=cm(t.containerInfo),E=i.focusedElem,I=i.selectionRange;if(m!==E&&E&&E.ownerDocument&&um(E.ownerDocument.documentElement,E)){if(I!==null&&Bc(E)){var j=I.start,it=I.end;if(it===void 0&&(it=j),"selectionStart"in E)E.selectionStart=j,E.selectionEnd=Math.min(it,E.value.length);else{var ht=E.ownerDocument||document,X=ht&&ht.defaultView||window;if(X.getSelection){var $=X.getSelection(),Rt=E.textContent.length,Xt=Math.min(I.start,Rt),ue=I.end===void 0?Xt:Math.min(I.end,Rt);!$.extend&&Xt>ue&&(m=ue,ue=Xt,Xt=m);var Y=lm(E,Xt),H=lm(E,ue);if(Y&&H&&($.rangeCount!==1||$.anchorNode!==Y.node||$.anchorOffset!==Y.offset||$.focusNode!==H.node||$.focusOffset!==H.offset)){var J=ht.createRange();J.setStart(Y.node,Y.offset),$.removeAllRanges(),Xt>ue?($.addRange(J),$.extend(H.node,H.offset)):(J.setEnd(H.node,H.offset),$.addRange(J))}}}}for(ht=[],$=E;$=$.parentNode;)$.nodeType===1&&ht.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<ht.length;E++){var ft=ht[E];ft.element.scrollLeft=ft.left,ft.element.scrollTop=ft.top}}wr=!!Th,bh=Th=null}finally{Ne=c,At.p=l,Tt.T=s}}t.current=n,We=2}}function fh(){if(We===2){We=0;var t=Ri,n=Ds,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=Tt.T,Tt.T=null;var s=At.p;At.p=2;var l=Ne;Ne|=4;try{o0(t,n.alternate,n)}finally{Ne=l,At.p=s,Tt.T=i}}We=3}}function hh(){if(We===4||We===3){We=0;var t=gr;gr=null,Be();var n=Ri,i=Ds,s=Yi,l=M0,c=(s&335544064)===s?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?We=5:(We=0,Ds=Ri=null,O0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ka=null),Ot(s),i=i.stateNode,qe&&typeof qe.onCommitFiberRoot=="function")try{qe.onCommitFiberRoot(Ee,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Tt.T,c=At.p,At.p=2,Tt.T=null;try{for(var m=n.onRecoverableError,E=0;E<l.length;E++){var I=l[E];m(I.value,{componentStack:I.stack})}}finally{Tt.T=i,At.p=c}}if(l=_r,m=vr,vr=null,l!==null&&(_r=null,m===null&&(m=[]),t!==null))for(I=0;I<l.length;I++)i=(0,l[I])(m),i!==void 0&&t.finished.finally(i);(Yi&3)!==0&&Su(),ji(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===_u?Fo++:(Fo=0,_u=n):(Fo=0,_u=null),Ho(0)}}function O0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,yo(n)))}function Su(){return gr!==null&&(gr.skipTransition(),gr=null),ch(),fh(),hh(),dh()}function dh(){if(We!==5)return!1;var t=Ri,n=rh;rh=0;var i=Ot(Yi),s=Tt.T,l=At.p;try{At.p=32>i?32:i,Tt.T=null,i=oh,oh=null;var c=Ri,m=Yi;if(We=0,Ds=Ri=null,Yi=0,(Ne&6)!==0)throw Error(r(331));var E=Ne;if(Ne|=4,x0(c.current),g0(c,c.current,m,i),Ne=E,Ho(0,!1),qe&&typeof qe.onPostCommitFiberRoot=="function")try{qe.onPostCommitFiberRoot(Ee,c)}catch{}return!0}finally{At.p=l,Tt.T=s,O0(t,n)}}function z0(t,n,i){n=hi(i,n),n=Df(t.stateNode,n,2),t=Pa(t,n,2),t!==null&&(w(t,2),ji(t))}function ze(t,n,i){if(t.tag===3)z0(t,t,i);else for(;n!==null;){if(n.tag===3){z0(n,t,i);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ka===null||!ka.has(s))){t=hi(i,t),i=Ng(2),s=Pa(n,i,2),s!==null&&(Ug(i,s,n,t),w(s,2),ji(s));break}}n=n.return}}function ph(t,n,i){var s=t.pingCache;if(s===null){s=t.pingCache=new iS;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(i)||(ah=!0,l.add(i),t=fS.bind(null,t,n,i),n.then(t,t))}function fS(t,n,i){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ve===t&&(ye&i)===i&&((Qe===4||Qe===3&&(ye&62914560)===ye&&300>G()-pu)&&(Ne&2)===0?yr(t,0):du|=i,mr===ye&&(mr=0)),ji(t)}function P0(t,n){n===0&&(n=pl()),t=ps(t,n),t!==null&&(w(t,n),ji(t))}function hS(t){var n=t.memoizedState,i=0;n!==null&&(i=n.retryLane),P0(t,i)}function dS(t,n){var i=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),P0(t,i)}function pS(t,n){return Gt(t,n)}var Mr=null,Er=null,mh=!1,Mu=!1,gh=!1,Ya=0;function ji(t){t!==Er&&t.next===null&&(Er===null?Mr=Er=t:Er=Er.next=t),Mu=!0,mh||(mh=!0,gS())}function Ho(t,n){if(!gh&&Mu){gh=!0;do for(var i=!1,s=Mr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var m=s.suspendedLanes,E=s.pingedLanes;c=(1<<31-bn(42|t)+1)-1,c&=l&~(m&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,H0(s,c))}else c=ye,c=$i(s,s===Ve?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||ba(s,c)||(i=!0,H0(s,c));s=s.next}while(i);gh=!1}}function mS(){I0()}function I0(){Mu=mh=!1;var t=0;Ya!==0&&RS()&&(t=Ya);for(var n=G(),i=null,s=Mr;s!==null;){var l=s.next,c=B0(s,n);c===0?(s.next=null,i===null?Mr=l:i.next=l,l===null&&(Er=i)):(i=s,(t!==0||(c&3)!==0)&&(Mu=!0)),s=l}We!==0&&We!==5||Ho(t),Ya!==0&&(Ya=0)}function B0(t,n){for(var i=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-bn(c),E=1<<m,I=l[m];I===-1?((E&i)===0||(E&s)!==0)&&(l[m]=yc(E,n)):I<=n&&(t.expiredLanes|=E),c&=~E}if(n=Ve,i=ye,i=$i(t,t===n?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,i===0||t===n&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&me(s),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||ba(t,i)){if(n=i&-i,n===t.callbackPriority)return n;switch(s!==null&&me(s),Ot(i)){case 2:case 8:i=xt;break;case 32:i=Lt;break;case 268435456:i=se;break;default:i=Lt}return s=F0.bind(null,t),i=Gt(i,s),t.callbackPriority=n,t.callbackNode=i,n}return s!==null&&s!==null&&me(s),t.callbackPriority=2,t.callbackNode=null,2}function F0(t,n){if(We!==0&&We!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Su()&&t.callbackNode!==i)return null;var s=ye;return s=$i(t,t===Ve?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(T0(t,s,n),B0(t,G()),t.callbackNode!=null&&t.callbackNode===i?F0.bind(null,t):null)}function H0(t,n){if(Su())return null;T0(t,n,!0)}function gS(){wS(function(){(Ne&6)!==0?Gt(ut,mS):I0()})}function _h(){if(Ya===0){var t=ys;t===0&&(t=cs,cs<<=1,(cs&261888)===0&&(cs=256)),Ya=t}return Ya}function G0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:vl(t)}function _S(t,n,i,s,l){if(n==="submit"&&i&&i.stateNode===l){var c=G0((l[Pt]||null).action),m=s.submitter;m&&(n=(n=m[Pt]||null)?G0(n.formAction):m.getAttribute("formAction"),n!==null&&(c=n,m=null));var E=new Ml("action","action",null,s,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ya!==0){var I=new FormData(l,m);bf(i,{pending:!0,data:I,method:l.method,action:c},null,I)}}else typeof c=="function"&&(E.preventDefault(),I=new FormData(l,m),bf(i,{pending:!0,data:I,method:l.method,action:c},c,I))},currentTarget:l}]})}}for(var vh=0;vh<Vc.length;vh++){var xh=Vc[vh],vS=xh.toLowerCase(),xS=xh[0].toUpperCase()+xh.slice(1);Ei(vS,"on"+xS)}Ei(dm,"onAnimationEnd"),Ei(pm,"onAnimationIteration"),Ei(mm,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(Cy,"onTransitionRun"),Ei(wy,"onTransitionStart"),Ei(Dy,"onTransitionCancel"),Ei(gm,"onTransitionEnd"),Ln("onMouseEnter",["mouseout","mouseover"]),Ln("onMouseLeave",["mouseout","mouseover"]),Ln("onPointerEnter",["pointerout","pointerover"]),Ln("onPointerLeave",["pointerout","pointerover"]),Rn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Rn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Rn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Rn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Rn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Rn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Go));function V0(t,n){n=(n&4)!==0;for(var i=0;i<t.length;i++){var s=t[i],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var m=s.length-1;0<=m;m--){var E=s[m],I=E.instance,j=E.currentTarget;if(E=E.listener,I!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(it){bl(it)}l.currentTarget=null,c=I}else for(m=0;m<s.length;m++){if(E=s[m],I=E.instance,j=E.currentTarget,E=E.listener,I!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(it){bl(it)}l.currentTarget=null,c=I}}}}function ve(t,n){var i=n[Le];i===void 0&&(i=n[Le]=new Set);var s=t+"__bubble";i.has(s)||(X0(n,t,2,!1),i.add(s))}function yh(t,n,i){var s=0;n&&(s|=4),X0(i,t,s,n)}var Eu="_reactListening"+Math.random().toString(36).slice(2);function Sh(t){if(!t[Eu]){t[Eu]=!0,Aa.forEach(function(i){i!=="selectionchange"&&(yS.has(i)||yh(i,!1,t),yh(i,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Eu]||(n[Eu]=!0,yh("selectionchange",!1,n))}}function X0(t,n,i,s){switch(U_(n)){case 2:var l=hM;break;case 8:l=dM;break;default:l=Gh}i=l.bind(null,n,i,t),l=void 0,!Cc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,i,{capture:!0,passive:l}):t.addEventListener(n,i,!0):l!==void 0?t.addEventListener(n,i,{passive:l}):t.addEventListener(n,i,!1)}function Mh(t,n,i,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var E=s.stateNode.containerInfo;if(E===l)break;if(m===4)for(m=s.return;m!==null;){var I=m.tag;if((I===3||I===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;E!==null;){if(m=on(E),m===null)return;if(I=m.tag,I===5||I===6||I===26||I===27){s=c=m;continue t}E=E.parentNode}}s=s.return}Xp(function(){var j=c,it=Ac(i),ht=[];t:{var X=_m.get(t);if(X!==void 0){var $=Ml,Rt=t;switch(t){case"keypress":if(yl(i)===0)break t;case"keydown":case"keyup":$=ay;break;case"focusin":Rt="focus",$=Uc;break;case"focusout":Rt="blur",$=Uc;break;case"beforeblur":case"afterblur":$=Uc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=Yp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=Yx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=uy;break;case dm:case pm:case mm:$=Zx;break;case gm:$=fy;break;case"scroll":case"scrollend":$=kx;break;case"wheel":$=dy;break;case"copy":case"cut":case"paste":$=Qx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=Wp;break;case"submit":$=oy;break;case"toggle":case"beforetoggle":$=my}var Xt=(n&4)!==0,ue=!Xt&&(t==="scroll"||t==="scrollend"),Y=Xt?X!==null?X+"Capture":null:X;Xt=[];for(var H=j,J;H!==null;){var ft=H;if(J=ft.stateNode,ft=ft.tag,ft!==5&&ft!==26&&ft!==27||J===null||Y===null||(ft=lo(H,Y),ft!=null&&Xt.push(Vo(H,ft,J))),ue)break;H=H.return}0<Xt.length&&(X=new $(X,Rt,null,i,it),ht.push({event:X,listeners:Xt}))}}if((n&7)===0){t:{if($=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",$&&i!==bc&&(Rt=i.relatedTarget||i.fromElement)&&(on(Rt)||Rt[de]))break t;(X||$)&&(Rt=it.window===it?it:($=it.ownerDocument)?$.defaultView||$.parentWindow:window,X?($=i.relatedTarget||i.toElement,X=j,$=$?on($):null,$!==null&&(ue=f($),Xt=$.tag,$!==ue||Xt!==5&&Xt!==27&&Xt!==6)&&($=null)):(X=null,$=j),X!==$&&(Xt=Yp,ft="onMouseLeave",Y="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=Wp,ft="onPointerLeave",Y="onPointerEnter",H="pointer"),ue=X==null?Rt:ln(X),J=$==null?Rt:ln($),Rt=new Xt(ft,H+"leave",X,i,it),Rt.target=ue,Rt.relatedTarget=J,ft=null,on(it)===j&&(Xt=new Xt(Y,H+"enter",$,i,it),Xt.target=J,Xt.relatedTarget=ue,ft=Xt),ue=ft,Xt=X&&$?P(X,$,SS):null,X!==null&&k0(ht,Rt,X,Xt,!1),$!==null&&ue!==null&&k0(ht,ue,$,Xt,!0)))}t:{if(X=j?ln(j):window,$=X.nodeName&&X.nodeName.toLowerCase(),$==="select"||$==="input"&&X.type==="file")var Ht=nm;else if(tm(X))if(im)Ht=by;else{Ht=Ey;var Se=My}else $=X.nodeName,!$||$.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?j&&Tc(j.elementType)&&(Ht=nm):Ht=Ty;if(Ht&&(Ht=Ht(t,j))){em(ht,Ht,i,it);break t}Se&&Se(t,X,j)}switch(Se=j?ln(j):window,t){case"focusin":(tm(Se)||Se.contentEditable==="true")&&(Qs=Se,Fc=j,_o=null);break;case"focusout":_o=Fc=Qs=null;break;case"mousedown":Hc=!0;break;case"contextmenu":case"mouseup":case"dragend":Hc=!1,fm(ht,i,it);break;case"selectionchange":if(Ry)break;case"keydown":case"keyup":fm(ht,i,it)}var Zt;if(Oc)t:{switch(t){case"compositionstart":var ee="onCompositionStart";break t;case"compositionend":ee="onCompositionEnd";break t;case"compositionupdate":ee="onCompositionUpdate";break t}ee=void 0}else Ks?Jp(t,i)&&(ee="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ee="onCompositionStart");ee&&(Zp&&i.locale!=="ko"&&(Ks||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&Ks&&(Zt=kp()):(Ra=it,wc="value"in Ra?Ra.value:Ra.textContent,Ks=!0)),Se=Tu(j,ee),0<Se.length&&(ee=new jp(ee,t,null,i,it),ht.push({event:ee,listeners:Se}),Zt?ee.data=Zt:(Zt=$p(i),Zt!==null&&(ee.data=Zt)))),(Zt=_y?vy(t,i):xy(t,i))&&(ee=Tu(j,"onBeforeInput"),0<ee.length&&(Se=new jp("onBeforeInput","beforeinput",null,i,it),ht.push({event:Se,listeners:ee}),Se.data=Zt)),_S(ht,t,j,i,it)}V0(ht,n)})}function Vo(t,n,i){return{instance:t,listener:n,currentTarget:i}}function Tu(t,n){for(var i=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=lo(t,i),l!=null&&s.unshift(Vo(t,l,c)),l=lo(t,n),l!=null&&s.push(Vo(t,l,c))),t.tag===3)return s;t=t.return}return[]}function SS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function k0(t,n,i,s,l){for(var c=n._reactName,m=[];i!==null&&i!==s;){var E=i,I=E.alternate,j=E.stateNode;if(E=E.tag,I!==null&&I===s)break;E!==5&&E!==26&&E!==27||j===null||(I=j,l?(j=lo(i,c),j!=null&&m.unshift(Vo(i,j,I))):l||(j=lo(i,c),j!=null&&m.push(Vo(i,j,I)))),i=i.return}m.length!==0&&t.push({event:n,listeners:m})}var MS=/\r\n?/g,ES=/\u0000|\uFFFD/g;function q0(t){return(typeof t=="string"?t:""+t).replace(MS,`
`).replace(ES,"")}function Y0(t,n){return n=q0(n),q0(t)===n}function Pe(t,n,i,s,l,c){switch(i){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||js(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&js(t,""+s);else return;break;case"className":_l(t,"class",s);break;case"tabIndex":_l(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":_l(t,i,s);break;case"style":Gp(t,s,c);return;case"data":if(n!=="object"){_l(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||i!=="href")){t.removeAttribute(i);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(i);break}s=vl(s),t.setAttribute(i,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(n!=="input"&&Pe(t,n,"name",l.name,l,null),Pe(t,n,"formEncType",l.formEncType,l,null),Pe(t,n,"formMethod",l.formMethod,l,null),Pe(t,n,"formTarget",l.formTarget,l,null)):(Pe(t,n,"encType",l.encType,l,null),Pe(t,n,"method",l.method,l,null),Pe(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(i);break}s=vl(s),t.setAttribute(i,s);break;case"onClick":s!=null&&(t.onclick=Ii);return;case"onScroll":s!=null&&ve("scroll",t);return;case"onScrollEnd":s!=null&&ve("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(i=s.__html,i!=null){if(l.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}i=vl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(i,s):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":s===!0?t.setAttribute(i,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(i,s):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(i,s):t.removeAttribute(i);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(i):t.setAttribute(i,s);break;case"popover":ve("beforetoggle",t),ve("toggle",t),gl(t,"popover",s);break;case"xlinkActuate":ta(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ta(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ta(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ta(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ta(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ta(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ta(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ta(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ta(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":gl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Vx.get(i)||i,gl(t,i,s);else return}we=!0}function Eh(t,n,i,s,l,c){switch(i){case"style":Gp(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(i=s.__html,i!=null){if(l.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof s=="string")js(t,s);else if(typeof s=="number"||typeof s=="bigint")js(t,""+s);else return;break;case"onScroll":s!=null&&ve("scroll",t);return;case"onScrollEnd":s!=null&&ve("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Un.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),n=t[Pt]||null,n=n!=null?n[i]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,s,l);break t}we=!0,i in t?t[i]=s:s===!0?t.setAttribute(i,""):gl(t,i,s)}return}we=!0}function Mn(t,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",t),ve("load",t);var s=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var m=i[c];if(m!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Pe(t,n,c,m,i,null)}}l&&Pe(t,n,"srcSet",i.srcSet,i,null),s&&Pe(t,n,"src",i.src,i,null);return;case"input":ve("invalid",t);var E=c=m=l=null,I=null,j=null;for(s in i)if(i.hasOwnProperty(s)){var it=i[s];if(it!=null)switch(s){case"name":l=it;break;case"type":m=it;break;case"checked":I=it;break;case"defaultChecked":j=it;break;case"value":c=it;break;case"defaultValue":E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:Pe(t,n,s,it,i,null)}}Ip(t,c,E,I,j,m,l,!1);return;case"select":ve("invalid",t),s=m=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":m=E;break;case"multiple":s=E;default:Pe(t,n,l,E,i,null)}n=c,i=m,t.multiple=!!s,n!=null?Ys(t,!!s,n,!1):i!=null&&Ys(t,!!s,i,!0);return;case"textarea":ve("invalid",t),c=l=s=null;for(m in i)if(i.hasOwnProperty(m)&&(E=i[m],E!=null))switch(m){case"value":s=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Pe(t,n,m,E,i,null)}Fp(t,s,l,c);return;case"option":for(I in i)if(i.hasOwnProperty(I)&&(s=i[I],s!=null))switch(I){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Pe(t,n,I,s,i,null)}return;case"dialog":ve("beforetoggle",t),ve("toggle",t),ve("cancel",t),ve("close",t);break;case"iframe":case"object":ve("load",t);break;case"video":case"audio":for(s=0;s<Go.length;s++)ve(Go[s],t);break;case"image":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"embed":case"source":case"link":ve("error",t),ve("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in i)if(i.hasOwnProperty(j)&&(s=i[j],s!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Pe(t,n,j,s,i,null)}return;default:if(Tc(n)){for(it in i)i.hasOwnProperty(it)&&(s=i[it],s!==void 0&&Eh(t,n,it,s,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(s=i[E],s!=null&&Pe(t,n,E,s,i,null))}var TS={};function bS(t,n,i,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,E=null,I=null,j=null,it=null;for($ in i){var ht=i[$];if(i.hasOwnProperty($)&&ht!=null)switch($){case"checked":break;case"value":break;case"defaultValue":I=ht;default:s.hasOwnProperty($)||Pe(t,n,$,null,s,ht)}}for(var X in s){var $=s[X];if(ht=i[X],s.hasOwnProperty(X)&&($!=null||ht!=null))switch(X){case"type":$!==ht&&(we=!0),c=$;break;case"name":$!==ht&&(we=!0),l=$;break;case"checked":$!==ht&&(we=!0),j=$;break;case"defaultChecked":$!==ht&&(we=!0),it=$;break;case"value":$!==ht&&(we=!0),m=$;break;case"defaultValue":$!==ht&&(we=!0),E=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(r(137,n));break;default:$!==ht&&Pe(t,n,X,$,s,ht)}}Mc(t,m,E,I,j,it,c,l);return;case"select":$=m=E=X=null;for(c in i)if(I=i[c],i.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":$=I;default:s.hasOwnProperty(c)||Pe(t,n,c,null,s,I)}for(l in s)if(c=s[l],I=i[l],s.hasOwnProperty(l)&&(c!=null||I!=null))switch(l){case"value":c!==I&&(we=!0),X=c;break;case"defaultValue":c!==I&&(we=!0),E=c;break;case"multiple":c!==I&&(we=!0),m=c;default:c!==I&&Pe(t,n,l,c,s,I)}n=E,i=m,s=$,X!=null?Ys(t,!!i,X,!1):!!s!=!!i&&(n!=null?Ys(t,!!i,n,!0):Ys(t,!!i,i?[]:"",!1));return;case"textarea":$=X=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Pe(t,n,E,null,s,l)}for(m in s)if(l=s[m],c=i[m],s.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(we=!0),X=l;break;case"defaultValue":l!==c&&(we=!0),$=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&Pe(t,n,m,l,s,c)}Bp(t,X,$);return;case"option":for(var Rt in i)if(X=i[Rt],i.hasOwnProperty(Rt)&&X!=null&&!s.hasOwnProperty(Rt))switch(Rt){case"selected":t.selected=!1;break;default:Pe(t,n,Rt,null,s,X)}for(I in s)if(X=s[I],$=i[I],s.hasOwnProperty(I)&&X!==$&&(X!=null||$!=null))switch(I){case"selected":X!==$&&(we=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:Pe(t,n,I,X,s,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in i)X=i[Xt],i.hasOwnProperty(Xt)&&X!=null&&!s.hasOwnProperty(Xt)&&Pe(t,n,Xt,null,s,X);for(j in s)if(X=s[j],$=i[j],s.hasOwnProperty(j)&&X!==$&&(X!=null||$!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(r(137,n));break;default:Pe(t,n,j,X,s,$)}return;default:if(Tc(n)){for(var ue in i)X=i[ue],i.hasOwnProperty(ue)&&X!==void 0&&!s.hasOwnProperty(ue)&&Eh(t,n,ue,void 0,s,X);for(it in s)X=s[it],$=i[it],!s.hasOwnProperty(it)||X===$||X===void 0&&$===void 0||Eh(t,n,it,X,s,$);return}}for(var Y in i)X=i[Y],i.hasOwnProperty(Y)&&X!=null&&!s.hasOwnProperty(Y)&&Pe(t,n,Y,null,s,X);for(ht in s)X=s[ht],$=i[ht],!s.hasOwnProperty(ht)||X===$||X==null&&$==null||Pe(t,n,ht,X,s,$)}function j0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function AS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,i=performance.getEntriesByType("resource"),s=0;s<i.length;s++){var l=i[s],c=l.transferSize,m=l.initiatorType,E=l.duration;if(c&&E&&j0(m)){for(m=0,E=l.responseEnd,s+=1;s<i.length;s++){var I=i[s],j=I.startTime;if(j>E)break;var it=I.transferSize,ht=I.initiatorType;it&&j0(ht)&&(I=I.responseEnd,m+=it*(I<E?1:(E-j)/(I-j)))}if(--s,n+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Th=null,bh=null;function Xo(t){return t.nodeType===9?t:t.ownerDocument}function W0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Z0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function K0(t,n,i,s){return i=Xo(i).createElement(t),i[Wt]=s,i[Pt]=n,Mn(i,t,n),re(i),i}function Ah(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Rh=null;function RS(){var t=window.event;return t&&t.type==="popstate"?t===Rh?!1:(Rh=t,!0):(Rh=null,!1)}var Ch=typeof setTimeout=="function"?setTimeout:void 0,CS=typeof clearTimeout=="function"?clearTimeout:void 0,Q0=typeof Promise=="function"?Promise:void 0,J0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ch,wS=typeof queueMicrotask=="function"?queueMicrotask:typeof Q0<"u"?function(t){return Q0.resolve(null).then(t).catch(DS)}:Ch;function DS(t){setTimeout(function(){throw t})}function ja(t){return t==="head"}function $0(t,n){var i=n,s=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(s===0){t.removeChild(l),Dr(n);return}s--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")s++;else if(i==="html")Ph(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Ph(i);for(var c=i.firstChild;c;){var m=c.nextSibling,E=c.nodeName;c[kt]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=m}}else i==="body"&&Ph(t.ownerDocument.body);i=l}while(i);Dr(n)}function t_(t,n){var i=t;t=0;do{var s=i.nextSibling;if(i.nodeType===1?n?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(n?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),s&&s.nodeType===8)if(i=s.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=s}while(i)}function e_(t,n,i){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function n_(t,n){t=t.style,n=n.style;var i=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(i=n.display,t.display=i==null||typeof i=="boolean"?"":i,i=n.margin,i!=null?t.margin=i:(i=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function NS(t,n,i){return i=i.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function wh(t){var n=t.getBoundingClientRect(),i=getComputedStyle(t);return NS(n,i,t)}function US(t){return t.documentElement.clientHeight}function LS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function OS(t,n,i,s,l,c,m,E,I){var j=n.nodeType===9?n:n.ownerDocument;try{var it=j.startViewTransition({update:function(){var X=j.defaultView,$=X.navigation&&X.navigation.transition,Rt=j.fonts.status;s();var Xt=[];if(Rt==="loaded"&&(US(j),j.fonts.status==="loading"&&Xt.push(j.fonts.ready)),Rt=Xt.length,t!==null)for(var ue=t.suspenseyImages,Y=0,H=0;H<ue.length;H++){var J=ue[H];if(!J.complete){var ft=J.getBoundingClientRect();if(0<ft.bottom&&0<ft.right&&ft.top<X.innerHeight&&ft.left<X.innerWidth){if(Y+=E_(J),Y>Ru){Xt.length=Rt;break}J=new Promise(LS.bind(J)),Xt.push(J)}}}if(0<Xt.length)return X=Promise.race([Promise.all(Xt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(l,l),($?Promise.allSettled([$.finished,X]):X).then(c,c);if(l(),$)return $.finished.then(c,c);c()},types:i});j.__reactViewTransition=it;var ht=[];return it.ready.then(function(){for(var X=j.documentElement.getAnimations({subtree:!0}),$=0;$<X.length;$++){var Rt=X[$],Xt=Rt.effect,ue=Xt.pseudoElement;if(ue!=null&&ue.startsWith("::view-transition")){ht.push(Rt),Rt=Xt.getKeyframes();for(var Y=ue=void 0,H=!0,J=0;J<Rt.length;J++){var ft=Rt[J],Ht=ft.width;if(ue===void 0)ue=Ht;else if(ue!==Ht){H=!1;break}if(Ht=ft.height,Y===void 0)Y=Ht;else if(Y!==Ht){H=!1;break}delete ft.width,delete ft.height,ft.transform==="none"&&delete ft.transform}H&&ue!==void 0&&Y!==void 0&&(Xt.setKeyframes(Rt),H=getComputedStyle(Xt.target,Xt.pseudoElement),H.width!==ue||H.height!==Y)&&(H=Rt[0],H.width=ue,H.height=Y,H=Rt[Rt.length-1],H.width=ue,H.height=Y,Xt.setKeyframes(Rt))}}m()},function(X){j.__reactViewTransition===it&&(j.__reactViewTransition=null);try{if(typeof X=="object"&&X!==null)switch(X.name){case"InvalidStateError":(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null)}X!==null&&I(X)}finally{s(),l(),m()}}),it.finished.finally(function(){for(var X=0;X<ht.length;X++)ht[X].cancel();j.__reactViewTransition===it&&(j.__reactViewTransition=null),E()}),it}catch{return s(),l(),m(),null}}function Ns(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ns.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ns.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,i=t.getAnimations({subtree:!0}),s=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(i[l])}return s},Ns.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function i_(t){return{name:t,group:new Ns("group",t),imagePair:new Ns("image-pair",t),old:new Ns("old",t),new:new Ns("new",t)}}function ai(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ai.prototype.addEventListener=function(t,n,i){var s=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(s=i.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(s_(c,t,n,i)===-1){var m=this,E=n;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(I){m.removeEventListener(t,n,i),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=m.removeEventListener.bind(m,t,n,i),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Tr(i),c.push({type:t,listener:n,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,zS,t,E,s)}this._eventListeners=c}};function zS(t,n,i,s){return S(t).addEventListener(n,i,s),!1}ai.prototype.removeEventListener=function(t,n,i){var s=this._eventListeners;if(s!==null&&(n=s_(s,t,n,i),n!==-1)){var l=s[n];i=l.attachedListener;var c=l.cleanup;l=Tr(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,PS,t,i,l),s.splice(n,1),c!==null&&c()}};function PS(t,n,i,s){return S(t).removeEventListener(n,i,s),!1}function Tr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function a_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function s_(t,n,i,s){if(t.length===0)return-1;s=a_(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===i&&a_(c.optionsOrUseCapture)===s)return l}return-1}ai.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=S(n);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];s.addEventListener(c.type,c.attachedListener,Tr(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],s.removeEventListener(c.type,c.attachedListener,Tr(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ai.prototype.focus=function(t){p(this._fragmentFiber.child,!0,r_,t,void 0,void 0)};function r_(t,n){return t.tag===6?!1:(t=S(t),WS(t,n))}ai.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,Dh,n,void 0,void 0);for(var i=n.length-1;0<=i&&!r_(n[i],t);i--);};function Dh(t,n){return n.push(t),!1}ai.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=Xo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,IS,t,void 0,void 0))};function IS(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ai.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,BS,t,void 0,void 0)};function BS(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ai.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,FS,t,void 0,void 0);for(var i=n=0;i<Ci.length;i++){var s=Ci[i];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ci[n++]=s}Ci.length=n}};function FS(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ci=[],Nh=!1;function HS(t,n,i){Ci.push({fragmentInstance:t,observer:n,instance:i}),Nh||(Nh=!0,ZS(function(){Nh=!1;var s=Ci;Ci=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}ai.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,GS,t,void 0,void 0),t};function GS(t,n){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),n.push.apply(n,i.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ai.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ai.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Dh,i,void 0,void 0);var s=S(n);if(i.length===0){if(i=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(i=n)}n=this._fragmentFiber;var l=s=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=T(n)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(i[0]),l=S(i[i.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),I=m&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||VS(n,this._fragmentFiber,i[0],i[i.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function VS(t,n,i,s,l){var c=on(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=y(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===i)&&(n=P(i,c,V),n===null?n=!1:(p(n,!0,U,c,i),c=x,x=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=P(s,c,V),n===null?n=!1:(p(n,!0,b,c,s),c=x,L=x=null,n=c!==null)),n):!1}function o_(t,n){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ai.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,Dh,n,void 0,void 0);var i=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=i?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),o_(t,i);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){i="host"in s?s.host:null,i!==null&&i.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=i?n.length-1:0;s!==(i?-1:n.length);){var l=n[s];l.tag===6?(l=S(l),o_(l,i)):S(l).scrollIntoView(t),s+=i?-1:1}};function XS(t,n){return t=S(t),l_(t,n),!1}function l_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function u_(t,n){var i=n._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];t.addEventListener(l.type,l.attachedListener,Tr(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(c){for(var m=0,E=0;E<Ci.length;E++){var I=Ci[E];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(Ci[m++]=I)}Ci.length=m,c.observe(t)}),l_(t,n))}function kS(t,n){var i=n._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];t.removeEventListener(l.type,l.attachedListener,Tr(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?HS(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Uh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Uh(i),Te(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function qS(t,n,i,s){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[kt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=_i(t.nextSibling),t===null)break}return null}function YS(t,n,i){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=_i(t.nextSibling),t===null))return null;return t}function c_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=_i(t.nextSibling),t===null))return null;return t}function Lh(t){return t.data==="$?"||t.data==="$~"}function Oh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function jS(t,n){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||i.readyState!=="loading")n();else{var s=function(){n(),i.removeEventListener("DOMContentLoaded",s)};i.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function _i(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var zh=null;function f_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(n===0)return _i(t.nextSibling);n--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||n++}t=t.nextSibling}return null}function h_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(n===0)return t;n--}else i!=="/$"&&i!=="/&"||n++}t=t.previousSibling}return null}function WS(t,n){function i(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return s}function ZS(t){J0(function(){J0(function(n){return t(n)})})}function d_(t,n,i){switch(n=Xo(i),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function p_(t,n,i){for(var s in i){var l=i[s];i.hasOwnProperty(s)&&l!=null&&Pe(t,n,s,null,TS,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ii&&(t.onclick=null),Te(t)}function Ph(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Te(t)}var vi=new Map,m_=new Set;function ko(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var da=At.d;At.d={f:KS,r:QS,D:JS,C:$S,L:tM,m:eM,X:iM,S:nM,M:aM};function KS(){var t=da.f(),n=vu();return t||n}function QS(t){var n=Zn(t);n!==null&&n.tag===5&&n.type==="form"?_g(n):da.r(t)}var br=typeof document>"u"?null:document;function g_(t,n,i){var s=br;if(s&&typeof n=="string"&&n){var l=ci(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),m_.has(l)||(m_.add(l),t={rel:t,crossOrigin:i,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Mn(n,"link",t),re(n),s.head.appendChild(n)))}}function JS(t){da.D(t),g_("dns-prefetch",t,null)}function $S(t,n){da.C(t,n),g_("preconnect",t,n)}function tM(t,n,i){da.L(t,n,i);var s=br;if(s&&t&&n){var l='link[rel="preload"][as="'+ci(n)+'"]';n==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+ci(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+ci(i.imageSizes)+'"]')):l+='[href="'+ci(t)+'"]';var c=l;switch(n){case"style":c=Ar(t);break;case"script":c=Rr(t)}if(!(vi.has(c)||(t=z({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:t,as:n},i),vi.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(qo(c))||n==="script"&&s.querySelector(Yo(c))))){var m=s.createElement("link");Mn(m,"link",t),n==="style"&&(m[Hn]=!0,m.onload=m.onerror=function(){Kn(m)}),re(m),s.head.appendChild(m)}}}function eM(t,n){da.m(t,n);var i=br;if(i&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+ci(s)+'"][href="'+ci(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Rr(t)}if(!vi.has(c)&&(t=z({rel:"modulepreload",href:t},n),vi.set(c,t),i.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Yo(c)))return}s=i.createElement("link"),Mn(s,"link",t),re(s),i.head.appendChild(s)}}}function nM(t,n,i){da.S(t,n,i);var s=br;if(s&&t){var l=ui(s).hoistableStyles,c=Ar(t);n=n||"default";var m=l.get(c);if(!m){var E={loading:0,preload:null};if(m=s.querySelector(qo(c)))E.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},i),(i=vi.get(c))&&Ih(t,i);var I=m=s.createElement("link");re(I),Mn(I,"link",t),I._p=new Promise(function(j,it){I.onload=j,I.onerror=it}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,bu(m,n,s)}m={type:"stylesheet",instance:m,count:1,state:E},l.set(c,m)}}}function iM(t,n){da.X(t,n);var i=br;if(i&&t){var s=ui(i).hoistableScripts,l=Rr(t),c=s.get(l);c||(c=i.querySelector(Yo(l)),c||(t=z({src:t,async:!0},n),(n=vi.get(l))&&Bh(t,n),c=i.createElement("script"),re(c),Mn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function aM(t,n){da.M(t,n);var i=br;if(i&&t){var s=ui(i).hoistableScripts,l=Rr(t),c=s.get(l);c||(c=i.querySelector(Yo(l)),c||(t=z({src:t,async:!0,type:"module"},n),(n=vi.get(l))&&Bh(t,n),c=i.createElement("script"),re(c),Mn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function __(t,n,i,s){var l=(l=O.current)?ko(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ar(i.href),n=ui(l).hoistableStyles,s=n.get(i),s||(s={type:"style",instance:null,count:0,state:null},n.set(i,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ar(i.href);var c=ui(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(qo(t)))?c._p||(m.instance=c,m.state.loading=5):(c=vi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},vi.set(t,c)),sM(l,t,c,m.state))),n&&s===null)throw Error(r(528,""));return m}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(i=Rr(i),n=ui(l).hoistableScripts,s=n.get(i),s||(s={type:"script",instance:null,count:0,state:null},n.set(i,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Ar(t){return'href="'+ci(t)+'"'}function qo(t){return'link[rel="stylesheet"]['+t+"]"}function v_(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function sM(t,n,i,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Hn]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Hn]=!0,n.onload=n.onerror=Kn.bind(null,n),Mn(n,"link",i),re(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Rr(t){return'[src="'+ci(t)+'"]'}function Yo(t){return"script[async]"+t}function x_(t,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+ci(i.href)+'"]');if(s)return n.instance=s,re(s),s;var l=z({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),re(s),Mn(s,"style",l),bu(s,i.precedence,t),n.instance=s;case"stylesheet":l=Ar(i.href);var c=t.querySelector(qo(l));if(c)return n.state.loading|=4,n.instance=c,re(c),c;s=v_(i),(l=vi.get(l))&&Ih(s,l),c=(t.ownerDocument||t).createElement("link"),re(c);var m=c;return m._p=new Promise(function(E,I){m.onload=E,m.onerror=I}),Mn(c,"link",s),n.state.loading|=4,bu(c,i.precedence,t),n.instance=c;case"script":return c=Rr(i.src),(l=t.querySelector(Yo(c)))?(n.instance=l,re(l),l):(s=i,(l=vi.get(c))&&(s=z({},i),Bh(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),re(l),Mn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,bu(s,i.precedence,t));return n.instance}function bu(t,n,i){for(var s=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,m=0;m<s.length;m++){var E=s[m];if(E.dataset.precedence===n)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(t,n.firstChild))}function Ih(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Bh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Au=null;function y_(t,n,i){if(Au===null){var s=new Map,l=Au=new Map;l.set(i,s)}else l=Au,s=l.get(i),s||(s=new Map,l.set(i,s));if(s.has(t))return s;for(s.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[kt]||c[Wt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(n)||"";m=t+m;var E=s.get(m);E?E.push(c):s.set(m,[c])}}return s}function Fh(t,n,i){t=t.ownerDocument||t,t.head.insertBefore(i,n==="title"?t.querySelector("head > title"):null)}function rM(t,n,i){if(i===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function S_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function M_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function E_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function T_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=E_(n),t.suspenseyImages.push(n)),t=uM.bind(t),n.decode().then(t,t))}function oM(t,n,i,s){if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ar(s.href),c=n.querySelector(qo(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=jo.bind(t),n.then(t,t)),i.state.loading|=4,i.instance=c,re(c);return}c=n.ownerDocument||n,s=v_(s),(l=vi.get(l))&&Ih(s,l),c=c.createElement("link"),re(c);var m=c;m._p=new Promise(function(E,I){m.onload=E,m.onerror=I}),Mn(c,"link",s),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,n),(n=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=jo.bind(t),n.addEventListener("load",i),n.addEventListener("error",i))}}var Ru=0;function lM(t,n){return t.stylesheets&&t.count===0&&wu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var s=setTimeout(function(){if(t.stylesheets&&wu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Ru===0&&(Ru=62500*AS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&wu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Ru?50:800)+n);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function b_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)wu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function jo(){this.count--,b_(this)}function uM(){this.imgCount--,b_(this)}var Cu=null;function wu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Cu=new Map,n.forEach(cM,t),Cu=null,jo.call(t))}function cM(t,n){if(!(n.state.loading&4)){var i=Cu.get(t);if(i)var s=i.get(null);else{i=new Map,Cu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(i.set(m.dataset.precedence,m),s=m)}s&&i.set(null,s)}l=n.instance,m=l.getAttribute("data-precedence"),c=i.get(m)||s,c===s&&i.set(null,l),i.set(m,l),this.count++,s=jo.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Cr={$$typeof:dt,Provider:null,Consumer:null,_currentValue:De,_currentValue2:De,_threadCount:0};function fM(t,n,i,s,l,c,m,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=oo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=oo(0),this.hiddenUpdates=oo(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function A_(t,n,i,s,l,c,m,E,I,j,it,ht){return t=new fM(t,n,i,m,I,j,it,ht,E),n=1,c===!0&&(n|=24),c=Gn(3,null,null,n),t.current=c,c.stateNode=t,n=$c(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:i,cache:n},af(c),t}function R_(t){return t?(t=tr,t):tr}function C_(t,n,i,s,l,c){l=R_(l),s.context===null?s.context=l:s.pendingContext=l,s=za(n),s.payload={element:i},c=c===void 0?null:c,c!==null&&(s.callback=c),i=Pa(t,s,n),i!==null&&(qn(i,t,n),To(i,t,n))}function w_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<n?i:n}}function Hh(t,n){w_(t,n),(t=t.alternate)&&w_(t,n)}function D_(t){if(t.tag===13||t.tag===31){var n=ps(t,67108864);n!==null&&qn(n,t,67108864),Hh(t,67108864)}}function N_(t){if(t.tag===13||t.tag===31){var n=ii();n=Et(n);var i=ps(t,n);i!==null&&qn(i,t,n),Hh(t,n)}}var wr=!0;function hM(t,n,i,s){var l=Tt.T;Tt.T=null;var c=At.p;try{At.p=2,Gh(t,n,i,s)}finally{At.p=c,Tt.T=l}}function dM(t,n,i,s){var l=Tt.T;Tt.T=null;var c=At.p;try{At.p=8,Gh(t,n,i,s)}finally{At.p=c,Tt.T=l}}function Gh(t,n,i,s){if(wr){var l=Vh(s);if(l===null)Mh(t,n,s,Du,i),L_(t,s);else if(mM(l,t,n,i,s))s.stopPropagation();else if(L_(t,s),n&4&&-1<pM.indexOf(t)){for(;l!==null;){var c=Zn(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Pi(c.pendingLanes);if(m!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;m;){var I=1<<31-bn(m);E.entanglements[1]|=I,m&=~I}ji(c),(Ne&6)===0&&(mu=G()+500,Ho(0))}}break;case 31:case 13:E=ps(c,2),E!==null&&qn(E,c,2),vu(),Hh(c,2)}if(c=Vh(s),c===null&&Mh(t,n,s,Du,i),c===l)break;l=c}l!==null&&s.stopPropagation()}else Mh(t,n,s,null,i)}}function Vh(t){return t=Ac(t),Xh(t)}var Du=null;function Xh(t){if(Du=null,t=on(t),t!==null){var n=f(t);if(n===null)t=null;else{var i=n.tag;if(i===13){if(t=h(n),t!==null)return t;t=null}else if(i===31){if(t=d(n),t!==null)return t;t=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Du=t,null}function U_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ut()){case ut:return 2;case xt:return 8;case Lt:case It:return 32;case se:return 268435456;default:return 32}default:return 32}}var kh=!1,Wa=null,Za=null,Ka=null,Wo=new Map,Zo=new Map,Qa=[],pM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function L_(t,n){switch(t){case"focusin":case"focusout":Wa=null;break;case"dragenter":case"dragleave":Za=null;break;case"mouseover":case"mouseout":Ka=null;break;case"pointerover":case"pointerout":Wo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zo.delete(n.pointerId)}}function Ko(t,n,i,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:i,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=Zn(n),n!==null&&D_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function mM(t,n,i,s,l){switch(n){case"focusin":return Wa=Ko(Wa,t,n,i,s,l),!0;case"dragenter":return Za=Ko(Za,t,n,i,s,l),!0;case"mouseover":return Ka=Ko(Ka,t,n,i,s,l),!0;case"pointerover":var c=l.pointerId;return Wo.set(c,Ko(Wo.get(c)||null,t,n,i,s,l)),!0;case"gotpointercapture":return c=l.pointerId,Zo.set(c,Ko(Zo.get(c)||null,t,n,i,s,l)),!0}return!1}function O_(t){var n=on(t.target);if(n!==null){var i=f(n);if(i!==null){if(n=i.tag,n===13){if(n=h(i),n!==null){t.blockedOn=n,Yt(t.priority,function(){N_(i)});return}}else if(n===31){if(n=d(i),n!==null){t.blockedOn=n,Yt(t.priority,function(){N_(i)});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Nu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var i=Vh(t.nativeEvent);if(i===null){i=t.nativeEvent;var s=new i.constructor(i.type,i);bc=s,i.target.dispatchEvent(s),bc=null}else return n=Zn(i),n!==null&&D_(n),t.blockedOn=i,!1;n.shift()}return!0}function z_(t,n,i){Nu(t)&&i.delete(n)}function gM(){kh=!1,Wa!==null&&Nu(Wa)&&(Wa=null),Za!==null&&Nu(Za)&&(Za=null),Ka!==null&&Nu(Ka)&&(Ka=null),Wo.forEach(z_),Zo.forEach(z_)}function Uu(t,n){t.blockedOn===n&&(t.blockedOn=null,kh||(kh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,gM)))}var Lu=null;function P_(t){Lu!==t&&(Lu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Lu===t&&(Lu=null);for(var n=0;n<t.length;n+=3){var i=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(Xh(s||i)===null)continue;break}var c=Zn(i);c!==null&&(t.splice(n,3),n-=3,bf(c,{pending:!0,data:l,method:i.method,action:s},s,l))}}))}function Dr(t){function n(I){return Uu(I,t)}Wa!==null&&Uu(Wa,t),Za!==null&&Uu(Za,t),Ka!==null&&Uu(Ka,t),Wo.forEach(n),Zo.forEach(n);for(var i=0;i<Qa.length;i++){var s=Qa[i];s.blockedOn===t&&(s.blockedOn=null)}for(;0<Qa.length&&(i=Qa[0],i.blockedOn===null);)O_(i),i.blockedOn===null&&Qa.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(s=0;s<i.length;s+=3){var l=i[s],c=i[s+1],m=l[Pt]||null;if(typeof c=="function")m||P_(i);else if(m){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[Pt]||null)E=m.formAction;else if(Xh(l)!==null)continue}else E=m.action;typeof E=="function"?i[s+1]=E:(i.splice(s,3),s-=3),P_(i)}}}function I_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(i,20)}function i(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(i,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function qh(t){this._internalRoot=t}Ou.prototype.render=qh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var i=n.current,s=ii();C_(i,s,t,n,null,null)},Ou.prototype.unmount=qh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;C_(t.current,2,null,t,null,null),vu(),n[de]=null}};function Ou(t){this._internalRoot=t}Ou.prototype.unstable_scheduleHydration=function(t){if(t){var n=qt();t={blockedOn:null,target:t,priority:n};for(var i=0;i<Qa.length&&n!==0&&n<Qa[i].priority;i++);Qa.splice(i,0,t),i===0&&O_(t)}};var B_=e.version;if(B_!=="19.3.1")throw Error(r(527,B_,"19.3.1"));At.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var _M={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zu.isDisabled&&zu.supportsFiber)try{Ee=zu.inject(_M),qe=zu}catch{}}return Jo.createRoot=function(t,n){if(!u(t))throw Error(r(299));var i=!1,s="",l=Rg,c=Cg,m=wg;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=A_(t,1,!1,null,null,i,s,null,l,c,m,I_),t[de]=n.current,Sh(t),new qh(n)},Jo.hydrateRoot=function(t,n,i){if(!u(t))throw Error(r(299));var s=!1,l="",c=Rg,m=Cg,E=wg,I=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(I=i.formState)),n=A_(t,1,!0,n,i??null,s,l,I,c,m,E,I_),n.context=R_(null),i=n.current,s=ii(),s=Et(s),l=za(s),l.callback=null,Pa(i,l,s),i=s,n.current.lanes=i,w(n,i),ji(n),t[de]=n.current,Sh(t),new Ou(n)},Jo.version="19.3.1",Jo}var W_;function RM(){if(W_)return Wh.exports;W_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Wh.exports=AM(),Wh.exports}var CM=RM();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),$v=(...o)=>o.filter((e,a,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===a).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var DM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=Ie.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:r,className:u="",children:f,iconNode:h,...d},g)=>Ie.createElement("svg",{ref:g,...DM,width:e,height:e,stroke:o,strokeWidth:r?Number(a)*24/Number(e):a,className:$v("lucide",u),...d},[...h.map(([_,v])=>Ie.createElement(_,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const li=(o,e)=>{const a=Ie.forwardRef(({className:r,...u},f)=>Ie.createElement(NM,{ref:f,iconNode:e,className:$v(`lucide-${wM(o)}`,r),...u}));return a.displayName=`${o}`,a};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=li("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=li("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LM=li("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=li("FileImage",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["circle",{cx:"10",cy:"12",r:"2",key:"737tya"}],["path",{d:"m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22",key:"wt3hpn"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=li("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PM=li("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=li("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=li("ScanLine",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=li("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=li("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=li("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=li("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=li("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),ex="";async function kM(){const o=await fetch(`${ex}/api/v1/health`);if(!o.ok)throw new Error(`Health check failed (${o.status})`);return o.json()}async function qM(o){const e=new FormData;e.append("file",o);const a=await fetch(`${ex}/api/v1/predict`,{method:"POST",body:e});if(!a.ok){let r=`Prediction failed (${a.status})`;try{const u=await a.json();u!=null&&u.detail&&(r=u.detail)}catch{}throw new Error(r)}return a.json()}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xp="170",YM=0,Z_=1,jM=2,nx=1,WM=2,xa=3,ls=0,jn=1,ya=2,rs=0,Yr=1,K_=2,Q_=3,J_=4,ZM=5,Hs=100,KM=101,QM=102,JM=103,$M=104,tE=200,eE=201,nE=202,iE=203,Dd=204,Nd=205,aE=206,sE=207,rE=208,oE=209,lE=210,uE=211,cE=212,fE=213,hE=214,Ud=0,Ld=1,Od=2,Zr=3,zd=4,Pd=5,Id=6,Bd=7,ix=0,dE=1,pE=2,os=0,mE=1,gE=2,_E=3,vE=4,xE=5,yE=6,SE=7,ax=300,Kr=301,Qr=302,Fd=303,Hd=304,mc=306,Gd=1e3,Vs=1001,Vd=1002,Oi=1003,ME=1004,Pu=1005,Zi=1006,Jh=1007,Xs=1008,Ta=1009,sx=1010,rx=1011,ol=1012,yp=1013,ks=1014,Sa=1015,ll=1016,Sp=1017,Mp=1018,Jr=1020,ox=35902,lx=1021,ux=1022,Li=1023,cx=1024,fx=1025,jr=1026,$r=1027,hx=1028,Ep=1029,dx=1030,Tp=1031,bp=1033,sc=33776,rc=33777,oc=33778,lc=33779,Xd=35840,kd=35841,qd=35842,Yd=35843,jd=36196,Wd=37492,Zd=37496,Kd=37808,Qd=37809,Jd=37810,$d=37811,tp=37812,ep=37813,np=37814,ip=37815,ap=37816,sp=37817,rp=37818,op=37819,lp=37820,up=37821,uc=36492,cp=36494,fp=36495,px=36283,hp=36284,dp=36285,pp=36286,EE=3200,TE=3201,mx=0,bE=1,ss="",yi="srgb",eo="srgb-linear",gc="linear",He="srgb",Nr=7680,$_=519,AE=512,RE=513,CE=514,gx=515,wE=516,DE=517,NE=518,UE=519,tv=35044,ev="300 es",Ma=2e3,fc=2001;class no{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(a)===-1&&r[e].push(a)}hasEventListener(e,a){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(a)!==-1}removeEventListener(e,a){if(this._listeners===void 0)return;const u=this._listeners[e];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=Math.PI/180,mp=180/Math.PI;function ul(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(wn[o&255]+wn[o>>8&255]+wn[o>>16&255]+wn[o>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[a&63|128]+wn[a>>8&255]+"-"+wn[a>>16&255]+wn[a>>24&255]+wn[r&255]+wn[r>>8&255]+wn[r>>16&255]+wn[r>>24&255]).toLowerCase()}function Fn(o,e,a){return Math.max(e,Math.min(a,o))}function LE(o,e){return(o%e+e)%e}function td(o,e,a){return(1-a)*o+a*e}function $o(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(e=0,a=0){Ae.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const a=this.x,r=this.y,u=e.elements;return this.x=u[0]*a+u[3]*r+u[6],this.y=u[1]*a+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Math.max(e.x,Math.min(a.x,this.x)),this.y=Math.max(e.y,Math.min(a.y,this.y)),this}clampScalar(e,a){return this.x=Math.max(e,Math.min(a,this.x)),this.y=Math.max(e,Math.min(a,this.y)),this}clampLength(e,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(a,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const r=this.dot(e)/a;return Math.acos(Fn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,r=this.y-e.y;return a*a+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,r){return this.x=e.x+(a.x-e.x)*r,this.y=e.y+(a.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){const r=Math.cos(a),u=Math.sin(a),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*u+e.x,this.y=f*u+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(e,a,r,u,f,h,d,g,_){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,r,u,f,h,d,g,_)}set(e,a,r,u,f,h,d,g,_){const v=this.elements;return v[0]=e,v[1]=u,v[2]=d,v[3]=a,v[4]=f,v[5]=g,v[6]=r,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const a=this.elements,r=e.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],this}extractBasis(e,a,r){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const r=e.elements,u=a.elements,f=this.elements,h=r[0],d=r[3],g=r[6],_=r[1],v=r[4],p=r[7],y=r[2],M=r[5],T=r[8],C=u[0],S=u[3],x=u[6],L=u[1],U=u[4],b=u[7],V=u[2],P=u[5],z=u[8];return f[0]=h*C+d*L+g*V,f[3]=h*S+d*U+g*P,f[6]=h*x+d*b+g*z,f[1]=_*C+v*L+p*V,f[4]=_*S+v*U+p*P,f[7]=_*x+v*b+p*z,f[2]=y*C+M*L+T*V,f[5]=y*S+M*U+T*P,f[8]=y*x+M*b+T*z,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){const e=this.elements,a=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],_=e[7],v=e[8];return a*h*v-a*d*_-r*f*v+r*d*g+u*f*_-u*h*g}invert(){const e=this.elements,a=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],_=e[7],v=e[8],p=v*h-d*_,y=d*g-v*f,M=_*f-h*g,T=a*p+r*y+u*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=p*C,e[1]=(u*_-v*r)*C,e[2]=(d*r-u*h)*C,e[3]=y*C,e[4]=(v*a-u*g)*C,e[5]=(u*f-d*a)*C,e[6]=M*C,e[7]=(r*g-_*a)*C,e[8]=(h*a-r*f)*C,this}transpose(){let e;const a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,r,u,f,h,d){const g=Math.cos(f),_=Math.sin(f);return this.set(r*g,r*_,-r*(g*h+_*d)+h+e,-u*_,u*g,-u*(-_*h+g*d)+d+a,0,0,1),this}scale(e,a){return this.premultiply(ed.makeScale(e,a)),this}rotate(e){return this.premultiply(ed.makeRotation(-e)),this}translate(e,a){return this.premultiply(ed.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){const a=Math.cos(e),r=Math.sin(e);return this.set(a,-r,0,r,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){const a=this.elements,r=e.elements;for(let u=0;u<9;u++)if(a[u]!==r[u])return!1;return!0}fromArray(e,a=0){for(let r=0;r<9;r++)this.elements[r]=e[r+a];return this}toArray(e=[],a=0){const r=this.elements;return e[a]=r[0],e[a+1]=r[1],e[a+2]=r[2],e[a+3]=r[3],e[a+4]=r[4],e[a+5]=r[5],e[a+6]=r[6],e[a+7]=r[7],e[a+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ed=new ce;function _x(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function hc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function OE(){const o=hc("canvas");return o.style.display="block",o}const nv={};function al(o){o in nv||(nv[o]=!0,console.warn(o))}function zE(o,e,a){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:r()}}setTimeout(f,a)})}function PE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function IE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ce={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(o,e,a){return this.enabled===!1||e===a||!e||!a||(this.spaces[e].transfer===He&&(o.r=Ea(o.r),o.g=Ea(o.g),o.b=Ea(o.b)),this.spaces[e].primaries!==this.spaces[a].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(o.r=Wr(o.r),o.g=Wr(o.g),o.b=Wr(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ss?gc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,a){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Ea(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Wr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const iv=[.64,.33,.3,.6,.15,.06],av=[.2126,.7152,.0722],sv=[.3127,.329],rv=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ov=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce.define({[eo]:{primaries:iv,whitePoint:sv,transfer:gc,toXYZ:rv,fromXYZ:ov,luminanceCoefficients:av,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:iv,whitePoint:sv,transfer:He,toXYZ:rv,fromXYZ:ov,luminanceCoefficients:av,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}});let Ur;class BE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{Ur===void 0&&(Ur=hc("canvas")),Ur.width=e.width,Ur.height=e.height;const r=Ur.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),a=Ur}return a.width>2048||a.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),a.toDataURL("image/jpeg",.6)):a.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const a=hc("canvas");a.width=e.width,a.height=e.height;const r=a.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ea(f[h]/255)*255;return r.putImageData(u,0,0),a}else if(e.data){const a=e.data.slice(0);for(let r=0;r<a.length;r++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[r]=Math.floor(Ea(a[r]/255)*255):a[r]=Ea(a[r]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let FE=0;class vx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:FE++}),this.uuid=ul(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(nd(u[h].image)):f.push(nd(u[h]))}else f=nd(u);r.url=f}return a||(e.images[this.uuid]=r),r}}function nd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?BE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let HE=0;class Wn extends no{constructor(e=Wn.DEFAULT_IMAGE,a=Wn.DEFAULT_MAPPING,r=Vs,u=Vs,f=Zi,h=Xs,d=Li,g=Ta,_=Wn.DEFAULT_ANISOTROPY,v=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=ul(),this.name="",this.source=new vx(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=g,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),a||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ax)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gd:e.x=e.x-Math.floor(e.x);break;case Vs:e.x=e.x<0?0:1;break;case Vd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gd:e.y=e.y-Math.floor(e.y);break;case Vs:e.y=e.y<0?0:1;break;case Vd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=ax;Wn.DEFAULT_ANISOTROPY=1;class Je{constructor(e=0,a=0,r=0,u=1){Je.prototype.isVector4=!0,this.x=e,this.y=a,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,r,u){return this.x=e,this.y=a,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const a=this.x,r=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*a+h[4]*r+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*r+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*r+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*r+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,r,u,f;const g=e.elements,_=g[0],v=g[4],p=g[8],y=g[1],M=g[5],T=g[9],C=g[2],S=g[6],x=g[10];if(Math.abs(v-y)<.01&&Math.abs(p-C)<.01&&Math.abs(T-S)<.01){if(Math.abs(v+y)<.1&&Math.abs(p+C)<.1&&Math.abs(T+S)<.1&&Math.abs(_+M+x-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const U=(_+1)/2,b=(M+1)/2,V=(x+1)/2,P=(v+y)/4,z=(p+C)/4,B=(T+S)/4;return U>b&&U>V?U<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(U),u=P/r,f=z/r):b>V?b<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(b),r=P/u,f=B/u):V<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(V),r=z/f,u=B/f),this.set(r,u,f,a),this}let L=Math.sqrt((S-T)*(S-T)+(p-C)*(p-C)+(y-v)*(y-v));return Math.abs(L)<.001&&(L=1),this.x=(S-T)/L,this.y=(p-C)/L,this.z=(y-v)/L,this.w=Math.acos((_+M+x-1)/2),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Math.max(e.x,Math.min(a.x,this.x)),this.y=Math.max(e.y,Math.min(a.y,this.y)),this.z=Math.max(e.z,Math.min(a.z,this.z)),this.w=Math.max(e.w,Math.min(a.w,this.w)),this}clampScalar(e,a){return this.x=Math.max(e,Math.min(a,this.x)),this.y=Math.max(e,Math.min(a,this.y)),this.z=Math.max(e,Math.min(a,this.z)),this.w=Math.max(e,Math.min(a,this.w)),this}clampLength(e,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(a,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,r){return this.x=e.x+(a.x-e.x)*r,this.y=e.y+(a.y-e.y)*r,this.z=e.z+(a.z-e.z)*r,this.w=e.w+(a.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class GE extends no{constructor(e=1,a=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=1,this.scissor=new Je(0,0,e,a),this.scissorTest=!1,this.viewport=new Je(0,0,e,a);const u={width:e,height:a,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new Wn(u,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,a,r=1){if(this.width!==e||this.height!==a||this.depth!==r){this.width=e,this.height=a,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=a,this.textures[u].image.depth=r;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,u=e.textures.length;r<u;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const a=Object.assign({},e.texture.image);return this.texture.source=new vx(a),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qs extends GE{constructor(e=1,a=1,r={}){super(e,a,r),this.isWebGLRenderTarget=!0}}class xx extends Wn{constructor(e=null,a=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:r,depth:u},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class VE extends Wn{constructor(e=null,a=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:r,depth:u},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cl{constructor(e=0,a=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=r,this._w=u}static slerpFlat(e,a,r,u,f,h,d){let g=r[u+0],_=r[u+1],v=r[u+2],p=r[u+3];const y=f[h+0],M=f[h+1],T=f[h+2],C=f[h+3];if(d===0){e[a+0]=g,e[a+1]=_,e[a+2]=v,e[a+3]=p;return}if(d===1){e[a+0]=y,e[a+1]=M,e[a+2]=T,e[a+3]=C;return}if(p!==C||g!==y||_!==M||v!==T){let S=1-d;const x=g*y+_*M+v*T+p*C,L=x>=0?1:-1,U=1-x*x;if(U>Number.EPSILON){const V=Math.sqrt(U),P=Math.atan2(V,x*L);S=Math.sin(S*P)/V,d=Math.sin(d*P)/V}const b=d*L;if(g=g*S+y*b,_=_*S+M*b,v=v*S+T*b,p=p*S+C*b,S===1-d){const V=1/Math.sqrt(g*g+_*_+v*v+p*p);g*=V,_*=V,v*=V,p*=V}}e[a]=g,e[a+1]=_,e[a+2]=v,e[a+3]=p}static multiplyQuaternionsFlat(e,a,r,u,f,h){const d=r[u],g=r[u+1],_=r[u+2],v=r[u+3],p=f[h],y=f[h+1],M=f[h+2],T=f[h+3];return e[a]=d*T+v*p+g*M-_*y,e[a+1]=g*T+v*y+_*p-d*M,e[a+2]=_*T+v*M+d*y-g*p,e[a+3]=v*T-d*p-g*y-_*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,r,u){return this._x=e,this._y=a,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){const r=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,g=Math.sin,_=d(r/2),v=d(u/2),p=d(f/2),y=g(r/2),M=g(u/2),T=g(f/2);switch(h){case"XYZ":this._x=y*v*p+_*M*T,this._y=_*M*p-y*v*T,this._z=_*v*T+y*M*p,this._w=_*v*p-y*M*T;break;case"YXZ":this._x=y*v*p+_*M*T,this._y=_*M*p-y*v*T,this._z=_*v*T-y*M*p,this._w=_*v*p+y*M*T;break;case"ZXY":this._x=y*v*p-_*M*T,this._y=_*M*p+y*v*T,this._z=_*v*T+y*M*p,this._w=_*v*p-y*M*T;break;case"ZYX":this._x=y*v*p-_*M*T,this._y=_*M*p+y*v*T,this._z=_*v*T-y*M*p,this._w=_*v*p+y*M*T;break;case"YZX":this._x=y*v*p+_*M*T,this._y=_*M*p+y*v*T,this._z=_*v*T-y*M*p,this._w=_*v*p-y*M*T;break;case"XZY":this._x=y*v*p-_*M*T,this._y=_*M*p-y*v*T,this._z=_*v*T+y*M*p,this._w=_*v*p+y*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){const r=a/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const a=e.elements,r=a[0],u=a[4],f=a[8],h=a[1],d=a[5],g=a[9],_=a[2],v=a[6],p=a[10],y=r+d+p;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(v-g)*M,this._y=(f-_)*M,this._z=(h-u)*M}else if(r>d&&r>p){const M=2*Math.sqrt(1+r-d-p);this._w=(v-g)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+_)/M}else if(d>p){const M=2*Math.sqrt(1+d-r-p);this._w=(f-_)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(g+v)/M}else{const M=2*Math.sqrt(1+p-r-d);this._w=(h-u)/M,this._x=(f+_)/M,this._y=(g+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let r=e.dot(a)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fn(this.dot(e),-1,1)))}rotateTowards(e,a){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,a/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){const r=e._x,u=e._y,f=e._z,h=e._w,d=a._x,g=a._y,_=a._z,v=a._w;return this._x=r*v+h*d+u*_-f*g,this._y=u*v+h*g+f*d-r*_,this._z=f*v+h*_+r*g-u*d,this._w=h*v-r*d-u*g-f*_,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);const r=this._x,u=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+u*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=u,this._z=f,this;const g=1-d*d;if(g<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*r+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const _=Math.sqrt(g),v=Math.atan2(_,d),p=Math.sin((1-a)*v)/_,y=Math.sin(a*v)/_;return this._w=h*p+this._w*y,this._x=r*p+this._x*y,this._y=u*p+this._y*y,this._z=f*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,a,r){return this.copy(e).slerp(a,r)}random(){const e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(a),f*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{constructor(e=0,a=0,r=0){tt.prototype.isVector3=!0,this.x=e,this.y=a,this.z=r}set(e,a,r){return r===void 0&&(r=this.z),this.x=e,this.y=a,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(lv.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(lv.setFromAxisAngle(e,a))}applyMatrix3(e){const a=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*a+f[3]*r+f[6]*u,this.y=f[1]*a+f[4]*r+f[7]*u,this.z=f[2]*a+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const a=this.x,r=this.y,u=this.z,f=e.elements,h=1/(f[3]*a+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*r+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*r+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*r+f[10]*u+f[14])*h,this}applyQuaternion(e){const a=this.x,r=this.y,u=this.z,f=e.x,h=e.y,d=e.z,g=e.w,_=2*(h*u-d*r),v=2*(d*a-f*u),p=2*(f*r-h*a);return this.x=a+g*_+h*p-d*v,this.y=r+g*v+d*_-f*p,this.z=u+g*p+f*v-h*_,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const a=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*a+f[4]*r+f[8]*u,this.y=f[1]*a+f[5]*r+f[9]*u,this.z=f[2]*a+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Math.max(e.x,Math.min(a.x,this.x)),this.y=Math.max(e.y,Math.min(a.y,this.y)),this.z=Math.max(e.z,Math.min(a.z,this.z)),this}clampScalar(e,a){return this.x=Math.max(e,Math.min(a,this.x)),this.y=Math.max(e,Math.min(a,this.y)),this.z=Math.max(e,Math.min(a,this.z)),this}clampLength(e,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(a,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,r){return this.x=e.x+(a.x-e.x)*r,this.y=e.y+(a.y-e.y)*r,this.z=e.z+(a.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){const r=e.x,u=e.y,f=e.z,h=a.x,d=a.y,g=a.z;return this.x=u*g-f*d,this.y=f*h-r*g,this.z=r*d-u*h,this}projectOnVector(e){const a=e.lengthSq();if(a===0)return this.set(0,0,0);const r=e.dot(this)/a;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return id.copy(this).projectOnVector(e),this.sub(id)}reflect(e){return this.sub(id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const r=this.dot(e)/a;return Math.acos(Fn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return a*a+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,r){const u=Math.sin(a)*e;return this.x=u*Math.sin(r),this.y=Math.cos(a)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,r){return this.x=e*Math.sin(a),this.y=r,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){const a=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=r,this.z=u,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,a=Math.random()*2-1,r=Math.sqrt(1-a*a);return this.x=r*Math.cos(e),this.y=a,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const id=new tt,lv=new cl;class fl{constructor(e=new tt(1/0,1/0,1/0),a=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,r=e.length;a<r;a+=3)this.expandByPoint(wi.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,r=e.count;a<r;a++)this.expandByPoint(wi.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,r=e.length;a<r;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){const r=wi.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(a===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,wi):wi.fromBufferAttribute(f,h),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Iu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Iu.copy(r.boundingBox)),Iu.applyMatrix4(e.matrixWorld),this.union(Iu)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,r;return e.normal.x>0?(a=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),a<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tl),Bu.subVectors(this.max,tl),Lr.subVectors(e.a,tl),Or.subVectors(e.b,tl),zr.subVectors(e.c,tl),$a.subVectors(Or,Lr),ts.subVectors(zr,Or),Us.subVectors(Lr,zr);let a=[0,-$a.z,$a.y,0,-ts.z,ts.y,0,-Us.z,Us.y,$a.z,0,-$a.x,ts.z,0,-ts.x,Us.z,0,-Us.x,-$a.y,$a.x,0,-ts.y,ts.x,0,-Us.y,Us.x,0];return!ad(a,Lr,Or,zr,Bu)||(a=[1,0,0,0,1,0,0,0,1],!ad(a,Lr,Or,zr,Bu))?!1:(Fu.crossVectors($a,ts),a=[Fu.x,Fu.y,Fu.z],ad(a,Lr,Or,zr,Bu))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pa=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],wi=new tt,Iu=new fl,Lr=new tt,Or=new tt,zr=new tt,$a=new tt,ts=new tt,Us=new tt,tl=new tt,Bu=new tt,Fu=new tt,Ls=new tt;function ad(o,e,a,r,u){for(let f=0,h=o.length-3;f<=h;f+=3){Ls.fromArray(o,f);const d=u.x*Math.abs(Ls.x)+u.y*Math.abs(Ls.y)+u.z*Math.abs(Ls.z),g=e.dot(Ls),_=a.dot(Ls),v=r.dot(Ls);if(Math.max(-Math.max(g,_,v),Math.min(g,_,v))>d)return!1}return!0}const XE=new fl,el=new tt,sd=new tt;class _c{constructor(e=new tt,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){const r=this.center;a!==void 0?r.copy(a):XE.setFromPoints(e).getCenter(r);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){const r=this.center.distanceToSquared(e);return a.copy(e),r>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;el.subVectors(e,this.center);const a=el.lengthSq();if(a>this.radius*this.radius){const r=Math.sqrt(a),u=(r-this.radius)*.5;this.center.addScaledVector(el,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(el.copy(e.center).add(sd)),this.expandByPoint(el.copy(e.center).sub(sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ma=new tt,rd=new tt,Hu=new tt,es=new tt,od=new tt,Gu=new tt,ld=new tt;class yx{constructor(e=new tt,a=new tt(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);const r=a.dot(this.direction);return r<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const a=ma.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,a),ma.distanceToSquared(e))}distanceSqToSegment(e,a,r,u){rd.copy(e).add(a).multiplyScalar(.5),Hu.copy(a).sub(e).normalize(),es.copy(this.origin).sub(rd);const f=e.distanceTo(a)*.5,h=-this.direction.dot(Hu),d=es.dot(this.direction),g=-es.dot(Hu),_=es.lengthSq(),v=Math.abs(1-h*h);let p,y,M,T;if(v>0)if(p=h*g-d,y=h*d-g,T=f*v,p>=0)if(y>=-T)if(y<=T){const C=1/v;p*=C,y*=C,M=p*(p+h*y+2*d)+y*(h*p+y+2*g)+_}else y=f,p=Math.max(0,-(h*y+d)),M=-p*p+y*(y+2*g)+_;else y=-f,p=Math.max(0,-(h*y+d)),M=-p*p+y*(y+2*g)+_;else y<=-T?(p=Math.max(0,-(-h*f+d)),y=p>0?-f:Math.min(Math.max(-f,-g),f),M=-p*p+y*(y+2*g)+_):y<=T?(p=0,y=Math.min(Math.max(-f,-g),f),M=y*(y+2*g)+_):(p=Math.max(0,-(h*f+d)),y=p>0?f:Math.min(Math.max(-f,-g),f),M=-p*p+y*(y+2*g)+_);else y=h>0?-f:f,p=Math.max(0,-(h*y+d)),M=-p*p+y*(y+2*g)+_;return r&&r.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(rd).addScaledVector(Hu,y),M}intersectSphere(e,a){ma.subVectors(e.center,this.origin);const r=ma.dot(this.direction),u=ma.dot(ma)-r*r,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=r-h,g=r+h;return g<0?null:d<0?this.at(g,a):this.at(d,a)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/a;return r>=0?r:null}intersectPlane(e,a){const r=this.distanceToPlane(e);return r===null?null:this.at(r,a)}intersectsPlane(e){const a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let r,u,f,h,d,g;const _=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,y=this.origin;return _>=0?(r=(e.min.x-y.x)*_,u=(e.max.x-y.x)*_):(r=(e.max.x-y.x)*_,u=(e.min.x-y.x)*_),v>=0?(f=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),r>h||f>u||((f>r||isNaN(r))&&(r=f),(h<u||isNaN(u))&&(u=h),p>=0?(d=(e.min.z-y.z)*p,g=(e.max.z-y.z)*p):(d=(e.max.z-y.z)*p,g=(e.min.z-y.z)*p),r>g||d>u)||((d>r||r!==r)&&(r=d),(g<u||u!==u)&&(u=g),u<0)?null:this.at(r>=0?r:u,a)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,a,r,u,f){od.subVectors(a,e),Gu.subVectors(r,e),ld.crossVectors(od,Gu);let h=this.direction.dot(ld),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;es.subVectors(this.origin,e);const g=d*this.direction.dot(Gu.crossVectors(es,Gu));if(g<0)return null;const _=d*this.direction.dot(od.cross(es));if(_<0||g+_>h)return null;const v=-d*es.dot(ld);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,a,r,u,f,h,d,g,_,v,p,y,M,T,C,S){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,r,u,f,h,d,g,_,v,p,y,M,T,C,S)}set(e,a,r,u,f,h,d,g,_,v,p,y,M,T,C,S){const x=this.elements;return x[0]=e,x[4]=a,x[8]=r,x[12]=u,x[1]=f,x[5]=h,x[9]=d,x[13]=g,x[2]=_,x[6]=v,x[10]=p,x[14]=y,x[3]=M,x[7]=T,x[11]=C,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const a=this.elements,r=e.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],a[9]=r[9],a[10]=r[10],a[11]=r[11],a[12]=r[12],a[13]=r[13],a[14]=r[14],a[15]=r[15],this}copyPosition(e){const a=this.elements,r=e.elements;return a[12]=r[12],a[13]=r[13],a[14]=r[14],this}setFromMatrix3(e){const a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,r){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,a,r){return this.set(e.x,a.x,r.x,0,e.y,a.y,r.y,0,e.z,a.z,r.z,0,0,0,0,1),this}extractRotation(e){const a=this.elements,r=e.elements,u=1/Pr.setFromMatrixColumn(e,0).length(),f=1/Pr.setFromMatrixColumn(e,1).length(),h=1/Pr.setFromMatrixColumn(e,2).length();return a[0]=r[0]*u,a[1]=r[1]*u,a[2]=r[2]*u,a[3]=0,a[4]=r[4]*f,a[5]=r[5]*f,a[6]=r[6]*f,a[7]=0,a[8]=r[8]*h,a[9]=r[9]*h,a[10]=r[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){const a=this.elements,r=e.x,u=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),g=Math.cos(u),_=Math.sin(u),v=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const y=h*v,M=h*p,T=d*v,C=d*p;a[0]=g*v,a[4]=-g*p,a[8]=_,a[1]=M+T*_,a[5]=y-C*_,a[9]=-d*g,a[2]=C-y*_,a[6]=T+M*_,a[10]=h*g}else if(e.order==="YXZ"){const y=g*v,M=g*p,T=_*v,C=_*p;a[0]=y+C*d,a[4]=T*d-M,a[8]=h*_,a[1]=h*p,a[5]=h*v,a[9]=-d,a[2]=M*d-T,a[6]=C+y*d,a[10]=h*g}else if(e.order==="ZXY"){const y=g*v,M=g*p,T=_*v,C=_*p;a[0]=y-C*d,a[4]=-h*p,a[8]=T+M*d,a[1]=M+T*d,a[5]=h*v,a[9]=C-y*d,a[2]=-h*_,a[6]=d,a[10]=h*g}else if(e.order==="ZYX"){const y=h*v,M=h*p,T=d*v,C=d*p;a[0]=g*v,a[4]=T*_-M,a[8]=y*_+C,a[1]=g*p,a[5]=C*_+y,a[9]=M*_-T,a[2]=-_,a[6]=d*g,a[10]=h*g}else if(e.order==="YZX"){const y=h*g,M=h*_,T=d*g,C=d*_;a[0]=g*v,a[4]=C-y*p,a[8]=T*p+M,a[1]=p,a[5]=h*v,a[9]=-d*v,a[2]=-_*v,a[6]=M*p+T,a[10]=y-C*p}else if(e.order==="XZY"){const y=h*g,M=h*_,T=d*g,C=d*_;a[0]=g*v,a[4]=-p,a[8]=_*v,a[1]=y*p+C,a[5]=h*v,a[9]=M*p-T,a[2]=T*p-M,a[6]=d*v,a[10]=C*p+y}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kE,e,qE)}lookAt(e,a,r){const u=this.elements;return si.subVectors(e,a),si.lengthSq()===0&&(si.z=1),si.normalize(),ns.crossVectors(r,si),ns.lengthSq()===0&&(Math.abs(r.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ns.crossVectors(r,si)),ns.normalize(),Vu.crossVectors(si,ns),u[0]=ns.x,u[4]=Vu.x,u[8]=si.x,u[1]=ns.y,u[5]=Vu.y,u[9]=si.y,u[2]=ns.z,u[6]=Vu.z,u[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const r=e.elements,u=a.elements,f=this.elements,h=r[0],d=r[4],g=r[8],_=r[12],v=r[1],p=r[5],y=r[9],M=r[13],T=r[2],C=r[6],S=r[10],x=r[14],L=r[3],U=r[7],b=r[11],V=r[15],P=u[0],z=u[4],B=u[8],N=u[12],R=u[1],F=u[5],lt=u[9],st=u[13],vt=u[2],dt=u[6],k=u[10],at=u[14],q=u[3],yt=u[7],pt=u[11],Bt=u[15];return f[0]=h*P+d*R+g*vt+_*q,f[4]=h*z+d*F+g*dt+_*yt,f[8]=h*B+d*lt+g*k+_*pt,f[12]=h*N+d*st+g*at+_*Bt,f[1]=v*P+p*R+y*vt+M*q,f[5]=v*z+p*F+y*dt+M*yt,f[9]=v*B+p*lt+y*k+M*pt,f[13]=v*N+p*st+y*at+M*Bt,f[2]=T*P+C*R+S*vt+x*q,f[6]=T*z+C*F+S*dt+x*yt,f[10]=T*B+C*lt+S*k+x*pt,f[14]=T*N+C*st+S*at+x*Bt,f[3]=L*P+U*R+b*vt+V*q,f[7]=L*z+U*F+b*dt+V*yt,f[11]=L*B+U*lt+b*k+V*pt,f[15]=L*N+U*st+b*at+V*Bt,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){const e=this.elements,a=e[0],r=e[4],u=e[8],f=e[12],h=e[1],d=e[5],g=e[9],_=e[13],v=e[2],p=e[6],y=e[10],M=e[14],T=e[3],C=e[7],S=e[11],x=e[15];return T*(+f*g*p-u*_*p-f*d*y+r*_*y+u*d*M-r*g*M)+C*(+a*g*M-a*_*y+f*h*y-u*h*M+u*_*v-f*g*v)+S*(+a*_*p-a*d*M-f*h*p+r*h*M+f*d*v-r*_*v)+x*(-u*d*v-a*g*p+a*d*y+u*h*p-r*h*y+r*g*v)}transpose(){const e=this.elements;let a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=a,u[14]=r),this}invert(){const e=this.elements,a=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],_=e[7],v=e[8],p=e[9],y=e[10],M=e[11],T=e[12],C=e[13],S=e[14],x=e[15],L=p*S*_-C*y*_+C*g*M-d*S*M-p*g*x+d*y*x,U=T*y*_-v*S*_-T*g*M+h*S*M+v*g*x-h*y*x,b=v*C*_-T*p*_+T*d*M-h*C*M-v*d*x+h*p*x,V=T*p*g-v*C*g-T*d*y+h*C*y+v*d*S-h*p*S,P=a*L+r*U+u*b+f*V;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/P;return e[0]=L*z,e[1]=(C*y*f-p*S*f-C*u*M+r*S*M+p*u*x-r*y*x)*z,e[2]=(d*S*f-C*g*f+C*u*_-r*S*_-d*u*x+r*g*x)*z,e[3]=(p*g*f-d*y*f-p*u*_+r*y*_+d*u*M-r*g*M)*z,e[4]=U*z,e[5]=(v*S*f-T*y*f+T*u*M-a*S*M-v*u*x+a*y*x)*z,e[6]=(T*g*f-h*S*f-T*u*_+a*S*_+h*u*x-a*g*x)*z,e[7]=(h*y*f-v*g*f+v*u*_-a*y*_-h*u*M+a*g*M)*z,e[8]=b*z,e[9]=(T*p*f-v*C*f-T*r*M+a*C*M+v*r*x-a*p*x)*z,e[10]=(h*C*f-T*d*f+T*r*_-a*C*_-h*r*x+a*d*x)*z,e[11]=(v*d*f-h*p*f-v*r*_+a*p*_+h*r*M-a*d*M)*z,e[12]=V*z,e[13]=(v*C*u-T*p*u+T*r*y-a*C*y-v*r*S+a*p*S)*z,e[14]=(T*d*u-h*C*u-T*r*g+a*C*g+h*r*S-a*d*S)*z,e[15]=(h*p*u-v*d*u+v*r*g-a*p*g-h*r*y+a*d*y)*z,this}scale(e){const a=this.elements,r=e.x,u=e.y,f=e.z;return a[0]*=r,a[4]*=u,a[8]*=f,a[1]*=r,a[5]*=u,a[9]*=f,a[2]*=r,a[6]*=u,a[10]*=f,a[3]*=r,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,r,u))}makeTranslation(e,a,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,r,0,0,0,1),this}makeRotationX(e){const a=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,a,-r,0,0,r,a,0,0,0,0,1),this}makeRotationY(e){const a=Math.cos(e),r=Math.sin(e);return this.set(a,0,r,0,0,1,0,0,-r,0,a,0,0,0,0,1),this}makeRotationZ(e){const a=Math.cos(e),r=Math.sin(e);return this.set(a,-r,0,0,r,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){const r=Math.cos(a),u=Math.sin(a),f=1-r,h=e.x,d=e.y,g=e.z,_=f*h,v=f*d;return this.set(_*h+r,_*d-u*g,_*g+u*d,0,_*d+u*g,v*d+r,v*g-u*h,0,_*g-u*d,v*g+u*h,f*g*g+r,0,0,0,0,1),this}makeScale(e,a,r){return this.set(e,0,0,0,0,a,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,a,r,u,f,h){return this.set(1,r,f,0,e,1,h,0,a,u,1,0,0,0,0,1),this}compose(e,a,r){const u=this.elements,f=a._x,h=a._y,d=a._z,g=a._w,_=f+f,v=h+h,p=d+d,y=f*_,M=f*v,T=f*p,C=h*v,S=h*p,x=d*p,L=g*_,U=g*v,b=g*p,V=r.x,P=r.y,z=r.z;return u[0]=(1-(C+x))*V,u[1]=(M+b)*V,u[2]=(T-U)*V,u[3]=0,u[4]=(M-b)*P,u[5]=(1-(y+x))*P,u[6]=(S+L)*P,u[7]=0,u[8]=(T+U)*z,u[9]=(S-L)*z,u[10]=(1-(y+C))*z,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,a,r){const u=this.elements;let f=Pr.set(u[0],u[1],u[2]).length();const h=Pr.set(u[4],u[5],u[6]).length(),d=Pr.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Di.copy(this);const _=1/f,v=1/h,p=1/d;return Di.elements[0]*=_,Di.elements[1]*=_,Di.elements[2]*=_,Di.elements[4]*=v,Di.elements[5]*=v,Di.elements[6]*=v,Di.elements[8]*=p,Di.elements[9]*=p,Di.elements[10]*=p,a.setFromRotationMatrix(Di),r.x=f,r.y=h,r.z=d,this}makePerspective(e,a,r,u,f,h,d=Ma){const g=this.elements,_=2*f/(a-e),v=2*f/(r-u),p=(a+e)/(a-e),y=(r+u)/(r-u);let M,T;if(d===Ma)M=-(h+f)/(h-f),T=-2*h*f/(h-f);else if(d===fc)M=-h/(h-f),T=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return g[0]=_,g[4]=0,g[8]=p,g[12]=0,g[1]=0,g[5]=v,g[9]=y,g[13]=0,g[2]=0,g[6]=0,g[10]=M,g[14]=T,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(e,a,r,u,f,h,d=Ma){const g=this.elements,_=1/(a-e),v=1/(r-u),p=1/(h-f),y=(a+e)*_,M=(r+u)*v;let T,C;if(d===Ma)T=(h+f)*p,C=-2*p;else if(d===fc)T=f*p,C=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return g[0]=2*_,g[4]=0,g[8]=0,g[12]=-y,g[1]=0,g[5]=2*v,g[9]=0,g[13]=-M,g[2]=0,g[6]=0,g[10]=C,g[14]=-T,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(e){const a=this.elements,r=e.elements;for(let u=0;u<16;u++)if(a[u]!==r[u])return!1;return!0}fromArray(e,a=0){for(let r=0;r<16;r++)this.elements[r]=e[r+a];return this}toArray(e=[],a=0){const r=this.elements;return e[a]=r[0],e[a+1]=r[1],e[a+2]=r[2],e[a+3]=r[3],e[a+4]=r[4],e[a+5]=r[5],e[a+6]=r[6],e[a+7]=r[7],e[a+8]=r[8],e[a+9]=r[9],e[a+10]=r[10],e[a+11]=r[11],e[a+12]=r[12],e[a+13]=r[13],e[a+14]=r[14],e[a+15]=r[15],e}}const Pr=new tt,Di=new Ze,kE=new tt(0,0,0),qE=new tt(1,1,1),ns=new tt,Vu=new tt,si=new tt,uv=new Ze,cv=new cl;class Ki{constructor(e=0,a=0,r=0,u=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,r,u=this._order){return this._x=e,this._y=a,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,r=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],g=u[1],_=u[5],v=u[9],p=u[2],y=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(y,_),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(g,_)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Fn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(Fn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,r){return uv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uv,a,r)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return cv.setFromEuler(this),this.setFromQuaternion(cv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class Sx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let YE=0;const fv=new tt,Ir=new cl,ga=new Ze,Xu=new tt,nl=new tt,jE=new tt,WE=new cl,hv=new tt(1,0,0),dv=new tt(0,1,0),pv=new tt(0,0,1),mv={type:"added"},ZE={type:"removed"},Br={type:"childadded",child:null},ud={type:"childremoved",child:null};class Tn extends no{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=ul(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tn.DEFAULT_UP.clone();const e=new tt,a=new Ki,r=new cl,u=new tt(1,1,1);function f(){r.setFromEuler(a,!1)}function h(){a.setFromQuaternion(r,void 0,!1)}a._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new Ze},normalMatrix:{value:new ce}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Ir.setFromAxisAngle(e,a),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,a){return Ir.setFromAxisAngle(e,a),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(hv,e)}rotateY(e){return this.rotateOnAxis(dv,e)}rotateZ(e){return this.rotateOnAxis(pv,e)}translateOnAxis(e,a){return fv.copy(e).applyQuaternion(this.quaternion),this.position.add(fv.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(hv,e)}translateY(e){return this.translateOnAxis(dv,e)}translateZ(e){return this.translateOnAxis(pv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ga.copy(this.matrixWorld).invert())}lookAt(e,a,r){e.isVector3?Xu.copy(e):Xu.set(e,a,r);const u=this.parent;this.updateWorldMatrix(!0,!1),nl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ga.lookAt(nl,Xu,this.up):ga.lookAt(Xu,nl,this.up),this.quaternion.setFromRotationMatrix(ga),u&&(ga.extractRotation(u.matrixWorld),Ir.setFromRotationMatrix(ga),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mv),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(ZE),ud.child=e,this.dispatchEvent(ud),ud.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mv),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let r=0,u=this.children.length;r<u;r++){const h=this.children[r].getObjectByProperty(e,a);if(h!==void 0)return h}}getObjectsByProperty(e,a,r=[]){this[e]===a&&r.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,a,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nl,e,jE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nl,WE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);const a=this.children;for(let r=0,u=a.length;r<u;r++)a[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const a=this.children;for(let r=0,u=a.length;r<u;r++)a[r].traverseVisible(e)}traverseAncestors(e){const a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const a=this.children;for(let r=0,u=a.length;r<u;r++)a[r].updateMatrixWorld(e)}updateWorldMatrix(e,a){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const a=e===void 0||typeof e=="string",r={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let _=0,v=g.length;_<v;_++){const p=g[_];f(e.shapes,p)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,_=this.material.length;g<_;g++)d.push(f(e.materials,this.material[g]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];u.animations.push(f(e.animations,g))}}if(a){const d=h(e.geometries),g=h(e.materials),_=h(e.textures),v=h(e.images),p=h(e.shapes),y=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),g.length>0&&(r.materials=g),_.length>0&&(r.textures=_),v.length>0&&(r.images=v),p.length>0&&(r.shapes=p),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=u,r;function h(d){const g=[];for(const _ in d){const v=d[_];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}}Tn.DEFAULT_UP=new tt(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new tt,_a=new tt,cd=new tt,va=new tt,Fr=new tt,Hr=new tt,gv=new tt,fd=new tt,hd=new tt,dd=new tt,pd=new Je,md=new Je,gd=new Je;class Ui{constructor(e=new tt,a=new tt,r=new tt){this.a=e,this.b=a,this.c=r}static getNormal(e,a,r,u){u.subVectors(r,a),Ni.subVectors(e,a),u.cross(Ni);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,a,r,u,f){Ni.subVectors(u,a),_a.subVectors(r,a),cd.subVectors(e,a);const h=Ni.dot(Ni),d=Ni.dot(_a),g=Ni.dot(cd),_=_a.dot(_a),v=_a.dot(cd),p=h*_-d*d;if(p===0)return f.set(0,0,0),null;const y=1/p,M=(_*g-d*v)*y,T=(h*v-d*g)*y;return f.set(1-M-T,T,M)}static containsPoint(e,a,r,u){return this.getBarycoord(e,a,r,u,va)===null?!1:va.x>=0&&va.y>=0&&va.x+va.y<=1}static getInterpolation(e,a,r,u,f,h,d,g){return this.getBarycoord(e,a,r,u,va)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,va.x),g.addScaledVector(h,va.y),g.addScaledVector(d,va.z),g)}static getInterpolatedAttribute(e,a,r,u,f,h){return pd.setScalar(0),md.setScalar(0),gd.setScalar(0),pd.fromBufferAttribute(e,a),md.fromBufferAttribute(e,r),gd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(pd,f.x),h.addScaledVector(md,f.y),h.addScaledVector(gd,f.z),h}static isFrontFacing(e,a,r,u){return Ni.subVectors(r,a),_a.subVectors(e,a),Ni.cross(_a).dot(u)<0}set(e,a,r){return this.a.copy(e),this.b.copy(a),this.c.copy(r),this}setFromPointsAndIndices(e,a,r,u){return this.a.copy(e[a]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,a,r,u){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),_a.subVectors(this.a,this.b),Ni.cross(_a).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return Ui.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,r,u,f){return Ui.getInterpolation(e,this.a,this.b,this.c,a,r,u,f)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){const r=this.a,u=this.b,f=this.c;let h,d;Fr.subVectors(u,r),Hr.subVectors(f,r),fd.subVectors(e,r);const g=Fr.dot(fd),_=Hr.dot(fd);if(g<=0&&_<=0)return a.copy(r);hd.subVectors(e,u);const v=Fr.dot(hd),p=Hr.dot(hd);if(v>=0&&p<=v)return a.copy(u);const y=g*p-v*_;if(y<=0&&g>=0&&v<=0)return h=g/(g-v),a.copy(r).addScaledVector(Fr,h);dd.subVectors(e,f);const M=Fr.dot(dd),T=Hr.dot(dd);if(T>=0&&M<=T)return a.copy(f);const C=M*_-g*T;if(C<=0&&_>=0&&T<=0)return d=_/(_-T),a.copy(r).addScaledVector(Hr,d);const S=v*T-M*p;if(S<=0&&p-v>=0&&M-T>=0)return gv.subVectors(f,u),d=(p-v)/(p-v+(M-T)),a.copy(u).addScaledVector(gv,d);const x=1/(S+C+y);return h=C*x,d=y*x,a.copy(r).addScaledVector(Fr,h).addScaledVector(Hr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},ku={h:0,s:0,l:0};function _d(o,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(e-o)*6*a:a<1/2?e:a<2/3?o+(e-o)*6*(2/3-a):o}class Me{constructor(e,a,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,r)}set(e,a,r){if(a===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,a,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=yi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ce.toWorkingColorSpace(this,a),this}setRGB(e,a,r,u=Ce.workingColorSpace){return this.r=e,this.g=a,this.b=r,Ce.toWorkingColorSpace(this,u),this}setHSL(e,a,r,u=Ce.workingColorSpace){if(e=LE(e,1),a=Fn(a,0,1),r=Fn(r,0,1),a===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+a):r+a-r*a,h=2*r-f;this.r=_d(h,f,e+1/3),this.g=_d(h,f,e),this.b=_d(h,f,e-1/3)}return Ce.toWorkingColorSpace(this,u),this}setStyle(e,a=yi){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=yi){const r=Mx[e.toLowerCase()];return r!==void 0?this.setHex(r,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yi){return Ce.fromWorkingColorSpace(Dn.copy(this),e),Math.round(Fn(Dn.r*255,0,255))*65536+Math.round(Fn(Dn.g*255,0,255))*256+Math.round(Fn(Dn.b*255,0,255))}getHexString(e=yi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Dn.copy(this),a);const r=Dn.r,u=Dn.g,f=Dn.b,h=Math.max(r,u,f),d=Math.min(r,u,f);let g,_;const v=(d+h)/2;if(d===h)g=0,_=0;else{const p=h-d;switch(_=v<=.5?p/(h+d):p/(2-h-d),h){case r:g=(u-f)/p+(u<f?6:0);break;case u:g=(f-r)/p+2;break;case f:g=(r-u)/p+4;break}g/=6}return e.h=g,e.s=_,e.l=v,e}getRGB(e,a=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Dn.copy(this),a),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=yi){Ce.fromWorkingColorSpace(Dn.copy(this),e);const a=Dn.r,r=Dn.g,u=Dn.b;return e!==yi?`color(${e} ${a.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,a,r){return this.getHSL(is),this.setHSL(is.h+e,is.s+a,is.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,r){return this.r=e.r+(a.r-e.r)*r,this.g=e.g+(a.g-e.g)*r,this.b=e.b+(a.b-e.b)*r,this}lerpHSL(e,a){this.getHSL(is),e.getHSL(ku);const r=td(is.h,ku.h,a),u=td(is.s,ku.s,a),f=td(is.l,ku.l,a);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const a=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*a+f[3]*r+f[6]*u,this.g=f[1]*a+f[4]*r+f[7]*u,this.b=f[2]*a+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new Me;Me.NAMES=Mx;let KE=0;class io extends no{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=ul(),this.name="",this.blending=Yr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dd,this.blendDst=Nd,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const a in e){const r=e[a];if(r===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[a]=r}}toJSON(e){const a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(r.blending=this.blending),this.side!==ls&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Dd&&(r.blendSrc=this.blendSrc),this.blendDst!==Nd&&(r.blendDst=this.blendDst),this.blendEquation!==Hs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const h=[];for(const d in f){const g=f[d];delete g.metadata,h.push(g)}return h}if(a){const f=u(e.textures),h=u(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const a=e.clippingPlanes;let r=null;if(a!==null){const u=a.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=a[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dc extends io{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=ix,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sn=new tt,qu=new Ae;class zi{constructor(e,a,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=r,this.usage=tv,this.updateRanges=[],this.gpuType=Sa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,r){e*=this.itemSize,r*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=a.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,r=this.count;a<r;a++)qu.fromBufferAttribute(this,a),qu.applyMatrix3(e),this.setXY(a,qu.x,qu.y);else if(this.itemSize===3)for(let a=0,r=this.count;a<r;a++)sn.fromBufferAttribute(this,a),sn.applyMatrix3(e),this.setXYZ(a,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let a=0,r=this.count;a<r;a++)sn.fromBufferAttribute(this,a),sn.applyMatrix4(e),this.setXYZ(a,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let a=0,r=this.count;a<r;a++)sn.fromBufferAttribute(this,a),sn.applyNormalMatrix(e),this.setXYZ(a,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let a=0,r=this.count;a<r;a++)sn.fromBufferAttribute(this,a),sn.transformDirection(e),this.setXYZ(a,sn.x,sn.y,sn.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let r=this.array[e*this.itemSize+a];return this.normalized&&(r=$o(r,this.array)),r}setComponent(e,a,r){return this.normalized&&(r=Yn(r,this.array)),this.array[e*this.itemSize+a]=r,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=$o(a,this.array)),a}setX(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=$o(a,this.array)),a}setY(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=$o(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=$o(a,this.array)),a}setW(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,r){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),r=Yn(r,this.array)),this.array[e+0]=a,this.array[e+1]=r,this}setXYZ(e,a,r,u){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),r=Yn(r,this.array),u=Yn(u,this.array)),this.array[e+0]=a,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,a,r,u,f){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),r=Yn(r,this.array),u=Yn(u,this.array),f=Yn(f,this.array)),this.array[e+0]=a,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tv&&(e.usage=this.usage),e}}class Ex extends zi{constructor(e,a,r){super(new Uint16Array(e),a,r)}}class Tx extends zi{constructor(e,a,r){super(new Uint32Array(e),a,r)}}class Nn extends zi{constructor(e,a,r){super(new Float32Array(e),a,r)}}let QE=0;const xi=new Ze,vd=new Tn,Gr=new tt,ri=new fl,il=new fl,_n=new tt;class Mi extends no{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=ul(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_x(e)?Tx:Ex)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,r=0){this.groups.push({start:e,count:a,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new ce().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,a,r){return xi.makeTranslation(e,a,r),this.applyMatrix4(xi),this}scale(e,a,r){return xi.makeScale(e,a,r),this.applyMatrix4(xi),this}lookAt(e){return vd.lookAt(e),vd.updateMatrix(),this.applyMatrix4(vd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const a=this.getAttribute("position");if(a===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Nn(r,3))}else{for(let r=0,u=a.count;r<u;r++){const f=e[r];a.setXYZ(r,f.x,f.y,f.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fl);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let r=0,u=a.length;r<u;r++){const f=a[r];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _c);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(e){const r=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];il.setFromBufferAttribute(d),this.morphTargetsRelative?(_n.addVectors(ri.min,il.min),ri.expandByPoint(_n),_n.addVectors(ri.max,il.max),ri.expandByPoint(_n)):(ri.expandByPoint(il.min),ri.expandByPoint(il.max))}ri.getCenter(r);let u=0;for(let f=0,h=e.count;f<h;f++)_n.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(_n));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],g=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)_n.fromBufferAttribute(d,_),g&&(Gr.fromBufferAttribute(e,_),_n.add(Gr)),u=Math.max(u,r.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let B=0;B<r.count;B++)d[B]=new tt,g[B]=new tt;const _=new tt,v=new tt,p=new tt,y=new Ae,M=new Ae,T=new Ae,C=new tt,S=new tt;function x(B,N,R){_.fromBufferAttribute(r,B),v.fromBufferAttribute(r,N),p.fromBufferAttribute(r,R),y.fromBufferAttribute(f,B),M.fromBufferAttribute(f,N),T.fromBufferAttribute(f,R),v.sub(_),p.sub(_),M.sub(y),T.sub(y);const F=1/(M.x*T.y-T.x*M.y);isFinite(F)&&(C.copy(v).multiplyScalar(T.y).addScaledVector(p,-M.y).multiplyScalar(F),S.copy(p).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(F),d[B].add(C),d[N].add(C),d[R].add(C),g[B].add(S),g[N].add(S),g[R].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let B=0,N=L.length;B<N;++B){const R=L[B],F=R.start,lt=R.count;for(let st=F,vt=F+lt;st<vt;st+=3)x(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const U=new tt,b=new tt,V=new tt,P=new tt;function z(B){V.fromBufferAttribute(u,B),P.copy(V);const N=d[B];U.copy(N),U.sub(V.multiplyScalar(V.dot(N))).normalize(),b.crossVectors(P,N);const F=b.dot(g[B])<0?-1:1;h.setXYZW(B,U.x,U.y,U.z,F)}for(let B=0,N=L.length;B<N;++B){const R=L[B],F=R.start,lt=R.count;for(let st=F,vt=F+lt;st<vt;st+=3)z(e.getX(st+0)),z(e.getX(st+1)),z(e.getX(st+2))}}computeVertexNormals(){const e=this.index,a=this.getAttribute("position");if(a!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new zi(new Float32Array(a.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const u=new tt,f=new tt,h=new tt,d=new tt,g=new tt,_=new tt,v=new tt,p=new tt;if(e)for(let y=0,M=e.count;y<M;y+=3){const T=e.getX(y+0),C=e.getX(y+1),S=e.getX(y+2);u.fromBufferAttribute(a,T),f.fromBufferAttribute(a,C),h.fromBufferAttribute(a,S),v.subVectors(h,f),p.subVectors(u,f),v.cross(p),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,S),d.add(v),g.add(v),_.add(v),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(C,g.x,g.y,g.z),r.setXYZ(S,_.x,_.y,_.z)}else for(let y=0,M=a.count;y<M;y+=3)u.fromBufferAttribute(a,y+0),f.fromBufferAttribute(a,y+1),h.fromBufferAttribute(a,y+2),v.subVectors(h,f),p.subVectors(u,f),v.cross(p),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let a=0,r=e.count;a<r;a++)_n.fromBufferAttribute(e,a),_n.normalize(),e.setXYZ(a,_n.x,_n.y,_n.z)}toNonIndexed(){function e(d,g){const _=d.array,v=d.itemSize,p=d.normalized,y=new _.constructor(g.length*v);let M=0,T=0;for(let C=0,S=g.length;C<S;C++){d.isInterleavedBufferAttribute?M=g[C]*d.data.stride+d.offset:M=g[C]*v;for(let x=0;x<v;x++)y[T++]=_[M++]}return new zi(y,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Mi,r=this.index.array,u=this.attributes;for(const d in u){const g=u[d],_=e(g,r);a.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const g=[],_=f[d];for(let v=0,p=_.length;v<p;v++){const y=_[v],M=e(y,r);g.push(M)}a.morphAttributes[d]=g}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const _=h[d];a.addGroup(_.start,_.count,_.materialIndex)}return a}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const _ in g)g[_]!==void 0&&(e[_]=g[_]);return e}e.data={attributes:{}};const a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const r=this.attributes;for(const g in r){const _=r[g];e.data.attributes[g]=_.toJSON(e.data)}const u={};let f=!1;for(const g in this.morphAttributes){const _=this.morphAttributes[g],v=[];for(let p=0,y=_.length;p<y;p++){const M=_[p];v.push(M.toJSON(e.data))}v.length>0&&(u[g]=v,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(a));const u=e.attributes;for(const _ in u){const v=u[_];this.setAttribute(_,v.clone(a))}const f=e.morphAttributes;for(const _ in f){const v=[],p=f[_];for(let y=0,M=p.length;y<M;y++)v.push(p[y].clone(a));this.morphAttributes[_]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let _=0,v=h.length;_<v;_++){const p=h[_];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _v=new Ze,Os=new yx,Yu=new _c,vv=new tt,ju=new tt,Wu=new tt,Zu=new tt,xd=new tt,Ku=new tt,xv=new tt,Qu=new tt;class oi extends Tn{constructor(e=new Mi,a=new dc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,r=Object.keys(a);if(r.length>0){const u=a[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,a){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;a.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){Ku.set(0,0,0);for(let g=0,_=f.length;g<_;g++){const v=d[g],p=f[g];v!==0&&(xd.fromBufferAttribute(p,e),h?Ku.addScaledVector(xd,v):Ku.addScaledVector(xd.sub(a),v))}a.add(Ku)}return a}raycast(e,a){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Yu.copy(r.boundingSphere),Yu.applyMatrix4(f),Os.copy(e.ray).recast(e.near),!(Yu.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Yu,vv)===null||Os.origin.distanceToSquared(vv)>(e.far-e.near)**2))&&(_v.copy(f).invert(),Os.copy(e.ray).applyMatrix4(_v),!(r.boundingBox!==null&&Os.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,a,Os)))}_computeIntersections(e,a,r){let u;const f=this.geometry,h=this.material,d=f.index,g=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,y=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,C=y.length;T<C;T++){const S=y[T],x=h[S.materialIndex],L=Math.max(S.start,M.start),U=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let b=L,V=U;b<V;b+=3){const P=d.getX(b),z=d.getX(b+1),B=d.getX(b+2);u=Ju(this,x,e,r,_,v,p,P,z,B),u&&(u.faceIndex=Math.floor(b/3),u.face.materialIndex=S.materialIndex,a.push(u))}}else{const T=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let S=T,x=C;S<x;S+=3){const L=d.getX(S),U=d.getX(S+1),b=d.getX(S+2);u=Ju(this,h,e,r,_,v,p,L,U,b),u&&(u.faceIndex=Math.floor(S/3),a.push(u))}}else if(g!==void 0)if(Array.isArray(h))for(let T=0,C=y.length;T<C;T++){const S=y[T],x=h[S.materialIndex],L=Math.max(S.start,M.start),U=Math.min(g.count,Math.min(S.start+S.count,M.start+M.count));for(let b=L,V=U;b<V;b+=3){const P=b,z=b+1,B=b+2;u=Ju(this,x,e,r,_,v,p,P,z,B),u&&(u.faceIndex=Math.floor(b/3),u.face.materialIndex=S.materialIndex,a.push(u))}}else{const T=Math.max(0,M.start),C=Math.min(g.count,M.start+M.count);for(let S=T,x=C;S<x;S+=3){const L=S,U=S+1,b=S+2;u=Ju(this,h,e,r,_,v,p,L,U,b),u&&(u.faceIndex=Math.floor(S/3),a.push(u))}}}}function JE(o,e,a,r,u,f,h,d){let g;if(e.side===jn?g=r.intersectTriangle(h,f,u,!0,d):g=r.intersectTriangle(u,f,h,e.side===ls,d),g===null)return null;Qu.copy(d),Qu.applyMatrix4(o.matrixWorld);const _=a.ray.origin.distanceTo(Qu);return _<a.near||_>a.far?null:{distance:_,point:Qu.clone(),object:o}}function Ju(o,e,a,r,u,f,h,d,g,_){o.getVertexPosition(d,ju),o.getVertexPosition(g,Wu),o.getVertexPosition(_,Zu);const v=JE(o,e,a,r,ju,Wu,Zu,xv);if(v){const p=new tt;Ui.getBarycoord(xv,ju,Wu,Zu,p),u&&(v.uv=Ui.getInterpolatedAttribute(u,d,g,_,p,new Ae)),f&&(v.uv1=Ui.getInterpolatedAttribute(f,d,g,_,p,new Ae)),h&&(v.normal=Ui.getInterpolatedAttribute(h,d,g,_,p,new tt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:g,c:_,normal:new tt,materialIndex:0};Ui.getNormal(ju,Wu,Zu,y.normal),v.face=y,v.barycoord=p}return v}class hl extends Mi{constructor(e=1,a=1,r=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:r,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const g=[],_=[],v=[],p=[];let y=0,M=0;T("z","y","x",-1,-1,r,a,e,h,f,0),T("z","y","x",1,-1,r,a,-e,h,f,1),T("x","z","y",1,1,e,r,a,u,h,2),T("x","z","y",1,-1,e,r,-a,u,h,3),T("x","y","z",1,-1,e,a,r,u,f,4),T("x","y","z",-1,-1,e,a,-r,u,f,5),this.setIndex(g),this.setAttribute("position",new Nn(_,3)),this.setAttribute("normal",new Nn(v,3)),this.setAttribute("uv",new Nn(p,2));function T(C,S,x,L,U,b,V,P,z,B,N){const R=b/z,F=V/B,lt=b/2,st=V/2,vt=P/2,dt=z+1,k=B+1;let at=0,q=0;const yt=new tt;for(let pt=0;pt<k;pt++){const Bt=pt*F-st;for(let $t=0;$t<dt;$t++){const fe=$t*R-lt;yt[C]=fe*L,yt[S]=Bt*U,yt[x]=vt,_.push(yt.x,yt.y,yt.z),yt[C]=0,yt[S]=0,yt[x]=P>0?1:-1,v.push(yt.x,yt.y,yt.z),p.push($t/z),p.push(1-pt/B),at+=1}}for(let pt=0;pt<B;pt++)for(let Bt=0;Bt<z;Bt++){const $t=y+Bt+dt*pt,fe=y+Bt+dt*(pt+1),D=y+(Bt+1)+dt*(pt+1),W=y+(Bt+1)+dt*pt;g.push($t,fe,W),g.push(fe,D,W),q+=6}d.addGroup(M,q,N),M+=q,y+=at}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function to(o){const e={};for(const a in o){e[a]={};for(const r in o[a]){const u=o[a][r];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][r]=null):e[a][r]=u.clone():Array.isArray(u)?e[a][r]=u.slice():e[a][r]=u}}return e}function Bn(o){const e={};for(let a=0;a<o.length;a++){const r=to(o[a]);for(const u in r)e[u]=r[u]}return e}function $E(o){const e=[];for(let a=0;a<o.length;a++)e.push(o[a].clone());return e}function bx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ce.workingColorSpace}const tT={clone:to,merge:Bn};var eT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class us extends io{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eT,this.fragmentShader=nT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=to(e.uniforms),this.uniformsGroups=$E(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(a.extensions=r),a}}class Ax extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ma}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const as=new tt,yv=new Ae,Sv=new Ae;class Si extends Ax{constructor(e=50,a=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const a=.5*this.getFilmHeight()/e;this.fov=mp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($h*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mp*2*Math.atan(Math.tan($h*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,r){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,a){return this.getViewBounds(e,yv,Sv),a.subVectors(Sv,yv)}setViewOffset(e,a,r,u,f,h){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let a=e*Math.tan($h*.5*this.fov)/this.zoom,r=2*a,u=this.aspect*r,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,_=h.fullHeight;f+=h.offsetX*u/g,a-=h.offsetY*r/_,u*=h.width/g,r*=h.height/_}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Vr=-90,Xr=1;class iT extends Tn{constructor(e,a,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Si(Vr,Xr,e,a);u.layers=this.layers,this.add(u);const f=new Si(Vr,Xr,e,a);f.layers=this.layers,this.add(f);const h=new Si(Vr,Xr,e,a);h.layers=this.layers,this.add(h);const d=new Si(Vr,Xr,e,a);d.layers=this.layers,this.add(d);const g=new Si(Vr,Xr,e,a);g.layers=this.layers,this.add(g);const _=new Si(Vr,Xr,e,a);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const e=this.coordinateSystem,a=this.children.concat(),[r,u,f,h,d,g]=a;for(const _ of a)this.remove(_);if(e===Ma)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===fc)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const _ of a)this.add(_),_.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,g,_,v]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,u),e.render(a,f),e.setRenderTarget(r,1,u),e.render(a,h),e.setRenderTarget(r,2,u),e.render(a,d),e.setRenderTarget(r,3,u),e.render(a,g),e.setRenderTarget(r,4,u),e.render(a,_),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,u),e.render(a,v),e.setRenderTarget(p,y,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Rx extends Wn{constructor(e,a,r,u,f,h,d,g,_,v){e=e!==void 0?e:[],a=a!==void 0?a:Kr,super(e,a,r,u,f,h,d,g,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class aT extends qs{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new Rx(u,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:Zi}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},u=new hl(5,5,5),f=new us({name:"CubemapFromEquirect",uniforms:to(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:jn,blending:rs});f.uniforms.tEquirect.value=a;const h=new oi(u,f),d=a.minFilter;return a.minFilter===Xs&&(a.minFilter=Zi),new iT(1,10,this).update(e,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,a,r,u){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(a,r,u);e.setRenderTarget(f)}}const yd=new tt,sT=new tt,rT=new ce;class Bs{constructor(e=new tt(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,r,u){return this.normal.set(e,a,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,r){const u=yd.subVectors(r,a).cross(sT.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){const r=e.delta(yd),u=this.normal.dot(r);if(u===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const a=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return a<0&&r>0||r<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){const r=a||rT.getNormalMatrix(e),u=this.coplanarPoint(yd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zs=new _c,$u=new tt;class Ap{constructor(e=new Bs,a=new Bs,r=new Bs,u=new Bs,f=new Bs,h=new Bs){this.planes=[e,a,r,u,f,h]}set(e,a,r,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(a),d[2].copy(r),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const a=this.planes;for(let r=0;r<6;r++)a[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,a=Ma){const r=this.planes,u=e.elements,f=u[0],h=u[1],d=u[2],g=u[3],_=u[4],v=u[5],p=u[6],y=u[7],M=u[8],T=u[9],C=u[10],S=u[11],x=u[12],L=u[13],U=u[14],b=u[15];if(r[0].setComponents(g-f,y-_,S-M,b-x).normalize(),r[1].setComponents(g+f,y+_,S+M,b+x).normalize(),r[2].setComponents(g+h,y+v,S+T,b+L).normalize(),r[3].setComponents(g-h,y-v,S-T,b-L).normalize(),r[4].setComponents(g-d,y-p,S-C,b-U).normalize(),a===Ma)r[5].setComponents(g+d,y+p,S+C,b+U).normalize();else if(a===fc)r[5].setComponents(d,p,C,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),zs.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){const a=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const a=this.planes;for(let r=0;r<6;r++){const u=a[r];if($u.x=u.normal.x>0?e.max.x:e.min.x,$u.y=u.normal.y>0?e.max.y:e.min.y,$u.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint($u)<0)return!1}return!0}containsPoint(e){const a=this.planes;for(let r=0;r<6;r++)if(a[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Cx(){let o=null,e=!1,a=null,r=null;function u(f,h){a(f,h),r=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&a!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function oT(o){const e=new WeakMap;function a(d,g){const _=d.array,v=d.usage,p=_.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:y,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:p}}function r(d,g,_){const v=g.array,p=g.updateRanges;if(o.bindBuffer(_,d),p.length===0)o.bufferSubData(_,0,v);else{p.sort((M,T)=>M.start-T.start);let y=0;for(let M=1;M<p.length;M++){const T=p[y],C=p[M];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++y,p[y]=C)}p.length=y+1;for(let M=0,T=p.length;M<T;M++){const C=p[M];o.bufferSubData(_,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=e.get(d);if(_===void 0)e.set(d,a(d,g));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(_.buffer,d,g),_.version=d.version}}return{get:u,remove:f,update:h}}class vc extends Mi{constructor(e=1,a=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:r,heightSegments:u};const f=e/2,h=a/2,d=Math.floor(r),g=Math.floor(u),_=d+1,v=g+1,p=e/d,y=a/g,M=[],T=[],C=[],S=[];for(let x=0;x<v;x++){const L=x*y-h;for(let U=0;U<_;U++){const b=U*p-f;T.push(b,-L,0),C.push(0,0,1),S.push(U/d),S.push(1-x/g)}}for(let x=0;x<g;x++)for(let L=0;L<d;L++){const U=L+_*x,b=L+_*(x+1),V=L+1+_*(x+1),P=L+1+_*x;M.push(U,b,P),M.push(b,V,P)}this.setIndex(M),this.setAttribute("position",new Nn(T,3)),this.setAttribute("normal",new Nn(C,3)),this.setAttribute("uv",new Nn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.width,e.height,e.widthSegments,e.heightSegments)}}var lT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,mT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_T=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ST=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,MT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,TT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,AT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,RT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,CT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,DT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,NT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,UT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,LT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,OT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,PT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,IT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BT="gl_FragColor = linearToOutputTexel( gl_FragColor );",FT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,HT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,GT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,VT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,XT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ZT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,KT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,JT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$T=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,t1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,e1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,r1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,o1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,A1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,I1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Y1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,eb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ob=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,db=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ab=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Db=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ub=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ob=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ib=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Fb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:lT,alphahash_pars_fragment:uT,alphamap_fragment:cT,alphamap_pars_fragment:fT,alphatest_fragment:hT,alphatest_pars_fragment:dT,aomap_fragment:pT,aomap_pars_fragment:mT,batching_pars_vertex:gT,batching_vertex:_T,begin_vertex:vT,beginnormal_vertex:xT,bsdfs:yT,iridescence_fragment:ST,bumpmap_pars_fragment:MT,clipping_planes_fragment:ET,clipping_planes_pars_fragment:TT,clipping_planes_pars_vertex:bT,clipping_planes_vertex:AT,color_fragment:RT,color_pars_fragment:CT,color_pars_vertex:wT,color_vertex:DT,common:NT,cube_uv_reflection_fragment:UT,defaultnormal_vertex:LT,displacementmap_pars_vertex:OT,displacementmap_vertex:zT,emissivemap_fragment:PT,emissivemap_pars_fragment:IT,colorspace_fragment:BT,colorspace_pars_fragment:FT,envmap_fragment:HT,envmap_common_pars_fragment:GT,envmap_pars_fragment:VT,envmap_pars_vertex:XT,envmap_physical_pars_fragment:t1,envmap_vertex:kT,fog_vertex:qT,fog_pars_vertex:YT,fog_fragment:jT,fog_pars_fragment:WT,gradientmap_pars_fragment:ZT,lightmap_pars_fragment:KT,lights_lambert_fragment:QT,lights_lambert_pars_fragment:JT,lights_pars_begin:$T,lights_toon_fragment:e1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:a1,lights_physical_fragment:s1,lights_physical_pars_fragment:r1,lights_fragment_begin:o1,lights_fragment_maps:l1,lights_fragment_end:u1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:f1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:d1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:_1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:x1,morphinstance_vertex:y1,morphcolor_vertex:S1,morphnormal_vertex:M1,morphtarget_pars_vertex:E1,morphtarget_vertex:T1,normal_fragment_begin:b1,normal_fragment_maps:A1,normal_pars_fragment:R1,normal_pars_vertex:C1,normal_vertex:w1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:O1,opaque_fragment:z1,packing:P1,premultiplied_alpha_fragment:I1,project_vertex:B1,dithering_fragment:F1,dithering_pars_fragment:H1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:k1,shadowmap_vertex:q1,shadowmask_pars_fragment:Y1,skinbase_vertex:j1,skinning_pars_vertex:W1,skinning_vertex:Z1,skinnormal_vertex:K1,specularmap_fragment:Q1,specularmap_pars_fragment:J1,tonemapping_fragment:$1,tonemapping_pars_fragment:tb,transmission_fragment:eb,transmission_pars_fragment:nb,uv_pars_fragment:ib,uv_pars_vertex:ab,uv_vertex:sb,worldpos_vertex:rb,background_vert:ob,background_frag:lb,backgroundCube_vert:ub,backgroundCube_frag:cb,cube_vert:fb,cube_frag:hb,depth_vert:db,depth_frag:pb,distanceRGBA_vert:mb,distanceRGBA_frag:gb,equirect_vert:_b,equirect_frag:vb,linedashed_vert:xb,linedashed_frag:yb,meshbasic_vert:Sb,meshbasic_frag:Mb,meshlambert_vert:Eb,meshlambert_frag:Tb,meshmatcap_vert:bb,meshmatcap_frag:Ab,meshnormal_vert:Rb,meshnormal_frag:Cb,meshphong_vert:wb,meshphong_frag:Db,meshphysical_vert:Nb,meshphysical_frag:Ub,meshtoon_vert:Lb,meshtoon_frag:Ob,points_vert:zb,points_frag:Pb,shadow_vert:Ib,shadow_frag:Bb,sprite_vert:Fb,sprite_frag:Hb},Dt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Wi={basic:{uniforms:Bn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Bn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Me(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Bn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Bn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Bn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Me(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Bn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Bn([Dt.points,Dt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Bn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Bn([Dt.common,Dt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Bn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Bn([Dt.sprite,Dt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Bn([Dt.common,Dt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Bn([Dt.lights,Dt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Wi.physical={uniforms:Bn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const tc={r:0,b:0,g:0},Ps=new Ki,Gb=new Ze;function Vb(o,e,a,r,u,f,h){const d=new Me(0);let g=f===!0?0:1,_,v,p=null,y=0,M=null;function T(L){let U=L.isScene===!0?L.background:null;return U&&U.isTexture&&(U=(L.backgroundBlurriness>0?a:e).get(U)),U}function C(L){let U=!1;const b=T(L);b===null?x(d,g):b&&b.isColor&&(x(b,1),U=!0);const V=o.xr.getEnvironmentBlendMode();V==="additive"?r.buffers.color.setClear(0,0,0,1,h):V==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,U){const b=T(U);b&&(b.isCubeTexture||b.mapping===mc)?(v===void 0&&(v=new oi(new hl(1,1,1),new us({name:"BackgroundCubeMaterial",uniforms:to(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(V,P,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),Ps.copy(U.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),v.material.uniforms.envMap.value=b,v.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(Ps)),v.material.toneMapped=Ce.getTransfer(b.colorSpace)!==He,(p!==b||y!==b.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=b,y=b.version,M=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):b&&b.isTexture&&(_===void 0&&(_=new oi(new vc(2,2),new us({name:"BackgroundMaterial",uniforms:to(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(_)),_.material.uniforms.t2D.value=b,_.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,_.material.toneMapped=Ce.getTransfer(b.colorSpace)!==He,b.matrixAutoUpdate===!0&&b.updateMatrix(),_.material.uniforms.uvTransform.value.copy(b.matrix),(p!==b||y!==b.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,p=b,y=b.version,M=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null))}function x(L,U){L.getRGB(tc,bx(o)),r.buffers.color.setClear(tc.r,tc.g,tc.b,U,h)}return{getClearColor:function(){return d},setClearColor:function(L,U=1){d.set(L),g=U,x(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(L){g=L,x(d,g)},render:C,addToRenderList:S}}function Xb(o,e){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=y(null);let f=u,h=!1;function d(R,F,lt,st,vt){let dt=!1;const k=p(st,lt,F);f!==k&&(f=k,_(f.object)),dt=M(R,st,lt,vt),dt&&T(R,st,lt,vt),vt!==null&&e.update(vt,o.ELEMENT_ARRAY_BUFFER),(dt||h)&&(h=!1,b(R,F,lt,st),vt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(vt).buffer))}function g(){return o.createVertexArray()}function _(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function p(R,F,lt){const st=lt.wireframe===!0;let vt=r[R.id];vt===void 0&&(vt={},r[R.id]=vt);let dt=vt[F.id];dt===void 0&&(dt={},vt[F.id]=dt);let k=dt[st];return k===void 0&&(k=y(g()),dt[st]=k),k}function y(R){const F=[],lt=[],st=[];for(let vt=0;vt<a;vt++)F[vt]=0,lt[vt]=0,st[vt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:lt,attributeDivisors:st,object:R,attributes:{},index:null}}function M(R,F,lt,st){const vt=f.attributes,dt=F.attributes;let k=0;const at=lt.getAttributes();for(const q in at)if(at[q].location>=0){const pt=vt[q];let Bt=dt[q];if(Bt===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(Bt=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(Bt=R.instanceColor)),pt===void 0||pt.attribute!==Bt||Bt&&pt.data!==Bt.data)return!0;k++}return f.attributesNum!==k||f.index!==st}function T(R,F,lt,st){const vt={},dt=F.attributes;let k=0;const at=lt.getAttributes();for(const q in at)if(at[q].location>=0){let pt=dt[q];pt===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(pt=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(pt=R.instanceColor));const Bt={};Bt.attribute=pt,pt&&pt.data&&(Bt.data=pt.data),vt[q]=Bt,k++}f.attributes=vt,f.attributesNum=k,f.index=st}function C(){const R=f.newAttributes;for(let F=0,lt=R.length;F<lt;F++)R[F]=0}function S(R){x(R,0)}function x(R,F){const lt=f.newAttributes,st=f.enabledAttributes,vt=f.attributeDivisors;lt[R]=1,st[R]===0&&(o.enableVertexAttribArray(R),st[R]=1),vt[R]!==F&&(o.vertexAttribDivisor(R,F),vt[R]=F)}function L(){const R=f.newAttributes,F=f.enabledAttributes;for(let lt=0,st=F.length;lt<st;lt++)F[lt]!==R[lt]&&(o.disableVertexAttribArray(lt),F[lt]=0)}function U(R,F,lt,st,vt,dt,k){k===!0?o.vertexAttribIPointer(R,F,lt,vt,dt):o.vertexAttribPointer(R,F,lt,st,vt,dt)}function b(R,F,lt,st){C();const vt=st.attributes,dt=lt.getAttributes(),k=F.defaultAttributeValues;for(const at in dt){const q=dt[at];if(q.location>=0){let yt=vt[at];if(yt===void 0&&(at==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),at==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),yt!==void 0){const pt=yt.normalized,Bt=yt.itemSize,$t=e.get(yt);if($t===void 0)continue;const fe=$t.buffer,D=$t.type,W=$t.bytesPerElement,gt=D===o.INT||D===o.UNSIGNED_INT||yt.gpuType===yp;if(yt.isInterleavedBufferAttribute){const ct=yt.data,bt=ct.stride,wt=yt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ft=0;Ft<q.locationSize;Ft++)x(q.location+Ft,ct.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ft=0;Ft<q.locationSize;Ft++)S(q.location+Ft);o.bindBuffer(o.ARRAY_BUFFER,fe);for(let Ft=0;Ft<q.locationSize;Ft++)U(q.location+Ft,Bt/q.locationSize,D,pt,bt*W,(wt+Bt/q.locationSize*Ft)*W,gt)}else{if(yt.isInstancedBufferAttribute){for(let ct=0;ct<q.locationSize;ct++)x(q.location+ct,yt.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ct=0;ct<q.locationSize;ct++)S(q.location+ct);o.bindBuffer(o.ARRAY_BUFFER,fe);for(let ct=0;ct<q.locationSize;ct++)U(q.location+ct,Bt/q.locationSize,D,pt,Bt*W,Bt/q.locationSize*ct*W,gt)}}else if(k!==void 0){const pt=k[at];if(pt!==void 0)switch(pt.length){case 2:o.vertexAttrib2fv(q.location,pt);break;case 3:o.vertexAttrib3fv(q.location,pt);break;case 4:o.vertexAttrib4fv(q.location,pt);break;default:o.vertexAttrib1fv(q.location,pt)}}}}L()}function V(){B();for(const R in r){const F=r[R];for(const lt in F){const st=F[lt];for(const vt in st)v(st[vt].object),delete st[vt];delete F[lt]}delete r[R]}}function P(R){if(r[R.id]===void 0)return;const F=r[R.id];for(const lt in F){const st=F[lt];for(const vt in st)v(st[vt].object),delete st[vt];delete F[lt]}delete r[R.id]}function z(R){for(const F in r){const lt=r[F];if(lt[R.id]===void 0)continue;const st=lt[R.id];for(const vt in st)v(st[vt].object),delete st[vt];delete lt[R.id]}}function B(){N(),h=!0,f!==u&&(f=u,_(f.object))}function N(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:B,resetDefaultState:N,dispose:V,releaseStatesOfGeometry:P,releaseStatesOfProgram:z,initAttributes:C,enableAttribute:S,disableUnusedAttributes:L}}function kb(o,e,a){let r;function u(_){r=_}function f(_,v){o.drawArrays(r,_,v),a.update(v,r,1)}function h(_,v,p){p!==0&&(o.drawArraysInstanced(r,_,v,p),a.update(v,r,p))}function d(_,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,_,0,v,0,p);let M=0;for(let T=0;T<p;T++)M+=v[T];a.update(M,r,1)}function g(_,v,p,y){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<_.length;T++)h(_[T],v[T],y[T]);else{M.multiDrawArraysInstancedWEBGL(r,_,0,v,0,y,0,p);let T=0;for(let C=0;C<p;C++)T+=v[C]*y[C];a.update(T,r,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function qb(o,e,a,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(z){return!(z!==Li&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const B=z===ll&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Ta&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Sa&&!B)}function g(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=a.precision!==void 0?a.precision:"highp";const v=g(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const p=a.logarithmicDepthBuffer===!0,y=a.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),b=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=T>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:p,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:L,maxVaryings:U,maxFragmentUniforms:b,vertexTextures:V,maxSamples:P}}function Yb(o){const e=this;let a=null,r=0,u=!1,f=!1;const h=new Bs,d=new ce,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const M=p.length!==0||y||r!==0||u;return u=y,r=p.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,y){a=v(p,y,0)},this.setState=function(p,y,M){const T=p.clippingPlanes,C=p.clipIntersection,S=p.clipShadows,x=o.get(p);if(!u||T===null||T.length===0||f&&!S)f?v(null):_();else{const L=f?0:r,U=L*4;let b=x.clippingState||null;g.value=b,b=v(T,y,U,M);for(let V=0;V!==U;++V)b[V]=a[V];x.clippingState=b,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=L}};function _(){g.value!==a&&(g.value=a,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(p,y,M,T){const C=p!==null?p.length:0;let S=null;if(C!==0){if(S=g.value,T!==!0||S===null){const x=M+C*4,L=y.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<x)&&(S=new Float32Array(x));for(let U=0,b=M;U!==C;++U,b+=4)h.copy(p[U]).applyMatrix4(L,d),h.normal.toArray(S,b),S[b+3]=h.constant}g.value=S,g.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,S}}function jb(o){let e=new WeakMap;function a(h,d){return d===Fd?h.mapping=Kr:d===Hd&&(h.mapping=Qr),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Fd||d===Hd)if(e.has(h)){const g=e.get(h).texture;return a(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const _=new aT(g.height);return _.fromEquirectangularTexture(o,h),e.set(h,_),h.addEventListener("dispose",u),a(_.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}class wx extends Ax{constructor(e=-1,a=1,r=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=r,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,r,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=u+a,g=u-a;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,g,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}const qr=4,Mv=[.125,.215,.35,.446,.526,.582],Gs=20,Sd=new wx,Ev=new Me;let Md=null,Ed=0,Td=0,bd=!1;const Fs=(1+Math.sqrt(5))/2,kr=1/Fs,Tv=[new tt(-Fs,kr,0),new tt(Fs,kr,0),new tt(-kr,0,Fs),new tt(kr,0,Fs),new tt(0,Fs,-kr),new tt(0,Fs,kr),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)];class bv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,r=.1,u=100){Md=this._renderer.getRenderTarget(),Ed=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,r,u,f),a>0&&this._blur(f,0,0,a),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Md,Ed,Td),this._renderer.xr.enabled=bd,e.scissorTest=!1,ec(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===Kr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Md=this._renderer.getRenderTarget(),Ed=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=a||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,r={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:ll,format:Li,colorSpace:eo,depthBuffer:!1},u=Av(e,a,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Av(e,a,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wb(f)),this._blurMaterial=Zb(f,e,a)}return u}_compileMaterial(e){const a=new oi(this._lodPlanes[0],e);this._renderer.compile(a,Sd)}_sceneToCubeUV(e,a,r,u){const d=new Si(90,1,a,r),g=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,p=v.autoClear,y=v.toneMapping;v.getClearColor(Ev),v.toneMapping=os,v.autoClear=!1;const M=new dc({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),T=new oi(new hl,M);let C=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,C=!0):(M.color.copy(Ev),C=!0);for(let x=0;x<6;x++){const L=x%3;L===0?(d.up.set(0,g[x],0),d.lookAt(_[x],0,0)):L===1?(d.up.set(0,0,g[x]),d.lookAt(0,_[x],0)):(d.up.set(0,g[x],0),d.lookAt(0,0,_[x]));const U=this._cubeSize;ec(u,L*U,x>2?U:0,U,U),v.setRenderTarget(u),C&&v.render(T,d),v.render(e,d)}T.geometry.dispose(),T.material.dispose(),v.toneMapping=y,v.autoClear=p,e.background=S}_textureToCubeUV(e,a){const r=this._renderer,u=e.mapping===Kr||e.mapping===Qr;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rv());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new oi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const g=this._cubeSize;ec(a,0,0,3*g,2*g),r.setRenderTarget(a),r.render(h,Sd)}_applyPMREM(e){const a=this._renderer,r=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=Tv[(u-f-1)%Tv.length];this._blur(e,f-1,f,h,d)}a.autoClear=r}_blur(e,a,r,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,a,r,u,"latitudinal",f),this._halfBlur(h,e,r,r,u,"longitudinal",f)}_halfBlur(e,a,r,u,f,h,d){const g=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new oi(this._lodPlanes[u],_),y=_.uniforms,M=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Gs-1),C=f/T,S=isFinite(f)?1+Math.floor(v*C):Gs;S>Gs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Gs}`);const x=[];let L=0;for(let z=0;z<Gs;++z){const B=z/C,N=Math.exp(-B*B/2);x.push(N),z===0?L+=N:z<S&&(L+=2*N)}for(let z=0;z<x.length;z++)x[z]=x[z]/L;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:U}=this;y.dTheta.value=T,y.mipInt.value=U-r;const b=this._sizeLods[u],V=3*b*(u>U-qr?u-U+qr:0),P=4*(this._cubeSize-b);ec(a,V,P,3*b,2*b),g.setRenderTarget(a),g.render(p,Sd)}}function Wb(o){const e=[],a=[],r=[];let u=o;const f=o-qr+1+Mv.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);a.push(d);let g=1/d;h>o-qr?g=Mv[h-o+qr-1]:h===0&&(g=0),r.push(g);const _=1/(d-2),v=-_,p=1+_,y=[v,v,p,v,p,p,v,v,p,p,v,p],M=6,T=6,C=3,S=2,x=1,L=new Float32Array(C*T*M),U=new Float32Array(S*T*M),b=new Float32Array(x*T*M);for(let P=0;P<M;P++){const z=P%3*2/3-1,B=P>2?0:-1,N=[z,B,0,z+2/3,B,0,z+2/3,B+1,0,z,B,0,z+2/3,B+1,0,z,B+1,0];L.set(N,C*T*P),U.set(y,S*T*P);const R=[P,P,P,P,P,P];b.set(R,x*T*P)}const V=new Mi;V.setAttribute("position",new zi(L,C)),V.setAttribute("uv",new zi(U,S)),V.setAttribute("faceIndex",new zi(b,x)),e.push(V),u>qr&&u--}return{lodPlanes:e,sizeLods:a,sigmas:r}}function Av(o,e,a){const r=new qs(o,e,a);return r.texture.mapping=mc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ec(o,e,a,r,u){o.viewport.set(e,a,r,u),o.scissor.set(e,a,r,u)}function Zb(o,e,a){const r=new Float32Array(Gs),u=new tt(0,1,0);return new us({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Rp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Rv(){return new us({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Cv(){return new us({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Rp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Kb(o){let e=new WeakMap,a=null;function r(d){if(d&&d.isTexture){const g=d.mapping,_=g===Fd||g===Hd,v=g===Kr||g===Qr;if(_||v){let p=e.get(d);const y=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return a===null&&(a=new bv(o)),p=_?a.fromEquirectangular(d,p):a.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&u(M)?(a===null&&(a=new bv(o)),p=_?a.fromEquirectangular(d):a.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function u(d){let g=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&g++;return g===_}function f(d){const g=d.target;g.removeEventListener("dispose",f);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function h(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:h}}function Qb(o){const e={};function a(r){if(e[r]!==void 0)return e[r];let u;switch(r){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(r)}return e[r]=u,u}return{has:function(r){return a(r)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(r){const u=a(r);return u===null&&al("THREE.WebGLRenderer: "+r+" extension not supported."),u}}}function Jb(o,e,a,r){const u={},f=new WeakMap;function h(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const T in y.attributes)e.remove(y.attributes[T]);for(const T in y.morphAttributes){const C=y.morphAttributes[T];for(let S=0,x=C.length;S<x;S++)e.remove(C[S])}y.removeEventListener("dispose",h),delete u[y.id];const M=f.get(y);M&&(e.remove(M),f.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,a.memory.geometries--}function d(p,y){return u[y.id]===!0||(y.addEventListener("dispose",h),u[y.id]=!0,a.memory.geometries++),y}function g(p){const y=p.attributes;for(const T in y)e.update(y[T],o.ARRAY_BUFFER);const M=p.morphAttributes;for(const T in M){const C=M[T];for(let S=0,x=C.length;S<x;S++)e.update(C[S],o.ARRAY_BUFFER)}}function _(p){const y=[],M=p.index,T=p.attributes.position;let C=0;if(M!==null){const L=M.array;C=M.version;for(let U=0,b=L.length;U<b;U+=3){const V=L[U+0],P=L[U+1],z=L[U+2];y.push(V,P,P,z,z,V)}}else if(T!==void 0){const L=T.array;C=T.version;for(let U=0,b=L.length/3-1;U<b;U+=3){const V=U+0,P=U+1,z=U+2;y.push(V,P,P,z,z,V)}}else return;const S=new(_x(y)?Tx:Ex)(y,1);S.version=C;const x=f.get(p);x&&e.remove(x),f.set(p,S)}function v(p){const y=f.get(p);if(y){const M=p.index;M!==null&&y.version<M.version&&_(p)}else _(p);return f.get(p)}return{get:d,update:g,getWireframeAttribute:v}}function $b(o,e,a){let r;function u(y){r=y}let f,h;function d(y){f=y.type,h=y.bytesPerElement}function g(y,M){o.drawElements(r,M,f,y*h),a.update(M,r,1)}function _(y,M,T){T!==0&&(o.drawElementsInstanced(r,M,f,y*h,T),a.update(M,r,T))}function v(y,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,y,0,T);let S=0;for(let x=0;x<T;x++)S+=M[x];a.update(S,r,1)}function p(y,M,T,C){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<y.length;x++)_(y[x]/h,M[x],C[x]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,f,y,0,C,0,T);let x=0;for(let L=0;L<T;L++)x+=M[L]*C[L];a.update(x,r,1)}}this.setMode=u,this.setIndex=d,this.render=g,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function tA(o){const e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:u,update:r}}function eA(o,e,a){const r=new WeakMap,u=new Je;function f(h,d,g){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==p){let R=function(){B.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var M=R;y!==void 0&&y.texture.dispose();const T=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let b=0;T===!0&&(b=1),C===!0&&(b=2),S===!0&&(b=3);let V=d.attributes.position.count*b,P=1;V>e.maxTextureSize&&(P=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const z=new Float32Array(V*P*4*p),B=new xx(z,V,P,p);B.type=Sa,B.needsUpdate=!0;const N=b*4;for(let F=0;F<p;F++){const lt=x[F],st=L[F],vt=U[F],dt=V*P*4*F;for(let k=0;k<lt.count;k++){const at=k*N;T===!0&&(u.fromBufferAttribute(lt,k),z[dt+at+0]=u.x,z[dt+at+1]=u.y,z[dt+at+2]=u.z,z[dt+at+3]=0),C===!0&&(u.fromBufferAttribute(st,k),z[dt+at+4]=u.x,z[dt+at+5]=u.y,z[dt+at+6]=u.z,z[dt+at+7]=0),S===!0&&(u.fromBufferAttribute(vt,k),z[dt+at+8]=u.x,z[dt+at+9]=u.y,z[dt+at+10]=u.z,z[dt+at+11]=vt.itemSize===4?u.w:1)}}y={count:p,texture:B,size:new Ae(V,P)},r.set(d,y),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let T=0;for(let S=0;S<_.length;S++)T+=_[S];const C=d.morphTargetsRelative?1:1-T;g.getUniforms().setValue(o,"morphTargetBaseInfluence",C),g.getUniforms().setValue(o,"morphTargetInfluences",_)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,a),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function nA(o,e,a,r){let u=new WeakMap;function f(g){const _=r.render.frame,v=g.geometry,p=e.get(g,v);if(u.get(p)!==_&&(e.update(p),u.set(p,_)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),u.get(g)!==_&&(a.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&a.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,_))),g.isSkinnedMesh){const y=g.skeleton;u.get(y)!==_&&(y.update(),u.set(y,_))}return p}function h(){u=new WeakMap}function d(g){const _=g.target;_.removeEventListener("dispose",d),a.remove(_.instanceMatrix),_.instanceColor!==null&&a.remove(_.instanceColor)}return{update:f,dispose:h}}class Dx extends Wn{constructor(e,a,r,u,f,h,d,g,_,v=jr){if(v!==jr&&v!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===jr&&(r=ks),r===void 0&&v===$r&&(r=Jr),super(null,u,f,h,d,g,v,r,_),this.isDepthTexture=!0,this.image={width:e,height:a},this.magFilter=d!==void 0?d:Oi,this.minFilter=g!==void 0?g:Oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}const Nx=new Wn,wv=new Dx(1,1),Ux=new xx,Lx=new VE,Ox=new Rx,Dv=[],Nv=[],Uv=new Float32Array(16),Lv=new Float32Array(9),Ov=new Float32Array(4);function ao(o,e,a){const r=o[0];if(r<=0||r>0)return o;const u=e*a;let f=Dv[u];if(f===void 0&&(f=new Float32Array(u),Dv[u]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=a,o[h].toArray(f,d)}return f}function cn(o,e){if(o.length!==e.length)return!1;for(let a=0,r=o.length;a<r;a++)if(o[a]!==e[a])return!1;return!0}function fn(o,e){for(let a=0,r=e.length;a<r;a++)o[a]=e[a]}function xc(o,e){let a=Nv[e];a===void 0&&(a=new Int32Array(e),Nv[e]=a);for(let r=0;r!==e;++r)a[r]=o.allocateTextureUnit();return a}function iA(o,e){const a=this.cache;a[0]!==e&&(o.uniform1f(this.addr,e),a[0]=e)}function aA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(cn(a,e))return;o.uniform2fv(this.addr,e),fn(a,e)}}function sA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(cn(a,e))return;o.uniform3fv(this.addr,e),fn(a,e)}}function rA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(cn(a,e))return;o.uniform4fv(this.addr,e),fn(a,e)}}function oA(o,e){const a=this.cache,r=e.elements;if(r===void 0){if(cn(a,e))return;o.uniformMatrix2fv(this.addr,!1,e),fn(a,e)}else{if(cn(a,r))return;Ov.set(r),o.uniformMatrix2fv(this.addr,!1,Ov),fn(a,r)}}function lA(o,e){const a=this.cache,r=e.elements;if(r===void 0){if(cn(a,e))return;o.uniformMatrix3fv(this.addr,!1,e),fn(a,e)}else{if(cn(a,r))return;Lv.set(r),o.uniformMatrix3fv(this.addr,!1,Lv),fn(a,r)}}function uA(o,e){const a=this.cache,r=e.elements;if(r===void 0){if(cn(a,e))return;o.uniformMatrix4fv(this.addr,!1,e),fn(a,e)}else{if(cn(a,r))return;Uv.set(r),o.uniformMatrix4fv(this.addr,!1,Uv),fn(a,r)}}function cA(o,e){const a=this.cache;a[0]!==e&&(o.uniform1i(this.addr,e),a[0]=e)}function fA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(cn(a,e))return;o.uniform2iv(this.addr,e),fn(a,e)}}function hA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(cn(a,e))return;o.uniform3iv(this.addr,e),fn(a,e)}}function dA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(cn(a,e))return;o.uniform4iv(this.addr,e),fn(a,e)}}function pA(o,e){const a=this.cache;a[0]!==e&&(o.uniform1ui(this.addr,e),a[0]=e)}function mA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(cn(a,e))return;o.uniform2uiv(this.addr,e),fn(a,e)}}function gA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(cn(a,e))return;o.uniform3uiv(this.addr,e),fn(a,e)}}function _A(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(cn(a,e))return;o.uniform4uiv(this.addr,e),fn(a,e)}}function vA(o,e,a){const r=this.cache,u=a.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(wv.compareFunction=gx,f=wv):f=Nx,a.setTexture2D(e||f,u)}function xA(o,e,a){const r=this.cache,u=a.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),a.setTexture3D(e||Lx,u)}function yA(o,e,a){const r=this.cache,u=a.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),a.setTextureCube(e||Ox,u)}function SA(o,e,a){const r=this.cache,u=a.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),a.setTexture2DArray(e||Ux,u)}function MA(o){switch(o){case 5126:return iA;case 35664:return aA;case 35665:return sA;case 35666:return rA;case 35674:return oA;case 35675:return lA;case 35676:return uA;case 5124:case 35670:return cA;case 35667:case 35671:return fA;case 35668:case 35672:return hA;case 35669:case 35673:return dA;case 5125:return pA;case 36294:return mA;case 36295:return gA;case 36296:return _A;case 35678:case 36198:case 36298:case 36306:case 35682:return vA;case 35679:case 36299:case 36307:return xA;case 35680:case 36300:case 36308:case 36293:return yA;case 36289:case 36303:case 36311:case 36292:return SA}}function EA(o,e){o.uniform1fv(this.addr,e)}function TA(o,e){const a=ao(e,this.size,2);o.uniform2fv(this.addr,a)}function bA(o,e){const a=ao(e,this.size,3);o.uniform3fv(this.addr,a)}function AA(o,e){const a=ao(e,this.size,4);o.uniform4fv(this.addr,a)}function RA(o,e){const a=ao(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function CA(o,e){const a=ao(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function wA(o,e){const a=ao(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function DA(o,e){o.uniform1iv(this.addr,e)}function NA(o,e){o.uniform2iv(this.addr,e)}function UA(o,e){o.uniform3iv(this.addr,e)}function LA(o,e){o.uniform4iv(this.addr,e)}function OA(o,e){o.uniform1uiv(this.addr,e)}function zA(o,e){o.uniform2uiv(this.addr,e)}function PA(o,e){o.uniform3uiv(this.addr,e)}function IA(o,e){o.uniform4uiv(this.addr,e)}function BA(o,e,a){const r=this.cache,u=e.length,f=xc(a,u);cn(r,f)||(o.uniform1iv(this.addr,f),fn(r,f));for(let h=0;h!==u;++h)a.setTexture2D(e[h]||Nx,f[h])}function FA(o,e,a){const r=this.cache,u=e.length,f=xc(a,u);cn(r,f)||(o.uniform1iv(this.addr,f),fn(r,f));for(let h=0;h!==u;++h)a.setTexture3D(e[h]||Lx,f[h])}function HA(o,e,a){const r=this.cache,u=e.length,f=xc(a,u);cn(r,f)||(o.uniform1iv(this.addr,f),fn(r,f));for(let h=0;h!==u;++h)a.setTextureCube(e[h]||Ox,f[h])}function GA(o,e,a){const r=this.cache,u=e.length,f=xc(a,u);cn(r,f)||(o.uniform1iv(this.addr,f),fn(r,f));for(let h=0;h!==u;++h)a.setTexture2DArray(e[h]||Ux,f[h])}function VA(o){switch(o){case 5126:return EA;case 35664:return TA;case 35665:return bA;case 35666:return AA;case 35674:return RA;case 35675:return CA;case 35676:return wA;case 5124:case 35670:return DA;case 35667:case 35671:return NA;case 35668:case 35672:return UA;case 35669:case 35673:return LA;case 5125:return OA;case 36294:return zA;case 36295:return PA;case 36296:return IA;case 35678:case 36198:case 36298:case 36306:case 35682:return BA;case 35679:case 36299:case 36307:return FA;case 35680:case 36300:case 36308:case 36293:return HA;case 36289:case 36303:case 36311:case 36292:return GA}}class XA{constructor(e,a,r){this.id=e,this.addr=r,this.cache=[],this.type=a.type,this.setValue=MA(a.type)}}class kA{constructor(e,a,r){this.id=e,this.addr=r,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=VA(a.type)}}class qA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,r){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,a[d.id],r)}}}const Ad=/(\w+)(\])?(\[|\.)?/g;function zv(o,e){o.seq.push(e),o.map[e.id]=e}function YA(o,e,a){const r=o.name,u=r.length;for(Ad.lastIndex=0;;){const f=Ad.exec(r),h=Ad.lastIndex;let d=f[1];const g=f[2]==="]",_=f[3];if(g&&(d=d|0),_===void 0||_==="["&&h+2===u){zv(a,_===void 0?new XA(d,o,e):new kA(d,o,e));break}else{let p=a.map[d];p===void 0&&(p=new qA(d),zv(a,p)),a=p}}}class cc{constructor(e,a){this.seq=[],this.map={};const r=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(a,u),h=e.getUniformLocation(a,f.name);YA(f,h,this)}}setValue(e,a,r,u){const f=this.map[a];f!==void 0&&f.setValue(e,r,u)}setOptional(e,a,r){const u=a[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,a,r,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],g=r[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,u)}}static seqWithValue(e,a){const r=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in a&&r.push(h)}return r}}function Pv(o,e,a){const r=o.createShader(e);return o.shaderSource(r,a),o.compileShader(r),r}const jA=37297;let WA=0;function ZA(o,e){const a=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,a.length);for(let h=u;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${a[h]}`)}return r.join(`
`)}const Iv=new ce;function KA(o){Ce._getMatrix(Iv,Ce.workingColorSpace,o);const e=`mat3( ${Iv.elements.map(a=>a.toFixed(4))} )`;switch(Ce.getTransfer(o)){case gc:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Bv(o,e,a){const r=o.getShaderParameter(e,o.COMPILE_STATUS),u=o.getShaderInfoLog(e).trim();if(r&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return a.toUpperCase()+`

`+u+`

`+ZA(o.getShaderSource(e),h)}else return u}function QA(o,e){const a=KA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function JA(o,e){let a;switch(e){case mE:a="Linear";break;case gE:a="Reinhard";break;case _E:a="Cineon";break;case vE:a="ACESFilmic";break;case yE:a="AgX";break;case SE:a="Neutral";break;case xE:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const nc=new tt;function $A(){Ce.getLuminanceCoefficients(nc);const o=nc.x.toFixed(4),e=nc.y.toFixed(4),a=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function eR(o){const e=[];for(const a in o){const r=o[a];r!==!1&&e.push("#define "+a+" "+r)}return e.join(`
`)}function nR(o,e){const a={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return a}function sl(o){return o!==""}function Fv(o,e){const a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const iR=/^[ \t]*#include +<([\w\d./]+)>/gm;function gp(o){return o.replace(iR,sR)}const aR=new Map;function sR(o,e){let a=he[e];if(a===void 0){const r=aR.get(e);if(r!==void 0)a=he[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return gp(a)}const rR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gv(o){return o.replace(rR,oR)}function oR(o,e,a,r){let u="";for(let f=parseInt(e);f<parseInt(a);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function Vv(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function lR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===nx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===WM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===xa&&(e="SHADOWMAP_TYPE_VSM"),e}function uR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Kr:case Qr:e="ENVMAP_TYPE_CUBE";break;case mc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Qr:e="ENVMAP_MODE_REFRACTION";break}return e}function fR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case ix:e="ENVMAP_BLENDING_MULTIPLY";break;case dE:e="ENVMAP_BLENDING_MIX";break;case pE:e="ENVMAP_BLENDING_ADD";break}return e}function hR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const a=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:r,maxMip:a}}function dR(o,e,a,r){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const g=lR(a),_=uR(a),v=cR(a),p=fR(a),y=hR(a),M=tR(a),T=eR(f),C=u.createProgram();let S,x,L=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(sl).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(sl).join(`
`),x.length>0&&(x+=`
`)):(S=[Vv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),x=[Vv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.envMap?"#define "+v:"",a.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==os?"#define TONE_MAPPING":"",a.toneMapping!==os?he.tonemapping_pars_fragment:"",a.toneMapping!==os?JA("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,QA("linearToOutputTexel",a.outputColorSpace),$A(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(sl).join(`
`)),h=gp(h),h=Fv(h,a),h=Hv(h,a),d=gp(d),d=Fv(d,a),d=Hv(d,a),h=Gv(h),d=Gv(d),a.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",a.glslVersion===ev?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===ev?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const U=L+S+h,b=L+x+d,V=Pv(u,u.VERTEX_SHADER,U),P=Pv(u,u.FRAGMENT_SHADER,b);u.attachShader(C,V),u.attachShader(C,P),a.index0AttributeName!==void 0?u.bindAttribLocation(C,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function z(F){if(o.debug.checkShaderErrors){const lt=u.getProgramInfoLog(C).trim(),st=u.getShaderInfoLog(V).trim(),vt=u.getShaderInfoLog(P).trim();let dt=!0,k=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(dt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,V,P);else{const at=Bv(u,V,"vertex"),q=Bv(u,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+lt+`
`+at+`
`+q)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(st===""||vt==="")&&(k=!1);k&&(F.diagnostics={runnable:dt,programLog:lt,vertexShader:{log:st,prefix:S},fragmentShader:{log:vt,prefix:x}})}u.deleteShader(V),u.deleteShader(P),B=new cc(u,C),N=nR(u,C)}let B;this.getUniforms=function(){return B===void 0&&z(this),B};let N;this.getAttributes=function(){return N===void 0&&z(this),N};let R=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(C,jA)),R},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=WA++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=V,this.fragmentShader=P,this}let pR=0;class mR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const a=e.vertexShader,r=e.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const a=this.materialCache.get(e);for(const r of a)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const a=this.materialCache;let r=a.get(e);return r===void 0&&(r=new Set,a.set(e,r)),r}_getShaderStage(e){const a=this.shaderCache;let r=a.get(e);return r===void 0&&(r=new gR(e),a.set(e,r)),r}}class gR{constructor(e){this.id=pR++,this.code=e,this.usedTimes=0}}function _R(o,e,a,r,u,f,h){const d=new Sx,g=new mR,_=new Set,v=[],p=u.logarithmicDepthBuffer,y=u.vertexTextures;let M=u.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(N){return _.add(N),N===0?"uv":`uv${N}`}function S(N,R,F,lt,st){const vt=lt.fog,dt=st.geometry,k=N.isMeshStandardMaterial?lt.environment:null,at=(N.isMeshStandardMaterial?a:e).get(N.envMap||k),q=at&&at.mapping===mc?at.image.height:null,yt=T[N.type];N.precision!==null&&(M=u.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const pt=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Bt=pt!==void 0?pt.length:0;let $t=0;dt.morphAttributes.position!==void 0&&($t=1),dt.morphAttributes.normal!==void 0&&($t=2),dt.morphAttributes.color!==void 0&&($t=3);let fe,D,W,gt;if(yt){const Ee=Wi[yt];fe=Ee.vertexShader,D=Ee.fragmentShader}else fe=N.vertexShader,D=N.fragmentShader,g.update(N),W=g.getVertexShaderID(N),gt=g.getFragmentShaderID(N);const ct=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),wt=st.isInstancedMesh===!0,Ft=st.isBatchedMesh===!0,Tt=!!N.map,At=!!N.matcap,De=!!at,Q=!!N.aoMap,rn=!!N.lightMap,ae=!!N.bumpMap,Jt=!!N.normalMap,Ct=!!N.displacementMap,xe=!!N.emissiveMap,Kt=!!N.metalnessMap,O=!!N.roughnessMap,A=N.anisotropy>0,nt=N.clearcoat>0,_t=N.dispersion>0,St=N.iridescence>0,mt=N.sheen>0,jt=N.transmission>0,Nt=A&&!!N.anisotropyMap,zt=nt&&!!N.clearcoatMap,ge=nt&&!!N.clearcoatNormalMap,Mt=nt&&!!N.clearcoatRoughnessMap,Vt=St&&!!N.iridescenceMap,te=St&&!!N.iridescenceThicknessMap,ne=mt&&!!N.sheenColorMap,Gt=mt&&!!N.sheenRoughnessMap,me=!!N.specularMap,oe=!!N.specularColorMap,Be=!!N.specularIntensityMap,G=jt&&!!N.transmissionMap,Ut=jt&&!!N.thicknessMap,ut=!!N.gradientMap,xt=!!N.alphaMap,Lt=N.alphaTest>0,It=!!N.alphaHash,se=!!N.extensions;let Ye=os;N.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ye=o.toneMapping);const hn={shaderID:yt,shaderType:N.type,shaderName:N.name,vertexShader:fe,fragmentShader:D,defines:N.defines,customVertexShaderID:W,customFragmentShaderID:gt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:Ft,batchingColor:Ft&&st._colorsTexture!==null,instancing:wt,instancingColor:wt&&st.instanceColor!==null,instancingMorph:wt&&st.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:eo,alphaToCoverage:!!N.alphaToCoverage,map:Tt,matcap:At,envMap:De,envMapMode:De&&at.mapping,envMapCubeUVHeight:q,aoMap:Q,lightMap:rn,bumpMap:ae,normalMap:Jt,displacementMap:y&&Ct,emissiveMap:xe,normalMapObjectSpace:Jt&&N.normalMapType===bE,normalMapTangentSpace:Jt&&N.normalMapType===mx,metalnessMap:Kt,roughnessMap:O,anisotropy:A,anisotropyMap:Nt,clearcoat:nt,clearcoatMap:zt,clearcoatNormalMap:ge,clearcoatRoughnessMap:Mt,dispersion:_t,iridescence:St,iridescenceMap:Vt,iridescenceThicknessMap:te,sheen:mt,sheenColorMap:ne,sheenRoughnessMap:Gt,specularMap:me,specularColorMap:oe,specularIntensityMap:Be,transmission:jt,transmissionMap:G,thicknessMap:Ut,gradientMap:ut,opaque:N.transparent===!1&&N.blending===Yr&&N.alphaToCoverage===!1,alphaMap:xt,alphaTest:Lt,alphaHash:It,combine:N.combine,mapUv:Tt&&C(N.map.channel),aoMapUv:Q&&C(N.aoMap.channel),lightMapUv:rn&&C(N.lightMap.channel),bumpMapUv:ae&&C(N.bumpMap.channel),normalMapUv:Jt&&C(N.normalMap.channel),displacementMapUv:Ct&&C(N.displacementMap.channel),emissiveMapUv:xe&&C(N.emissiveMap.channel),metalnessMapUv:Kt&&C(N.metalnessMap.channel),roughnessMapUv:O&&C(N.roughnessMap.channel),anisotropyMapUv:Nt&&C(N.anisotropyMap.channel),clearcoatMapUv:zt&&C(N.clearcoatMap.channel),clearcoatNormalMapUv:ge&&C(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&C(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&C(N.iridescenceMap.channel),iridescenceThicknessMapUv:te&&C(N.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&C(N.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&C(N.sheenRoughnessMap.channel),specularMapUv:me&&C(N.specularMap.channel),specularColorMapUv:oe&&C(N.specularColorMap.channel),specularIntensityMapUv:Be&&C(N.specularIntensityMap.channel),transmissionMapUv:G&&C(N.transmissionMap.channel),thicknessMapUv:Ut&&C(N.thicknessMap.channel),alphaMapUv:xt&&C(N.alphaMap.channel),vertexTangents:!!dt.attributes.tangent&&(Jt||A),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!dt.attributes.uv&&(Tt||xt),fog:!!vt,useFog:N.fog===!0,fogExp2:!!vt&&vt.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:bt,skinning:st.isSkinnedMesh===!0,morphTargets:dt.morphAttributes.position!==void 0,morphNormals:dt.morphAttributes.normal!==void 0,morphColors:dt.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:$t,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Tt&&N.map.isVideoTexture===!0&&Ce.getTransfer(N.map.colorSpace)===He,decodeVideoTextureEmissive:xe&&N.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(N.emissiveMap.colorSpace)===He,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===ya,flipSided:N.side===jn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:se&&N.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&N.extensions.multiDraw===!0||Ft)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return hn.vertexUv1s=_.has(1),hn.vertexUv2s=_.has(2),hn.vertexUv3s=_.has(3),_.clear(),hn}function x(N){const R=[];if(N.shaderID?R.push(N.shaderID):(R.push(N.customVertexShaderID),R.push(N.customFragmentShaderID)),N.defines!==void 0)for(const F in N.defines)R.push(F),R.push(N.defines[F]);return N.isRawShaderMaterial===!1&&(L(R,N),U(R,N),R.push(o.outputColorSpace)),R.push(N.customProgramCacheKey),R.join()}function L(N,R){N.push(R.precision),N.push(R.outputColorSpace),N.push(R.envMapMode),N.push(R.envMapCubeUVHeight),N.push(R.mapUv),N.push(R.alphaMapUv),N.push(R.lightMapUv),N.push(R.aoMapUv),N.push(R.bumpMapUv),N.push(R.normalMapUv),N.push(R.displacementMapUv),N.push(R.emissiveMapUv),N.push(R.metalnessMapUv),N.push(R.roughnessMapUv),N.push(R.anisotropyMapUv),N.push(R.clearcoatMapUv),N.push(R.clearcoatNormalMapUv),N.push(R.clearcoatRoughnessMapUv),N.push(R.iridescenceMapUv),N.push(R.iridescenceThicknessMapUv),N.push(R.sheenColorMapUv),N.push(R.sheenRoughnessMapUv),N.push(R.specularMapUv),N.push(R.specularColorMapUv),N.push(R.specularIntensityMapUv),N.push(R.transmissionMapUv),N.push(R.thicknessMapUv),N.push(R.combine),N.push(R.fogExp2),N.push(R.sizeAttenuation),N.push(R.morphTargetsCount),N.push(R.morphAttributeCount),N.push(R.numDirLights),N.push(R.numPointLights),N.push(R.numSpotLights),N.push(R.numSpotLightMaps),N.push(R.numHemiLights),N.push(R.numRectAreaLights),N.push(R.numDirLightShadows),N.push(R.numPointLightShadows),N.push(R.numSpotLightShadows),N.push(R.numSpotLightShadowsWithMaps),N.push(R.numLightProbes),N.push(R.shadowMapType),N.push(R.toneMapping),N.push(R.numClippingPlanes),N.push(R.numClipIntersection),N.push(R.depthPacking)}function U(N,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),N.push(d.mask)}function b(N){const R=T[N.type];let F;if(R){const lt=Wi[R];F=tT.clone(lt.uniforms)}else F=N.uniforms;return F}function V(N,R){let F;for(let lt=0,st=v.length;lt<st;lt++){const vt=v[lt];if(vt.cacheKey===R){F=vt,++F.usedTimes;break}}return F===void 0&&(F=new dR(o,R,N,f),v.push(F)),F}function P(N){if(--N.usedTimes===0){const R=v.indexOf(N);v[R]=v[v.length-1],v.pop(),N.destroy()}}function z(N){g.remove(N)}function B(){g.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:b,acquireProgram:V,releaseProgram:P,releaseShaderCache:z,programs:v,dispose:B}}function vR(){let o=new WeakMap;function e(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function u(h,d,g){o.get(h)[d]=g}function f(){o=new WeakMap}return{has:e,get:a,remove:r,update:u,dispose:f}}function xR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Xv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function kv(){const o=[];let e=0;const a=[],r=[],u=[];function f(){e=0,a.length=0,r.length=0,u.length=0}function h(p,y,M,T,C,S){let x=o[e];return x===void 0?(x={id:p.id,object:p,geometry:y,material:M,groupOrder:T,renderOrder:p.renderOrder,z:C,group:S},o[e]=x):(x.id=p.id,x.object=p,x.geometry=y,x.material=M,x.groupOrder=T,x.renderOrder=p.renderOrder,x.z=C,x.group=S),e++,x}function d(p,y,M,T,C,S){const x=h(p,y,M,T,C,S);M.transmission>0?r.push(x):M.transparent===!0?u.push(x):a.push(x)}function g(p,y,M,T,C,S){const x=h(p,y,M,T,C,S);M.transmission>0?r.unshift(x):M.transparent===!0?u.unshift(x):a.unshift(x)}function _(p,y){a.length>1&&a.sort(p||xR),r.length>1&&r.sort(y||Xv),u.length>1&&u.sort(y||Xv)}function v(){for(let p=e,y=o.length;p<y;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:r,transparent:u,init:f,push:d,unshift:g,finish:v,sort:_}}function yR(){let o=new WeakMap;function e(r,u){const f=o.get(r);let h;return f===void 0?(h=new kv,o.set(r,[h])):u>=f.length?(h=new kv,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:e,dispose:a}}function SR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new tt,color:new Me};break;case"SpotLight":a={position:new tt,direction:new tt,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new tt,color:new Me,distance:0,decay:0};break;case"HemisphereLight":a={direction:new tt,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":a={color:new Me,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return o[e.id]=a,a}}}function MR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=a,a}}}let ER=0;function TR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function bR(o){const e=new SR,a=MR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)r.probe.push(new tt);const u=new tt,f=new Ze,h=new Ze;function d(_){let v=0,p=0,y=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let M=0,T=0,C=0,S=0,x=0,L=0,U=0,b=0,V=0,P=0,z=0;_.sort(TR);for(let N=0,R=_.length;N<R;N++){const F=_[N],lt=F.color,st=F.intensity,vt=F.distance,dt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=lt.r*st,p+=lt.g*st,y+=lt.b*st;else if(F.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(F.sh.coefficients[k],st);z++}else if(F.isDirectionalLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const at=F.shadow,q=a.get(F);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,r.directionalShadow[M]=q,r.directionalShadowMap[M]=dt,r.directionalShadowMatrix[M]=F.shadow.matrix,L++}r.directional[M]=k,M++}else if(F.isSpotLight){const k=e.get(F);k.position.setFromMatrixPosition(F.matrixWorld),k.color.copy(lt).multiplyScalar(st),k.distance=vt,k.coneCos=Math.cos(F.angle),k.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),k.decay=F.decay,r.spot[C]=k;const at=F.shadow;if(F.map&&(r.spotLightMap[V]=F.map,V++,at.updateMatrices(F),F.castShadow&&P++),r.spotLightMatrix[C]=at.matrix,F.castShadow){const q=a.get(F);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,r.spotShadow[C]=q,r.spotShadowMap[C]=dt,b++}C++}else if(F.isRectAreaLight){const k=e.get(F);k.color.copy(lt).multiplyScalar(st),k.halfWidth.set(F.width*.5,0,0),k.halfHeight.set(0,F.height*.5,0),r.rectArea[S]=k,S++}else if(F.isPointLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),k.distance=F.distance,k.decay=F.decay,F.castShadow){const at=F.shadow,q=a.get(F);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,q.shadowCameraNear=at.camera.near,q.shadowCameraFar=at.camera.far,r.pointShadow[T]=q,r.pointShadowMap[T]=dt,r.pointShadowMatrix[T]=F.shadow.matrix,U++}r.point[T]=k,T++}else if(F.isHemisphereLight){const k=e.get(F);k.skyColor.copy(F.color).multiplyScalar(st),k.groundColor.copy(F.groundColor).multiplyScalar(st),r.hemi[x]=k,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Dt.LTC_FLOAT_1,r.rectAreaLTC2=Dt.LTC_FLOAT_2):(r.rectAreaLTC1=Dt.LTC_HALF_1,r.rectAreaLTC2=Dt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=p,r.ambient[2]=y;const B=r.hash;(B.directionalLength!==M||B.pointLength!==T||B.spotLength!==C||B.rectAreaLength!==S||B.hemiLength!==x||B.numDirectionalShadows!==L||B.numPointShadows!==U||B.numSpotShadows!==b||B.numSpotMaps!==V||B.numLightProbes!==z)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=S,r.point.length=T,r.hemi.length=x,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=b+V-P,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=z,B.directionalLength=M,B.pointLength=T,B.spotLength=C,B.rectAreaLength=S,B.hemiLength=x,B.numDirectionalShadows=L,B.numPointShadows=U,B.numSpotShadows=b,B.numSpotMaps=V,B.numLightProbes=z,r.version=ER++)}function g(_,v){let p=0,y=0,M=0,T=0,C=0;const S=v.matrixWorldInverse;for(let x=0,L=_.length;x<L;x++){const U=_[x];if(U.isDirectionalLight){const b=r.directional[p];b.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),b.direction.sub(u),b.direction.transformDirection(S),p++}else if(U.isSpotLight){const b=r.spot[M];b.position.setFromMatrixPosition(U.matrixWorld),b.position.applyMatrix4(S),b.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),b.direction.sub(u),b.direction.transformDirection(S),M++}else if(U.isRectAreaLight){const b=r.rectArea[T];b.position.setFromMatrixPosition(U.matrixWorld),b.position.applyMatrix4(S),h.identity(),f.copy(U.matrixWorld),f.premultiply(S),h.extractRotation(f),b.halfWidth.set(U.width*.5,0,0),b.halfHeight.set(0,U.height*.5,0),b.halfWidth.applyMatrix4(h),b.halfHeight.applyMatrix4(h),T++}else if(U.isPointLight){const b=r.point[y];b.position.setFromMatrixPosition(U.matrixWorld),b.position.applyMatrix4(S),y++}else if(U.isHemisphereLight){const b=r.hemi[C];b.direction.setFromMatrixPosition(U.matrixWorld),b.direction.transformDirection(S),C++}}}return{setup:d,setupView:g,state:r}}function qv(o){const e=new bR(o),a=[],r=[];function u(v){_.camera=v,a.length=0,r.length=0}function f(v){a.push(v)}function h(v){r.push(v)}function d(){e.setup(a)}function g(v){e.setupView(a,v)}const _={lightsArray:a,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:_,setupLights:d,setupLightsView:g,pushLight:f,pushShadow:h}}function AR(o){let e=new WeakMap;function a(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new qv(o),e.set(u,[d])):f>=h.length?(d=new qv(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:a,dispose:r}}class RR extends io{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=EE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class CR extends io{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const wR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function NR(o,e,a){let r=new Ap;const u=new Ae,f=new Ae,h=new Je,d=new RR({depthPacking:TE}),g=new CR,_={},v=a.maxTextureSize,p={[ls]:jn,[jn]:ls,[ya]:ya},y=new us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:wR,fragmentShader:DR}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const T=new Mi;T.setAttribute("position",new zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new oi(T,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nx;let x=this.type;this.render=function(P,z,B){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;const N=o.getRenderTarget(),R=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),lt=o.state;lt.setBlending(rs),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const st=x!==xa&&this.type===xa,vt=x===xa&&this.type!==xa;for(let dt=0,k=P.length;dt<k;dt++){const at=P[dt],q=at.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;u.copy(q.mapSize);const yt=q.getFrameExtents();if(u.multiply(yt),f.copy(q.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/yt.x),u.x=f.x*yt.x,q.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/yt.y),u.y=f.y*yt.y,q.mapSize.y=f.y)),q.map===null||st===!0||vt===!0){const Bt=this.type!==xa?{minFilter:Oi,magFilter:Oi}:{};q.map!==null&&q.map.dispose(),q.map=new qs(u.x,u.y,Bt),q.map.texture.name=at.name+".shadowMap",q.camera.updateProjectionMatrix()}o.setRenderTarget(q.map),o.clear();const pt=q.getViewportCount();for(let Bt=0;Bt<pt;Bt++){const $t=q.getViewport(Bt);h.set(f.x*$t.x,f.y*$t.y,f.x*$t.z,f.y*$t.w),lt.viewport(h),q.updateMatrices(at,Bt),r=q.getFrustum(),b(z,B,q.camera,at,this.type)}q.isPointLightShadow!==!0&&this.type===xa&&L(q,B),q.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(N,R,F)};function L(P,z){const B=e.update(C);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,M.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new qs(u.x,u.y)),y.uniforms.shadow_pass.value=P.map.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(z,null,B,y,C,null),M.uniforms.shadow_pass.value=P.mapPass.texture,M.uniforms.resolution.value=P.mapSize,M.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(z,null,B,M,C,null)}function U(P,z,B,N){let R=null;const F=B.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(F!==void 0)R=F;else if(R=B.isPointLight===!0?g:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const lt=R.uuid,st=z.uuid;let vt=_[lt];vt===void 0&&(vt={},_[lt]=vt);let dt=vt[st];dt===void 0&&(dt=R.clone(),vt[st]=dt,z.addEventListener("dispose",V)),R=dt}if(R.visible=z.visible,R.wireframe=z.wireframe,N===xa?R.side=z.shadowSide!==null?z.shadowSide:z.side:R.side=z.shadowSide!==null?z.shadowSide:p[z.side],R.alphaMap=z.alphaMap,R.alphaTest=z.alphaTest,R.map=z.map,R.clipShadows=z.clipShadows,R.clippingPlanes=z.clippingPlanes,R.clipIntersection=z.clipIntersection,R.displacementMap=z.displacementMap,R.displacementScale=z.displacementScale,R.displacementBias=z.displacementBias,R.wireframeLinewidth=z.wireframeLinewidth,R.linewidth=z.linewidth,B.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const lt=o.properties.get(R);lt.light=B}return R}function b(P,z,B,N,R){if(P.visible===!1)return;if(P.layers.test(z.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&R===xa)&&(!P.frustumCulled||r.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,P.matrixWorld);const st=e.update(P),vt=P.material;if(Array.isArray(vt)){const dt=st.groups;for(let k=0,at=dt.length;k<at;k++){const q=dt[k],yt=vt[q.materialIndex];if(yt&&yt.visible){const pt=U(P,yt,N,R);P.onBeforeShadow(o,P,z,B,st,pt,q),o.renderBufferDirect(B,null,st,pt,P,q),P.onAfterShadow(o,P,z,B,st,pt,q)}}}else if(vt.visible){const dt=U(P,vt,N,R);P.onBeforeShadow(o,P,z,B,st,dt,null),o.renderBufferDirect(B,null,st,dt,P,null),P.onAfterShadow(o,P,z,B,st,dt,null)}}const lt=P.children;for(let st=0,vt=lt.length;st<vt;st++)b(lt[st],z,B,N,R)}function V(P){P.target.removeEventListener("dispose",V);for(const B in _){const N=_[B],R=P.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}const UR={[Ud]:Ld,[Od]:Id,[zd]:Bd,[Zr]:Pd,[Ld]:Ud,[Id]:Od,[Bd]:zd,[Pd]:Zr};function LR(o,e){function a(){let G=!1;const Ut=new Je;let ut=null;const xt=new Je(0,0,0,0);return{setMask:function(Lt){ut!==Lt&&!G&&(o.colorMask(Lt,Lt,Lt,Lt),ut=Lt)},setLocked:function(Lt){G=Lt},setClear:function(Lt,It,se,Ye,hn){hn===!0&&(Lt*=Ye,It*=Ye,se*=Ye),Ut.set(Lt,It,se,Ye),xt.equals(Ut)===!1&&(o.clearColor(Lt,It,se,Ye),xt.copy(Ut))},reset:function(){G=!1,ut=null,xt.set(-1,0,0,0)}}}function r(){let G=!1,Ut=!1,ut=null,xt=null,Lt=null;return{setReversed:function(It){if(Ut!==It){const se=e.get("EXT_clip_control");Ut?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const Ye=Lt;Lt=null,this.setClear(Ye)}Ut=It},getReversed:function(){return Ut},setTest:function(It){It?ct(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(It){ut!==It&&!G&&(o.depthMask(It),ut=It)},setFunc:function(It){if(Ut&&(It=UR[It]),xt!==It){switch(It){case Ud:o.depthFunc(o.NEVER);break;case Ld:o.depthFunc(o.ALWAYS);break;case Od:o.depthFunc(o.LESS);break;case Zr:o.depthFunc(o.LEQUAL);break;case zd:o.depthFunc(o.EQUAL);break;case Pd:o.depthFunc(o.GEQUAL);break;case Id:o.depthFunc(o.GREATER);break;case Bd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=It}},setLocked:function(It){G=It},setClear:function(It){Lt!==It&&(Ut&&(It=1-It),o.clearDepth(It),Lt=It)},reset:function(){G=!1,ut=null,xt=null,Lt=null,Ut=!1}}}function u(){let G=!1,Ut=null,ut=null,xt=null,Lt=null,It=null,se=null,Ye=null,hn=null;return{setTest:function(Ee){G||(Ee?ct(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(Ee){Ut!==Ee&&!G&&(o.stencilMask(Ee),Ut=Ee)},setFunc:function(Ee,qe,dn){(ut!==Ee||xt!==qe||Lt!==dn)&&(o.stencilFunc(Ee,qe,dn),ut=Ee,xt=qe,Lt=dn)},setOp:function(Ee,qe,dn){(It!==Ee||se!==qe||Ye!==dn)&&(o.stencilOp(Ee,qe,dn),It=Ee,se=qe,Ye=dn)},setLocked:function(Ee){G=Ee},setClear:function(Ee){hn!==Ee&&(o.clearStencil(Ee),hn=Ee)},reset:function(){G=!1,Ut=null,ut=null,xt=null,Lt=null,It=null,se=null,Ye=null,hn=null}}}const f=new a,h=new r,d=new u,g=new WeakMap,_=new WeakMap;let v={},p={},y=new WeakMap,M=[],T=null,C=!1,S=null,x=null,L=null,U=null,b=null,V=null,P=null,z=new Me(0,0,0),B=0,N=!1,R=null,F=null,lt=null,st=null,vt=null;const dt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,at=0;const q=o.getParameter(o.VERSION);q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=at>=1):q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=at>=2);let yt=null,pt={};const Bt=o.getParameter(o.SCISSOR_BOX),$t=o.getParameter(o.VIEWPORT),fe=new Je().fromArray(Bt),D=new Je().fromArray($t);function W(G,Ut,ut,xt){const Lt=new Uint8Array(4),It=o.createTexture();o.bindTexture(G,It),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let se=0;se<ut;se++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(Ut,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,Lt):o.texImage2D(Ut+se,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Lt);return It}const gt={};gt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ct(o.DEPTH_TEST),h.setFunc(Zr),ae(!1),Jt(Z_),ct(o.CULL_FACE),Q(rs);function ct(G){v[G]!==!0&&(o.enable(G),v[G]=!0)}function bt(G){v[G]!==!1&&(o.disable(G),v[G]=!1)}function wt(G,Ut){return p[G]!==Ut?(o.bindFramebuffer(G,Ut),p[G]=Ut,G===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Ut),G===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Ft(G,Ut){let ut=M,xt=!1;if(G){ut=y.get(Ut),ut===void 0&&(ut=[],y.set(Ut,ut));const Lt=G.textures;if(ut.length!==Lt.length||ut[0]!==o.COLOR_ATTACHMENT0){for(let It=0,se=Lt.length;It<se;It++)ut[It]=o.COLOR_ATTACHMENT0+It;ut.length=Lt.length,xt=!0}}else ut[0]!==o.BACK&&(ut[0]=o.BACK,xt=!0);xt&&o.drawBuffers(ut)}function Tt(G){return T!==G?(o.useProgram(G),T=G,!0):!1}const At={[Hs]:o.FUNC_ADD,[KM]:o.FUNC_SUBTRACT,[QM]:o.FUNC_REVERSE_SUBTRACT};At[JM]=o.MIN,At[$M]=o.MAX;const De={[tE]:o.ZERO,[eE]:o.ONE,[nE]:o.SRC_COLOR,[Dd]:o.SRC_ALPHA,[lE]:o.SRC_ALPHA_SATURATE,[rE]:o.DST_COLOR,[aE]:o.DST_ALPHA,[iE]:o.ONE_MINUS_SRC_COLOR,[Nd]:o.ONE_MINUS_SRC_ALPHA,[oE]:o.ONE_MINUS_DST_COLOR,[sE]:o.ONE_MINUS_DST_ALPHA,[uE]:o.CONSTANT_COLOR,[cE]:o.ONE_MINUS_CONSTANT_COLOR,[fE]:o.CONSTANT_ALPHA,[hE]:o.ONE_MINUS_CONSTANT_ALPHA};function Q(G,Ut,ut,xt,Lt,It,se,Ye,hn,Ee){if(G===rs){C===!0&&(bt(o.BLEND),C=!1);return}if(C===!1&&(ct(o.BLEND),C=!0),G!==ZM){if(G!==S||Ee!==N){if((x!==Hs||b!==Hs)&&(o.blendEquation(o.FUNC_ADD),x=Hs,b=Hs),Ee)switch(G){case Yr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case K_:o.blendFunc(o.ONE,o.ONE);break;case Q_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case J_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Yr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case K_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Q_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case J_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}L=null,U=null,V=null,P=null,z.set(0,0,0),B=0,S=G,N=Ee}return}Lt=Lt||Ut,It=It||ut,se=se||xt,(Ut!==x||Lt!==b)&&(o.blendEquationSeparate(At[Ut],At[Lt]),x=Ut,b=Lt),(ut!==L||xt!==U||It!==V||se!==P)&&(o.blendFuncSeparate(De[ut],De[xt],De[It],De[se]),L=ut,U=xt,V=It,P=se),(Ye.equals(z)===!1||hn!==B)&&(o.blendColor(Ye.r,Ye.g,Ye.b,hn),z.copy(Ye),B=hn),S=G,N=!1}function rn(G,Ut){G.side===ya?bt(o.CULL_FACE):ct(o.CULL_FACE);let ut=G.side===jn;Ut&&(ut=!ut),ae(ut),G.blending===Yr&&G.transparent===!1?Q(rs):Q(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),f.setMask(G.colorWrite);const xt=G.stencilWrite;d.setTest(xt),xt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),xe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ae(G){R!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),R=G)}function Jt(G){G!==YM?(ct(o.CULL_FACE),G!==F&&(G===Z_?o.cullFace(o.BACK):G===jM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),F=G}function Ct(G){G!==lt&&(k&&o.lineWidth(G),lt=G)}function xe(G,Ut,ut){G?(ct(o.POLYGON_OFFSET_FILL),(st!==Ut||vt!==ut)&&(o.polygonOffset(Ut,ut),st=Ut,vt=ut)):bt(o.POLYGON_OFFSET_FILL)}function Kt(G){G?ct(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function O(G){G===void 0&&(G=o.TEXTURE0+dt-1),yt!==G&&(o.activeTexture(G),yt=G)}function A(G,Ut,ut){ut===void 0&&(yt===null?ut=o.TEXTURE0+dt-1:ut=yt);let xt=pt[ut];xt===void 0&&(xt={type:void 0,texture:void 0},pt[ut]=xt),(xt.type!==G||xt.texture!==Ut)&&(yt!==ut&&(o.activeTexture(ut),yt=ut),o.bindTexture(G,Ut||gt[G]),xt.type=G,xt.texture=Ut)}function nt(){const G=pt[yt];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function _t(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function jt(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(G){fe.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),fe.copy(G))}function Gt(G){D.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),D.copy(G))}function me(G,Ut){let ut=_.get(Ut);ut===void 0&&(ut=new WeakMap,_.set(Ut,ut));let xt=ut.get(G);xt===void 0&&(xt=o.getUniformBlockIndex(Ut,G.name),ut.set(G,xt))}function oe(G,Ut){const xt=_.get(Ut).get(G);g.get(Ut)!==xt&&(o.uniformBlockBinding(Ut,xt,G.__bindingPointIndex),g.set(Ut,xt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},yt=null,pt={},p={},y=new WeakMap,M=[],T=null,C=!1,S=null,x=null,L=null,U=null,b=null,V=null,P=null,z=new Me(0,0,0),B=0,N=!1,R=null,F=null,lt=null,st=null,vt=null,fe.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ct,disable:bt,bindFramebuffer:wt,drawBuffers:Ft,useProgram:Tt,setBlending:Q,setMaterial:rn,setFlipSided:ae,setCullFace:Jt,setLineWidth:Ct,setPolygonOffset:xe,setScissorTest:Kt,activeTexture:O,bindTexture:A,unbindTexture:nt,compressedTexImage2D:_t,compressedTexImage3D:St,texImage2D:Vt,texImage3D:te,updateUBOMapping:me,uniformBlockBinding:oe,texStorage2D:ge,texStorage3D:Mt,texSubImage2D:mt,texSubImage3D:jt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:zt,scissor:ne,viewport:Gt,reset:Be}}function Yv(o,e,a,r){const u=OR(r);switch(a){case lx:return o*e;case cx:return o*e;case fx:return o*e*2;case hx:return o*e/u.components*u.byteLength;case Ep:return o*e/u.components*u.byteLength;case dx:return o*e*2/u.components*u.byteLength;case Tp:return o*e*2/u.components*u.byteLength;case ux:return o*e*3/u.components*u.byteLength;case Li:return o*e*4/u.components*u.byteLength;case bp:return o*e*4/u.components*u.byteLength;case sc:case rc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case oc:case lc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case kd:case Yd:return Math.max(o,16)*Math.max(e,8)/4;case Xd:case qd:return Math.max(o,8)*Math.max(e,8)/2;case jd:case Wd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Zd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Kd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Jd:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case $d:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case tp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case ep:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case np:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case ip:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case ap:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case sp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case rp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case op:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case lp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case up:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case uc:case cp:case fp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case px:case hp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case dp:case pp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function OR(o){switch(o){case Ta:case sx:return{byteLength:1,components:1};case ol:case rx:case ll:return{byteLength:2,components:1};case Sp:case Mp:return{byteLength:2,components:4};case ks:case yp:case Sa:return{byteLength:4,components:1};case ox:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function zR(o,e,a,r,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new Ae,v=new WeakMap;let p;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,A){return M?new OffscreenCanvas(O,A):hc("canvas")}function C(O,A,nt){let _t=1;const St=Kt(O);if((St.width>nt||St.height>nt)&&(_t=nt/Math.max(St.width,St.height)),_t<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const mt=Math.floor(_t*St.width),jt=Math.floor(_t*St.height);p===void 0&&(p=T(mt,jt));const Nt=A?T(mt,jt):p;return Nt.width=mt,Nt.height=jt,Nt.getContext("2d").drawImage(O,0,0,mt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+mt+"x"+jt+")."),Nt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),O;return O}function S(O){return O.generateMipmaps}function x(O){o.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(O,A,nt,_t,St=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let mt=A;if(A===o.RED&&(nt===o.FLOAT&&(mt=o.R32F),nt===o.HALF_FLOAT&&(mt=o.R16F),nt===o.UNSIGNED_BYTE&&(mt=o.R8)),A===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.R8UI),nt===o.UNSIGNED_SHORT&&(mt=o.R16UI),nt===o.UNSIGNED_INT&&(mt=o.R32UI),nt===o.BYTE&&(mt=o.R8I),nt===o.SHORT&&(mt=o.R16I),nt===o.INT&&(mt=o.R32I)),A===o.RG&&(nt===o.FLOAT&&(mt=o.RG32F),nt===o.HALF_FLOAT&&(mt=o.RG16F),nt===o.UNSIGNED_BYTE&&(mt=o.RG8)),A===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(mt=o.RG16UI),nt===o.UNSIGNED_INT&&(mt=o.RG32UI),nt===o.BYTE&&(mt=o.RG8I),nt===o.SHORT&&(mt=o.RG16I),nt===o.INT&&(mt=o.RG32I)),A===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),nt===o.UNSIGNED_INT&&(mt=o.RGB32UI),nt===o.BYTE&&(mt=o.RGB8I),nt===o.SHORT&&(mt=o.RGB16I),nt===o.INT&&(mt=o.RGB32I)),A===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(mt=o.RGBA32UI),nt===o.BYTE&&(mt=o.RGBA8I),nt===o.SHORT&&(mt=o.RGBA16I),nt===o.INT&&(mt=o.RGBA32I)),A===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),A===o.RGBA){const jt=St?gc:Ce.getTransfer(_t);nt===o.FLOAT&&(mt=o.RGBA32F),nt===o.HALF_FLOAT&&(mt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(mt=jt===He?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function b(O,A){let nt;return O?A===null||A===ks||A===Jr?nt=o.DEPTH24_STENCIL8:A===Sa?nt=o.DEPTH32F_STENCIL8:A===ol&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ks||A===Jr?nt=o.DEPTH_COMPONENT24:A===Sa?nt=o.DEPTH_COMPONENT32F:A===ol&&(nt=o.DEPTH_COMPONENT16),nt}function V(O,A){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==Oi&&O.minFilter!==Zi?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function P(O){const A=O.target;A.removeEventListener("dispose",P),B(A),A.isVideoTexture&&v.delete(A)}function z(O){const A=O.target;A.removeEventListener("dispose",z),R(A)}function B(O){const A=r.get(O);if(A.__webglInit===void 0)return;const nt=O.source,_t=y.get(nt);if(_t){const St=_t[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&N(O),Object.keys(_t).length===0&&y.delete(nt)}r.remove(O)}function N(O){const A=r.get(O);o.deleteTexture(A.__webglTexture);const nt=O.source,_t=y.get(nt);delete _t[A.__cacheKey],h.memory.textures--}function R(O){const A=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(A.__webglFramebuffer[_t]))for(let St=0;St<A.__webglFramebuffer[_t].length;St++)o.deleteFramebuffer(A.__webglFramebuffer[_t][St]);else o.deleteFramebuffer(A.__webglFramebuffer[_t]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[_t])}else{if(Array.isArray(A.__webglFramebuffer))for(let _t=0;_t<A.__webglFramebuffer.length;_t++)o.deleteFramebuffer(A.__webglFramebuffer[_t]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let _t=0;_t<A.__webglColorRenderbuffer.length;_t++)A.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[_t]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const nt=O.textures;for(let _t=0,St=nt.length;_t<St;_t++){const mt=r.get(nt[_t]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),h.memory.textures--),r.remove(nt[_t])}r.remove(O)}let F=0;function lt(){F=0}function st(){const O=F;return O>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+u.maxTextures),F+=1,O}function vt(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function dt(O,A){const nt=r.get(O);if(O.isVideoTexture&&Ct(O),O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){const _t=O.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(nt,O,A);return}}a.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+A)}function k(O,A){const nt=r.get(O);if(O.version>0&&nt.__version!==O.version){D(nt,O,A);return}a.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+A)}function at(O,A){const nt=r.get(O);if(O.version>0&&nt.__version!==O.version){D(nt,O,A);return}a.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+A)}function q(O,A){const nt=r.get(O);if(O.version>0&&nt.__version!==O.version){W(nt,O,A);return}a.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+A)}const yt={[Gd]:o.REPEAT,[Vs]:o.CLAMP_TO_EDGE,[Vd]:o.MIRRORED_REPEAT},pt={[Oi]:o.NEAREST,[ME]:o.NEAREST_MIPMAP_NEAREST,[Pu]:o.NEAREST_MIPMAP_LINEAR,[Zi]:o.LINEAR,[Jh]:o.LINEAR_MIPMAP_NEAREST,[Xs]:o.LINEAR_MIPMAP_LINEAR},Bt={[AE]:o.NEVER,[UE]:o.ALWAYS,[RE]:o.LESS,[gx]:o.LEQUAL,[CE]:o.EQUAL,[NE]:o.GEQUAL,[wE]:o.GREATER,[DE]:o.NOTEQUAL};function $t(O,A){if(A.type===Sa&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Zi||A.magFilter===Jh||A.magFilter===Pu||A.magFilter===Xs||A.minFilter===Zi||A.minFilter===Jh||A.minFilter===Pu||A.minFilter===Xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,yt[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,yt[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,yt[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,pt[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,pt[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Bt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Oi||A.minFilter!==Pu&&A.minFilter!==Xs||A.type===Sa&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,u.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function fe(O,A){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",P));const _t=A.source;let St=y.get(_t);St===void 0&&(St={},y.set(_t,St));const mt=vt(A);if(mt!==O.__cacheKey){St[mt]===void 0&&(St[mt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),St[mt].usedTimes++;const jt=St[O.__cacheKey];jt!==void 0&&(St[O.__cacheKey].usedTimes--,jt.usedTimes===0&&N(A)),O.__cacheKey=mt,O.__webglTexture=St[mt].texture}return nt}function D(O,A,nt){let _t=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_t=o.TEXTURE_3D);const St=fe(O,A),mt=A.source;a.bindTexture(_t,O.__webglTexture,o.TEXTURE0+nt);const jt=r.get(mt);if(mt.version!==jt.__version||St===!0){a.activeTexture(o.TEXTURE0+nt);const Nt=Ce.getPrimaries(Ce.workingColorSpace),zt=A.colorSpace===ss?null:Ce.getPrimaries(A.colorSpace),ge=A.colorSpace===ss||Nt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Mt=C(A.image,!1,u.maxTextureSize);Mt=xe(A,Mt);const Vt=f.convert(A.format,A.colorSpace),te=f.convert(A.type);let ne=U(A.internalFormat,Vt,te,A.colorSpace,A.isVideoTexture);$t(_t,A);let Gt;const me=A.mipmaps,oe=A.isVideoTexture!==!0,Be=jt.__version===void 0||St===!0,G=mt.dataReady,Ut=V(A,Mt);if(A.isDepthTexture)ne=b(A.format===$r,A.type),Be&&(oe?a.texStorage2D(o.TEXTURE_2D,1,ne,Mt.width,Mt.height):a.texImage2D(o.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,Vt,te,null));else if(A.isDataTexture)if(me.length>0){oe&&Be&&a.texStorage2D(o.TEXTURE_2D,Ut,ne,me[0].width,me[0].height);for(let ut=0,xt=me.length;ut<xt;ut++)Gt=me[ut],oe?G&&a.texSubImage2D(o.TEXTURE_2D,ut,0,0,Gt.width,Gt.height,Vt,te,Gt.data):a.texImage2D(o.TEXTURE_2D,ut,ne,Gt.width,Gt.height,0,Vt,te,Gt.data);A.generateMipmaps=!1}else oe?(Be&&a.texStorage2D(o.TEXTURE_2D,Ut,ne,Mt.width,Mt.height),G&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Vt,te,Mt.data)):a.texImage2D(o.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,Vt,te,Mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){oe&&Be&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Ut,ne,me[0].width,me[0].height,Mt.depth);for(let ut=0,xt=me.length;ut<xt;ut++)if(Gt=me[ut],A.format!==Li)if(Vt!==null)if(oe){if(G)if(A.layerUpdates.size>0){const Lt=Yv(Gt.width,Gt.height,A.format,A.type);for(const It of A.layerUpdates){const se=Gt.data.subarray(It*Lt/Gt.data.BYTES_PER_ELEMENT,(It+1)*Lt/Gt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,It,Gt.width,Gt.height,1,Vt,se)}A.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Gt.width,Gt.height,Mt.depth,Vt,Gt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ut,ne,Gt.width,Gt.height,Mt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?G&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Gt.width,Gt.height,Mt.depth,Vt,te,Gt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,ut,ne,Gt.width,Gt.height,Mt.depth,0,Vt,te,Gt.data)}else{oe&&Be&&a.texStorage2D(o.TEXTURE_2D,Ut,ne,me[0].width,me[0].height);for(let ut=0,xt=me.length;ut<xt;ut++)Gt=me[ut],A.format!==Li?Vt!==null?oe?G&&a.compressedTexSubImage2D(o.TEXTURE_2D,ut,0,0,Gt.width,Gt.height,Vt,Gt.data):a.compressedTexImage2D(o.TEXTURE_2D,ut,ne,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?G&&a.texSubImage2D(o.TEXTURE_2D,ut,0,0,Gt.width,Gt.height,Vt,te,Gt.data):a.texImage2D(o.TEXTURE_2D,ut,ne,Gt.width,Gt.height,0,Vt,te,Gt.data)}else if(A.isDataArrayTexture)if(oe){if(Be&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Ut,ne,Mt.width,Mt.height,Mt.depth),G)if(A.layerUpdates.size>0){const ut=Yv(Mt.width,Mt.height,A.format,A.type);for(const xt of A.layerUpdates){const Lt=Mt.data.subarray(xt*ut/Mt.data.BYTES_PER_ELEMENT,(xt+1)*ut/Mt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,Mt.width,Mt.height,1,Vt,te,Lt)}A.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,te,Mt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,ne,Mt.width,Mt.height,Mt.depth,0,Vt,te,Mt.data);else if(A.isData3DTexture)oe?(Be&&a.texStorage3D(o.TEXTURE_3D,Ut,ne,Mt.width,Mt.height,Mt.depth),G&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,te,Mt.data)):a.texImage3D(o.TEXTURE_3D,0,ne,Mt.width,Mt.height,Mt.depth,0,Vt,te,Mt.data);else if(A.isFramebufferTexture){if(Be)if(oe)a.texStorage2D(o.TEXTURE_2D,Ut,ne,Mt.width,Mt.height);else{let ut=Mt.width,xt=Mt.height;for(let Lt=0;Lt<Ut;Lt++)a.texImage2D(o.TEXTURE_2D,Lt,ne,ut,xt,0,Vt,te,null),ut>>=1,xt>>=1}}else if(me.length>0){if(oe&&Be){const ut=Kt(me[0]);a.texStorage2D(o.TEXTURE_2D,Ut,ne,ut.width,ut.height)}for(let ut=0,xt=me.length;ut<xt;ut++)Gt=me[ut],oe?G&&a.texSubImage2D(o.TEXTURE_2D,ut,0,0,Vt,te,Gt):a.texImage2D(o.TEXTURE_2D,ut,ne,Vt,te,Gt);A.generateMipmaps=!1}else if(oe){if(Be){const ut=Kt(Mt);a.texStorage2D(o.TEXTURE_2D,Ut,ne,ut.width,ut.height)}G&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,te,Mt)}else a.texImage2D(o.TEXTURE_2D,0,ne,Vt,te,Mt);S(A)&&x(_t),jt.__version=mt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function W(O,A,nt){if(A.image.length!==6)return;const _t=fe(O,A),St=A.source;a.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+nt);const mt=r.get(St);if(St.version!==mt.__version||_t===!0){a.activeTexture(o.TEXTURE0+nt);const jt=Ce.getPrimaries(Ce.workingColorSpace),Nt=A.colorSpace===ss?null:Ce.getPrimaries(A.colorSpace),zt=A.colorSpace===ss||jt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const ge=A.isCompressedTexture||A.image[0].isCompressedTexture,Mt=A.image[0]&&A.image[0].isDataTexture,Vt=[];for(let xt=0;xt<6;xt++)!ge&&!Mt?Vt[xt]=C(A.image[xt],!0,u.maxCubemapSize):Vt[xt]=Mt?A.image[xt].image:A.image[xt],Vt[xt]=xe(A,Vt[xt]);const te=Vt[0],ne=f.convert(A.format,A.colorSpace),Gt=f.convert(A.type),me=U(A.internalFormat,ne,Gt,A.colorSpace),oe=A.isVideoTexture!==!0,Be=mt.__version===void 0||_t===!0,G=St.dataReady;let Ut=V(A,te);$t(o.TEXTURE_CUBE_MAP,A);let ut;if(ge){oe&&Be&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Ut,me,te.width,te.height);for(let xt=0;xt<6;xt++){ut=Vt[xt].mipmaps;for(let Lt=0;Lt<ut.length;Lt++){const It=ut[Lt];A.format!==Li?ne!==null?oe?G&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt,0,0,It.width,It.height,ne,It.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt,me,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt,0,0,It.width,It.height,ne,Gt,It.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt,me,It.width,It.height,0,ne,Gt,It.data)}}}else{if(ut=A.mipmaps,oe&&Be){ut.length>0&&Ut++;const xt=Kt(Vt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Ut,me,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){oe?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Vt[xt].width,Vt[xt].height,ne,Gt,Vt[xt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,me,Vt[xt].width,Vt[xt].height,0,ne,Gt,Vt[xt].data);for(let Lt=0;Lt<ut.length;Lt++){const se=ut[Lt].image[xt].image;oe?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt+1,0,0,se.width,se.height,ne,Gt,se.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt+1,me,se.width,se.height,0,ne,Gt,se.data)}}else{oe?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ne,Gt,Vt[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,me,ne,Gt,Vt[xt]);for(let Lt=0;Lt<ut.length;Lt++){const It=ut[Lt];oe?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt+1,0,0,ne,Gt,It.image[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt+1,me,ne,Gt,It.image[xt])}}}S(A)&&x(o.TEXTURE_CUBE_MAP),mt.__version=St.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function gt(O,A,nt,_t,St,mt){const jt=f.convert(nt.format,nt.colorSpace),Nt=f.convert(nt.type),zt=U(nt.internalFormat,jt,Nt,nt.colorSpace),ge=r.get(A),Mt=r.get(nt);if(Mt.__renderTarget=A,!ge.__hasExternalTextures){const Vt=Math.max(1,A.width>>mt),te=Math.max(1,A.height>>mt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?a.texImage3D(St,mt,zt,Vt,te,A.depth,0,jt,Nt,null):a.texImage2D(St,mt,zt,Vt,te,0,jt,Nt,null)}a.bindFramebuffer(o.FRAMEBUFFER,O),Jt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,St,Mt.__webglTexture,0,ae(A)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,St,Mt.__webglTexture,mt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function ct(O,A,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const _t=A.depthTexture,St=_t&&_t.isDepthTexture?_t.type:null,mt=b(A.stencilBuffer,St),jt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=ae(A);Jt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,mt,A.width,A.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,mt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,mt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,O)}else{const _t=A.textures;for(let St=0;St<_t.length;St++){const mt=_t[St],jt=f.convert(mt.format,mt.colorSpace),Nt=f.convert(mt.type),zt=U(mt.internalFormat,jt,Nt,mt.colorSpace),ge=ae(A);nt&&Jt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ge,zt,A.width,A.height):Jt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ge,zt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,zt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=r.get(A.depthTexture);_t.__renderTarget=A,(!_t.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),dt(A.depthTexture,0);const St=_t.__webglTexture,mt=ae(A);if(A.depthTexture.format===jr)Jt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(A.depthTexture.format===$r)Jt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function wt(O){const A=r.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const _t=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_t){const St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_t.removeEventListener("dispose",St)};_t.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=_t}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");bt(A.__webglFramebuffer,O)}else if(nt){A.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[_t]),A.__webglDepthbuffer[_t]===void 0)A.__webglDepthbuffer[_t]=o.createRenderbuffer(),ct(A.__webglDepthbuffer[_t],O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,mt)}}else if(a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ct(A.__webglDepthbuffer,O,!1);else{const _t=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,St),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,St)}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ft(O,A,nt){const _t=r.get(O);A!==void 0&&gt(_t.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&wt(O)}function Tt(O){const A=O.texture,nt=r.get(O),_t=r.get(A);O.addEventListener("dispose",z);const St=O.textures,mt=O.isWebGLCubeRenderTarget===!0,jt=St.length>1;if(jt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=A.version,h.memory.textures++),mt){nt.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer[Nt]=[];for(let zt=0;zt<A.mipmaps.length;zt++)nt.__webglFramebuffer[Nt][zt]=o.createFramebuffer()}else nt.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)nt.__webglFramebuffer[Nt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Nt=0,zt=St.length;Nt<zt;Nt++){const ge=r.get(St[Nt]);ge.__webglTexture===void 0&&(ge.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Jt(O)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Nt=0;Nt<St.length;Nt++){const zt=St[Nt];nt.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Nt]);const ge=f.convert(zt.format,zt.colorSpace),Mt=f.convert(zt.type),Vt=U(zt.internalFormat,ge,Mt,zt.colorSpace,O.isXRRenderTarget===!0),te=ae(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Vt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),ct(nt.__webglDepthRenderbuffer,O,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){a.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),$t(o.TEXTURE_CUBE_MAP,A);for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)gt(nt.__webglFramebuffer[Nt][zt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt);else gt(nt.__webglFramebuffer[Nt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);S(A)&&x(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(jt){for(let Nt=0,zt=St.length;Nt<zt;Nt++){const ge=St[Nt],Mt=r.get(ge);a.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),$t(o.TEXTURE_2D,ge),gt(nt.__webglFramebuffer,O,ge,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,0),S(ge)&&x(o.TEXTURE_2D)}a.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Nt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Nt,_t.__webglTexture),$t(Nt,A),A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)gt(nt.__webglFramebuffer[zt],O,A,o.COLOR_ATTACHMENT0,Nt,zt);else gt(nt.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,Nt,0);S(A)&&x(Nt),a.unbindTexture()}O.depthBuffer&&wt(O)}function At(O){const A=O.textures;for(let nt=0,_t=A.length;nt<_t;nt++){const St=A[nt];if(S(St)){const mt=L(O),jt=r.get(St).__webglTexture;a.bindTexture(mt,jt),x(mt),a.unbindTexture()}}}const De=[],Q=[];function rn(O){if(O.samples>0){if(Jt(O)===!1){const A=O.textures,nt=O.width,_t=O.height;let St=o.COLOR_BUFFER_BIT;const mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=r.get(O),Nt=A.length>1;if(Nt)for(let zt=0;zt<A.length;zt++)a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let zt=0;zt<A.length;zt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[zt]);const ge=r.get(A[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ge,0)}o.blitFramebuffer(0,0,nt,_t,0,0,nt,_t,St,o.NEAREST),g===!0&&(De.length=0,Q.length=0,De.push(o.COLOR_ATTACHMENT0+zt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(De.push(mt),Q.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Q)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,De))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let zt=0;zt<A.length;zt++){a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[zt]);const ge=r.get(A[zt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,ge,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&g){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ae(O){return Math.min(u.maxSamples,O.samples)}function Jt(O){const A=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(O){const A=h.render.frame;v.get(O)!==A&&(v.set(O,A),O.update())}function xe(O,A){const nt=O.colorSpace,_t=O.format,St=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==eo&&nt!==ss&&(Ce.getTransfer(nt)===He?(_t!==Li||St!==Ta)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),A}function Kt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(_.width=O.naturalWidth||O.width,_.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(_.width=O.displayWidth,_.height=O.displayHeight):(_.width=O.width,_.height=O.height),_}this.allocateTextureUnit=st,this.resetTextureUnits=lt,this.setTexture2D=dt,this.setTexture2DArray=k,this.setTexture3D=at,this.setTextureCube=q,this.rebindTextures=Ft,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Jt}function PR(o,e){function a(r,u=ss){let f;const h=Ce.getTransfer(u);if(r===Ta)return o.UNSIGNED_BYTE;if(r===Sp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Mp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===ox)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===sx)return o.BYTE;if(r===rx)return o.SHORT;if(r===ol)return o.UNSIGNED_SHORT;if(r===yp)return o.INT;if(r===ks)return o.UNSIGNED_INT;if(r===Sa)return o.FLOAT;if(r===ll)return o.HALF_FLOAT;if(r===lx)return o.ALPHA;if(r===ux)return o.RGB;if(r===Li)return o.RGBA;if(r===cx)return o.LUMINANCE;if(r===fx)return o.LUMINANCE_ALPHA;if(r===jr)return o.DEPTH_COMPONENT;if(r===$r)return o.DEPTH_STENCIL;if(r===hx)return o.RED;if(r===Ep)return o.RED_INTEGER;if(r===dx)return o.RG;if(r===Tp)return o.RG_INTEGER;if(r===bp)return o.RGBA_INTEGER;if(r===sc||r===rc||r===oc||r===lc)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===sc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===rc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===oc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===sc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===rc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===oc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Xd||r===kd||r===qd||r===Yd)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Xd)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===kd)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===qd)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Yd)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jd||r===Wd||r===Zd)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===jd||r===Wd)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===Zd)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Kd||r===Qd||r===Jd||r===$d||r===tp||r===ep||r===np||r===ip||r===ap||r===sp||r===rp||r===op||r===lp||r===up)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===Kd)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Qd)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Jd)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===$d)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===tp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ep)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===np)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ip)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ap)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===sp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===rp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===op)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===lp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===up)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===uc||r===cp||r===fp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===uc)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===cp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===fp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===px||r===hp||r===dp||r===pp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===uc)return f.COMPRESSED_RED_RGTC1_EXT;if(r===hp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===dp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===pp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Jr?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:a}}class IR extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class rl extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const BR={type:"move"};class Rd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const a=this._hand;if(a)for(const r of e.hand.values())this._getHandJoint(a,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,r){let u=null,f=null,h=null;const d=this._targetRay,g=this._grip,_=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(_&&e.hand){h=!0;for(const C of e.hand.values()){const S=a.getJointPose(C,r),x=this._getHandJoint(_,C);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const v=_.joints["index-finger-tip"],p=_.joints["thumb-tip"],y=v.position.distanceTo(p.position),M=.02,T=.005;_.inputState.pinching&&y>M+T?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!_.inputState.pinching&&y<=M-T&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=a.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(u=a.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(BR)))}return d!==null&&(d.visible=u!==null),g!==null&&(g.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){const r=new rl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[a.jointName]=r,e.add(r)}return e.joints[a.jointName]}}const FR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class GR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a,r){if(this.texture===null){const u=new Wn,f=e.properties.get(u);f.__webglTexture=a.texture,(a.depthNear!=r.depthNear||a.depthFar!=r.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=u}}getMesh(e){if(this.texture!==null&&this.mesh===null){const a=e.cameras[0].viewport,r=new us({vertexShader:FR,fragmentShader:HR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new oi(new vc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class VR extends no{constructor(e,a){super();const r=this;let u=null,f=1,h=null,d="local-floor",g=1,_=null,v=null,p=null,y=null,M=null,T=null;const C=new GR,S=a.getContextAttributes();let x=null,L=null;const U=[],b=[],V=new Ae;let P=null;const z=new Si;z.viewport=new Je;const B=new Si;B.viewport=new Je;const N=[z,B],R=new IR;let F=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let W=U[D];return W===void 0&&(W=new Rd,U[D]=W),W.getTargetRaySpace()},this.getControllerGrip=function(D){let W=U[D];return W===void 0&&(W=new Rd,U[D]=W),W.getGripSpace()},this.getHand=function(D){let W=U[D];return W===void 0&&(W=new Rd,U[D]=W),W.getHandSpace()};function st(D){const W=b.indexOf(D.inputSource);if(W===-1)return;const gt=U[W];gt!==void 0&&(gt.update(D.inputSource,D.frame,_||h),gt.dispatchEvent({type:D.type,data:D.inputSource}))}function vt(){u.removeEventListener("select",st),u.removeEventListener("selectstart",st),u.removeEventListener("selectend",st),u.removeEventListener("squeeze",st),u.removeEventListener("squeezestart",st),u.removeEventListener("squeezeend",st),u.removeEventListener("end",vt),u.removeEventListener("inputsourceschange",dt);for(let D=0;D<U.length;D++){const W=b[D];W!==null&&(b[D]=null,U[D].disconnect(W))}F=null,lt=null,C.reset(),e.setRenderTarget(x),M=null,y=null,p=null,u=null,L=null,fe.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(V.width,V.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){d=D,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(D){_=D},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return p},this.getFrame=function(){return T},this.getSession=function(){return u},this.setSession=async function(D){if(u=D,u!==null){if(x=e.getRenderTarget(),u.addEventListener("select",st),u.addEventListener("selectstart",st),u.addEventListener("selectend",st),u.addEventListener("squeeze",st),u.addEventListener("squeezestart",st),u.addEventListener("squeezeend",st),u.addEventListener("end",vt),u.addEventListener("inputsourceschange",dt),S.xrCompatible!==!0&&await a.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(V),u.renderState.layers===void 0){const W={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,W),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new qs(M.framebufferWidth,M.framebufferHeight,{format:Li,type:Ta,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let W=null,gt=null,ct=null;S.depth&&(ct=S.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,W=S.stencil?$r:jr,gt=S.stencil?Jr:ks);const bt={colorFormat:a.RGBA8,depthFormat:ct,scaleFactor:f};p=new XRWebGLBinding(u,a),y=p.createProjectionLayer(bt),u.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new qs(y.textureWidth,y.textureHeight,{format:Li,type:Ta,depthTexture:new Dx(y.textureWidth,y.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(g),_=null,h=await u.requestReferenceSpace(d),fe.setContext(u),fe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function dt(D){for(let W=0;W<D.removed.length;W++){const gt=D.removed[W],ct=b.indexOf(gt);ct>=0&&(b[ct]=null,U[ct].disconnect(gt))}for(let W=0;W<D.added.length;W++){const gt=D.added[W];let ct=b.indexOf(gt);if(ct===-1){for(let wt=0;wt<U.length;wt++)if(wt>=b.length){b.push(gt),ct=wt;break}else if(b[wt]===null){b[wt]=gt,ct=wt;break}if(ct===-1)break}const bt=U[ct];bt&&bt.connect(gt)}}const k=new tt,at=new tt;function q(D,W,gt){k.setFromMatrixPosition(W.matrixWorld),at.setFromMatrixPosition(gt.matrixWorld);const ct=k.distanceTo(at),bt=W.projectionMatrix.elements,wt=gt.projectionMatrix.elements,Ft=bt[14]/(bt[10]-1),Tt=bt[14]/(bt[10]+1),At=(bt[9]+1)/bt[5],De=(bt[9]-1)/bt[5],Q=(bt[8]-1)/bt[0],rn=(wt[8]+1)/wt[0],ae=Ft*Q,Jt=Ft*rn,Ct=ct/(-Q+rn),xe=Ct*-Q;if(W.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(xe),D.translateZ(Ct),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),bt[10]===-1)D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Kt=Ft+Ct,O=Tt+Ct,A=ae-xe,nt=Jt+(ct-xe),_t=At*Tt/O*Kt,St=De*Tt/O*Kt;D.projectionMatrix.makePerspective(A,nt,_t,St,Kt,O),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function yt(D,W){W===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(W.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(u===null)return;let W=D.near,gt=D.far;C.texture!==null&&(C.depthNear>0&&(W=C.depthNear),C.depthFar>0&&(gt=C.depthFar)),R.near=B.near=z.near=W,R.far=B.far=z.far=gt,(F!==R.near||lt!==R.far)&&(u.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,lt=R.far),z.layers.mask=D.layers.mask|2,B.layers.mask=D.layers.mask|4,R.layers.mask=z.layers.mask|B.layers.mask;const ct=D.parent,bt=R.cameras;yt(R,ct);for(let wt=0;wt<bt.length;wt++)yt(bt[wt],ct);bt.length===2?q(R,z,B):R.projectionMatrix.copy(z.projectionMatrix),pt(D,R,ct)};function pt(D,W,gt){gt===null?D.matrix.copy(W.matrixWorld):(D.matrix.copy(gt.matrixWorld),D.matrix.invert(),D.matrix.multiply(W.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=mp*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(y===null&&M===null))return g},this.setFoveation=function(D){g=D,y!==null&&(y.fixedFoveation=D),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=D)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(R)};let Bt=null;function $t(D,W){if(v=W.getViewerPose(_||h),T=W,v!==null){const gt=v.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let ct=!1;gt.length!==R.cameras.length&&(R.cameras.length=0,ct=!0);for(let wt=0;wt<gt.length;wt++){const Ft=gt[wt];let Tt=null;if(M!==null)Tt=M.getViewport(Ft);else{const De=p.getViewSubImage(y,Ft);Tt=De.viewport,wt===0&&(e.setRenderTargetTextures(L,De.colorTexture,y.ignoreDepthValues?void 0:De.depthStencilTexture),e.setRenderTarget(L))}let At=N[wt];At===void 0&&(At=new Si,At.layers.enable(wt),At.viewport=new Je,N[wt]=At),At.matrix.fromArray(Ft.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Ft.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),wt===0&&(R.matrix.copy(At.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ct===!0&&R.cameras.push(At)}const bt=u.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const wt=p.getDepthInformation(gt[0]);wt&&wt.isValid&&wt.texture&&C.init(e,wt,u.renderState)}}for(let gt=0;gt<U.length;gt++){const ct=b[gt],bt=U[gt];ct!==null&&bt!==void 0&&bt.update(ct,W,_||h)}Bt&&Bt(D,W),W.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:W}),T=null}const fe=new Cx;fe.setAnimationLoop($t),this.setAnimationLoop=function(D){Bt=D},this.dispose=function(){}}}const Is=new Ki,XR=new Ze;function kR(o,e){function a(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function r(S,x){x.color.getRGB(S.fogColor.value,bx(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function u(S,x,L,U,b){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(S,x):x.isMeshToonMaterial?(f(S,x),p(S,x)):x.isMeshPhongMaterial?(f(S,x),v(S,x)):x.isMeshStandardMaterial?(f(S,x),y(S,x),x.isMeshPhysicalMaterial&&M(S,x,b)):x.isMeshMatcapMaterial?(f(S,x),T(S,x)):x.isMeshDepthMaterial?f(S,x):x.isMeshDistanceMaterial?(f(S,x),C(S,x)):x.isMeshNormalMaterial?f(S,x):x.isLineBasicMaterial?(h(S,x),x.isLineDashedMaterial&&d(S,x)):x.isPointsMaterial?g(S,x,L,U):x.isSpriteMaterial?_(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,a(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,a(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,a(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===jn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,a(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===jn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,a(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,a(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,a(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const L=e.get(x),U=L.envMap,b=L.envMapRotation;U&&(S.envMap.value=U,Is.copy(b),Is.x*=-1,Is.y*=-1,Is.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),S.envMapRotation.value.setFromMatrix4(XR.makeRotationFromEuler(Is)),S.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,a(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,a(x.aoMap,S.aoMapTransform))}function h(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,a(x.map,S.mapTransform))}function d(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function g(S,x,L,U){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*L,S.scale.value=U*.5,x.map&&(S.map.value=x.map,a(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,a(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function _(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,a(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,a(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function v(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function p(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function y(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,a(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,a(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function M(S,x,L){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,a(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,a(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,a(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,a(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,a(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===jn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,a(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,a(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,a(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,a(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,a(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,a(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,a(x.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,x){x.matcap&&(S.matcap.value=x.matcap)}function C(S,x){const L=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function qR(o,e,a,r){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(L,U){const b=U.program;r.uniformBlockBinding(L,b)}function _(L,U){let b=u[L.id];b===void 0&&(T(L),b=v(L),u[L.id]=b,L.addEventListener("dispose",S));const V=U.program;r.updateUBOMapping(L,V);const P=e.render.frame;f[L.id]!==P&&(y(L),f[L.id]=P)}function v(L){const U=p();L.__bindingPointIndex=U;const b=o.createBuffer(),V=L.__size,P=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,b),o.bufferData(o.UNIFORM_BUFFER,V,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,b),b}function p(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const U=u[L.id],b=L.uniforms,V=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let P=0,z=b.length;P<z;P++){const B=Array.isArray(b[P])?b[P]:[b[P]];for(let N=0,R=B.length;N<R;N++){const F=B[N];if(M(F,P,N,V)===!0){const lt=F.__offset,st=Array.isArray(F.value)?F.value:[F.value];let vt=0;for(let dt=0;dt<st.length;dt++){const k=st[dt],at=C(k);typeof k=="number"||typeof k=="boolean"?(F.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,lt+vt,F.__data)):k.isMatrix3?(F.__data[0]=k.elements[0],F.__data[1]=k.elements[1],F.__data[2]=k.elements[2],F.__data[3]=0,F.__data[4]=k.elements[3],F.__data[5]=k.elements[4],F.__data[6]=k.elements[5],F.__data[7]=0,F.__data[8]=k.elements[6],F.__data[9]=k.elements[7],F.__data[10]=k.elements[8],F.__data[11]=0):(k.toArray(F.__data,vt),vt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,lt,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,U,b,V){const P=L.value,z=U+"_"+b;if(V[z]===void 0)return typeof P=="number"||typeof P=="boolean"?V[z]=P:V[z]=P.clone(),!0;{const B=V[z];if(typeof P=="number"||typeof P=="boolean"){if(B!==P)return V[z]=P,!0}else if(B.equals(P)===!1)return B.copy(P),!0}return!1}function T(L){const U=L.uniforms;let b=0;const V=16;for(let z=0,B=U.length;z<B;z++){const N=Array.isArray(U[z])?U[z]:[U[z]];for(let R=0,F=N.length;R<F;R++){const lt=N[R],st=Array.isArray(lt.value)?lt.value:[lt.value];for(let vt=0,dt=st.length;vt<dt;vt++){const k=st[vt],at=C(k),q=b%V,yt=q%at.boundary,pt=q+yt;b+=yt,pt!==0&&V-pt<at.storage&&(b+=V-pt),lt.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=b,b+=at.storage}}}const P=b%V;return P>0&&(b+=V-P),L.__size=b,L.__cache={},this}function C(L){const U={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(U.boundary=4,U.storage=4):L.isVector2?(U.boundary=8,U.storage=8):L.isVector3||L.isColor?(U.boundary=16,U.storage=12):L.isVector4?(U.boundary=16,U.storage=16):L.isMatrix3?(U.boundary=48,U.storage=48):L.isMatrix4?(U.boundary=64,U.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),U}function S(L){const U=L.target;U.removeEventListener("dispose",S);const b=h.indexOf(U.__bindingPointIndex);h.splice(b,1),o.deleteBuffer(u[U.id]),delete u[U.id],delete f[U.id]}function x(){for(const L in u)o.deleteBuffer(u[L]);h=[],u={},f={}}return{bind:g,update:_,dispose:x}}class YR{constructor(e={}){const{canvas:a=OE(),context:r=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),C=new Int32Array(4);let S=null,x=null;const L=[],U=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yi,this.toneMapping=os,this.toneMappingExposure=1;const b=this;let V=!1,P=0,z=0,B=null,N=-1,R=null;const F=new Je,lt=new Je;let st=null;const vt=new Me(0);let dt=0,k=a.width,at=a.height,q=1,yt=null,pt=null;const Bt=new Je(0,0,k,at),$t=new Je(0,0,k,at);let fe=!1;const D=new Ap;let W=!1,gt=!1;const ct=new Ze,bt=new Ze,wt=new tt,Ft=new Je,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function De(){return B===null?q:1}let Q=r;function rn(w,Z){return a.getContext(w,Z)}try{const w={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${xp}`),a.addEventListener("webglcontextlost",xt,!1),a.addEventListener("webglcontextrestored",Lt,!1),a.addEventListener("webglcontextcreationerror",It,!1),Q===null){const Z="webgl2";if(Q=rn(Z,w),Q===null)throw rn(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ae,Jt,Ct,xe,Kt,O,A,nt,_t,St,mt,jt,Nt,zt,ge,Mt,Vt,te,ne,Gt,me,oe,Be,G;function Ut(){ae=new Qb(Q),ae.init(),oe=new PR(Q,ae),Jt=new qb(Q,ae,e,oe),Ct=new LR(Q,ae),Jt.reverseDepthBuffer&&y&&Ct.buffers.depth.setReversed(!0),xe=new tA(Q),Kt=new vR,O=new zR(Q,ae,Ct,Kt,Jt,oe,xe),A=new jb(b),nt=new Kb(b),_t=new oT(Q),Be=new Xb(Q,_t),St=new Jb(Q,_t,xe,Be),mt=new nA(Q,St,_t,xe),ne=new eA(Q,Jt,O),Mt=new Yb(Kt),jt=new _R(b,A,nt,ae,Jt,Be,Mt),Nt=new kR(b,Kt),zt=new yR,ge=new AR(ae),te=new Vb(b,A,nt,Ct,mt,M,g),Vt=new NR(b,mt,Jt),G=new qR(Q,xe,Jt,Ct),Gt=new kb(Q,ae,xe),me=new $b(Q,ae,xe),xe.programs=jt.programs,b.capabilities=Jt,b.extensions=ae,b.properties=Kt,b.renderLists=zt,b.shadowMap=Vt,b.state=Ct,b.info=xe}Ut();const ut=new VR(b,Q);this.xr=ut,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(k,at,!1))},this.getSize=function(w){return w.set(k,at)},this.setSize=function(w,Z,rt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,at=Z,a.width=Math.floor(w*q),a.height=Math.floor(Z*q),rt===!0&&(a.style.width=w+"px",a.style.height=Z+"px"),this.setViewport(0,0,w,Z)},this.getDrawingBufferSize=function(w){return w.set(k*q,at*q).floor()},this.setDrawingBufferSize=function(w,Z,rt){k=w,at=Z,q=rt,a.width=Math.floor(w*rt),a.height=Math.floor(Z*rt),this.setViewport(0,0,w,Z)},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(Bt)},this.setViewport=function(w,Z,rt,ot){w.isVector4?Bt.set(w.x,w.y,w.z,w.w):Bt.set(w,Z,rt,ot),Ct.viewport(F.copy(Bt).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy($t)},this.setScissor=function(w,Z,rt,ot){w.isVector4?$t.set(w.x,w.y,w.z,w.w):$t.set(w,Z,rt,ot),Ct.scissor(lt.copy($t).multiplyScalar(q).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){Ct.setScissorTest(fe=w)},this.setOpaqueSort=function(w){yt=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor.apply(te,arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha.apply(te,arguments)},this.clear=function(w=!0,Z=!0,rt=!0){let ot=0;if(w){let K=!1;if(B!==null){const Et=B.texture.format;K=Et===bp||Et===Tp||Et===Ep}if(K){const Et=B.texture.type,Ot=Et===Ta||Et===ks||Et===ol||Et===Jr||Et===Sp||Et===Mp,qt=te.getClearColor(),Yt=te.getClearAlpha(),Qt=qt.r,Wt=qt.g,Pt=qt.b;Ot?(T[0]=Qt,T[1]=Wt,T[2]=Pt,T[3]=Yt,Q.clearBufferuiv(Q.COLOR,0,T)):(C[0]=Qt,C[1]=Wt,C[2]=Pt,C[3]=Yt,Q.clearBufferiv(Q.COLOR,0,C))}else ot|=Q.COLOR_BUFFER_BIT}Z&&(ot|=Q.DEPTH_BUFFER_BIT),rt&&(ot|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",xt,!1),a.removeEventListener("webglcontextrestored",Lt,!1),a.removeEventListener("webglcontextcreationerror",It,!1),zt.dispose(),ge.dispose(),Kt.dispose(),A.dispose(),nt.dispose(),mt.dispose(),Be.dispose(),G.dispose(),jt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",bn),ut.removeEventListener("sessionend",dl),Qi.stop()};function xt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const w=xe.autoReset,Z=Vt.enabled,rt=Vt.autoUpdate,ot=Vt.needsUpdate,K=Vt.type;Ut(),xe.autoReset=w,Vt.enabled=Z,Vt.autoUpdate=rt,Vt.needsUpdate=ot,Vt.type=K}function It(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){const Z=w.target;Z.removeEventListener("dispose",se),Ye(Z)}function Ye(w){hn(w),Kt.remove(w)}function hn(w){const Z=Kt.get(w).programs;Z!==void 0&&(Z.forEach(function(rt){jt.releaseProgram(rt)}),w.isShaderMaterial&&jt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Z,rt,ot,K,Et){Z===null&&(Z=Tt);const Ot=K.isMesh&&K.matrixWorld.determinant()<0,qt=yc(w,Z,rt,ot,K);Ct.setMaterial(ot,Ot);let Yt=rt.index,Qt=1;if(ot.wireframe===!0){if(Yt=St.getWireframeAttribute(rt),Yt===void 0)return;Qt=2}const Wt=rt.drawRange,Pt=rt.attributes.position;let de=Wt.start*Qt,Le=(Wt.start+Wt.count)*Qt;Et!==null&&(de=Math.max(de,Et.start*Qt),Le=Math.min(Le,(Et.start+Et.count)*Qt)),Yt!==null?(de=Math.max(de,0),Le=Math.min(Le,Yt.count)):Pt!=null&&(de=Math.max(de,0),Le=Math.min(Le,Pt.count));const Ge=Le-de;if(Ge<0||Ge===1/0)return;Be.setup(K,ot,qt,rt,Yt);let An,Re=Gt;if(Yt!==null&&(An=_t.get(Yt),Re=me,Re.setIndex(An)),K.isMesh)ot.wireframe===!0?(Ct.setLineWidth(ot.wireframeLinewidth*De()),Re.setMode(Q.LINES)):Re.setMode(Q.TRIANGLES);else if(K.isLine){let kt=ot.linewidth;kt===void 0&&(kt=1),Ct.setLineWidth(kt*De()),K.isLineSegments?Re.setMode(Q.LINES):K.isLineLoop?Re.setMode(Q.LINE_LOOP):Re.setMode(Q.LINE_STRIP)}else K.isPoints?Re.setMode(Q.POINTS):K.isSprite&&Re.setMode(Q.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Re.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Re.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const kt=K._multiDrawStarts,Hn=K._multiDrawCounts,Te=K._multiDrawCount,on=Yt?_t.get(Yt).bytesPerElement:1,Zn=Kt.get(ot).currentProgram.getUniforms();for(let ln=0;ln<Te;ln++)Zn.setValue(Q,"_gl_DrawID",ln),Re.render(kt[ln]/on,Hn[ln])}else if(K.isInstancedMesh)Re.renderInstances(de,Ge,K.count);else if(rt.isInstancedBufferGeometry){const kt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Hn=Math.min(rt.instanceCount,kt);Re.renderInstances(de,Ge,Hn)}else Re.render(de,Ge)};function Ee(w,Z,rt){w.transparent===!0&&w.side===ya&&w.forceSinglePass===!1?(w.side=jn,w.needsUpdate=!0,$i(w,Z,rt),w.side=ls,w.needsUpdate=!0,$i(w,Z,rt),w.side=ya):$i(w,Z,rt)}this.compile=function(w,Z,rt=null){rt===null&&(rt=w),x=ge.get(rt),x.init(Z),U.push(x),rt.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),w!==rt&&w.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights();const ot=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Et=K.material;if(Et)if(Array.isArray(Et))for(let Ot=0;Ot<Et.length;Ot++){const qt=Et[Ot];Ee(qt,rt,K),ot.add(qt)}else Ee(Et,rt,K),ot.add(Et)}),U.pop(),x=null,ot},this.compileAsync=function(w,Z,rt=null){const ot=this.compile(w,Z,rt);return new Promise(K=>{function Et(){if(ot.forEach(function(Ot){Kt.get(Ot).currentProgram.isReady()&&ot.delete(Ot)}),ot.size===0){K(w);return}setTimeout(Et,10)}ae.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let qe=null;function dn(w){qe&&qe(w)}function bn(){Qi.stop()}function dl(){Qi.start()}const Qi=new Cx;Qi.setAnimationLoop(dn),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(w){qe=w,ut.setAnimationLoop(w),w===null?Qi.stop():Qi.start()},ut.addEventListener("sessionstart",bn),ut.addEventListener("sessionend",dl),this.render=function(w,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Z),Z=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,Z,B),x=ge.get(w,U.length),x.init(Z),U.push(x),bt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),D.setFromProjectionMatrix(bt),gt=this.localClippingEnabled,W=Mt.init(this.clippingPlanes,gt),S=zt.get(w,L.length),S.init(),L.push(S),ut.enabled===!0&&ut.isPresenting===!0){const Et=b.xr.getDepthSensingMesh();Et!==null&&so(Et,Z,-1/0,b.sortObjects)}so(w,Z,0,b.sortObjects),S.finish(),b.sortObjects===!0&&S.sort(yt,pt),At=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,At&&te.addToRenderList(S,w),this.info.render.frame++,W===!0&&Mt.beginShadows();const rt=x.state.shadowsArray;Vt.render(rt,w,Z),W===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=S.opaque,K=S.transmissive;if(x.setupLights(),Z.isArrayCamera){const Et=Z.cameras;if(K.length>0)for(let Ot=0,qt=Et.length;Ot<qt;Ot++){const Yt=Et[Ot];fs(ot,K,w,Yt)}At&&te.render(w);for(let Ot=0,qt=Et.length;Ot<qt;Ot++){const Yt=Et[Ot];cs(S,w,Yt,Yt.viewport)}}else K.length>0&&fs(ot,K,w,Z),At&&te.render(w),cs(S,w,Z);B!==null&&(O.updateMultisampleRenderTarget(B),O.updateRenderTargetMipmap(B)),w.isScene===!0&&w.onAfterRender(b,w,Z),Be.resetDefaultState(),N=-1,R=null,U.pop(),U.length>0?(x=U[U.length-1],W===!0&&Mt.setGlobalState(b.clippingPlanes,x.state.camera)):x=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function so(w,Z,rt,ot){if(w.visible===!1)return;if(w.layers.test(Z.layers)){if(w.isGroup)rt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Z);else if(w.isLight)x.pushLight(w),w.castShadow&&x.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||D.intersectsSprite(w)){ot&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(bt);const Ot=mt.update(w),qt=w.material;qt.visible&&S.push(w,Ot,qt,rt,Ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||D.intersectsObject(w))){const Ot=mt.update(w),qt=w.material;if(ot&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Ft.copy(Ot.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(bt)),Array.isArray(qt)){const Yt=Ot.groups;for(let Qt=0,Wt=Yt.length;Qt<Wt;Qt++){const Pt=Yt[Qt],de=qt[Pt.materialIndex];de&&de.visible&&S.push(w,Ot,de,rt,Ft.z,Pt)}}else qt.visible&&S.push(w,Ot,qt,rt,Ft.z,null)}}const Et=w.children;for(let Ot=0,qt=Et.length;Ot<qt;Ot++)so(Et[Ot],Z,rt,ot)}function cs(w,Z,rt,ot){const K=w.opaque,Et=w.transmissive,Ot=w.transparent;x.setupLightsView(rt),W===!0&&Mt.setGlobalState(b.clippingPlanes,rt),ot&&Ct.viewport(F.copy(ot)),K.length>0&&Ji(K,Z,rt),Et.length>0&&Ji(Et,Z,rt),Ot.length>0&&Ji(Ot,Z,rt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function fs(w,Z,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ot.id]===void 0&&(x.state.transmissionRenderTarget[ot.id]=new qs(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?ll:Ta,minFilter:Xs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const Et=x.state.transmissionRenderTarget[ot.id],Ot=ot.viewport||F;Et.setSize(Ot.z,Ot.w);const qt=b.getRenderTarget();b.setRenderTarget(Et),b.getClearColor(vt),dt=b.getClearAlpha(),dt<1&&b.setClearColor(16777215,.5),b.clear(),At&&te.render(rt);const Yt=b.toneMapping;b.toneMapping=os;const Qt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),x.setupLightsView(ot),W===!0&&Mt.setGlobalState(b.clippingPlanes,ot),Ji(w,rt,ot),O.updateMultisampleRenderTarget(Et),O.updateRenderTargetMipmap(Et),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Pt=0,de=Z.length;Pt<de;Pt++){const Le=Z[Pt],Ge=Le.object,An=Le.geometry,Re=Le.material,kt=Le.group;if(Re.side===ya&&Ge.layers.test(ot.layers)){const Hn=Re.side;Re.side=jn,Re.needsUpdate=!0,Pi(Ge,rt,ot,An,Re,kt),Re.side=Hn,Re.needsUpdate=!0,Wt=!0}}Wt===!0&&(O.updateMultisampleRenderTarget(Et),O.updateRenderTargetMipmap(Et))}b.setRenderTarget(qt),b.setClearColor(vt,dt),Qt!==void 0&&(ot.viewport=Qt),b.toneMapping=Yt}function Ji(w,Z,rt){const ot=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Et=w.length;K<Et;K++){const Ot=w[K],qt=Ot.object,Yt=Ot.geometry,Qt=ot===null?Ot.material:ot,Wt=Ot.group;qt.layers.test(rt.layers)&&Pi(qt,Z,rt,Yt,Qt,Wt)}}function Pi(w,Z,rt,ot,K,Et){w.onBeforeRender(b,Z,rt,ot,K,Et),w.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(b,Z,rt,ot,w,Et),K.transparent===!0&&K.side===ya&&K.forceSinglePass===!1?(K.side=jn,K.needsUpdate=!0,b.renderBufferDirect(rt,Z,ot,K,w,Et),K.side=ls,K.needsUpdate=!0,b.renderBufferDirect(rt,Z,ot,K,w,Et),K.side=ya):b.renderBufferDirect(rt,Z,ot,K,w,Et),w.onAfterRender(b,Z,rt,ot,K,Et)}function $i(w,Z,rt){Z.isScene!==!0&&(Z=Tt);const ot=Kt.get(w),K=x.state.lights,Et=x.state.shadowsArray,Ot=K.state.version,qt=jt.getParameters(w,K.state,Et,Z,rt),Yt=jt.getProgramCacheKey(qt);let Qt=ot.programs;ot.environment=w.isMeshStandardMaterial?Z.environment:null,ot.fog=Z.fog,ot.envMap=(w.isMeshStandardMaterial?nt:A).get(w.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&w.envMap===null?Z.environmentRotation:w.envMapRotation,Qt===void 0&&(w.addEventListener("dispose",se),Qt=new Map,ot.programs=Qt);let Wt=Qt.get(Yt);if(Wt!==void 0){if(ot.currentProgram===Wt&&ot.lightsStateVersion===Ot)return ro(w,qt),Wt}else qt.uniforms=jt.getUniforms(w),w.onBeforeCompile(qt,b),Wt=jt.acquireProgram(qt,Yt),Qt.set(Yt,Wt),ot.uniforms=qt.uniforms;const Pt=ot.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=Mt.uniform),ro(w,qt),ot.needsLights=oo(w),ot.lightsStateVersion=Ot,ot.needsLights&&(Pt.ambientLightColor.value=K.state.ambient,Pt.lightProbe.value=K.state.probe,Pt.directionalLights.value=K.state.directional,Pt.directionalLightShadows.value=K.state.directionalShadow,Pt.spotLights.value=K.state.spot,Pt.spotLightShadows.value=K.state.spotShadow,Pt.rectAreaLights.value=K.state.rectArea,Pt.ltc_1.value=K.state.rectAreaLTC1,Pt.ltc_2.value=K.state.rectAreaLTC2,Pt.pointLights.value=K.state.point,Pt.pointLightShadows.value=K.state.pointShadow,Pt.hemisphereLights.value=K.state.hemi,Pt.directionalShadowMap.value=K.state.directionalShadowMap,Pt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Pt.spotShadowMap.value=K.state.spotShadowMap,Pt.spotLightMatrix.value=K.state.spotLightMatrix,Pt.spotLightMap.value=K.state.spotLightMap,Pt.pointShadowMap.value=K.state.pointShadowMap,Pt.pointShadowMatrix.value=K.state.pointShadowMatrix),ot.currentProgram=Wt,ot.uniformsList=null,Wt}function ba(w){if(w.uniformsList===null){const Z=w.currentProgram.getUniforms();w.uniformsList=cc.seqWithValue(Z.seq,w.uniforms)}return w.uniformsList}function ro(w,Z){const rt=Kt.get(w);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function yc(w,Z,rt,ot,K){Z.isScene!==!0&&(Z=Tt),O.resetTextureUnits();const Et=Z.fog,Ot=ot.isMeshStandardMaterial?Z.environment:null,qt=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:eo,Yt=(ot.isMeshStandardMaterial?nt:A).get(ot.envMap||Ot),Qt=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Wt=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Pt=!!rt.morphAttributes.position,de=!!rt.morphAttributes.normal,Le=!!rt.morphAttributes.color;let Ge=os;ot.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ge=b.toneMapping);const An=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Re=An!==void 0?An.length:0,kt=Kt.get(ot),Hn=x.state.lights;if(W===!0&&(gt===!0||w!==R)){const Un=w===R&&ot.id===N;Mt.setState(ot,w,Un)}let Te=!1;ot.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Hn.state.version||kt.outputColorSpace!==qt||K.isBatchedMesh&&kt.batching===!1||!K.isBatchedMesh&&kt.batching===!0||K.isBatchedMesh&&kt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&kt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&kt.instancing===!1||!K.isInstancedMesh&&kt.instancing===!0||K.isSkinnedMesh&&kt.skinning===!1||!K.isSkinnedMesh&&kt.skinning===!0||K.isInstancedMesh&&kt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&kt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&kt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&kt.instancingMorph===!1&&K.morphTexture!==null||kt.envMap!==Yt||ot.fog===!0&&kt.fog!==Et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Mt.numPlanes||kt.numIntersection!==Mt.numIntersection)||kt.vertexAlphas!==Qt||kt.vertexTangents!==Wt||kt.morphTargets!==Pt||kt.morphNormals!==de||kt.morphColors!==Le||kt.toneMapping!==Ge||kt.morphTargetsCount!==Re)&&(Te=!0):(Te=!0,kt.__version=ot.version);let on=kt.currentProgram;Te===!0&&(on=$i(ot,Z,K));let Zn=!1,ln=!1,ui=!1;const re=on.getUniforms(),Kn=kt.uniforms;if(Ct.useProgram(on.program)&&(Zn=!0,ln=!0,ui=!0),ot.id!==N&&(N=ot.id,ln=!0),Zn||R!==w){Ct.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),PE(ct),IE(ct),re.setValue(Q,"projectionMatrix",ct)):re.setValue(Q,"projectionMatrix",w.projectionMatrix),re.setValue(Q,"viewMatrix",w.matrixWorldInverse);const Rn=re.map.cameraPosition;Rn!==void 0&&Rn.setValue(Q,wt.setFromMatrixPosition(w.matrixWorld)),Jt.logarithmicDepthBuffer&&re.setValue(Q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&re.setValue(Q,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,ln=!0,ui=!0)}if(K.isSkinnedMesh){re.setOptional(Q,K,"bindMatrix"),re.setOptional(Q,K,"bindMatrixInverse");const Un=K.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),re.setValue(Q,"boneTexture",Un.boneTexture,O))}K.isBatchedMesh&&(re.setOptional(Q,K,"batchingTexture"),re.setValue(Q,"batchingTexture",K._matricesTexture,O),re.setOptional(Q,K,"batchingIdTexture"),re.setValue(Q,"batchingIdTexture",K._indirectTexture,O),re.setOptional(Q,K,"batchingColorTexture"),K._colorsTexture!==null&&re.setValue(Q,"batchingColorTexture",K._colorsTexture,O));const Aa=rt.morphAttributes;if((Aa.position!==void 0||Aa.normal!==void 0||Aa.color!==void 0)&&ne.update(K,rt,on),(ln||kt.receiveShadow!==K.receiveShadow)&&(kt.receiveShadow=K.receiveShadow,re.setValue(Q,"receiveShadow",K.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(Kn.envMap.value=Yt,Kn.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Z.environment!==null&&(Kn.envMapIntensity.value=Z.environmentIntensity),ln&&(re.setValue(Q,"toneMappingExposure",b.toneMappingExposure),kt.needsLights&&pl(Kn,ui),Et&&ot.fog===!0&&Nt.refreshFogUniforms(Kn,Et),Nt.refreshMaterialUniforms(Kn,ot,q,at,x.state.transmissionRenderTarget[w.id]),cc.upload(Q,ba(kt),Kn,O)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(cc.upload(Q,ba(kt),Kn,O),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&re.setValue(Q,"center",K.center),re.setValue(Q,"modelViewMatrix",K.modelViewMatrix),re.setValue(Q,"normalMatrix",K.normalMatrix),re.setValue(Q,"modelMatrix",K.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Un=ot.uniformsGroups;for(let Rn=0,Ln=Un.length;Rn<Ln;Rn++){const ml=Un[Rn];G.update(ml,on),G.bind(ml,on)}}return on}function pl(w,Z){w.ambientLightColor.needsUpdate=Z,w.lightProbe.needsUpdate=Z,w.directionalLights.needsUpdate=Z,w.directionalLightShadows.needsUpdate=Z,w.pointLights.needsUpdate=Z,w.pointLightShadows.needsUpdate=Z,w.spotLights.needsUpdate=Z,w.spotLightShadows.needsUpdate=Z,w.rectAreaLights.needsUpdate=Z,w.hemisphereLights.needsUpdate=Z}function oo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(w,Z,rt){Kt.get(w.texture).__webglTexture=Z,Kt.get(w.depthTexture).__webglTexture=rt;const ot=Kt.get(w);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=rt===void 0,ot.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,Z){const rt=Kt.get(w);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(w,Z=0,rt=0){B=w,P=Z,z=rt;let ot=!0,K=null,Et=!1,Ot=!1;if(w){const Yt=Kt.get(w);if(Yt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(Q.FRAMEBUFFER,null),ot=!1;else if(Yt.__webglFramebuffer===void 0)O.setupRenderTarget(w);else if(Yt.__hasExternalTextures)O.rebindTextures(w,Kt.get(w.texture).__webglTexture,Kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Pt=w.depthTexture;if(Yt.__boundDepthTexture!==Pt){if(Pt!==null&&Kt.has(Pt)&&(w.width!==Pt.image.width||w.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(w)}}const Qt=w.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ot=!0);const Wt=Kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[Z])?K=Wt[Z][rt]:K=Wt[Z],Et=!0):w.samples>0&&O.useMultisampledRTT(w)===!1?K=Kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?K=Wt[rt]:K=Wt,F.copy(w.viewport),lt.copy(w.scissor),st=w.scissorTest}else F.copy(Bt).multiplyScalar(q).floor(),lt.copy($t).multiplyScalar(q).floor(),st=fe;if(Ct.bindFramebuffer(Q.FRAMEBUFFER,K)&&ot&&Ct.drawBuffers(w,K),Ct.viewport(F),Ct.scissor(lt),Ct.setScissorTest(st),Et){const Yt=Kt.get(w.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Yt.__webglTexture,rt)}else if(Ot){const Yt=Kt.get(w.texture),Qt=Z||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Yt.__webglTexture,rt||0,Qt)}N=-1},this.readRenderTargetPixels=function(w,Z,rt,ot,K,Et,Ot){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(qt=qt[Ot]),qt){Ct.bindFramebuffer(Q.FRAMEBUFFER,qt);try{const Yt=w.texture,Qt=Yt.format,Wt=Yt.type;if(!Jt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=w.width-ot&&rt>=0&&rt<=w.height-K&&Q.readPixels(Z,rt,ot,K,oe.convert(Qt),oe.convert(Wt),Et)}finally{const Yt=B!==null?Kt.get(B).__webglFramebuffer:null;Ct.bindFramebuffer(Q.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(w,Z,rt,ot,K,Et,Ot){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(qt=qt[Ot]),qt){const Yt=w.texture,Qt=Yt.format,Wt=Yt.type;if(!Jt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=w.width-ot&&rt>=0&&rt<=w.height-K){Ct.bindFramebuffer(Q.FRAMEBUFFER,qt);const Pt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Pt),Q.bufferData(Q.PIXEL_PACK_BUFFER,Et.byteLength,Q.STREAM_READ),Q.readPixels(Z,rt,ot,K,oe.convert(Qt),oe.convert(Wt),0);const de=B!==null?Kt.get(B).__webglFramebuffer:null;Ct.bindFramebuffer(Q.FRAMEBUFFER,de);const Le=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await zE(Q,Le,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Pt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Et),Q.deleteBuffer(Pt),Q.deleteSync(Le),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,Z=null,rt=0){w.isTexture!==!0&&(al("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,w=arguments[1]);const ot=Math.pow(2,-rt),K=Math.floor(w.image.width*ot),Et=Math.floor(w.image.height*ot),Ot=Z!==null?Z.x:0,qt=Z!==null?Z.y:0;O.setTexture2D(w,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,rt,0,0,Ot,qt,K,Et),Ct.unbindTexture()},this.copyTextureToTexture=function(w,Z,rt=null,ot=null,K=0){w.isTexture!==!0&&(al("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,w=arguments[1],Z=arguments[2],K=arguments[3]||0,rt=null);let Et,Ot,qt,Yt,Qt,Wt,Pt,de,Le;const Ge=w.isCompressedTexture?w.mipmaps[K]:w.image;rt!==null?(Et=rt.max.x-rt.min.x,Ot=rt.max.y-rt.min.y,qt=rt.isBox3?rt.max.z-rt.min.z:1,Yt=rt.min.x,Qt=rt.min.y,Wt=rt.isBox3?rt.min.z:0):(Et=Ge.width,Ot=Ge.height,qt=Ge.depth||1,Yt=0,Qt=0,Wt=0),ot!==null?(Pt=ot.x,de=ot.y,Le=ot.z):(Pt=0,de=0,Le=0);const An=oe.convert(Z.format),Re=oe.convert(Z.type);let kt;Z.isData3DTexture?(O.setTexture3D(Z,0),kt=Q.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(O.setTexture2DArray(Z,0),kt=Q.TEXTURE_2D_ARRAY):(O.setTexture2D(Z,0),kt=Q.TEXTURE_2D),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,Z.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,Z.unpackAlignment);const Hn=Q.getParameter(Q.UNPACK_ROW_LENGTH),Te=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),on=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Zn=Q.getParameter(Q.UNPACK_SKIP_ROWS),ln=Q.getParameter(Q.UNPACK_SKIP_IMAGES);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Ge.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ge.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Yt),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Qt),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,Wt);const ui=w.isDataArrayTexture||w.isData3DTexture,re=Z.isDataArrayTexture||Z.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Kn=Kt.get(w),Aa=Kt.get(Z),Un=Kt.get(Kn.__renderTarget),Rn=Kt.get(Aa.__renderTarget);Ct.bindFramebuffer(Q.READ_FRAMEBUFFER,Un.__webglFramebuffer),Ct.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let Ln=0;Ln<qt;Ln++)ui&&Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Kt.get(w).__webglTexture,K,Wt+Ln),w.isDepthTexture?(re&&Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Kt.get(Z).__webglTexture,K,Le+Ln),Q.blitFramebuffer(Yt,Qt,Et,Ot,Pt,de,Et,Ot,Q.DEPTH_BUFFER_BIT,Q.NEAREST)):re?Q.copyTexSubImage3D(kt,K,Pt,de,Le+Ln,Yt,Qt,Et,Ot):Q.copyTexSubImage2D(kt,K,Pt,de,Le+Ln,Yt,Qt,Et,Ot);Ct.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else re?w.isDataTexture||w.isData3DTexture?Q.texSubImage3D(kt,K,Pt,de,Le,Et,Ot,qt,An,Re,Ge.data):Z.isCompressedArrayTexture?Q.compressedTexSubImage3D(kt,K,Pt,de,Le,Et,Ot,qt,An,Ge.data):Q.texSubImage3D(kt,K,Pt,de,Le,Et,Ot,qt,An,Re,Ge):w.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,K,Pt,de,Et,Ot,An,Re,Ge.data):w.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,K,Pt,de,Ge.width,Ge.height,An,Ge.data):Q.texSubImage2D(Q.TEXTURE_2D,K,Pt,de,Et,Ot,An,Re,Ge);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Hn),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Te),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,on),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Zn),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,ln),K===0&&Z.generateMipmaps&&Q.generateMipmap(kt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,Z,rt=null,ot=null,K=0){return w.isTexture!==!0&&(al("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,ot=arguments[1]||null,w=arguments[2],Z=arguments[3],K=arguments[4]||0),al('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,Z,rt,ot,K)},this.initRenderTarget=function(w){Kt.get(w).__webglFramebuffer===void 0&&O.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?O.setTextureCube(w,0):w.isData3DTexture?O.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?O.setTexture2DArray(w,0):O.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){P=0,z=0,B=null,Ct.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ma}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const a=this.getContext();a.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(e),a.unpackColorSpace=Ce._getUnpackColorSpace()}}class Cp{constructor(e,a=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=a}clone(){return new Cp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jR extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class zx extends io{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jv=new Ze,_p=new yx,ic=new _c,ac=new tt;class WR extends Tn{constructor(e=new Mi,a=new zx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=a,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,a){const r=this.geometry,u=this.matrixWorld,f=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ic.copy(r.boundingSphere),ic.applyMatrix4(u),ic.radius+=f,e.ray.intersectsSphere(ic)===!1)return;jv.copy(u).invert(),_p.copy(e.ray).applyMatrix4(jv);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,_=r.index,p=r.attributes.position;if(_!==null){const y=Math.max(0,h.start),M=Math.min(_.count,h.start+h.count);for(let T=y,C=M;T<C;T++){const S=_.getX(T);ac.fromBufferAttribute(p,S),Wv(ac,S,g,u,e,a,this)}}else{const y=Math.max(0,h.start),M=Math.min(p.count,h.start+h.count);for(let T=y,C=M;T<C;T++)ac.fromBufferAttribute(p,T),Wv(ac,T,g,u,e,a,this)}}updateMorphTargets(){const a=this.geometry.morphAttributes,r=Object.keys(a);if(r.length>0){const u=a[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Wv(o,e,a,r,u,f,h){const d=_p.distanceSqToPoint(o);if(d<a){const g=new tt;_p.closestPointToPoint(o,g),g.applyMatrix4(r);const _=u.ray.origin.distanceTo(g);if(_<u.near||_>u.far)return;f.push({distance:_,distanceToRay:Math.sqrt(d),point:g,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class wp extends Mi{constructor(e=[],a=[],r=1,u=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:a,radius:r,detail:u};const f=[],h=[];d(u),_(r),v(),this.setAttribute("position",new Nn(f,3)),this.setAttribute("normal",new Nn(f.slice(),3)),this.setAttribute("uv",new Nn(h,2)),u===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const U=new tt,b=new tt,V=new tt;for(let P=0;P<a.length;P+=3)M(a[P+0],U),M(a[P+1],b),M(a[P+2],V),g(U,b,V,L)}function g(L,U,b,V){const P=V+1,z=[];for(let B=0;B<=P;B++){z[B]=[];const N=L.clone().lerp(b,B/P),R=U.clone().lerp(b,B/P),F=P-B;for(let lt=0;lt<=F;lt++)lt===0&&B===P?z[B][lt]=N:z[B][lt]=N.clone().lerp(R,lt/F)}for(let B=0;B<P;B++)for(let N=0;N<2*(P-B)-1;N++){const R=Math.floor(N/2);N%2===0?(y(z[B][R+1]),y(z[B+1][R]),y(z[B][R])):(y(z[B][R+1]),y(z[B+1][R+1]),y(z[B+1][R]))}}function _(L){const U=new tt;for(let b=0;b<f.length;b+=3)U.x=f[b+0],U.y=f[b+1],U.z=f[b+2],U.normalize().multiplyScalar(L),f[b+0]=U.x,f[b+1]=U.y,f[b+2]=U.z}function v(){const L=new tt;for(let U=0;U<f.length;U+=3){L.x=f[U+0],L.y=f[U+1],L.z=f[U+2];const b=S(L)/2/Math.PI+.5,V=x(L)/Math.PI+.5;h.push(b,1-V)}T(),p()}function p(){for(let L=0;L<h.length;L+=6){const U=h[L+0],b=h[L+2],V=h[L+4],P=Math.max(U,b,V),z=Math.min(U,b,V);P>.9&&z<.1&&(U<.2&&(h[L+0]+=1),b<.2&&(h[L+2]+=1),V<.2&&(h[L+4]+=1))}}function y(L){f.push(L.x,L.y,L.z)}function M(L,U){const b=L*3;U.x=e[b+0],U.y=e[b+1],U.z=e[b+2]}function T(){const L=new tt,U=new tt,b=new tt,V=new tt,P=new Ae,z=new Ae,B=new Ae;for(let N=0,R=0;N<f.length;N+=9,R+=6){L.set(f[N+0],f[N+1],f[N+2]),U.set(f[N+3],f[N+4],f[N+5]),b.set(f[N+6],f[N+7],f[N+8]),P.set(h[R+0],h[R+1]),z.set(h[R+2],h[R+3]),B.set(h[R+4],h[R+5]),V.copy(L).add(U).add(b).divideScalar(3);const F=S(V);C(P,R+0,L,F),C(z,R+2,U,F),C(B,R+4,b,F)}}function C(L,U,b,V){V<0&&L.x===1&&(h[U]=L.x-1),b.x===0&&b.z===0&&(h[U]=V/2/Math.PI+.5)}function S(L){return Math.atan2(L.z,-L.x)}function x(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wp(e.vertices,e.indices,e.radius,e.details)}}class pc extends wp{constructor(e=1,a=0){const r=(1+Math.sqrt(5))/2,u=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],f=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(u,f,e,a),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:a}}static fromJSON(e){return new pc(e.radius,e.detail)}}class Dp extends Mi{constructor(e=1,a=.4,r=12,u=48,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:r,tubularSegments:u,arc:f},r=Math.floor(r),u=Math.floor(u);const h=[],d=[],g=[],_=[],v=new tt,p=new tt,y=new tt;for(let M=0;M<=r;M++)for(let T=0;T<=u;T++){const C=T/u*f,S=M/r*Math.PI*2;p.x=(e+a*Math.cos(S))*Math.cos(C),p.y=(e+a*Math.cos(S))*Math.sin(C),p.z=a*Math.sin(S),d.push(p.x,p.y,p.z),v.x=e*Math.cos(C),v.y=e*Math.sin(C),y.subVectors(p,v).normalize(),g.push(y.x,y.y,y.z),_.push(T/u),_.push(M/r)}for(let M=1;M<=r;M++)for(let T=1;T<=u;T++){const C=(u+1)*M+T-1,S=(u+1)*(M-1)+T-1,x=(u+1)*(M-1)+T,L=(u+1)*M+T;h.push(C,S,L),h.push(S,x,L)}this.setIndex(h),this.setAttribute("position",new Nn(d,3)),this.setAttribute("normal",new Nn(g,3)),this.setAttribute("uv",new Nn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Np extends Mi{constructor(e=1,a=.4,r=64,u=8,f=2,h=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:a,tubularSegments:r,radialSegments:u,p:f,q:h},r=Math.floor(r),u=Math.floor(u);const d=[],g=[],_=[],v=[],p=new tt,y=new tt,M=new tt,T=new tt,C=new tt,S=new tt,x=new tt;for(let U=0;U<=r;++U){const b=U/r*f*Math.PI*2;L(b,f,h,e,M),L(b+.01,f,h,e,T),S.subVectors(T,M),x.addVectors(T,M),C.crossVectors(S,x),x.crossVectors(C,S),C.normalize(),x.normalize();for(let V=0;V<=u;++V){const P=V/u*Math.PI*2,z=-a*Math.cos(P),B=a*Math.sin(P);p.x=M.x+(z*x.x+B*C.x),p.y=M.y+(z*x.y+B*C.y),p.z=M.z+(z*x.z+B*C.z),g.push(p.x,p.y,p.z),y.subVectors(p,M).normalize(),_.push(y.x,y.y,y.z),v.push(U/r),v.push(V/u)}}for(let U=1;U<=r;U++)for(let b=1;b<=u;b++){const V=(u+1)*(U-1)+(b-1),P=(u+1)*U+(b-1),z=(u+1)*U+b,B=(u+1)*(U-1)+b;d.push(V,P,B),d.push(P,z,B)}this.setIndex(d),this.setAttribute("position",new Nn(g,3)),this.setAttribute("normal",new Nn(_,3)),this.setAttribute("uv",new Nn(v,2));function L(U,b,V,P,z){const B=Math.cos(U),N=Math.sin(U),R=V/b*U,F=Math.cos(R);z.x=P*(2+F)*.5*B,z.y=P*(2+F)*N*.5,z.z=P*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Np(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Px extends io{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mx,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ZR extends Px{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ix extends Tn{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}}const Cd=new Ze,Zv=new tt,Kv=new tt;class KR{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ap,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const a=this.camera,r=this.matrix;Zv.setFromMatrixPosition(e.matrixWorld),a.position.copy(Zv),Kv.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(Kv),a.updateMatrixWorld(),Cd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class QR extends KR{constructor(){super(new wx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qv extends Ix{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new QR}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class JR extends Ix{constructor(e,a){super(e,a),this.isAmbientLight=!0,this.type="AmbientLight"}}class $R{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const a=Jv();e=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=e}return e}}function Jv(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xp);function t2({isScanning:o,prediction:e}){const a=Ie.useRef(null),r=Ie.useRef({isScanning:o,prediction:e});return Ie.useEffect(()=>{r.current={isScanning:o,prediction:e}},[o,e]),Ie.useEffect(()=>{const u=a.current;if(!u)return;let f;try{f=new YR({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}const h=new jR;h.fog=new Cp(16053751,.045);const d=new Si(45,u.clientWidth/u.clientHeight,.1,100);d.position.set(0,.2,11.5),f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.setSize(u.clientWidth,u.clientHeight),f.setClearColor(16053751,0),u.appendChild(f.domElement);const g=new JR(16777215,1.3);h.add(g);const _=new Qv(16777215,1.8);_.position.set(6,8,8),h.add(_);const v=new Qv(10265519,1.1);v.position.set(-7,-4,-5),h.add(v);const p=new rl;p.position.set(0,0,-1.2),h.add(p);const y=new pc(1.75,2),M=new ZR({color:16777215,roughness:.25,metalness:.08,transparent:!0,opacity:.72,wireframe:!1}),T=new oi(y,M);p.add(T);const C=new pc(2.35,1),S=new dc({color:7041664,wireframe:!0,transparent:!0,opacity:.34}),x=new oi(C,S);p.add(x);const L=new Np(2.8,.045,180,16,2,3),U=new Px({color:13751771,roughness:.3,metalness:.45,transparent:!0,opacity:.65}),b=new oi(L,U);p.add(b);const V=[];[{radius:3.55,tube:.014,rx:Math.PI/3,ry:.3,color:10265519,opacity:.45},{radius:4.15,tube:.012,rx:-Math.PI/4,ry:-.5,color:7041664,opacity:.32},{radius:4.8,tube:.01,rx:Math.PI/2.2,ry:.8,color:13751771,opacity:.5}].forEach(pt=>{const Bt=new Dp(pt.radius,pt.tube,12,120),$t=new dc({color:pt.color,transparent:!0,opacity:pt.opacity}),fe=new oi(Bt,$t);fe.rotation.set(pt.rx,pt.ry,0),p.add(fe),V.push(fe)});const z=320,B=new Float32Array(z*3);for(let pt=0;pt<z;pt++)B[pt*3]=(Math.random()-.5)*24,B[pt*3+1]=(Math.random()-.5)*16,B[pt*3+2]=(Math.random()-.5)*14-2;const N=new Mi;N.setAttribute("position",new zi(B,3));const R=new zx({color:7041664,size:.065,transparent:!0,opacity:.55,sizeAttenuation:!0}),F=new WR(N,R);h.add(F);const lt={x:0,y:0},st={x:0,y:0},vt=pt=>{lt.x=(pt.clientX/window.innerWidth-.5)*2,lt.y=-(pt.clientY/window.innerHeight-.5)*2};window.addEventListener("mousemove",vt,{passive:!0});const dt=()=>{u&&(d.aspect=u.clientWidth/u.clientHeight,d.updateProjectionMatrix(),f.setSize(u.clientWidth,u.clientHeight))};window.addEventListener("resize",dt);let k=0;const at=new $R;let q=1;const yt=()=>{k=requestAnimationFrame(yt);const pt=at.getElapsedTime(),{isScanning:Bt,prediction:$t}=r.current;q+=((Bt?3.4:$t?1.35:1)-q)*.05,st.x+=(lt.x-st.x)*.04,st.y+=(lt.y-st.y)*.04,d.position.x=st.x*.85,d.position.y=.2+st.y*.55,d.lookAt(0,0,-1.2);const D=Bt?1+Math.sin(pt*5.5)*.06:1+Math.sin(pt*1.4)*.025;T.scale.setScalar(D),x.scale.setScalar(1+Math.cos(pt*1.2)*.02),T.rotation.y+=.0025*q,T.rotation.x+=.0012*q,x.rotation.y-=.003*q,x.rotation.z+=.0018*q,b.rotation.x+=.002*q,b.rotation.y+=.0035*q,V[0].rotation.z+=.004*q,V[1].rotation.z-=.0032*q,V[2].rotation.x+=.0022*q,F.rotation.y=pt*.02,F.rotation.x=Math.sin(pt*.05)*.04,S.opacity=Bt?.55+Math.sin(pt*6)*.15:.34,f.render(h,d)};return yt(),()=>{cancelAnimationFrame(k),window.removeEventListener("mousemove",vt),window.removeEventListener("resize",dt),y.dispose(),M.dispose(),C.dispose(),S.dispose(),L.dispose(),U.dispose(),N.dispose(),R.dispose(),V.forEach(pt=>{pt.geometry.dispose(),pt.material.dispose()}),f.dispose(),f.domElement.parentNode===u&&u.removeChild(f.domElement)}},[]),et.jsx("div",{ref:a,className:"three-backdrop","aria-hidden":"true"})}const e2=new Set(["image/jpeg","image/png"]),n2=10*1024*1024;function i2({selectedFile:o,previewUrl:e,isScanning:a,error:r,onSelectFile:u,onClear:f,onAnalyze:h}){const d=Ie.useRef(null),g=Ie.useRef(null),[_,v]=Ie.useState(!1),[p,y]=Ie.useState(null),[M,T]=Ie.useState({rx:0,ry:0,gx:50,gy:50}),C=b=>{if(y(null),!e2.has(b.type)){y("Only JPEG or PNG chest X-ray images are supported.");return}if(b.size>n2){y("Image exceeds the 10 MB upload limit.");return}u(b)},S=b=>{const V=g.current;if(!V)return;const P=V.getBoundingClientRect(),z=(b.clientX-P.left)/P.width,B=(b.clientY-P.top)/P.height,N=(z-.5)*10,R=-(B-.5)*10;T({rx:R,ry:N,gx:z*100,gy:B*100})},x=()=>{T({rx:0,ry:0,gx:50,gy:50})},L=b=>{var P;b.preventDefault(),v(!1);const V=(P=b.dataTransfer.files)==null?void 0:P[0];V&&C(V)},U=p||r;return et.jsxs("div",{ref:g,onMouseMove:S,onMouseLeave:x,className:"card-3d scanner-card",style:{transform:`perspective(1200px) rotateX(${M.rx}deg) rotateY(${M.ry}deg)`,"--glare-x":`${M.gx}%`,"--glare-y":`${M.gy}%`},children:[et.jsx("div",{className:"card-glare","aria-hidden":"true"}),et.jsxs("div",{className:"card-header",children:[et.jsxs("div",{className:"card-title-group",children:[et.jsx("span",{className:"step-chip",children:"01"}),et.jsxs("div",{children:[et.jsx("h2",{children:"Radiograph Input"}),et.jsx("p",{children:"Upload a frontal chest X-ray (JPEG / PNG, max 10 MB)"})]})]}),o&&!a&&et.jsx("button",{type:"button",className:"icon-btn",onClick:()=>{y(null),f()},title:"Clear image","aria-label":"Clear selected image",children:et.jsx(XM,{size:16})})]}),et.jsxs("div",{className:`dropzone ${_?"dropzone-active":""} ${e?"dropzone-has-preview":""}`,onDragOver:b=>{b.preventDefault(),v(!0)},onDragLeave:()=>v(!1),onDrop:L,onClick:()=>{var b;return!e&&((b=d.current)==null?void 0:b.click())},role:e?void 0:"button",tabIndex:e?void 0:0,onKeyDown:b=>{var V;!e&&(b.key==="Enter"||b.key===" ")&&(b.preventDefault(),(V=d.current)==null||V.click())},children:[et.jsx("input",{ref:d,type:"file",accept:"image/jpeg,image/png",className:"sr-only",onChange:b=>{var P;const V=(P=b.target.files)==null?void 0:P[0];V&&C(V),b.target.value=""}}),e?et.jsxs("div",{className:"xray-stage",children:[et.jsx("img",{src:e,alt:"Uploaded chest X-ray preview",className:`xray-preview ${a?"xray-scanning":""}`}),et.jsx("div",{className:"reticle reticle-tl"}),et.jsx("div",{className:"reticle reticle-tr"}),et.jsx("div",{className:"reticle reticle-bl"}),et.jsx("div",{className:"reticle reticle-br"}),et.jsx("div",{className:"xray-grid-overlay","aria-hidden":"true"}),a&&et.jsxs("div",{className:"scan-overlay","aria-live":"polite",children:[et.jsx("div",{className:"scan-beam"}),et.jsxs("div",{className:"scan-badge",children:[et.jsx("span",{className:"pulse-dot"}),et.jsx("span",{children:"ANALYZING • MOBILENETV2"})]})]})]}):et.jsxs("div",{className:"dropzone-empty",children:[et.jsx("div",{className:"upload-orb",children:et.jsx(VM,{size:24,strokeWidth:1.8})}),et.jsx("h3",{children:"Drop chest X-ray here"}),et.jsx("p",{children:"or click to browse from your device"}),et.jsx("span",{className:"format-pills",children:"JPEG • PNG • 224×224 Normalized"})]})]}),o&&et.jsxs("div",{className:"file-meta-bar",children:[et.jsxs("div",{className:"file-meta-info",children:[et.jsx(OM,{size:15}),et.jsx("span",{className:"file-name",title:o.name,children:o.name})]}),et.jsxs("span",{className:"file-size",children:[(o.size/1024).toFixed(1)," KB"]})]}),U&&et.jsx("div",{className:"error-banner",role:"alert",children:U}),et.jsxs("div",{className:"action-row",children:[e&&et.jsx("button",{type:"button",className:"btn-secondary",onClick:()=>{var b;return(b=d.current)==null?void 0:b.click()},disabled:a,children:"Replace Image"}),et.jsx("button",{type:"button",className:"btn-primary",onClick:h,disabled:!o||a,children:a?et.jsxs(et.Fragment,{children:[et.jsx(BM,{size:18,className:"spin-slow"}),et.jsx("span",{children:"Scanning Radiograph..."})]}):et.jsxs(et.Fragment,{children:[et.jsx(HM,{size:18}),et.jsx("span",{children:"Run 3D Classification"})]})})]})]})}function wd(o,e=700){const[a,r]=Ie.useState(0),u=Ie.useRef(0);return Ie.useEffect(()=>{const f=performance.now(),h=0,d=g=>{const _=Math.min((g-f)/e,1),v=1-Math.pow(1-_,3);r(h+(o-h)*v),_<1&&(u.current=requestAnimationFrame(d))};return u.current=requestAnimationFrame(d),()=>cancelAnimationFrame(u.current)},[o,e]),a}function a2({result:o,isScanning:e}){const a=Ie.useRef(null),[r,u]=Ie.useState({rx:0,ry:0,gx:50,gy:50}),f=o?o.confidence*100:0,h=o?o.pneumonia_probability*100:0,d=o?(1-o.pneumonia_probability)*100:0,g=wd(f,750),_=wd(h,750),v=wd(d,750),p=58,y=2*Math.PI*p,M=y-g/100*y,T=S=>{const x=a.current;if(!x)return;const L=x.getBoundingClientRect(),U=(S.clientX-L.left)/L.width,b=(S.clientY-L.top)/L.height;u({ry:(U-.5)*8,rx:-(b-.5)*8,gx:U*100,gy:b*100})},C=(o==null?void 0:o.prediction)==="PNEUMONIA";return et.jsxs("div",{ref:a,onMouseMove:T,onMouseLeave:()=>u({rx:0,ry:0,gx:50,gy:50}),className:"card-3d result-card",style:{transform:`perspective(1200px) rotateX(${r.rx}deg) rotateY(${r.ry}deg)`,"--glare-x":`${r.gx}%`,"--glare-y":`${r.gy}%`},children:[et.jsx("div",{className:"card-glare","aria-hidden":"true"}),et.jsxs("div",{className:"card-header",children:[et.jsxs("div",{className:"card-title-group",children:[et.jsx("span",{className:"step-chip",children:"02"}),et.jsxs("div",{children:[et.jsx("h2",{children:"Diagnostic Inference"}),et.jsx("p",{children:"MobileNetV2 two-stage transfer learning output"})]})]}),et.jsxs("div",{className:"model-tag",children:[et.jsx(PM,{size:14}),et.jsx("span",{children:"v1.0 Keras"})]})]}),e?et.jsxs("div",{className:"result-skeleton",children:[et.jsx("div",{className:"skeleton-ring",children:et.jsx("div",{className:"skeleton-ring-inner"})}),et.jsxs("div",{className:"skeleton-lines",children:[et.jsx("div",{className:"skeleton-bar w-60"}),et.jsx("div",{className:"skeleton-bar w-90"}),et.jsx("div",{className:"skeleton-bar w-75"})]}),et.jsx("p",{className:"skeleton-caption",children:"Running forward pass on 224×224 tensor..."})]}):o?et.jsxs("div",{className:"result-content animate-enter",children:[et.jsxs("div",{className:"gauge-section",children:[et.jsxs("div",{className:"radial-gauge",children:[et.jsxs("svg",{viewBox:"0 0 140 140",className:"gauge-svg",children:[et.jsx("defs",{children:et.jsxs("linearGradient",{id:"greySilverGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[et.jsx("stop",{offset:"0%",stopColor:"#111827"}),et.jsx("stop",{offset:"50%",stopColor:"#4b5563"}),et.jsx("stop",{offset:"100%",stopColor:"#9ca3af"})]})}),et.jsx("circle",{cx:"70",cy:"70",r:p,className:"gauge-track"}),et.jsx("circle",{cx:"70",cy:"70",r:p,className:"gauge-fill",stroke:"url(#greySilverGrad)",strokeDasharray:y,strokeDashoffset:M})]}),et.jsxs("div",{className:"gauge-center",children:[et.jsxs("span",{className:"gauge-value",children:[g.toFixed(1),"%"]}),et.jsx("span",{className:"gauge-label",children:"CONFIDENCE"})]})]}),et.jsxs("div",{className:"prediction-summary",children:[et.jsx("span",{className:"summary-eyebrow",children:"CLASSIFICATION"}),et.jsxs("div",{className:`prediction-badge ${C?"badge-elevated":"badge-clear"}`,children:[C?et.jsx(GM,{size:18}):et.jsx(UM,{size:18}),et.jsx("span",{children:o.prediction})]}),et.jsx("p",{className:"summary-note",children:C?"Model detected patterns consistent with pneumonia above the 0.50 decision threshold.":"Model classified this radiograph within normal baseline parameters."})]})]}),et.jsxs("div",{className:"prob-breakdown",children:[et.jsxs("div",{className:"prob-row",children:[et.jsxs("div",{className:"prob-label-row",children:[et.jsx("span",{children:"PNEUMONIA Probability"}),et.jsxs("span",{className:"mono",children:[_.toFixed(2),"%"]})]}),et.jsx("div",{className:"prob-track",children:et.jsx("div",{className:"prob-bar prob-bar-dark",style:{width:`${h}%`}})})]}),et.jsxs("div",{className:"prob-row",children:[et.jsxs("div",{className:"prob-label-row",children:[et.jsx("span",{children:"NORMAL Probability"}),et.jsxs("span",{className:"mono",children:[v.toFixed(2),"%"]})]}),et.jsx("div",{className:"prob-track",children:et.jsx("div",{className:"prob-bar prob-bar-light",style:{width:`${d}%`}})})]})]}),et.jsxs("div",{className:"disclaimer-box",children:[et.jsx(FM,{size:16,className:"disclaimer-icon"}),et.jsx("p",{children:o.disclaimer})]})]}):et.jsxs("div",{className:"result-empty",children:[et.jsx("div",{className:"empty-cube-wrap","aria-hidden":"true",children:et.jsxs("div",{className:"cube-3d",children:[et.jsx("div",{className:"cube-face front"}),et.jsx("div",{className:"cube-face back"}),et.jsx("div",{className:"cube-face right"}),et.jsx("div",{className:"cube-face left"}),et.jsx("div",{className:"cube-face top"}),et.jsx("div",{className:"cube-face bottom"})]})}),et.jsx("h3",{children:"Awaiting Radiograph"}),et.jsxs("p",{children:["Upload a chest X-ray image on the left and click"," ",et.jsx("strong",{children:"Run 3D Classification"})," to inspect model confidence and class probabilities."]}),et.jsxs("div",{className:"idle-metrics",children:[et.jsxs("span",{children:[et.jsx(tx,{size:13})," Threshold: 0.50"]}),et.jsx("span",{children:"Input: 224×224 RGB"})]})]})]})}function s2(){const[o,e]=Ie.useState(null),[a,r]=Ie.useState(null),[u,f]=Ie.useState(!1),[h,d]=Ie.useState(null),[g,_]=Ie.useState(null),[v,p]=Ie.useState([]),[y,M]=Ie.useState(null),[T,C]=Ie.useState(!0),S=async()=>{C(!0);try{const P=await kM();M(P)}catch{M(null)}finally{C(!1)}};Ie.useEffect(()=>{S();const P=setInterval(S,15e3);return()=>clearInterval(P)},[]);const x=P=>{e(P),d(null),_(null);const z=URL.createObjectURL(P);r(z)},L=()=>{e(null),r(null),d(null),_(null)},U=async()=>{if(!(!o||u)){f(!0),_(null);try{const P=await qM(o);if(d(P),a){const z={id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,filename:o.name,previewUrl:a,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),result:P};p(B=>[z,...B].slice(0,6))}}catch(P){_(P instanceof Error?P.message:"Unable to reach the FastAPI backend. Ensure uvicorn is running on port 8000.")}finally{f(!1)}}},b=P=>{r(P.previewUrl),d(P.result),e(null),_(null)},V=(y==null?void 0:y.status)==="ok"&&(y==null?void 0:y.model_loaded);return et.jsxs("div",{className:"app-shell",children:[et.jsx(t2,{isScanning:u,prediction:(h==null?void 0:h.prediction)??null}),et.jsxs("div",{className:"app-content",children:[et.jsxs("header",{className:"top-bar",children:[et.jsxs("div",{className:"brand",children:[et.jsx("div",{className:"brand-mark",children:et.jsx(LM,{size:20,strokeWidth:1.8})}),et.jsxs("div",{children:[et.jsx("h1",{children:"PneumoScan 3D"}),et.jsx("p",{children:"Chest X-Ray Transfer Learning Workspace"})]})]}),et.jsxs("div",{className:"status-controls",children:[et.jsxs("div",{className:`status-pill ${V?"status-online":"status-offline"}`,title:V?"FastAPI backend & MobileNetV2 model ready":"Backend offline — start uvicorn backend.main:app --reload",children:[et.jsx("span",{className:"status-dot"}),et.jsx(tx,{size:14}),et.jsx("span",{children:T&&!y?"Connecting API...":V?"API Online • Model Loaded":y?"API Online • Model Missing":"API Offline (Port 8000)"})]}),et.jsx("button",{type:"button",className:"refresh-btn",onClick:S,title:"Refresh API status","aria-label":"Refresh API status",children:et.jsx(IM,{size:15,className:T?"spin-slow":""})})]})]}),et.jsxs("main",{className:"workspace-grid",children:[et.jsx(i2,{selectedFile:o,previewUrl:a,isScanning:u,error:g,onSelectFile:x,onClear:L,onAnalyze:U}),et.jsx(a2,{result:h,isScanning:u})]}),v.length>0&&et.jsxs("section",{className:"history-section animate-enter",children:[et.jsxs("div",{className:"history-header",children:[et.jsx(zM,{size:16}),et.jsx("h3",{children:"Session Scan History"}),et.jsx("span",{className:"history-count",children:v.length})]}),et.jsx("div",{className:"history-grid",children:v.map(P=>et.jsxs("button",{type:"button",className:"history-card",onClick:()=>b(P),children:[et.jsx("img",{src:P.previewUrl,alt:P.filename,className:"history-thumb"}),et.jsxs("div",{className:"history-info",children:[et.jsx("span",{className:"history-name",title:P.filename,children:P.filename}),et.jsxs("div",{className:"history-meta",children:[et.jsx("span",{className:`history-tag ${P.result.prediction==="PNEUMONIA"?"tag-dark":"tag-light"}`,children:P.result.prediction}),et.jsxs("span",{className:"history-conf",children:[(P.result.confidence*100).toFixed(1),"%"]}),et.jsx("span",{className:"history-time",children:P.timestamp})]})]})]},P.id))})]})]})]})}CM.createRoot(document.getElementById("root")).render(et.jsx(Ie.StrictMode,{children:et.jsx(s2,{})}));
