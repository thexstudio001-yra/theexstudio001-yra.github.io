(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const p of document.querySelectorAll('link[rel="modulepreload"]'))c(p);new MutationObserver(p=>{for(const f of p)if(f.type==="childList")for(const w of f.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&c(w)}).observe(document,{childList:!0,subtree:!0});function u(p){const f={};return p.integrity&&(f.integrity=p.integrity),p.referrerPolicy&&(f.referrerPolicy=p.referrerPolicy),p.crossOrigin==="use-credentials"?f.credentials="include":p.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function c(p){if(p.ep)return;p.ep=!0;const f=u(p);fetch(p.href,f)}})();function gf(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Jc={exports:{}},kr={};var Wm;function Lw(){if(Wm)return kr;Wm=1;var s=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function u(c,p,f){var w=null;if(f!==void 0&&(w=""+f),p.key!==void 0&&(w=""+p.key),"key"in p){f={};for(var T in p)T!=="key"&&(f[T]=p[T])}else f=p;return p=f.ref,{$$typeof:s,type:c,key:w,ref:p!==void 0?p:null,props:f}}return kr.Fragment=d,kr.jsx=u,kr.jsxs=u,kr}var Gm;function Uw(){return Gm||(Gm=1,Jc.exports=Lw()),Jc.exports}var l=Uw(),Ic={exports:{}},re={};var Ym;function Vw(){if(Ym)return re;Ym=1;var s=Symbol.for("react.transitional.element"),d=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),p=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),w=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),z=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),K=Symbol.for("react.view_transition"),R=Symbol.iterator;function V(b){return b===null||typeof b!="object"?null:(b=R&&b[R]||b["@@iterator"],typeof b=="function"?b:null)}var q={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,Q={};function F(b,H,$){this.props=b,this.context=H,this.refs=Q,this.updater=$||q}F.prototype.isReactComponent={},F.prototype.setState=function(b,H){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,H,"setState")},F.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function le(){}le.prototype=F.prototype;function he(b,H,$){this.props=b,this.context=H,this.refs=Q,this.updater=$||q}var W=he.prototype=new le;W.constructor=he,_(W,F.prototype),W.isPureReactComponent=!0;var P=Array.isArray;function Y(){}var ce={H:null,A:null,T:null,S:null},we=Object.prototype.hasOwnProperty;function Ze(b,H,$){var ee=$.ref;return{$$typeof:s,type:b,key:H,ref:ee!==void 0?ee:null,props:$}}function sa(b,H){return Ze(b.type,H,b.props)}function Qe(b){return typeof b=="object"&&b!==null&&b.$$typeof===s}function ba(b){var H={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function($){return H[$]})}var ka=/\/+/g;function De(b,H){return typeof b=="object"&&b!==null&&b.key!=null?ba(""+b.key):H.toString(36)}function L(b){switch(b.status){case"fulfilled":return b.value;case"rejected":throw b.reason;default:switch(typeof b.status=="string"?b.then(Y,Y):(b.status="pending",b.then(function(H){b.status==="pending"&&(b.status="fulfilled",b.value=H)},function(H){b.status==="pending"&&(b.status="rejected",b.reason=H)})),b.status){case"fulfilled":return b.value;case"rejected":throw b.reason}}throw b}function ae(b,H,$,ee,ge){var be=typeof b;(be==="undefined"||be==="boolean")&&(b=null);var Se=!1;if(b===null)Se=!0;else switch(be){case"bigint":case"string":case"number":Se=!0;break;case"object":switch(b.$$typeof){case s:case d:Se=!0;break;case y:return Se=b._init,ae(Se(b._payload),H,$,ee,ge)}}if(Se)return ge=ge(b),Se=ee===""?"."+De(b,0):ee,P(ge)?($="",Se!=null&&($=Se.replace(ka,"$&/")+"/"),ae(ge,H,$,"",function(mt){return mt})):ge!=null&&(Qe(ge)&&(ge=sa(ge,$+(ge.key==null||b&&b.key===ge.key?"":(""+ge.key).replace(ka,"$&/")+"/")+Se)),H.push(ge)),1;Se=0;var J=ee===""?".":ee+":";if(P(b))for(var ne=0;ne<b.length;ne++)ee=b[ne],be=J+De(ee,ne),Se+=ae(ee,H,$,be,ge);else if(ne=V(b),typeof ne=="function")for(b=ne.call(b),ne=0;!(ee=b.next()).done;)ee=ee.value,be=J+De(ee,ne++),Se+=ae(ee,H,$,be,ge);else if(be==="object"){if(typeof b.then=="function")return ae(L(b),H,$,ee,ge);throw H=String(b),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.")}return Se}function ie(b,H,$){if(b==null)return b;var ee=[],ge=0;return ae(b,ee,"","",function(be){return H.call($,be,ge++)}),ee}function E(b){if(b._status===-1){var H=b._result,$=H();$.then(function(ee){(b._status===0||b._status===-1)&&(b._status=1,b._result=ee,$.status===void 0&&($.status="fulfilled",$.value=ee))},function(ee){(b._status===0||b._status===-1)&&(b._status=2,b._result=ee,$.status===void 0&&($.status="rejected",$.reason=ee))}),b._status===-1&&(b._status=0,b._result=$)}if(b._status===1)return b._result.default;throw b._result}var G=typeof reportError=="function"?reportError:function(b){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var H=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof b=="object"&&b!==null&&typeof b.message=="string"?String(b.message):String(b),error:b});if(!window.dispatchEvent(H))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",b);return}console.error(b)};function ye(b){var H=ce.T,$={};$.types=H!==null?H.types:null,ce.T=$;try{var ee=b(),ge=ce.S;ge!==null&&ge($,ee),typeof ee=="object"&&ee!==null&&typeof ee.then=="function"&&ee.then(Y,G)}catch(be){G(be)}finally{H!==null&&$.types!==null&&(H.types=$.types),ce.T=H}}function Te(b){var H=ce.T;if(H!==null){var $=H.types;$===null?H.types=[b]:$.indexOf(b)===-1&&$.push(b)}else ye(Te.bind(null,b))}var Ba={map:ie,forEach:function(b,H,$){ie(b,function(){H.apply(this,arguments)},$)},count:function(b){var H=0;return ie(b,function(){H++}),H},toArray:function(b){return ie(b,function(H){return H})||[]},only:function(b){if(!Qe(b))throw Error("React.Children.only expected to receive a single React element child.");return b}};return re.Activity=m,re.Children=Ba,re.Component=F,re.Fragment=u,re.Profiler=p,re.PureComponent=he,re.StrictMode=c,re.Suspense=j,re.ViewTransition=K,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ce,re.__COMPILER_RUNTIME={__proto__:null,c:function(b){return ce.H.useMemoCache(b)}},re.addTransitionType=Te,re.cache=function(b){return function(){return b.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(b,H,$){if(b==null)throw Error("The argument must be a React element, but you passed "+b+".");var ee=_({},b.props),ge=b.key;if(H!=null)for(be in H.key!==void 0&&(ge=""+H.key),H)!we.call(H,be)||be==="key"||be==="__self"||be==="__source"||be==="ref"&&H.ref===void 0||(ee[be]=H[be]);var be=arguments.length-2;if(be===1)ee.children=$;else if(1<be){for(var Se=Array(be),J=0;J<be;J++)Se[J]=arguments[J+2];ee.children=Se}return Ze(b.type,ge,ee)},re.createContext=function(b){return b={$$typeof:w,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null},b.Provider=b,b.Consumer={$$typeof:f,_context:b},b},re.createElement=function(b,H,$){var ee,ge={},be=null;if(H!=null)for(ee in H.key!==void 0&&(be=""+H.key),H)we.call(H,ee)&&ee!=="key"&&ee!=="__self"&&ee!=="__source"&&(ge[ee]=H[ee]);var Se=arguments.length-2;if(Se===1)ge.children=$;else if(1<Se){for(var J=Array(Se),ne=0;ne<Se;ne++)J[ne]=arguments[ne+2];ge.children=J}if(b&&b.defaultProps)for(ee in Se=b.defaultProps,Se)ge[ee]===void 0&&(ge[ee]=Se[ee]);return Ze(b,be,ge)},re.createRef=function(){return{current:null}},re.forwardRef=function(b){return{$$typeof:T,render:b}},re.isValidElement=Qe,re.lazy=function(b){return{$$typeof:y,_payload:{_status:-1,_result:b},_init:E}},re.memo=function(b,H){return{$$typeof:z,type:b,compare:H===void 0?null:H}},re.startTransition=ye,re.unstable_useCacheRefresh=function(){return ce.H.useCacheRefresh()},re.use=function(b){return ce.H.use(b)},re.useActionState=function(b,H,$){return ce.H.useActionState(b,H,$)},re.useCallback=function(b,H){return ce.H.useCallback(b,H)},re.useContext=function(b){return ce.H.useContext(b)},re.useDebugValue=function(){},re.useDeferredValue=function(b,H){return ce.H.useDeferredValue(b,H)},re.useEffect=function(b,H){return ce.H.useEffect(b,H)},re.useEffectEvent=function(b){return ce.H.useEffectEvent(b)},re.useId=function(){return ce.H.useId()},re.useImperativeHandle=function(b,H,$){return ce.H.useImperativeHandle(b,H,$)},re.useInsertionEffect=function(b,H){return ce.H.useInsertionEffect(b,H)},re.useLayoutEffect=function(b,H){return ce.H.useLayoutEffect(b,H)},re.useMemo=function(b,H){return ce.H.useMemo(b,H)},re.useOptimistic=function(b,H){return ce.H.useOptimistic(b,H)},re.useReducer=function(b,H,$){return ce.H.useReducer(b,H,$)},re.useRef=function(b){return ce.H.useRef(b)},re.useState=function(b){return ce.H.useState(b)},re.useSyncExternalStore=function(b,H,$){return ce.H.useSyncExternalStore(b,H,$)},re.useTransition=function(){return ce.H.useTransition()},re.version="19.3.1",re}var Zm;function dd(){return Zm||(Zm=1,Ic.exports=Vw()),Ic.exports}var C=dd();const Ww=gf(C);var Fc={exports:{}},Sr={},$c={exports:{}},ed={};var Qm;function Gw(){return Qm||(Qm=1,(function(s){function d(L,ae){var ie=L.length;L.push(ae);e:for(;0<ie;){var E=ie-1>>>1,G=L[E];if(0<p(G,ae))L[E]=ae,L[ie]=G,ie=E;else break e}}function u(L){return L.length===0?null:L[0]}function c(L){if(L.length===0)return null;var ae=L[0],ie=L.pop();if(ie!==ae){L[0]=ie;e:for(var E=0,G=L.length,ye=G>>>1;E<ye;){var Te=2*(E+1)-1,Ba=L[Te],b=Te+1,H=L[b];if(0>p(Ba,ie))b<G&&0>p(H,Ba)?(L[E]=H,L[b]=ie,E=b):(L[E]=Ba,L[Te]=ie,E=Te);else if(b<G&&0>p(H,ie))L[E]=H,L[b]=ie,E=b;else break e}}return ae}function p(L,ae){var ie=L.sortIndex-ae.sortIndex;return ie!==0?ie:L.id-ae.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;s.unstable_now=function(){return f.now()}}else{var w=Date,T=w.now();s.unstable_now=function(){return w.now()-T}}var j=[],z=[],y=1,m=null,K=3,R=!1,V=!1,q=!1,_=!1,Q=typeof setTimeout=="function"?setTimeout:null,F=typeof clearTimeout=="function"?clearTimeout:null,le=typeof setImmediate<"u"?setImmediate:null;function he(L){for(var ae=u(z);ae!==null;){if(ae.callback===null)c(z);else if(ae.startTime<=L)c(z),ae.sortIndex=ae.expirationTime,d(j,ae);else break;ae=u(z)}}function W(L){if(q=!1,he(L),!V)if(u(j)!==null)V=!0,P||(P=!0,Qe());else{var ae=u(z);ae!==null&&De(W,ae.startTime-L)}}var P=!1,Y=-1,ce=5,we=-1;function Ze(){return _?!0:!(s.unstable_now()-we<ce)}function sa(){if(_=!1,P){var L=s.unstable_now();we=L;var ae=!0;try{e:{V=!1,q&&(q=!1,F(Y),Y=-1),R=!0;var ie=K;try{a:{for(he(L),m=u(j);m!==null&&!(m.expirationTime>L&&Ze());){var E=m.callback;if(typeof E=="function"){m.callback=null,K=m.priorityLevel;var G=E(m.expirationTime<=L);if(L=s.unstable_now(),typeof G=="function"){m.callback=G,he(L),ae=!0;break a}m===u(j)&&c(j),he(L)}else c(j);m=u(j)}if(m!==null)ae=!0;else{var ye=u(z);ye!==null&&De(W,ye.startTime-L),ae=!1}}break e}finally{m=null,K=ie,R=!1}ae=void 0}}finally{ae?Qe():P=!1}}}var Qe;if(typeof le=="function")Qe=function(){le(sa)};else if(typeof MessageChannel<"u"){var ba=new MessageChannel,ka=ba.port2;ba.port1.onmessage=sa,Qe=function(){ka.postMessage(null)}}else Qe=function(){Q(sa,0)};function De(L,ae){Y=Q(function(){L(s.unstable_now())},ae)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(L){L.callback=null},s.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ce=0<L?Math.floor(1e3/L):5},s.unstable_getCurrentPriorityLevel=function(){return K},s.unstable_next=function(L){switch(K){case 1:case 2:case 3:var ae=3;break;default:ae=K}var ie=K;K=ae;try{return L()}finally{K=ie}},s.unstable_requestPaint=function(){_=!0},s.unstable_runWithPriority=function(L,ae){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var ie=K;K=L;try{return ae()}finally{K=ie}},s.unstable_scheduleCallback=function(L,ae,ie){var E=s.unstable_now();switch(typeof ie=="object"&&ie!==null?(ie=ie.delay,ie=typeof ie=="number"&&0<ie?E+ie:E):ie=E,L){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=ie+G,L={id:y++,callback:ae,priorityLevel:L,startTime:ie,expirationTime:G,sortIndex:-1},ie>E?(L.sortIndex=ie,d(z,L),u(j)===null&&L===u(z)&&(q?(F(Y),Y=-1):q=!0,De(W,ie-E))):(L.sortIndex=G,d(j,L),V||R||(V=!0,P||(P=!0,Qe()))),L},s.unstable_shouldYield=Ze,s.unstable_wrapCallback=function(L){var ae=K;return function(){var ie=K;K=ae;try{return L.apply(this,arguments)}finally{K=ie}}}})(ed)),ed}var Xm;function Yw(){return Xm||(Xm=1,$c.exports=Gw()),$c.exports}var ad={exports:{}},la={};var Jm;function Zw(){if(Jm)return la;Jm=1;var s=dd();function d(y){var m="https://react.dev/errors/"+y;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var K=2;K<arguments.length;K++)m+="&args[]="+encodeURIComponent(arguments[K])}return"Minified React error #"+y+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(){}var c={d:{f:u,r:function(){throw Error(d(522))},D:u,C:u,L:u,m:u,X:u,S:u,M:u},p:0,findDOMNode:null},p=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),w=Symbol.for("react.optimistic_key");function T(y,m,K){var R=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:p,key:R==null?null:R===w?w:""+R,children:y,containerInfo:m,implementation:K}}var j=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function z(y,m){if(y==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return la.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,la.browser=function(y){return{$$typeof:f,_reason:y}},la.createPortal=function(y,m){var K=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(d(299));return T(y,m,null,K)},la.flushSync=function(y){var m=j.T,K=c.p;try{if(j.T=null,c.p=2,y)return y()}finally{j.T=m,c.p=K,c.d.f()}},la.preconnect=function(y,m){typeof y=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,c.d.C(y,m))},la.prefetchDNS=function(y){typeof y=="string"&&c.d.D(y)},la.preinit=function(y,m){if(typeof y=="string"&&m&&typeof m.as=="string"){var K=m.as,R=z(K,m.crossOrigin),V=typeof m.integrity=="string"?m.integrity:void 0,q=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;K==="style"?c.d.S(y,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:R,integrity:V,fetchPriority:q}):K==="script"&&c.d.X(y,{crossOrigin:R,integrity:V,fetchPriority:q,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},la.preinitModule=function(y,m){if(typeof y=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var K=z(m.as,m.crossOrigin);c.d.M(y,{crossOrigin:K,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&c.d.M(y)},la.preload=function(y,m){if(typeof y=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var K=m.as,R=z(K,m.crossOrigin);c.d.L(y,K,{crossOrigin:R,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},la.preloadModule=function(y,m){if(typeof y=="string")if(m){var K=z(m.as,m.crossOrigin);c.d.m(y,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:K,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else c.d.m(y)},la.requestFormReset=function(y){c.d.r(y)},la.unstable_batchedUpdates=function(y,m){return y(m)},la.useFormState=function(y,m,K){return j.H.useFormState(y,m,K)},la.useFormStatus=function(){return j.H.useHostTransitionStatus()},la.version="19.3.1",la}var Im;function Qw(){if(Im)return ad.exports;Im=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(d){console.error(d)}}return s(),ad.exports=Zw(),ad.exports}var Fm;function Xw(){if(Fm)return Sr;Fm=1;var s=Yw(),d=dd(),u=Qw();function c(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function p(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function w(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function T(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function j(e){if(f(e)!==e)throw Error(c(188))}function z(e){var a=e.alternate;if(!a){if(a=f(e),a===null)throw Error(c(188));return a!==e?null:e}for(var t=e,i=a;;){var n=t.return;if(n===null)break;var r=n.alternate;if(r===null){if(i=n.return,i!==null){t=i;continue}break}if(n.child===r.child){for(r=n.child;r;){if(r===t)return j(n),e;if(r===i)return j(n),a;r=r.sibling}throw Error(c(188))}if(t.return!==i.return)t=n,i=r;else{for(var o=!1,h=n.child;h;){if(h===t){o=!0,t=n,i=r;break}if(h===i){o=!0,i=n,t=r;break}h=h.sibling}if(!o){for(h=r.child;h;){if(h===t){o=!0,t=r,i=n;break}if(h===i){o=!0,i=r,t=n;break}h=h.sibling}if(!o)throw Error(c(189))}}if(t.alternate!==i)throw Error(c(190))}if(t.tag!==3)throw Error(c(188));return t.stateNode.current===t?e:a}function y(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=y(e),a!==null)return a;e=e.sibling}return null}function m(e,a,t,i,n,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,i,n,r)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&m(e.child,a,t,i,n,r))return!0;e=e.sibling}return!1}function K(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function R(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function V(e){var a=[null,null],t=K(e);return t===null||q(a,e,t.child,{foundSelf:!1}),a}function q(e,a,t,i){for(;t!==null;){if(t===a)i.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(i.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&q(e,a,t.child,i))return!0;t=t.sibling}return!1}function _(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(c(559))}}var Q=null,F=null;function le(e,a,t){return e===t?!0:e===a?(Q=e,!0):!1}function he(e,a,t){return e===t?(F=e,!1):e===a?(F!==null&&(Q=e),!0):!1}function W(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function P(e,a,t){for(var i=0,n=e;n;n=t(n))i++;n=0;for(var r=a;r;r=t(r))n++;for(;0<i-n;)e=t(e),i--;for(;0<n-i;)a=t(a),n--;for(;i--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var Y=Object.assign,ce=Symbol.for("react.element"),we=Symbol.for("react.transitional.element"),Ze=Symbol.for("react.portal"),sa=Symbol.for("react.fragment"),Qe=Symbol.for("react.strict_mode"),ba=Symbol.for("react.profiler"),ka=Symbol.for("react.consumer"),De=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),ae=Symbol.for("react.suspense"),ie=Symbol.for("react.suspense_list"),E=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),ye=Symbol.for("react.activity"),Te=Symbol.for("react.legacy_hidden"),Ba=Symbol.for("react.memo_cache_sentinel"),b=Symbol.for("react.view_transition"),H=Symbol.for("react.recoverable"),$=Symbol.iterator;function ee(e){return e===null||typeof e!="object"?null:(e=$&&e[$]||e["@@iterator"],typeof e=="function"?e:null)}var ge=Symbol.for("react.client.reference");function be(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ge?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case sa:return"Fragment";case ba:return"Profiler";case Qe:return"StrictMode";case ae:return"Suspense";case ie:return"SuspenseList";case ye:return"Activity";case b:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Ze:return"Portal";case De:return e.displayName||"Context";case ka:return(e._context.displayName||"Context")+".Consumer";case L:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case E:return a=e.displayName||null,a!==null?a:be(e.type)||"Memo";case G:a=e._payload,e=e._init;try{return be(e(a))}catch{}}return null}var Se=Array.isArray,J=d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ne=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,mt={pending:!1,data:null,method:null,action:null},ms=[],Ki=-1;function et(e){return{current:e}}function $e(e){0>Ki||(e.current=ms[Ki],ms[Ki]=null,Ki--)}function ze(e,a){Ki++,ms[Ki]=e.current,e.current=a}var at=et(null),Mn=et(null),zt=et(null),Tr=et(null);function Nr(e,a){switch(ze(zt,a),ze(Mn,e),ze(at,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?$p(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=$p(a),e=em(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}$e(at),ze(at,e)}function zi(){$e(at),$e(Mn),$e(zt)}function fs(e){var a=e.memoizedState;a!==null&&(yn._currentValue=a.memoizedState,ze(Tr,e)),a=at.current;var t=em(a,e.type);a!==t&&(ze(Mn,e),ze(at,t))}function Kr(e){Mn.current===e&&($e(at),$e(Mn)),Tr.current===e&&($e(Tr),yn._currentValue=mt)}var vs,bd;function Et(e){if(vs===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);vs=a&&a[1]||"",bd=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vs+e+bd}var gs=!1;function ws(e,a){if(!e||gs)return"";gs=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(a){var D=function(){throw Error()};if(Object.defineProperty(D.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(D,[])}catch(U){var k=U}Reflect.construct(e,[],D)}else{try{D.call()}catch(U){k=U}D=!1;try{var M=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),D=!0,new e}finally{D&&(M!==void 0?Object.defineProperty(e.prototype,"props",M):delete e.prototype.props)}}}else{try{throw Error()}catch(U){k=U}(D=e())&&typeof D.catch=="function"&&D.catch(function(){})}}catch(U){if(U&&k&&typeof U.stack=="string")return[U.stack,k.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=i.DetermineComponentFrameRoot(),o=r[0],h=r[1];if(o&&h){var v=o.split(`
`),x=h.split(`
`);for(n=i=0;i<v.length&&!v[i].includes("DetermineComponentFrameRoot");)i++;for(;n<x.length&&!x[n].includes("DetermineComponentFrameRoot");)n++;if(i===v.length||n===x.length)for(i=v.length-1,n=x.length-1;1<=i&&0<=n&&v[i]!==x[n];)n--;for(;1<=i&&0<=n;i--,n--)if(v[i]!==x[n]){if(i!==1||n!==1)do if(i--,n--,0>n||v[i]!==x[n]){var N=`
`+v[i].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=i&&0<=n);break}}}finally{gs=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Et(t):""}function Gf(e,a){switch(e.tag){case 26:case 27:case 5:return Et(e.type);case 16:return Et("Lazy");case 13:return e.child!==a&&a!==null?Et("Suspense Fallback"):Et("Suspense");case 19:return Et("SuspenseList");case 0:case 15:return ws(e.type,!1);case 11:return ws(e.type.render,!1);case 1:return ws(e.type,!0);case 31:return Et("Activity");case 30:return Et("ViewTransition");default:return""}}function kd(e){try{var a="",t=null;do a+=Gf(e,t),t=e,e=e.return;while(e);return a}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var ys=Object.prototype.hasOwnProperty,bs=s.unstable_scheduleCallback,ks=s.unstable_cancelCallback,Yf=s.unstable_shouldYield,Zf=s.unstable_requestPaint,Sa=s.unstable_now,Qf=s.unstable_getCurrentPriorityLevel,Sd=s.unstable_ImmediatePriority,xd=s.unstable_UserBlockingPriority,zr=s.unstable_NormalPriority,Xf=s.unstable_LowPriority,jd=s.unstable_IdlePriority,Jf=s.log,If=s.unstable_setDisableYieldValue,Tn=null,xa=null;function Ot(e){if(typeof Jf=="function"&&If(e),xa&&typeof xa.setStrictMode=="function")try{xa.setStrictMode(Tn,e)}catch{}}var ja=Math.clz32?Math.clz32:ev,Ff=Math.log,$f=Math.LN2;function ev(e){return e>>>=0,e===0?32:31-(Ff(e)/$f|0)|0}var Er=256,Or=262144,Dr=4194304;function li(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function _r(e,a,t){var i=e.pendingLanes;if(i===0)return 0;var n=0,r=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var h=i&134217727;return h!==0?(i=h&~r,i!==0?n=li(i):(o&=h,o!==0?n=li(o):t||(t=h&~e,t!==0&&(n=li(t))))):(h=i&~r,h!==0?n=li(h):o!==0?n=li(o):t||(t=i&~e,t!==0&&(n=li(t)))),n===0?0:a!==0&&a!==n&&(a&r)===0&&(r=n&-n,t=a&-a,r>=t||r===32&&(t&4194048)!==0)?a:n}function Nn(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function Cd(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var i=31-ja(t),n=1<<i;a|=e[i],t&=~n}return a}function av(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ad(){var e=Dr;return Dr<<=1,(Dr&62914560)===0&&(Dr=4194304),e}function Ss(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function Kn(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function tv(e,a,t,i,n,r){var o=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var h=e.entanglements,v=e.expirationTimes,x=e.hiddenUpdates;for(t=o&~t;0<t;){var N=31-ja(t),D=1<<N;h[N]=0,v[N]=-1;var k=x[N];if(k!==null)for(x[N]=null,N=0;N<k.length;N++){var M=k[N];M!==null&&(M.lane&=-536870913)}t&=~D}i!==0&&Md(e,i,0),r!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=r&~(o&~a))}function Md(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var i=31-ja(a);e.entangledLanes|=a,e.entanglements[i]=e.entanglements[i]|1073741824|t&261930}function Td(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var i=31-ja(t),n=1<<i;n&a|e[i]&a&&(e[i]|=a),t&=~n}}function Nd(e,a){var t=a&-a;return t=(t&42)!==0?1:xs(t),(t&(e.suspendedLanes|a))!==0?0:t}function xs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function js(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Kd(){var e=ne.p;return e!==0?e:(e=window.event,e===void 0?32:Hm(e.type))}function zd(e,a){var t=ne.p;try{return ne.p=e,a()}finally{ne.p=t}}var ft=Math.random().toString(36).slice(2),ea="__reactFiber$"+ft,pa="__reactProps$"+ft,Ei="__reactContainer$"+ft,Ed="__reactEvents$"+ft,iv="__reactListeners$"+ft,nv="__reactHandles$"+ft,Od="__reactResources$"+ft,zn="__reactMarker$"+ft,Br="__reactLoad$"+ft;function Hr(e){delete e[ea],delete e[pa],delete e[iv],delete e[nv]}function si(e){var a;if(a=e[ea])return a;for(var t=e.parentNode;t;){if(a=t[Ei]||t[ea]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=gm(e);e!==null;){if(t=e[ea])return t;e=gm(e)}return a}e=t,t=e.parentNode}return null}function Oi(e){if(e=e[ea]||e[Ei]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function En(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(c(33))}function Di(e){var a=e[Od];return a||(a=e[Od]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Xe(e){e[zn]=!0}function Dd(e){e[Br]=void 0}var _d=new Set,Bd={};function oi(e,a){_i(e,a),_i(e+"Capture",a)}function _i(e,a){for(Bd[e]=a,e=0;e<a.length;e++)_d.add(a[e])}var rv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Hd={},qd={};function lv(e){return ys.call(qd,e)?!0:ys.call(Hd,e)?!1:rv.test(e)?qd[e]=!0:(Hd[e]=!0,!1)}var ke=!1;function Rd(){var e=ke;return ke=!1,e}function qr(e,a,t){if(lv(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var i=a.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function Rr(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function vt(e,a,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,i)}}function Ca(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Pd(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function sv(e,a,t){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var n=i.get,r=i.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return n.call(this)},set:function(o){t=""+o,r.call(this,o)}}),Object.defineProperty(e,a,{enumerable:i.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Cs(e){if(!e._valueTracker){var a=Pd(e)?"checked":"value";e._valueTracker=sv(e,a,""+e[a])}}function Ld(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),i="";return e&&(i=Pd(e)?e.checked?"true":"false":e.value),e=i,e!==t?(a.setValue(e),!0):!1}var ov=/[\n"\\]/g;function Ha(e){return e.replace(ov,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function As(e,a,t,i,n,r,o,h){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),a!=null?o==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+Ca(a)):e.value!==""+Ca(a)&&(e.value=""+Ca(a)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),a!=null?o==="number"&&e.value==a?Ms(e,Ca(e.value)):Ms(e,Ca(a)):t!=null?Ms(e,Ca(t)):i!=null&&e.removeAttribute("value"),n==null&&r!=null&&(e.defaultChecked=!!r),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?e.name=""+Ca(h):e.removeAttribute("name")}function Ud(e,a,t,i,n,r,o,h){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),a!=null||t!=null){if(!(r!=="submit"&&r!=="reset"||a!=null)){Cs(e);return}t=t!=null?""+Ca(t):"",a=a!=null?""+Ca(a):t,h||a===e.value||(e.value=a),e.defaultValue=a}i=i??n,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=h?e.checked:!!i,e.defaultChecked=!!i,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),Cs(e)}function Ms(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function Bi(e,a,t,i){if(e=e.options,a){a={};for(var n=0;n<t.length;n++)a["$"+t[n]]=!0;for(t=0;t<e.length;t++)n=a.hasOwnProperty("$"+e[t].value),e[t].selected!==n&&(e[t].selected=n),n&&i&&(e[t].defaultSelected=!0)}else{for(t=""+Ca(t),a=null,n=0;n<e.length;n++){if(e[n].value===t){e[n].selected=!0,i&&(e[n].defaultSelected=!0);return}a!==null||e[n].disabled||(a=e[n])}a!==null&&(a.selected=!0)}}function Vd(e,a,t){if(a!=null&&(a=""+Ca(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+Ca(t):""}function Wd(e,a,t,i){if(a==null){if(i!=null){if(t!=null)throw Error(c(92));if(Se(i)){if(1<i.length)throw Error(c(93));i=i[0]}t=i}t==null&&(t=""),a=t}t=Ca(a),e.defaultValue=t,i=e.textContent,i===t&&i!==""&&i!==null&&(e.value=i),Cs(e)}function Hi(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var cv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gd(e,a,t){var i=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?i?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":i?e.setProperty(a,t):typeof t!="number"||t===0||cv.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function Yd(e,a,t){if(a!=null&&typeof a!="object")throw Error(c(62));if(e=e.style,t!=null){for(var i in t)!t.hasOwnProperty(i)||a!=null&&a.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",ke=!0);for(var n in a)i=a[n],a.hasOwnProperty(n)&&t[n]!==i&&(Gd(e,n,i),ke=!0)}else for(var r in a)a.hasOwnProperty(r)&&Gd(e,r,a[r])}function Ts(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),hv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pr(e){return hv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function tt(){}var Ns=null;function Ks(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var qi=null,Ri=null;function Zd(e){var a=Oi(e);if(a&&(e=a.stateNode)){var t=e[pa]||null;e:switch(e=a.stateNode,a.type){case"input":if(As(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Ha(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var i=t[a];if(i!==e&&i.form===e.form){var n=i[pa]||null;if(!n)throw Error(c(90));As(i,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(a=0;a<t.length;a++)i=t[a],i.form===e.form&&Ld(i)}break e;case"textarea":Vd(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&Bi(e,!!t.multiple,a,!1)}}}var zs=!1;function Qd(e,a,t){if(zs)return e(a,t);zs=!0;try{var i=e(a);return i}finally{if(zs=!1,(qi!==null||Ri!==null)&&(Pl(),qi&&(a=qi,e=Ri,Ri=qi=null,Zd(a),e)))for(a=0;a<e.length;a++)Zd(e[a])}}function On(e,a){var t=e.stateNode;if(t===null)return null;var i=t[pa]||null;if(i===null)return null;t=i[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(c(231,a,typeof t));return t}var gt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Es=!1;if(gt)try{var Dn={};Object.defineProperty(Dn,"passive",{get:function(){Es=!0}}),window.addEventListener("test",Dn,Dn),window.removeEventListener("test",Dn,Dn)}catch{Es=!1}var Dt=null,Os=null,Lr=null;function Xd(){if(Lr)return Lr;var e,a=Os,t=a.length,i,n="value"in Dt?Dt.value:Dt.textContent,r=n.length;for(e=0;e<t&&a[e]===n[e];e++);var o=t-e;for(i=1;i<=o&&a[t-i]===n[r-i];i++);return Lr=n.slice(e,1<i?1-i:void 0)}function Ur(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Vr(){return!0}function Jd(){return!1}function ca(e){function a(t,i,n,r,o){this._reactName=t,this._targetInst=n,this.type=i,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(t=e[h],this[h]=t?t(r):r[h]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Vr:Jd,this.isPropagationStopped=Jd,this}return Y(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Vr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Vr)},persist:function(){},isPersistent:Vr}),a}var _t={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wr=ca(_t),_n=Y({},_t,{view:0,detail:0}),uv=ca(_n),Ds,_s,Bn,Gr=Y({},_n,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Bn&&(Bn&&e.type==="mousemove"?(Ds=e.screenX-Bn.screenX,_s=e.screenY-Bn.screenY):_s=Ds=0,Bn=e),Ds)},movementY:function(e){return"movementY"in e?e.movementY:_s}}),Id=ca(Gr),pv=Y({},Gr,{dataTransfer:0}),mv=ca(pv),fv=Y({},_n,{relatedTarget:0}),Bs=ca(fv),vv=Y({},_t,{animationName:0,elapsedTime:0,pseudoElement:0}),gv=ca(vv),wv=Y({},_t,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),yv=ca(wv),bv=Y({},_t,{data:0}),Fd=ca(bv),kv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jv(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=xv[e])?!!a[e]:!1}function Hs(){return jv}var Cv=Y({},_n,{key:function(e){if(e.key){var a=kv[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Ur(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Sv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hs,charCode:function(e){return e.type==="keypress"?Ur(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ur(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Av=ca(Cv),Mv=Y({},Gr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$d=ca(Mv),Tv=Y({},_t,{submitter:0}),Nv=ca(Tv),Kv=Y({},_n,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hs}),zv=ca(Kv),Ev=Y({},_t,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ov=ca(Ev),Dv=Y({},Gr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_v=ca(Dv),Bv=Y({},_t,{newState:0,oldState:0,source:0}),Hv=ca(Bv),qv=[9,13,27,32],qs=gt&&"CompositionEvent"in window,Hn=null;gt&&"documentMode"in document&&(Hn=document.documentMode);var Rv=gt&&"TextEvent"in window&&!Hn,eh=gt&&(!qs||Hn&&8<Hn&&11>=Hn),ah=" ",th=!1;function ih(e,a){switch(e){case"keyup":return qv.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Pi=!1;function Pv(e,a){switch(e){case"compositionend":return nh(a);case"keypress":return a.which!==32?null:(th=!0,ah);case"textInput":return e=a.data,e===ah&&th?null:e;default:return null}}function Lv(e,a){if(Pi)return e==="compositionend"||!qs&&ih(e,a)?(e=Xd(),Lr=Os=Dt=null,Pi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return eh&&a.locale!=="ko"?null:a.data;default:return null}}var Uv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rh(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!Uv[e.type]:a==="textarea"}function lh(e,a,t,i){qi?Ri?Ri.push(i):Ri=[i]:qi=i,a=Yl(a,"onChange"),0<a.length&&(t=new Wr("onChange","change",null,t,i),e.push({event:t,listeners:a}))}var qn=null,Rn=null;function Vv(e){Zp(e,0)}function Yr(e){var a=En(e);if(Ld(a))return e}function sh(e,a){if(e==="change")return a}var oh=!1;if(gt){var Rs;if(gt){var Ps="oninput"in document;if(!Ps){var ch=document.createElement("div");ch.setAttribute("oninput","return;"),Ps=typeof ch.oninput=="function"}Rs=Ps}else Rs=!1;oh=Rs&&(!document.documentMode||9<document.documentMode)}function dh(){qn&&(qn.detachEvent("onpropertychange",hh),Rn=qn=null)}function hh(e){if(e.propertyName==="value"&&Yr(Rn)){var a=[];lh(a,Rn,e,Ks(e)),Qd(Vv,a)}}function Wv(e,a,t){e==="focusin"?(dh(),qn=a,Rn=t,qn.attachEvent("onpropertychange",hh)):e==="focusout"&&dh()}function Gv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yr(Rn)}function Yv(e,a){if(e==="click")return Yr(a)}function Zv(e,a){if(e==="input"||e==="change")return Yr(a)}function Qv(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var Aa=typeof Object.is=="function"?Object.is:Qv;function Pn(e,a){if(Aa(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),i=Object.keys(a);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var n=t[i];if(!ys.call(a,n)||!Aa(e[n],a[n]))return!1}return!0}function Ls(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function uh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ph(e,a){var t=uh(e);e=0;for(var i;t;){if(t.nodeType===3){if(i=e+t.textContent.length,e<=a&&i>=a)return{node:t,offset:a-e};e=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=uh(t)}}function mh(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?mh(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function fh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Ls(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=Ls(e.document)}return a}function Us(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var Xv=gt&&"documentMode"in document&&11>=document.documentMode,Li=null,Vs=null,Ln=null,Ws=!1;function vh(e,a,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ws||Li==null||Li!==Ls(i)||(i=Li,"selectionStart"in i&&Us(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ln&&Pn(Ln,i)||(Ln=i,i=Yl(Vs,"onSelect"),0<i.length&&(a=new Wr("onSelect","select",null,a,t),e.push({event:a,listeners:i}),a.target=Li)))}function ci(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var Ui={animationend:ci("Animation","AnimationEnd"),animationiteration:ci("Animation","AnimationIteration"),animationstart:ci("Animation","AnimationStart"),transitionrun:ci("Transition","TransitionRun"),transitionstart:ci("Transition","TransitionStart"),transitioncancel:ci("Transition","TransitionCancel"),transitionend:ci("Transition","TransitionEnd")},Gs={},gh={};gt&&(gh=document.createElement("div").style,"AnimationEvent"in window||(delete Ui.animationend.animation,delete Ui.animationiteration.animation,delete Ui.animationstart.animation),"TransitionEvent"in window||delete Ui.transitionend.transition);function di(e){if(Gs[e])return Gs[e];if(!Ui[e])return e;var a=Ui[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in gh)return Gs[e]=a[t];return e}var wh=di("animationend"),yh=di("animationiteration"),bh=di("animationstart"),Jv=di("transitionrun"),Iv=di("transitionstart"),Fv=di("transitioncancel"),kh=di("transitionend"),Sh=new Map,Ys="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ys.push("scrollEnd");function Za(e,a){Sh.set(e,a),oi(a,[e])}var $v=0;function wt(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Ia.identifierPrefix;var t=$v++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function xh(e){if(e==null||typeof e=="string")return e;var a=null,t=cn;if(t!==null)for(var i=0;i<t.length;i++){var n=e[t[i]];if(n!=null){if(n==="none")return"none";a=a==null?n:a+(" "+n)}}return a??e.default}function yt(e,a){return e=xh(e),a=xh(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var Zr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},qa=[],Vi=0,Zs=0;function Qr(){for(var e=Vi,a=Zs=Vi=0;a<e;){var t=qa[a];qa[a++]=null;var i=qa[a];qa[a++]=null;var n=qa[a];qa[a++]=null;var r=qa[a];if(qa[a++]=null,i!==null&&n!==null){var o=i.pending;o===null?n.next=n:(n.next=o.next,o.next=n),i.pending=n}r!==0&&jh(t,n,r)}}function Xr(e,a,t,i){qa[Vi++]=e,qa[Vi++]=a,qa[Vi++]=t,qa[Vi++]=i,Zs|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Qs(e,a,t,i){return Xr(e,a,t,i),Jr(e)}function hi(e,a){return Xr(e,null,null,a),Jr(e)}function jh(e,a,t){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t);for(var n=!1,r=e.return;r!==null;)r.childLanes|=t,i=r.alternate,i!==null&&(i.childLanes|=t),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(n=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,n&&a!==null&&(n=31-ja(t),e=r.hiddenUpdates,i=e[n],i===null?e[n]=[a]:i.push(a),a.lane=t|536870912),r):null}function Jr(e){if(50<cr)throw cr=0,Rl=null,Error(c(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var Wi={};function eg(e,a,t,i){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ma(e,a,t,i){return new eg(e,a,t,i)}function Xs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bt(e,a){var t=e.alternate;return t===null?(t=ma(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Ch(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function Ir(e,a,t,i,n,r){var o=0;if(i=e,typeof i=="function")Xs(i)&&(o=1);else if(typeof i=="string")o=Tw(e,t,at.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(i){case ye:return e=ma(31,t,a,n),e.elementType=ye,e.lanes=r,e;case sa:return ui(t.children,n,r,a);case Qe:o=8,n|=24;break;case ba:return e=ma(12,t,a,n|2),e.elementType=ba,e.lanes=r,e;case ae:return e=ma(13,t,a,n),e.elementType=ae,e.lanes=r,e;case ie:return e=ma(19,t,a,n),e.elementType=ie,e.lanes=r,e;case Te:case b:return e=n|32,e=ma(30,t,a,e),e.elementType=b,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case De:o=10;break e;case ka:o=9;break e;case L:o=11;break e;case E:o=14;break e;case G:o=16,i=null;break e}o=29,t=Error(c(130,e===null?"null":typeof e,"")),i=null}return a=ma(o,t,a,n),a.elementType=e,a.type=i,a.lanes=r,a}function ui(e,a,t,i){return e=ma(7,e,i,a),e.lanes=t,e}function Js(e,a,t){return e=ma(6,e,null,a),e.lanes=t,e}function Ah(e){var a=ma(18,null,null,0);return a.stateNode=e,a}function Is(e,a,t){return a=ma(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Mh=new WeakMap;function Ra(e,a){if(typeof e=="object"&&e!==null){var t=Mh.get(e);return t!==void 0?t:(a={value:e,source:a,stack:kd(a)},Mh.set(e,a),a)}return{value:e,source:a,stack:kd(a)}}var Gi=[],Yi=0,Fr=null,Un=0,Pa=[],La=0,Bt=null,it=1,nt="";function kt(e,a){Gi[Yi++]=Un,Gi[Yi++]=Fr,Fr=e,Un=a}function Th(e,a,t){Pa[La++]=it,Pa[La++]=nt,Pa[La++]=Bt,Bt=e;var i=it;e=nt;var n=32-ja(i)-1;i&=~(1<<n),t+=1;var r=32-ja(a)+n;if(30<r){var o=n-n%5;r=(i&(1<<o)-1).toString(32),i>>=o,n-=o,it=1<<32-ja(a)+n|t<<n|i,nt=r+e}else it=1<<r|t<<n|i,nt=e}function $r(e){e.return!==null&&(kt(e,1),Th(e,1,0))}function Fs(e){for(;e===Fr;)Fr=Gi[--Yi],Gi[Yi]=null,Un=Gi[--Yi],Gi[Yi]=null;for(;e===Bt;)Bt=Pa[--La],Pa[La]=null,nt=Pa[--La],Pa[La]=null,it=Pa[--La],Pa[La]=null}function Nh(e,a){Pa[La++]=it,Pa[La++]=nt,Pa[La++]=Bt,it=a.id,nt=a.overflow,Bt=e}var Je=null,Ee=null,de=!1,Ht=null,Ua=!1,$s=Error(c(519));function qt(e){var a=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vn(Ra(a,e)),$s}function Kh(e){var a=e.stateNode,t=e.type,i=e.memoizedProps;switch(a[ea]=e,a[pa]=i,t){case"dialog":pe("cancel",a),pe("close",a);break;case"iframe":case"object":case"embed":pe("load",a);break;case"video":case"audio":for(t=0;t<hr.length;t++)pe(hr[t],a);break;case"source":pe("error",a);break;case"img":case"image":case"link":pe("error",a),pe("load",a);break;case"details":pe("toggle",a);break;case"input":pe("invalid",a),Ud(a,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":pe("invalid",a);break;case"textarea":pe("invalid",a),Wd(a,i.value,i.defaultValue,i.children)}t=i.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||i.suppressHydrationWarning===!0||Ip(a.textContent,t)?(i.popover!=null&&(pe("beforetoggle",a),pe("toggle",a)),i.onScroll!=null&&pe("scroll",a),i.onScrollEnd!=null&&pe("scrollend",a),i.onClick!=null&&(a.onclick=tt),a=!0):a=!1,a||qt(e,!0)}function el(e){for(Je=e.return;Je;)switch(Je.tag){case 5:case 31:case 13:Ua=!1;return;case 27:case 3:Ua=!0;return;default:Je=Je.return}}function Zi(e){if(e!==Je)return!1;if(!de)return el(e),de=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Kc(e.type,e.memoizedProps)),t=!t),t&&Ee&&qt(e),el(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Ee=vm(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Ee=vm(e)}else a===27?(a=Ee,ei(e.type)?(e=Rc,Rc=null,Ee=e):Ee=a):Ee=Je?Wa(e.stateNode.nextSibling):null;return!0}function pi(){Ee=Je=null,de=!1}function eo(){var e=Ht;return e!==null&&(ga===null?ga=e:ga.push.apply(ga,e),Ht=null),e}function Vn(e){Ht===null?Ht=[e]:Ht.push(e)}var ao=et(null),mi=null,St=null;function Rt(e,a,t){ze(ao,a._currentValue),a._currentValue=t}function xt(e){e._currentValue=ao.current,$e(ao)}function al(e,a,t){for(;e!==null;){var i=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,i!==null&&(i.childLanes|=a)):i!==null&&(i.childLanes&a)!==a&&(i.childLanes|=a),e===t)break;e=e.return}}function to(e,a,t,i){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var r=n.dependencies;if(r!==null){var o=n.child;r=r.firstContext;e:for(;r!==null;){var h=r;r=n;for(var v=0;v<a.length;v++)if(h.context===a[v]){r.lanes|=t,h=r.alternate,h!==null&&(h.lanes|=t),al(r.return,t,e),i||(o=null);break e}r=h.next}}else if(n.tag===18){if(o=n.return,o===null)throw Error(c(341));o.lanes|=t,r=o.alternate,r!==null&&(r.lanes|=t),al(o,t,e),o=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=t,o=n.alternate,o!==null&&(o.lanes|=t),al(n.return,t,e),o=n.child,o=o!==null?o.sibling:null):o=n.child;if(o!==null)o.return=n;else for(o=n;o!==null;){if(o===e){o=null;break}if(n=o.sibling,n!==null){n.return=o.return,o=n;break}o=o.return}n=o}}function fi(e,a,t,i){e=null;for(var n=a,r=!1;n!==null;){if(!r){if((n.flags&524288)!==0)r=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var o=n.alternate;if(o===null)throw Error(c(387));if(o=o.memoizedProps,o!==null){var h=n.type;Aa(n.pendingProps.value,o.value)||(e!==null?e.push(h):e=[h])}}else if(n===Tr.current){if(o=n.alternate,o===null)throw Error(c(387));o.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(yn):e=[yn])}n=n.return}return e!==null&&to(a,e,t,i),a.flags|=262144,e!==null}function tl(e){for(e=e.firstContext;e!==null;){if(!Aa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function vi(e){mi=e,St=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function aa(e){return zh(mi,e)}function il(e,a){return mi===null&&vi(e),zh(e,a)}function zh(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},St===null){if(e===null)throw Error(c(308));St=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else St=St.next=a;return t}var ag=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,i){e.push(i)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},tg=s.unstable_scheduleCallback,ig=s.unstable_NormalPriority,Ue={$$typeof:De,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function io(){return{controller:new ag,data:new Map,refCount:0}}function Wn(e){e.refCount--,e.refCount===0&&tg(ig,function(){e.controller.abort()})}function Eh(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var i=a[e];t.indexOf(i)===-1&&t.push(i)}}}var Gn=null;function ng(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var Yn=null,no=0,gi=0,Qi=null;function rg(e,a){if(Yn===null){var t=Yn=[];no=0,gi=kc(),Qi={status:"pending",value:void 0,then:function(i){t.push(i)}}}return no++,a.then(Oh,Oh),a}function Oh(){if(--no===0&&(Gn=null,Yn!==null)){Qi!==null&&(Qi.status="fulfilled");var e=Yn;Yn=null,gi=0,Qi=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function lg(e,a){var t=[],i={status:"pending",value:null,reason:null,then:function(n){t.push(n)}};return e.then(function(){i.status="fulfilled",i.value=a;for(var n=0;n<t.length;n++)(0,t[n])(a)},function(n){for(i.status="rejected",i.reason=n,n=0;n<t.length;n++)(0,t[n])(void 0)}),i}var Dh=J.S;J.S=function(e,a){if(Ap=Sa(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&rg(e,a),Gn!==null)for(var t=pn;t!==null;)Eh(t,Gn),t=t.next;if(t=e.types,t!==null){for(var i=pn;i!==null;)Eh(i,t),i=i.next;if(gi!==0){i=Gn,i===null&&(i=Gn=[]);for(var n=0;n<t.length;n++){var r=t[n];i.indexOf(r)===-1&&i.push(r)}}}Dh!==null&&Dh(e,a)};var wi=et(null);function ro(){var e=wi.current;return e!==null?e:Ke.pooledCache}function nl(e,a){a===null?ze(wi,wi.current):ze(wi,a.pool)}function _h(){var e=ro();return e===null?null:{parent:Ue._currentValue,pool:e}}var Xi=Error(c(460)),lo=Error(c(474)),rl=Error(c(542)),ll={then:function(){}};function Bh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Hh(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(tt,tt),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Rh(e),e===void 0&&!("reason"in a)?Error(c(600)):e;default:if(typeof a.status=="string")a.then(tt,tt);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=a,e.status="pending",e.then(function(i){if(a.status==="pending"){var n=a;n.status="fulfilled",n.value=i}},function(i){if(a.status==="pending"){var n=a;n.status="rejected",n.reason=i}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Rh(e),e}throw bi=a,Xi}}function yi(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(bi=t,Xi):t}}var bi=null;function qh(){if(bi===null)throw Error(c(459));var e=bi;return bi=null,e}function Rh(e){if(e===Xi||e===rl)throw Error(c(483))}var Ji=null,Zn=0;function sl(e){var a=Zn;return Zn+=1,Ji===null&&(Ji=[]),Hh(Ji,e,a)}function Pt(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function ol(e,a){throw a.$$typeof===ce?Error(c(525)):(e=Object.prototype.toString.call(a),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function Ph(e){function a(S,g){if(e){var A=S.deletions;A===null?(S.deletions=[g],S.flags|=16):A.push(g)}}function t(S,g){if(!e)return null;for(;g!==null;)a(S,g),g=g.sibling;return null}function i(S){for(var g=new Map;S!==null;)S.key===null?g.set(S.index,S):g.set(S.key,S),S=S.sibling;return g}function n(S,g){return S=bt(S,g),S.index=0,S.sibling=null,S}function r(S,g,A){return S.index=A,e?(A=S.alternate,A!==null?(A=A.index,A<g?(S.flags|=2,g):A):(S.flags|=134217730,g)):(S.flags|=1048576,g)}function o(S){return e&&S.alternate===null&&(S.flags|=134217730),S}function h(S,g,A,O){return g===null||g.tag!==6?(g=Js(A,S.mode,O),g.return=S,g):(g=n(g,A),g.return=S,g)}function v(S,g,A,O){var Z=A.type;return Z===sa?(S=N(S,g,A.props.children,O,A.key),Pt(S,A),S):g!==null&&(g.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===G&&yi(Z)===g.type)?(g=n(g,A.props),Pt(g,A),g.return=S,g):(g=Ir(A.type,A.key,A.props,null,S.mode,O),Pt(g,A),g.return=S,g)}function x(S,g,A,O){return g===null||g.tag!==4||g.stateNode.containerInfo!==A.containerInfo||g.stateNode.implementation!==A.implementation?(g=Is(A,S.mode,O),g.return=S,g):(g=n(g,A.children||[]),g.return=S,g)}function N(S,g,A,O,Z){return g===null||g.tag!==7?(g=ui(A,S.mode,O,Z),g.return=S,g):(g=n(g,A),g.return=S,g)}function D(S,g,A){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=Js(""+g,S.mode,A),g.return=S,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case we:return A=Ir(g.type,g.key,g.props,null,S.mode,A),Pt(A,g),A.return=S,A;case Ze:return g=Is(g,S.mode,A),g.return=S,g;case G:return g=yi(g),D(S,g,A)}if(Se(g)||ee(g))return g=ui(g,S.mode,A,null),g.return=S,g;if(typeof g.then=="function")return D(S,sl(g),A);if(g.$$typeof===De)return D(S,il(S,g),A);ol(S,g)}return null}function k(S,g,A,O){var Z=g!==null?g.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return Z!==null?null:h(S,g,""+A,O);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case we:return A.key===Z?v(S,g,A,O):null;case Ze:return A.key===Z?x(S,g,A,O):null;case G:return A=yi(A),k(S,g,A,O)}if(Se(A)||ee(A))return Z!==null?null:N(S,g,A,O,null);if(typeof A.then=="function")return k(S,g,sl(A),O);if(A.$$typeof===De)return k(S,g,il(S,A),O);ol(S,A)}return null}function M(S,g,A,O,Z){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return S=S.get(A)||null,h(g,S,""+O,Z);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case we:return S=S.get(O.key===null?A:O.key)||null,v(g,S,O,Z);case Ze:return S=S.get(O.key===null?A:O.key)||null,x(g,S,O,Z);case G:return O=yi(O),M(S,g,A,O,Z)}if(Se(O)||ee(O))return S=S.get(A)||null,N(g,S,O,Z,null);if(typeof O.then=="function")return M(S,g,A,sl(O),Z);if(O.$$typeof===De)return M(S,g,A,il(g,O),Z);ol(g,O)}return null}function U(S,g,A,O){for(var Z=null,fe=null,I=g,te=g=0,Ge=null;I!==null&&te<A.length;te++){I.index>te?(Ge=I,I=null):Ge=I.sibling;var ve=k(S,I,A[te],O);if(ve===null){I===null&&(I=Ge);break}e&&I&&ve.alternate===null&&a(S,I),g=r(ve,g,te),fe===null?Z=ve:fe.sibling=ve,fe=ve,I=Ge}if(te===A.length)return t(S,I),de&&kt(S,te),Z;if(I===null){for(;te<A.length;te++)I=D(S,A[te],O),I!==null&&(g=r(I,g,te),fe===null?Z=I:fe.sibling=I,fe=I);return de&&kt(S,te),Z}for(I=i(I);te<A.length;te++)Ge=M(I,S,te,A[te],O),Ge!==null&&(e&&(ve=Ge.alternate,ve!==null&&I.delete(ve.key===null?te:ve.key)),g=r(Ge,g,te),fe===null?Z=Ge:fe.sibling=Ge,fe=Ge);return e&&I.forEach(function(ri){return a(S,ri)}),de&&kt(S,te),Z}function X(S,g,A,O){if(A==null)throw Error(c(151));for(var Z=null,fe=null,I=g,te=g=0,Ge=null,ve=A.next();I!==null&&!ve.done;te++,ve=A.next()){I.index>te?(Ge=I,I=null):Ge=I.sibling;var ri=k(S,I,ve.value,O);if(ri===null){I===null&&(I=Ge);break}e&&I&&ri.alternate===null&&a(S,I),g=r(ri,g,te),fe===null?Z=ri:fe.sibling=ri,fe=ri,I=Ge}if(ve.done)return t(S,I),de&&kt(S,te),Z;if(I===null){for(;!ve.done;te++,ve=A.next())ve=D(S,ve.value,O),ve!==null&&(g=r(ve,g,te),fe===null?Z=ve:fe.sibling=ve,fe=ve);return de&&kt(S,te),Z}for(I=i(I);!ve.done;te++,ve=A.next())ve=M(I,S,te,ve.value,O),ve!==null&&(e&&(Ge=ve.alternate,Ge!==null&&I.delete(Ge.key===null?te:Ge.key)),g=r(ve,g,te),fe===null?Z=ve:fe.sibling=ve,fe=ve);return e&&I.forEach(function(Pw){return a(S,Pw)}),de&&kt(S,te),Z}function oe(S,g,A,O){if(typeof A=="object"&&A!==null&&A.type===sa&&A.key===null&&A.props.ref===void 0&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case we:e:{for(var Z=A.key;g!==null;){if(g.key===Z){if(Z=A.type,Z===sa){if(g.tag===7){t(S,g.sibling),O=n(g,A.props.children),Pt(O,A),O.return=S,S=O;break e}}else if(g.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===G&&yi(Z)===g.type){t(S,g.sibling),O=n(g,A.props),Pt(O,A),O.return=S,S=O;break e}t(S,g);break}else a(S,g);g=g.sibling}A.type===sa?(O=ui(A.props.children,S.mode,O,A.key),Pt(O,A),O.return=S,S=O):(O=Ir(A.type,A.key,A.props,null,S.mode,O),Pt(O,A),O.return=S,S=O)}return o(S);case Ze:e:{for(Z=A.key;g!==null;){if(g.key===Z)if(g.tag===4&&g.stateNode.containerInfo===A.containerInfo&&g.stateNode.implementation===A.implementation){t(S,g.sibling),O=n(g,A.children||[]),O.return=S,S=O;break e}else{t(S,g);break}else a(S,g);g=g.sibling}O=Is(A,S.mode,O),O.return=S,S=O}return o(S);case G:return A=yi(A),oe(S,g,A,O)}if(Se(A))return U(S,g,A,O);if(ee(A)){if(Z=ee(A),typeof Z!="function")throw Error(c(150));return A=Z.call(A),X(S,g,A,O)}if(typeof A.then=="function")return oe(S,g,sl(A),O);if(A.$$typeof===De)return oe(S,g,il(S,A),O);ol(S,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,g!==null&&g.tag===6?(t(S,g.sibling),O=n(g,A),O.return=S,S=O):(t(S,g),O=Js(A,S.mode,O),O.return=S,S=O),o(S)):t(S,g)}return function(S,g,A,O){try{Zn=0;var Z=oe(S,g,A,O);return Ji=null,Z}catch(I){if(I===Xi||I===rl)throw I;var fe=ma(29,I,null,S.mode);return fe.lanes=O,fe.return=S,fe}}}var ki=Ph(!0),Lh=Ph(!1),Lt=!1;function so(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function oo(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ut(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Vt(e,a,t){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(xe&2)!==0){var n=i.pending;return n===null?a.next=a:(a.next=n.next,n.next=a),i.pending=a,a=Jr(e),jh(e,null,t),a}return Xr(e,i,a,t),Jr(e)}function Qn(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var i=a.lanes;i&=e.pendingLanes,t|=i,a.lanes=t,Td(e,t)}}function co(e,a){var t=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var n=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};r===null?n=r=o:r=r.next=o,t=t.next}while(t!==null);r===null?n=r=a:r=r.next=a}else n=r=a;t={baseState:i.baseState,firstBaseUpdate:n,lastBaseUpdate:r,shared:i.shared,callbacks:i.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var ho=!1;function Xn(){if(ho){var e=Qi;if(e!==null)throw e}}function Jn(e,a,t,i){ho=!1;var n=e.updateQueue;Lt=!1;var r=n.firstBaseUpdate,o=n.lastBaseUpdate,h=n.shared.pending;if(h!==null){n.shared.pending=null;var v=h,x=v.next;v.next=null,o===null?r=x:o.next=x,o=v;var N=e.alternate;N!==null&&(N=N.updateQueue,h=N.lastBaseUpdate,h!==o&&(h===null?N.firstBaseUpdate=x:h.next=x,N.lastBaseUpdate=v))}if(r!==null){var D=n.baseState;o=0,N=x=v=null,h=r;do{var k=h.lane&-536870913,M=k!==h.lane;if(M?(me&k)===k:(i&k)===k){k!==0&&k===gi&&(ho=!0),N!==null&&(N=N.next={lane:0,tag:h.tag,payload:h.payload,callback:null,next:null});e:{var U=e,X=h;k=a;var oe=t;switch(X.tag){case 1:if(U=X.payload,typeof U=="function"){D=U.call(oe,D,k);break e}D=U;break e;case 3:U.flags=U.flags&-65537|128;case 0:if(U=X.payload,k=typeof U=="function"?U.call(oe,D,k):U,k==null)break e;D=Y({},D,k);break e;case 2:Lt=!0}}k=h.callback,k!==null&&(e.flags|=64,M&&(e.flags|=8192),M=n.callbacks,M===null?n.callbacks=[k]:M.push(k))}else M={lane:k,tag:h.tag,payload:h.payload,callback:h.callback,next:null},N===null?(x=N=M,v=D):N=N.next=M,o|=k;if(h=h.next,h===null){if(h=n.shared.pending,h===null)break;M=h,h=M.next,M.next=null,n.lastBaseUpdate=M,n.shared.pending=null}}while(!0);N===null&&(v=D),n.baseState=v,n.firstBaseUpdate=x,n.lastBaseUpdate=N,r===null&&(n.shared.lanes=0),Jt|=o,e.lanes=o,e.memoizedState=D}}function Uh(e,a){if(typeof e!="function")throw Error(c(191,e));e.call(a)}function Vh(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Uh(t[e],a)}var Wt=et(null),cl=et(0);function Wh(e,a){e=Tt,ze(cl,e),ze(Wt,a),Tt=e|a.baseLanes}function uo(){ze(cl,Tt),ze(Wt,Wt.current)}function po(){Tt=cl.current,$e(Wt),$e(cl)}var ta=et(null),oa=null;function Gt(e){var a=e.alternate;ze(ia,ia.current&1),ze(ta,e),oa===null&&(a===null||Wt.current!==null||a.memoizedState!==null)&&(oa=e)}function mo(e){ze(ia,ia.current),ze(ta,e),oa===null&&(oa=e)}function Gh(e){e.tag===22?(ze(ia,ia.current),ze(ta,e),oa===null&&(oa=e)):Yt()}function Yt(){ze(ia,ia.current),ze(ta,ta.current)}function Ma(e){$e(ta),oa===e&&(oa=null),$e(ia)}var ia=et(0);function In(e,a){ze(ta,ta.current),ze(ia,a)}function fo(e){$e(ia),$e(ta),oa===e&&(oa=null)}function dl(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Hc(t)||qc(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var jt=0,se=null,Ne=null,Ve=null,hl=!1,Ii=!1,Si=!1,ul=0,Fn=0,Fi=null,sg=0;function qe(){throw Error(c(321))}function vo(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!Aa(e[t],a[t]))return!1;return!0}function go(e,a,t,i,n,r){return jt=r,se=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,J.H=e===null||e.memoizedState===null?Tu:Nu,Si=!1,r=t(i,n),Si=!1,Ii&&(r=Zh(a,t,i,n)),Yh(e),r}function Yh(e){J.H=yl;var a=Ne!==null&&Ne.next!==null;if(jt=0,Ve=Ne=se=null,hl=!1,Fn=0,Fi=null,a)throw Error(c(300));e===null||We||(e=e.dependencies,e!==null&&tl(e)&&(We=!0))}function Zh(e,a,t,i){se=e;var n=0;do{if(Ii&&(Fi=null),Fn=0,Ii=!1,25<=n)throw Error(c(301));if(n+=1,Ve=Ne=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}J.H=fg,r=a(t,i)}while(Ii);return r}function og(){var e=J.H,a=e.useState()[0];return a=typeof a.then=="function"?$n(a):a,e=e.useState()[0],(Ne!==null?Ne.memoizedState:null)!==e&&(se.flags|=1024),a}function wo(){var e=ul!==0;return ul=0,e}function yo(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function bo(e){if(hl){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}hl=!1}jt=0,Ve=Ne=se=null,Ii=!1,Fn=ul=0,Fi=null}function da(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ve===null?se.memoizedState=Ve=e:Ve=Ve.next=e,Ve}function Pe(){if(Ne===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=Ne.next;var a=Ve===null?se.memoizedState:Ve.next;if(a!==null)Ve=a,Ne=e;else{if(e===null)throw se.alternate===null?Error(c(467)):Error(c(310));Ne=e,e={memoizedState:Ne.memoizedState,baseState:Ne.baseState,baseQueue:Ne.baseQueue,queue:Ne.queue,next:null},Ve===null?se.memoizedState=Ve=e:Ve=Ve.next=e}return Ve}function pl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $n(e){var a=Fn;return Fn+=1,Fi===null&&(Fi=[]),e=Hh(Fi,e,a),a=se,(Ve===null?a.memoizedState:Ve.next)===null&&(a=a.alternate,J.H=a===null||a.memoizedState===null?Tu:Nu),e}function ml(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return $n(e);if(e.$$typeof===H)return;if(e.$$typeof===De)return aa(e)}throw Error(c(438,String(e)))}function ko(e){var a=null,t=se.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var i=se.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(a={data:i.data.map(function(n){return n.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=pl(),se.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),i=0;i<e;i++)t[i]=Ba;return a.index++,t}function Ct(e,a){return typeof a=="function"?a(e):a}function fl(e){var a=Pe();return So(a,Ne,e)}function So(e,a,t){var i=e.queue;if(i===null)throw Error(c(311));i.lastRenderedReducer=t;var n=e.baseQueue,r=i.pending;if(r!==null){if(n!==null){var o=n.next;n.next=r.next,r.next=o}a.baseQueue=n=r,i.pending=null}if(r=e.baseState,n===null)e.memoizedState=r;else{a=n.next;var h=o=null,v=null,x=a,N=!1;do{var D=x.lane&-536870913;if(D!==x.lane?(me&D)===D:(jt&D)===D){var k=x.revertLane;if(k===0)v!==null&&(v=v.next={lane:0,revertLane:0,gesture:null,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null}),D===gi&&(N=!0);else if((jt&k)===k){x=x.next,k===gi&&(N=!0);continue}else D={lane:0,revertLane:x.revertLane,gesture:null,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null},v===null?(h=v=D,o=r):v=v.next=D,se.lanes|=k,Jt|=k;D=x.action,Si&&t(r,D),r=x.hasEagerState?x.eagerState:t(r,D)}else k={lane:D,revertLane:x.revertLane,gesture:x.gesture,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null},v===null?(h=v=k,o=r):v=v.next=k,se.lanes|=D,Jt|=D;x=x.next}while(x!==null&&x!==a);if(v===null?o=r:v.next=h,!Aa(r,e.memoizedState)&&(We=!0,N&&(t=Qi,t!==null)))throw t;e.memoizedState=r,e.baseState=o,e.baseQueue=v,i.lastRenderedState=r}return n===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function xo(e){var a=Pe(),t=a.queue;if(t===null)throw Error(c(311));t.lastRenderedReducer=e;var i=t.dispatch,n=t.pending,r=a.memoizedState;if(n!==null){t.pending=null;var o=n=n.next;do r=e(r,o.action),o=o.next;while(o!==n);Aa(r,a.memoizedState)||(We=!0),a.memoizedState=r,a.baseQueue===null&&(a.baseState=r),t.lastRenderedState=r}return[r,i]}function Qh(e,a,t){var i=se,n=Pe(),r=de;if(r){if(t===void 0)throw Error(c(407));t=t()}else t=a();var o=!Aa((Ne||n).memoizedState,t);if(o&&(n.memoizedState=t,We=!0),n=n.queue,Ao(Ih.bind(null,i,n,e),[e]),e=n.getSnapshot!==a||o||Ve!==null&&(Ve.memoizedState.tag&1)!==0,$i(e?9:8,{destroy:void 0},Jh.bind(null,i,n,t,a),null),e){if(i.flags|=2048,Ke===null)throw Error(c(349));r||(jt&127)!==0||Xh(i,a,t)}return t}function Xh(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=se.updateQueue,a===null?(a=pl(),se.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function Jh(e,a,t,i){a.value=t,a.getSnapshot=i,Fh(a)&&$h(e)}function Ih(e,a,t){return t(function(){Fh(a)&&$h(e)})}function Fh(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!Aa(e,t)}catch{return!0}}function $h(e){var a=hi(e,2);a!==null&&wa(a,e,2)}function jo(e){var a=da();if(typeof e=="function"){var t=e;if(e=t(),Si){Ot(!0);try{t()}finally{Ot(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ct,lastRenderedState:e},a}function eu(e,a,t,i){return e.baseState=t,So(e,Ne,typeof i=="function"?i:Ct)}function cg(e,a,t,i,n){if(wl(e))throw Error(c(485));if(e=a.action,e!==null){var r={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){r.listeners.push(o)}};J.T!==null?t(!0):r.isTransition=!1,i(r),t=a.pending,t===null?(r.next=a.pending=r,au(a,r)):(r.next=t.next,a.pending=t.next=r)}}function au(e,a){var t=a.action,i=a.payload,n=e.state;if(a.isTransition){var r=J.T,o={};o.types=r!==null?r.types:null,J.T=o;try{var h=t(n,i),v=J.S;v!==null&&v(o,h),tu(e,a,h)}catch(x){Co(e,a,x)}finally{r!==null&&o.types!==null&&(r.types=o.types),J.T=r}}else try{r=t(n,i),tu(e,a,r)}catch(x){Co(e,a,x)}}function tu(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(i){iu(e,a,i)},function(i){return Co(e,a,i)}):iu(e,a,t)}function iu(e,a,t){a.status="fulfilled",a.value=t,nu(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,au(e,t)))}function Co(e,a,t){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do a.status="rejected",a.reason=t,nu(a),a=a.next;while(a!==i)}e.action=null}function nu(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function ru(e,a){return a}function lu(e,a){if(de){var t=Ke.formState;if(t!==null){e:{var i=se;if(de){if(Ee){a:{for(var n=Ee,r=Ua;n.nodeType!==8;){if(!r){n=null;break a}if(n=Wa(n.nextSibling),n===null){n=null;break a}}r=n.data,n=r==="F!"||r==="F"?n:null}if(n){Ee=Wa(n.nextSibling),i=n.data==="F!";break e}}qt(i)}i=!1}i&&(a=t[0])}}return t=da(),t.memoizedState=t.baseState=a,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ru,lastRenderedState:a},t.queue=i,t=Cu.bind(null,se,i),i.dispatch=t,i=jo(!1),r=zo.bind(null,se,!1,i.queue),i=da(),n={state:a,dispatch:null,action:e,pending:null},i.queue=n,t=cg.bind(null,se,n,r,t),n.dispatch=t,i.memoizedState=e,[a,t,!1]}function su(e){var a=Pe();return ou(a,Ne,e)}function ou(e,a,t){if(a=So(e,a,ru)[0],e=fl(Ct)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var i=$n(a)}catch(o){throw o===Xi?rl:o}else i=a;a=Pe();var n=a.queue,r=n.dispatch;return t!==a.memoizedState&&(se.flags|=2048,$i(9,{destroy:void 0},dg.bind(null,n,t),null)),[i,r,e]}function dg(e,a){e.action=a}function cu(e){var a=Pe(),t=Ne;if(t!==null)return ou(a,t,e);Pe(),a=a.memoizedState,t=Pe();var i=t.queue.dispatch;return t.memoizedState=e,[a,i,!1]}function $i(e,a,t,i){return e={tag:e,create:t,deps:i,inst:a,next:null},a=se.updateQueue,a===null&&(a=pl(),se.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(i=t.next,t.next=e,e.next=i,a.lastEffect=e),e}function du(){return Pe().memoizedState}function vl(e,a,t,i){var n=da();se.flags|=e,n.memoizedState=$i(1|a,{destroy:void 0},t,i===void 0?null:i)}function gl(e,a,t,i){var n=Pe();i=i===void 0?null:i;var r=n.memoizedState.inst;Ne!==null&&i!==null&&vo(i,Ne.memoizedState.deps)?n.memoizedState=$i(a,r,t,i):(se.flags|=e,n.memoizedState=$i(1|a,r,t,i))}function hu(e,a){vl(8390656,8,e,a)}function Ao(e,a){gl(2048,8,e,a)}function hg(e){se.flags|=4;var a=se.updateQueue;if(a===null)a=pl(),se.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function uu(e){var a=Pe().memoizedState;return hg({ref:a,nextImpl:e}),function(){if((xe&2)!==0)throw Error(c(440));return a.impl.apply(void 0,arguments)}}function pu(e,a){return gl(4,2,e,a)}function mu(e,a){return gl(4,4,e,a)}function fu(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function vu(e,a,t){t=t!=null?t.concat([e]):null,gl(4,4,fu.bind(null,a,e),t)}function Mo(){}function gu(e,a){var t=Pe();a=a===void 0?null:a;var i=t.memoizedState;return a!==null&&vo(a,i[1])?i[0]:(t.memoizedState=[e,a],e)}function wu(e,a){var t=Pe();a=a===void 0?null:a;var i=t.memoizedState;if(a!==null&&vo(a,i[1]))return i[0];if(i=e(),Si){Ot(!0);try{e()}finally{Ot(!1)}}return t.memoizedState=[i,a],i}function To(e,a,t){return t===void 0||(jt&1073741824)!==0&&(me&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=Tp(),se.lanes|=e,Jt|=e,t)}function yu(e,a,t,i){return Aa(t,a)?t:Wt.current!==null?(e=To(e,t,i),Aa(e,a)||(We=!0),e):(jt&106)===0||(jt&1073741824)!==0&&(me&261930)===0?(We=!0,e.memoizedState=t):(e=Tp(),se.lanes|=e,Jt|=e,a)}function bu(e,a,t,i,n){var r=ne.p;ne.p=r!==0&&8>r?r:8;var o=J.T,h={};h.types=o!==null?o.types:null,J.T=h,zo(e,!1,a,t);try{var v=n(),x=J.S;if(x!==null&&x(h,v),v!==null&&typeof v=="object"&&typeof v.then=="function"){var N=lg(v,i);er(e,a,N,za(e))}else er(e,a,i,za(e))}catch(D){er(e,a,{then:function(){},status:"rejected",reason:D},za())}finally{ne.p=r,o!==null&&h.types!==null&&(o.types=h.types),J.T=o}}function ug(){}function No(e,a,t,i){if(e.tag!==5)throw Error(c(476));var n=ku(e).queue;bu(e,n,a,mt,t===null?ug:function(){return Su(e),t(i)})}function ku(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:mt,baseState:mt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ct,lastRenderedState:mt},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ct,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Su(e){var a=ku(e);a.next===null&&(a=e.alternate.memoizedState),er(e,a.next.queue,{},za())}function Ko(){return aa(yn)}function xu(){return Pe().memoizedState}function ju(){return Pe().memoizedState}function pg(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=za();e=Ut(t);var i=Vt(a,e,t);i!==null&&(wa(i,a,t),Qn(i,a,t)),a={cache:io()},e.payload=a;return}a=a.return}}function mg(e,a,t){var i=za();t={lane:i,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},wl(e)?Au(a,t):(t=Qs(e,a,t,i),t!==null&&(wa(t,e,i),Mu(t,a,i)))}function Cu(e,a,t){var i=za();er(e,a,t,i)}function er(e,a,t,i){var n={lane:i,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(wl(e))Au(a,n);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=a.lastRenderedReducer,r!==null))try{var o=a.lastRenderedState,h=r(o,t);if(n.hasEagerState=!0,n.eagerState=h,Aa(h,o))return Xr(e,a,n,0),Ke===null&&Qr(),!1}catch{}if(t=Qs(e,a,n,i),t!==null)return wa(t,e,i),Mu(t,a,i),!0}return!1}function zo(e,a,t,i){if(i={lane:2,revertLane:kc(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},wl(e)){if(a)throw Error(c(479))}else a=Qs(e,t,i,2),a!==null&&wa(a,e,2)}function wl(e){var a=e.alternate;return e===se||a!==null&&a===se}function Au(e,a){Ii=hl=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function Mu(e,a,t){if((t&4194048)!==0){var i=a.lanes;i&=e.pendingLanes,t|=i,a.lanes=t,Td(e,t)}}var yl={readContext:aa,use:ml,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe,useEffectEvent:qe},Tu={readContext:aa,use:ml,useCallback:function(e,a){return da().memoizedState=[e,a===void 0?null:a],e},useContext:aa,useEffect:hu,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,vl(4194308,4,fu.bind(null,a,e),t)},useLayoutEffect:function(e,a){return vl(4194308,4,e,a)},useInsertionEffect:function(e,a){vl(4,2,e,a)},useMemo:function(e,a){var t=da();a=a===void 0?null:a;var i=e();if(Si){Ot(!0);try{e()}finally{Ot(!1)}}return t.memoizedState=[i,a],i},useReducer:function(e,a,t){var i=da();if(t!==void 0){var n=t(a);if(Si){Ot(!0);try{t(a)}finally{Ot(!1)}}}else n=a;return i.memoizedState=i.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},i.queue=e,e=e.dispatch=mg.bind(null,se,e),[i.memoizedState,e]},useRef:function(e){var a=da();return e={current:e},a.memoizedState=e},useState:function(e){e=jo(e);var a=e.queue,t=Cu.bind(null,se,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:Mo,useDeferredValue:function(e,a){var t=da();return To(t,e,a)},useTransition:function(){var e=jo(!1);return e=bu.bind(null,se,e.queue,!0,!1),da().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var i=se,n=da();if(de){if(t===void 0)throw Error(c(407));t=t()}else{if(t=a(),Ke===null)throw Error(c(349));(me&127)!==0||Xh(i,a,t)}n.memoizedState=t;var r={value:t,getSnapshot:a};return n.queue=r,hu(Ih.bind(null,i,r,e),[e]),i.flags|=2048,$i(9,{destroy:void 0},Jh.bind(null,i,r,t,a),null),t},useId:function(){var e=da(),a=Ke.identifierPrefix;if(de){var t=nt,i=it;t=(i&~(1<<32-ja(i)-1)).toString(32)+t,a="_"+a+"R_"+t,t=ul++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=sg++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:Ko,useFormState:lu,useActionState:lu,useOptimistic:function(e){var a=da();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=zo.bind(null,se,!0,t),t.dispatch=a,[e,a]},useMemoCache:ko,useCacheRefresh:function(){return da().memoizedState=pg.bind(null,se)},useEffectEvent:function(e){var a=da(),t={impl:e};return a.memoizedState=t,function(){if((xe&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}},Nu={readContext:aa,use:ml,useCallback:gu,useContext:aa,useEffect:Ao,useImperativeHandle:vu,useInsertionEffect:pu,useLayoutEffect:mu,useMemo:wu,useReducer:fl,useRef:du,useState:function(){return fl(Ct)},useDebugValue:Mo,useDeferredValue:function(e,a){var t=Pe();return yu(t,Ne.memoizedState,e,a)},useTransition:function(){var e=fl(Ct)[0],a=Pe().memoizedState;return[typeof e=="boolean"?e:$n(e),a]},useSyncExternalStore:Qh,useId:xu,useHostTransitionStatus:Ko,useFormState:su,useActionState:su,useOptimistic:function(e,a){var t=Pe();return eu(t,Ne,e,a)},useMemoCache:ko,useCacheRefresh:ju,useEffectEvent:uu},fg={readContext:aa,use:ml,useCallback:gu,useContext:aa,useEffect:Ao,useImperativeHandle:vu,useInsertionEffect:pu,useLayoutEffect:mu,useMemo:wu,useReducer:xo,useRef:du,useState:function(){return xo(Ct)},useDebugValue:Mo,useDeferredValue:function(e,a){var t=Pe();return Ne===null?To(t,e,a):yu(t,Ne.memoizedState,e,a)},useTransition:function(){var e=xo(Ct)[0],a=Pe().memoizedState;return[typeof e=="boolean"?e:$n(e),a]},useSyncExternalStore:Qh,useId:xu,useHostTransitionStatus:Ko,useFormState:cu,useActionState:cu,useOptimistic:function(e,a){var t=Pe();return Ne!==null?eu(t,Ne,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:ko,useCacheRefresh:ju,useEffectEvent:uu};function Eo(e,a,t,i){a=e.memoizedState,t=t(i,a),t=t==null?a:Y({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Oo={enqueueSetState:function(e,a,t){e=e._reactInternals;var i=za(),n=Ut(i);n.payload=a,t!=null&&(n.callback=t),a=Vt(e,n,i),a!==null&&(wa(a,e,i),Qn(a,e,i))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var i=za(),n=Ut(i);n.tag=1,n.payload=a,t!=null&&(n.callback=t),a=Vt(e,n,i),a!==null&&(wa(a,e,i),Qn(a,e,i))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=za(),i=Ut(t);i.tag=2,a!=null&&(i.callback=a),a=Vt(e,i,t),a!==null&&(wa(a,e,t),Qn(a,e,t))}};function Ku(e,a,t,i,n,r,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,r,o):a.prototype&&a.prototype.isPureReactComponent?!Pn(t,i)||!Pn(n,r):!0}function zu(e,a,t,i){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,i),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,i),a.state!==e&&Oo.enqueueReplaceState(a,a.state,null)}function xi(e,a){var t=a;if("ref"in a){t={};for(var i in a)i!=="ref"&&(t[i]=a[i])}if(e=e.defaultProps){t===a&&(t=Y({},t));for(var n in e)t[n]===void 0&&(t[n]=e[n])}return t}function Eu(e){Zr(e)}function Ou(e){console.error(e)}function Du(e){Zr(e)}function bl(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(i){setTimeout(function(){throw i})}}function _u(e,a,t){try{var i=e.onCaughtError;i(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Do(e,a,t){return t=Ut(t),t.tag=3,t.payload={element:null},t.callback=function(){bl(e,a)},t}function Bu(e){return e=Ut(e),e.tag=3,e}function Hu(e,a,t,i){var n=t.type.getDerivedStateFromError;if(typeof n=="function"){var r=i.value;e.payload=function(){return n(r)},e.callback=function(){_u(a,t,i)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){_u(a,t,i),typeof n!="function"&&(It===null?It=new Set([this]):It.add(this));var h=i.stack;this.componentDidCatch(i.value,{componentStack:h!==null?h:""})})}function vg(e,a,t,i,n){if(t.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(a=t.alternate,a!==null&&fi(a,t,n,!0),t=ta.current,t!==null){switch(t.tag){case 31:case 13:case 19:return oa===null?Ll():t.alternate===null&&Re===0&&(Re=3),t.flags&=-257,t.flags|=65536,t.lanes=n,i===ll?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([i]):a.add(i),wc(e,i,n)),!1;case 22:return t.flags|=65536,i===ll?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([i])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([i]):t.add(i)),wc(e,i,n)),!1}throw Error(c(435,t.tag))}return wc(e,i,n),Ll(),!1}if(de)return a=ta.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=n,i!==$s&&(e=Error(c(422),{cause:i}),Vn(Ra(e,t)))):(i!==$s&&(a=Error(c(423),{cause:i}),Vn(Ra(a,t))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,i=Ra(i,t),n=Do(e.stateNode,i,n),co(e,n),Re!==4&&(Re=2)),!1;var r=Error(c(520),{cause:i});if(r=Ra(r,t),or===null?or=[r]:or.push(r),Re!==4&&(Re=2),a===null)return!0;i=Ra(i,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=n&-n,t.lanes|=e,e=Do(t.stateNode,i,e),co(t,e),!1;case 1:if(a=t.type,r=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(It===null||!It.has(r))))return t.flags|=65536,n&=-n,t.lanes|=n,n=Bu(n),Hu(n,e,t,i),co(t,n),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var _o=Error(c(461)),We=!1;function Ye(e,a,t,i){a.child=e===null?Lh(a,null,t,i):ki(a,e.child,t,i)}function qu(e,a,t,i,n){t=t.render;var r=a.ref;if("ref"in i){var o={};for(var h in i)h!=="ref"&&(o[h]=i[h])}else o=i;return vi(a),i=go(e,a,t,o,r,n),h=wo(),e!==null&&!We?(yo(e,a,n),At(e,a,n)):(de&&h&&$r(a),a.flags|=1,Ye(e,a,i,n),a.child)}function Ru(e,a,t,i,n){if(e===null){var r=t.type;return typeof r=="function"&&!Xs(r)&&r.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=r,Pu(e,a,r,i,n)):(e=Ir(t.type,null,i,a,a.mode,n),e.ref=a.ref,e.return=a,a.child=e)}if(r=e.child,!Vo(e,n)){var o=r.memoizedProps;if(t=t.compare,t=t!==null?t:Pn,t(o,i)&&e.ref===a.ref)return At(e,a,n)}return a.flags|=1,e=bt(r,i),e.ref=a.ref,e.return=a,a.child=e}function Pu(e,a,t,i,n){if(e!==null){var r=e.memoizedProps;if(Pn(r,i)&&e.ref===a.ref)if(We=!1,a.pendingProps=i=r,Vo(e,n))(e.flags&131072)!==0&&(We=!0);else return a.lanes=e.lanes,At(e,a,n)}return Bo(e,a,t,i,n)}function Lu(e,a,t,i){var n=i.children,r=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((a.flags&128)!==0){if(r=r!==null?r.baseLanes|t:t,e!==null){for(i=a.child=e.child,n=0;i!==null;)n=n|i.lanes|i.childLanes,i=i.sibling;i=n&~r}else i=0,a.child=null;return Uu(e,a,r,t,i)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&nl(a,r!==null?r.cachePool:null),r!==null?Wh(a,r):uo(),Gh(a);else return i=a.lanes=536870912,Uu(e,a,r!==null?r.baseLanes|t:t,t,i)}else r!==null?(nl(a,r.cachePool),Wh(a,r),Yt(),a.memoizedState=null):(e!==null&&nl(a,null),uo(),Yt());return Ye(e,a,n,t),a.child}function ar(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function Uu(e,a,t,i,n){var r=ro();return r=r===null?null:{parent:Ue._currentValue,pool:r},a.memoizedState={baseLanes:t,cachePool:r},e!==null&&nl(a,null),uo(),Gh(a),e!==null&&fi(e,a,i,!0),a.childLanes=n,null}function kl(e,a){return a=Sl({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function Vu(e,a,t){return ki(a,e.child,null,t),e=kl(a,a.pendingProps),e.flags|=2,Ma(a),a.memoizedState=null,e}function gg(e,a,t){var i=a.pendingProps,n=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(de){if(i.mode==="hidden")return e=kl(a,i),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ar(null,e);if(mo(a),(e=Ee)?(e=fm(e,Ua),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Bt!==null?{id:it,overflow:nt}:null,retryLane:536870912,hydrationErrors:null},t=Ah(e),t.return=a,a.child=t,Je=a,Ee=null)):e=null,e===null)throw qt(a);return a.lanes=536870912,null}return kl(a,i)}var r=e.memoizedState;if(r!==null){var o=r.dehydrated;if(mo(a),n)if(a.flags&256)a.flags&=-257,a=Vu(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(c(558));else if(We||fi(e,a,t,!1),n=(t&e.childLanes)!==0,We||n){if(Wt.current===null){if(i=Ke,i!==null&&(o=Nd(i,t),o!==0&&o!==r.retryLane))throw r.retryLane=o,hi(e,o),wa(i,e,o),_o;Ll()}a=Vu(e,a,t)}else e=r.treeContext,Ee=Wa(o.nextSibling),Je=a,de=!0,Ht=null,Ua=!1,e!==null&&Nh(a,e),a=kl(a,i),a.flags|=134221824;return a}return e=bt(e.child,{mode:i.mode,children:i.children}),e.ref=a.ref,a.child=e,e.return=a,e}function en(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(c(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function Bo(e,a,t,i,n){return vi(a),t=go(e,a,t,i,void 0,n),i=wo(),e!==null&&!We?(yo(e,a,n),At(e,a,n)):(de&&i&&$r(a),a.flags|=1,Ye(e,a,t,n),a.child)}function Wu(e,a,t,i,n,r){return vi(a),a.updateQueue=null,t=Zh(a,i,t,n),Yh(e),i=wo(),e!==null&&!We?(yo(e,a,r),At(e,a,r)):(de&&i&&$r(a),a.flags|=1,Ye(e,a,t,r),a.child)}function Gu(e,a,t,i,n){if(vi(a),a.stateNode===null){var r=Wi,o=t.contextType;typeof o=="object"&&o!==null&&(r=aa(o)),r=new t(i,r),a.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Oo,a.stateNode=r,r._reactInternals=a,r=a.stateNode,r.props=i,r.state=a.memoizedState,r.refs={},so(a),o=t.contextType,r.context=typeof o=="object"&&o!==null?aa(o):Wi,r.state=a.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Eo(a,t,o,i),r.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(o=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),o!==r.state&&Oo.enqueueReplaceState(r,r.state,null),Jn(a,i,r,n),Xn(),r.state=a.memoizedState),typeof r.componentDidMount=="function"&&(a.flags|=4194308),i=!0}else if(e===null){r=a.stateNode;var h=a.memoizedProps,v=xi(t,h);r.props=v;var x=r.context,N=t.contextType;o=Wi,typeof N=="object"&&N!==null&&(o=aa(N));var D=t.getDerivedStateFromProps;N=typeof D=="function"||typeof r.getSnapshotBeforeUpdate=="function",h=a.pendingProps!==h,N||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(h||x!==o)&&zu(a,r,i,o),Lt=!1;var k=a.memoizedState;r.state=k,Jn(a,i,r,n),Xn(),x=a.memoizedState,h||k!==x||Lt?(typeof D=="function"&&(Eo(a,t,D,i),x=a.memoizedState),(v=Lt||Ku(a,t,v,i,k,x,o))?(N||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(a.flags|=4194308)):(typeof r.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=i,a.memoizedState=x),r.props=i,r.state=x,r.context=o,i=v):(typeof r.componentDidMount=="function"&&(a.flags|=4194308),i=!1)}else{r=a.stateNode,oo(e,a),o=a.memoizedProps,N=xi(t,o),r.props=N,D=a.pendingProps,k=r.context,x=t.contextType,v=Wi,typeof x=="object"&&x!==null&&(v=aa(x)),h=t.getDerivedStateFromProps,(x=typeof h=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==D||k!==v)&&zu(a,r,i,v),Lt=!1,k=a.memoizedState,r.state=k,Jn(a,i,r,n),Xn();var M=a.memoizedState;o!==D||k!==M||Lt||e!==null&&e.dependencies!==null&&tl(e.dependencies)?(typeof h=="function"&&(Eo(a,t,h,i),M=a.memoizedState),(N=Lt||Ku(a,t,N,i,k,M,v)||e!==null&&e.dependencies!==null&&tl(e.dependencies))?(x||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(i,M,v),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(i,M,v)),typeof r.componentDidUpdate=="function"&&(a.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&k===e.memoizedState||(a.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&k===e.memoizedState||(a.flags|=1024),a.memoizedProps=i,a.memoizedState=M),r.props=i,r.state=M,r.context=v,i=N):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&k===e.memoizedState||(a.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&k===e.memoizedState||(a.flags|=1024),i=!1)}return r=i,en(e,a),i=(a.flags&128)!==0,r||i?(r=a.stateNode,t=i&&typeof t.getDerivedStateFromError!="function"?null:r.render(),a.flags|=1,e!==null&&i?(a.child=ki(a,e.child,null,n),a.child=ki(a,null,t,n)):Ye(e,a,t,n),a.memoizedState=r.state,e=a.child):e=At(e,a,n),e}function Yu(e,a,t,i){return pi(),a.flags|=256,Ye(e,a,t,i),a.child}var Ho={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qo(e){return{baseLanes:e,cachePool:_h()}}function Ro(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=Ka),e}function Zu(e,a,t){var i=a.pendingProps,n=!1,r=(a.flags&128)!==0,o;if((o=r)||(o=e!==null&&e.memoizedState===null?!1:(ia.current&2)!==0),o&&(n=!0,a.flags&=-129),o=(a.flags&32)!==0,a.flags&=-33,e===null){if(de){if(n?Gt(a):Yt(),(e=Ee)?(e=fm(e,Ua),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Bt!==null?{id:it,overflow:nt}:null,retryLane:536870912,hydrationErrors:null},t=Ah(e),t.return=a,a.child=t,Je=a,Ee=null)):e=null,e===null)throw qt(a);return qc(e)?a.lanes=32:a.lanes=536870912,null}return r=i.children,i=i.fallback,n?(Yt(),n=a.mode,r=Sl({mode:"hidden",children:r},n),i=ui(i,n,t,null),r.return=a,i.return=a,r.sibling=i,a.child=r,i=a.child,i.memoizedState=qo(t),i.childLanes=Ro(e,o,t),a.memoizedState=Ho,ar(null,i)):(Gt(a),Po(a,r))}var h=e.memoizedState;if(h!==null){var v=h.dehydrated;if(v!==null)return wg(e,a,r,o,i,v,h,t)}return n?(Yt(),n=i.fallback,r=a.mode,h=e.child,v=h.sibling,i=bt(h,{mode:"hidden",children:i.children}),i.subtreeFlags=h.subtreeFlags&1206910976,v!==null?n=bt(v,n):(n=ui(n,r,t,null),n.flags|=2),n.return=a,i.return=a,i.sibling=n,a.child=i,ar(null,i),i=a.child,n=e.child.memoizedState,n===null?n=qo(t):(r=n.cachePool,r!==null?(h=Ue._currentValue,r=r.parent!==h?{parent:h,pool:h}:r):r=_h(),n={baseLanes:n.baseLanes|t,cachePool:r}),i.memoizedState=n,i.childLanes=Ro(e,o,t),a.memoizedState=Ho,ar(e.child,i)):(Gt(a),t=e.child,e=t.sibling,t=bt(t,{mode:"visible",children:i.children}),t.return=a,t.sibling=null,e!==null&&(o=a.deletions,o===null?(a.deletions=[e],a.flags|=16):o.push(e)),a.child=t,a.memoizedState=null,t)}function Po(e,a){return a=Sl({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Sl(e,a){return e=ma(22,e,null,a),e.lanes=0,e}function xl(e,a,t){return ki(a,e.child,null,t),e=Po(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function wg(e,a,t,i,n,r,o,h){if(t)return a.flags&256?(Gt(a),a.flags&=-257,xl(e,a,h)):a.memoizedState!==null?(Yt(),a.child=e.child,a.flags|=128,null):(Yt(),r=n.fallback,o=a.mode,n=Sl({mode:"visible",children:n.children},o),r=ui(r,o,h,null),r.flags|=2,n.return=a,r.return=a,n.sibling=r,a.child=n,ki(a,e.child,null,h),n=a.child,n.memoizedState=qo(h),n.childLanes=Ro(e,i,h),a.memoizedState=Ho,ar(null,n));if(Gt(a),qc(r)){if(i=r.nextSibling&&r.nextSibling.dataset,i)var v=i.dgst;return i=v,i!==""&&(n=Error(c(419)),n.stack="",n.digest=i,Vn({value:n,source:null,stack:null})),xl(e,a,h)}if(We||fi(e,a,h,!1),i=(h&e.childLanes)!==0,We||i){if(Wt.current!==null)return xl(e,a,h);if(i=Ke,i!==null&&(n=Nd(i,h),n!==0&&n!==o.retryLane))throw o.retryLane=n,hi(e,n),wa(i,e,n),_o;return Hc(r)||Ll(),xl(e,a,h)}return Hc(r)?(a.flags|=192,a.child=e.child,null):(e=o.treeContext,Ee=Wa(r.nextSibling),Je=a,de=!0,Ht=null,Ua=!1,e!==null&&Nh(a,e),a=Po(a,n.children),a.flags|=134221824,a)}function Qu(e,a,t){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a),al(e.return,a,t)}function Xu(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&dl(t)===null&&(a=e),e=e.sibling}return a}function jl(e,a,t,i,n,r){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:n,treeForkCount:r}:(o.isBackwards=a,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=t,o.tailMode=n,o.treeForkCount=r)}function Lo(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function Uo(e,a,t){var i=a.pendingProps,n=i.revealOrder,r=i.tail;i=i.children;var o=ia.current;if(a.flags&128)return In(a,o),null;var h=(o&2)!==0;if(h?(o=o&1|2,a.flags|=128):o&=1,In(a,o),n==="backwards"&&e!==null?(Lo(e),Ye(e,a,i,t),Lo(e)):Ye(e,a,i,t),i=de?Un:0,!h&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Qu(e,t,a);else if(e.tag===19)Qu(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":t=Xu(a.child),t===null?(n=a.child,a.child=null):(n=t.sibling,t.sibling=null,Lo(a)),jl(a,!0,n,null,r,i);break;case"unstable_legacy-backwards":for(t=null,n=a.child,a.child=null;n!==null;){if(e=n.alternate,e!==null&&dl(e)===null){a.child=n;break}e=n.sibling,n.sibling=t,t=n,n=e}jl(a,!0,t,null,r,i);break;case"together":jl(a,!1,null,null,void 0,i);break;case"independent":a.memoizedState=null;break;default:t=Xu(a.child),t===null?(n=a.child,a.child=null):(n=t.sibling,t.sibling=null),jl(a,!1,n,t,r,i)}return a.child}function Ju(e,a,t){var i=a.pendingProps;return Rt(a,a.type,i.value),Ye(e,a,i.children,t),a.child}function At(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),Jt|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(fi(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(c(153));if(a.child!==null){for(e=a.child,t=bt(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=bt(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function Vo(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&tl(e)))}function yg(e,a,t){switch(a.tag){case 3:Nr(a,a.stateNode.containerInfo),Rt(a,Ue,e.memoizedState.cache),pi();break;case 27:case 5:fs(a);break;case 4:Nr(a,a.stateNode.containerInfo);break;case 10:Rt(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,mo(a),null;break;case 13:var i=a.memoizedState;if(i!==null){if(i.dehydrated!==null)return Gt(a),a.flags|=128,null;i=fi(e,a,t,!1);var n=a.child.childLanes;return i||(t&n)!==0?Zu(e,a,t):(Gt(a),e=At(e,a,t),e!==null?e.sibling:null)}Gt(a);break;case 19:if(a.flags&128)return Uo(e,a,t);if(n=(e.flags&128)!==0,i=(t&a.childLanes)!==0,i||(fi(e,a,t,!1),i=(t&a.childLanes)!==0),n){if(i)return Uo(e,a,t);a.flags|=128}if(n=a.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),In(a,ia.current),i)break;return null;case 22:return a.lanes=0,Lu(e,a,t,a.pendingProps);case 24:Rt(a,Ue,e.memoizedState.cache)}return At(e,a,t)}function Iu(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)We=!0;else{if(!Vo(e,t)&&(a.flags&128)===0)return We=!1,yg(e,a,t);We=(e.flags&131072)!==0}else We=!1,de&&(a.flags&1048576)!==0&&Th(a,Un,a.index);switch(a.lanes=0,a.tag){case 16:e:{var i=a.pendingProps;if(e=yi(a.elementType),a.type=e,typeof e=="function")Xs(e)?(i=xi(e,i),a.tag=1,a=Gu(null,a,e,i,t)):(a.tag=0,a=Bo(null,a,e,i,t));else{if(e!=null){var n=e.$$typeof;if(n===L){a.tag=11,a=qu(null,a,e,i,t);break e}else if(n===E){a.tag=14,a=Ru(null,a,e,i,t);break e}else if(n===De){a.tag=10,a.type=e,a=Ju(null,a,t);break e}}throw a=be(e)||e,Error(c(306,a,""))}}return a;case 0:return Bo(e,a,a.type,a.pendingProps,t);case 1:return i=a.type,n=xi(i,a.pendingProps),Gu(e,a,i,n,t);case 3:e:{if(Nr(a,a.stateNode.containerInfo),e===null)throw Error(c(387));i=a.pendingProps;var r=a.memoizedState;n=r.element,oo(e,a),Jn(a,i,null,t);var o=a.memoizedState;if(i=o.cache,Rt(a,Ue,i),i!==r.cache&&to(a,[Ue],t,!0),Xn(),i=o.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:o.cache},a.updateQueue.baseState=r,a.memoizedState=r,a.flags&256){a=Yu(e,a,i,t);break e}else if(i!==n){n=Ra(Error(c(424)),a),Vn(n),a=Yu(e,a,i,t);break e}else for(e=a.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ee=Wa(e.firstChild),Je=a,de=!0,Ht=null,Ua=!0,t=Lh(a,null,i,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(pi(),i===n){a=At(e,a,t);break e}Ye(e,a,i,t)}a=a.child}return a;case 26:return en(e,a),e===null?(t=Sm(a.type,null,a.pendingProps,null))?a.memoizedState=t:de||(a.stateNode=am(a.type,a.pendingProps,zt.current,a)):a.memoizedState=Sm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return fs(a),e===null&&de&&(i=a.stateNode=wm(a.type,a.pendingProps,zt.current),Je=a,Ua=!0,n=Ee,ei(a.type)?(Rc=n,Ee=Wa(i.firstChild)):Ee=n),Ye(e,a,a.pendingProps.children,t),en(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&de&&((n=i=Ee)&&(i=pw(i,a.type,a.pendingProps,Ua),i!==null?(a.stateNode=i,Je=a,Ee=Wa(i.firstChild),Ua=!1,n=!0):n=!1),n||qt(a)),fs(a),n=a.type,r=a.pendingProps,o=e!==null?e.memoizedProps:null,i=r.children,Kc(n,r)?i=null:o!==null&&Kc(n,o)&&(a.flags|=32),a.memoizedState!==null&&(n=go(e,a,og,null,null,t),yn._currentValue=n),en(e,a),Ye(e,a,i,t),a.child;case 6:return e===null&&de&&((e=t=Ee)&&(t=mw(t,a.pendingProps,Ua),t!==null?(a.stateNode=t,Je=a,Ee=null,e=!0):e=!1),e||qt(a)),null;case 13:return Zu(e,a,t);case 4:return Nr(a,a.stateNode.containerInfo),i=a.pendingProps,e===null?a.child=ki(a,null,i,t):Ye(e,a,i,t),a.child;case 11:return qu(e,a,a.type,a.pendingProps,t);case 7:return i=a.pendingProps,en(e,a),Ye(e,a,i,t),a.child;case 8:return Ye(e,a,a.pendingProps.children,t),a.child;case 12:return Ye(e,a,a.pendingProps.children,t),a.child;case 10:return Ju(e,a,t);case 9:return n=a.type._context,i=a.pendingProps.children,vi(a),n=aa(n),i=i(n),a.flags|=1,Ye(e,a,i,t),a.child;case 14:return Ru(e,a,a.type,a.pendingProps,t);case 15:return Pu(e,a,a.type,a.pendingProps,t);case 19:return Uo(e,a,t);case 31:return gg(e,a,t);case 22:return Lu(e,a,t,a.pendingProps);case 24:return vi(a),i=aa(Ue),e===null?(n=ro(),n===null&&(n=Ke,r=io(),n.pooledCache=r,r.refCount++,r!==null&&(n.pooledCacheLanes|=t),n=r),a.memoizedState={parent:i,cache:n},so(a),Rt(a,Ue,n)):((e.lanes&t)!==0&&(oo(e,a),Jn(a,null,null,t),Xn()),n=e.memoizedState,r=a.memoizedState,n.parent!==i?(n={parent:i,cache:i},a.memoizedState=n,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=n),Rt(a,Ue,i)):(i=r.cache,Rt(a,Ue,i),i!==n.cache&&to(a,[Ue],t,!0))),Ye(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=a.pendingProps,i.name!=null&&i.name!=="auto"?a.flags|=e===null?18882560:18874368:de&&$r(a),e!==null&&e.memoizedProps.name!==i.name?a.flags|=4194816:en(e,a),Ye(e,a,i.children,t),a.child;case 29:throw a.pendingProps}throw Error(c(156,a.tag))}function Mt(e){e.flags|=4}function Wo(e,a,t,i,n){var r;if((r=(e.mode&32)!==0)&&(r=t===null?Am(a,i):Am(a,i)&&(i.src!==t.src||i.srcSet!==t.srcSet)),r){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(Ep())e.flags|=8192;else throw bi=ll,lo}else e.flags&=-16777217}function Fu(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Mm(a))if(Ep())e.flags|=8192;else throw bi=ll,lo}function Cl(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Ad():536870912,e.lanes|=a,ln|=a)}function tr(e,a){if(!de)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function Oe(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,i=0;if(a)for(var n=e.child;n!==null;)t|=n.lanes|n.childLanes,i|=n.subtreeFlags&1206910976,i|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)t|=n.lanes|n.childLanes,i|=n.subtreeFlags,i|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=i,e.childLanes=t,a}function bg(e,a,t){var i=a.pendingProps;switch(Fs(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(a),null;case 1:return Oe(a),null;case 3:return t=a.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),xt(Ue),zi(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Zi(a)?Mt(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,eo())),Oe(a),null;case 26:var n=a.type,r=a.memoizedState;return e===null?(Mt(a),r!==null?(Oe(a),Fu(a,r)):(Oe(a),Wo(a,n,null,i,t))):r?r!==e.memoizedState?(Mt(a),Oe(a),Fu(a,r)):(Oe(a),a.flags&=-16777217):(e=e.memoizedProps,e!==i&&Mt(a),Oe(a),Wo(a,n,e,i,t)),null;case 27:if(Kr(a),t=zt.current,n=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&Mt(a);else{if(!i){if(a.stateNode===null)throw Error(c(166));return Oe(a),a.subtreeFlags&=-33554433,null}e=at.current,Zi(a)?Kh(a):(e=wm(n,i,t),a.stateNode=e,Mt(a))}return Oe(a),a.subtreeFlags&=-33554433,null;case 5:if(Kr(a),n=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&Mt(a);else{if(!i){if(a.stateNode===null)throw Error(c(166));return Oe(a),a.subtreeFlags&=-33554433,null}if(r=at.current,Zi(a))Kh(a);else{var o=pr(zt.current);switch(r){case 1:r=o.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:r=o.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":r=o.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":r=o.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":r=o.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof i.is=="string"?o.createElement("select",{is:i.is}):o.createElement("select"),i.multiple?r.multiple=!0:i.size&&(r.size=i.size);break;default:r=typeof i.is=="string"?o.createElement(n,{is:i.is}):o.createElement(n)}}r[ea]=a,r[pa]=i;e:for(o=a.child;o!==null;){if(o.tag===5||o.tag===6)r.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===a)break e;for(;o.sibling===null;){if(o.return===null||o.return===a)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}a.stateNode=r;e:switch(ra(r,n,i),n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Mt(a)}}return Oe(a),a.subtreeFlags&=-33554433,Wo(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==i&&Mt(a);else{if(typeof i!="string"&&a.stateNode===null)throw Error(c(166));if(e=zt.current,Zi(a)){if(e=a.stateNode,t=a.memoizedProps,i=null,n=Je,n!==null)switch(n.tag){case 27:case 5:i=n.memoizedProps}e[ea]=a,e=!!(e.nodeValue===t||i!==null&&i.suppressHydrationWarning===!0||Ip(e.nodeValue,t)),e||qt(a,!0)}else e=pr(e).createTextNode(i),e[ea]=a,a.stateNode=e}return Oe(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(i=Zi(a),t!==null){if(e===null){if(!i)throw Error(c(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[ea]=a}else pi(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Oe(a),e=!1}else t=eo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(Ma(a),a):(Ma(a),null);if((a.flags&128)!==0)throw Error(c(558))}return Oe(a),null;case 13:if(i=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=Zi(a),i!==null&&i.dehydrated!==null){if(e===null){if(!n)throw Error(c(318));if(n=a.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(c(317));n[ea]=a}else pi(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Oe(a),n=!1}else n=eo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return a.flags&256?(Ma(a),a):(Ma(a),null)}return Ma(a),(a.flags&128)!==0?(a.lanes=t,a):(t=i!==null,e=e!==null&&e.memoizedState!==null,t&&(i=a.child,n=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(n=i.alternate.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==n&&(i.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),Cl(a,a.updateQueue),Oe(a),null);case 4:return zi(),e===null&&Cc(a.stateNode.containerInfo),a.flags|=67108864,Oe(a),null;case 10:return xt(a.type),Oe(a),null;case 19:if(fo(a),i=a.memoizedState,i===null)return Oe(a),null;if(n=(a.flags&128)!==0,r=i.rendering,r===null)if(n)tr(i,!1);else{if(Re!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(r=dl(e),r!==null){for(a.flags|=128,tr(i,!1),e=r.updateQueue,a.updateQueue=e,Cl(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)Ch(t,e),t=t.sibling;return In(a,ia.current&1|2),de&&kt(a,i.treeForkCount),a.child}e=e.sibling}i.tail!==null&&Sa()>Hl&&(a.flags|=128,n=!0,tr(i,!1),a.lanes=4194304)}else{if(!n)if(e=dl(r),e!==null){if(a.flags|=128,n=!0,e=e.updateQueue,a.updateQueue=e,Cl(a,e),tr(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!r.alternate&&!de)return Oe(a),null}else 2*Sa()-i.renderingStartTime>Hl&&t!==536870912&&(a.flags|=128,n=!0,tr(i,!1),a.lanes=4194304);i.isBackwards?(r.sibling=a.child,a.child=r):(e=i.last,e!==null?e.sibling=r:a.child=r,i.last=r)}if(i.tail!==null){e=i.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Sa(),e.sibling=null,r=ia.current,r=n?r&1|2:r&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!t||de?In(a,r):(t=r,ze(ta,a),ze(ia,t),oa===null&&(oa=a)),de&&kt(a,i.treeForkCount),e}return Oe(a),null;case 22:case 23:return Ma(a),po(),i=a.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(a.flags|=8192):i&&(a.flags|=8192),i?(t&536870912)!==0&&(a.flags&128)===0&&(Oe(a),a.subtreeFlags&6&&(a.flags|=8192)):Oe(a),t=a.updateQueue,t!==null&&Cl(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==t&&(a.flags|=2048),e!==null&&$e(wi),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),xt(Ue),Oe(a),null;case 25:return null;case 30:return a.flags|=33554432,Oe(a),null}throw Error(c(156,a.tag))}function kg(e,a){switch(Fs(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return xt(Ue),zi(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return Kr(a),null;case 31:if(a.memoizedState!==null){if(Ma(a),a.alternate===null)throw Error(c(340));pi()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(Ma(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(c(340));pi()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return fo(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return zi(),null;case 10:return xt(a.type),null;case 22:case 23:return Ma(a),po(),e!==null&&$e(wi),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return xt(Ue),null;case 25:return null;default:return null}}function $u(e,a){switch(Fs(a),a.tag){case 3:xt(Ue),zi();break;case 26:case 27:case 5:Kr(a);break;case 4:zi();break;case 31:a.memoizedState!==null&&Ma(a);break;case 13:Ma(a);break;case 19:fo(a);break;case 10:xt(a.type);break;case 22:case 23:Ma(a),po(),e!==null&&$e(wi);break;case 24:xt(Ue)}}function ir(e,a){try{var t=a.updateQueue,i=t!==null?t.lastEffect:null;if(i!==null){var n=i.next;t=n;do{if((t.tag&e)===e){i=void 0;var r=t.create,o=t.inst;i=r(),o.destroy=i}t=t.next}while(t!==n)}}catch(h){Ae(a,a.return,h)}}function Zt(e,a,t){try{var i=a.updateQueue,n=i!==null?i.lastEffect:null;if(n!==null){var r=n.next;i=r;do{if((i.tag&e)===e){var o=i.inst,h=o.destroy;if(h!==void 0){o.destroy=void 0,n=a;var v=t,x=h;try{x()}catch(N){Ae(n,v,N)}}}i=i.next}while(i!==r)}}catch(N){Ae(a,a.return,N)}}function ep(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{Vh(a,t)}catch(i){Ae(e,e.return,i)}}}function ap(e,a,t){t.props=xi(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(i){Ae(e,a,i)}}function rt(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var n=e.stateNode,r=wt(e.memoizedProps,n);(n.ref===null||n.ref.name!==r)&&(n.ref=om(r)),i=n.ref;break;case 7:if(e.stateNode===null){var o=new Ea(e);m(e.child,!1,hw,o,void 0,void 0),e.stateNode=o}i=e.stateNode;break;default:i=e.stateNode}typeof t=="function"?e.refCleanup=t(i):t.current=i}}catch(h){Ae(e,a,h)}}function na(e,a){var t=e.ref,i=e.refCleanup;if(t!==null)if(typeof i=="function")try{i()}catch(n){Ae(e,a,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(n){Ae(e,a,n)}else t.current=null}function Al(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)mm(e.stateNode,a[t])}function tp(e){for(var a=e.return;a!==null&&(Yo(a)&&mm(e.stateNode,a.stateNode),!Go(a));)a=a.return}function nr(e){for(var a=e.return;a!==null&&(Yo(a)&&uw(e.stateNode,a.stateNode),!Go(a));)a=a.return}function Go(e){return e.tag===5||e.tag===3||e.tag===27}function Yo(e){return e&&e.tag===7&&e.stateNode!==null}function Zo(e){var a=e.type,t=e.memoizedProps,i=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&i.focus();break e;case"img":t.src?i.src=t.src:t.srcSet&&(i.srcset=t.srcSet)}}catch(n){Ae(e,e.return,n)}}function Qo(e,a,t){try{var i=e.stateNode;Zg(i,e.type,t,a),i[pa]=a}catch(n){Ae(e,e.return,n)}}function ip(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ei(e.type)||e.tag===4}function Xo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ip(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ei(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Jo(e,a,t,i){var n=e.tag;if(n===5||n===6)n=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(n,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(n),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=tt)),Al(e,i),ke=!0;else if(n!==4&&(n===27&&(Al(e,i),i=null,ei(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(Jo(e,a,t,i),e=e.sibling;e!==null;)Jo(e,a,t,i),e=e.sibling}function Ml(e,a,t,i){var n=e.tag;if(n===5||n===6)n=e.stateNode,a?t.insertBefore(n,a):t.appendChild(n),Al(e,i),ke=!0;else if(n!==4&&(n===27&&(Al(e,i),i=null,ei(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Ml(e,a,t,i),e=e.sibling;e!==null;)Ml(e,a,t,i),e=e.sibling}function np(e){var a=e.stateNode,t=e.memoizedProps;try{for(var i=e.type,n=a.attributes;n.length;)a.removeAttributeNode(n[0]);ra(a,i,t),a[ea]=e,a[pa]=t}catch(r){Ae(e,e.return,r)}}var Tl=!1,Ta=null;function rp(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Tl=!0)}var lt=null;function lp(){var e=lt;return lt=null,e}var fa=0;function an(e,a,t,i,n){return fa=0,sp(e.child,a,t,i,n)}function sp(e,a,t,i,n){for(var r=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(i!==null){var h=Oc(o);i.push(h),h.view&&(r=!0)}else r||Oc(o).view&&(r=!0);Tl=!0,lm(o,fa===0?a:a+"_"+fa,t),fa++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||sp(e.child,a,t,i,n)&&(r=!0));e=e.sibling}return r}function st(e,a){for(;e!==null;)e.tag===5?sm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||st(e.child,a)),e=e.sibling}function Nl(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Nl(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(c(544));var t=a.name;a=yt(a.default,a.share),a!=="none"&&(an(e,t,a,null,!1)||st(e.child,!1))}e=e.sibling}}function Io(e,a){if(e.tag===30){var t=e.stateNode,i=e.memoizedProps,n=wt(i,t),r=yt(i.default,t.paired?i.share:i.enter);r!=="none"?an(e,n,r,null,!1)?(Nl(e),t.paired||a||dn(e,i.onEnter)):st(e.child,!1):Nl(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Io(e,a),e=e.sibling;else Nl(e)}function Fo(e){if(Ta!==null&&Ta.size!==0){var a=Ta;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,i=t.name;if(i!=null&&i!=="auto"){var n=a.get(i);if(n!==void 0){var r=yt(t.default,t.share);if(r!=="none"&&(an(e,i,r,null,!1)?(r=e.stateNode,n.paired=r,r.paired=n,dn(e,t.onShare)):st(e.child,!1)),a.delete(i),a.size===0)break}}}Fo(e)}e=e.sibling}}}function $o(e){if(e.tag===30){var a=e.memoizedProps,t=wt(a,e.stateNode),i=Ta!==null?Ta.get(t):void 0,n=yt(a.default,i!==void 0?a.share:a.exit);n!=="none"&&(an(e,t,n,null,!1)?i!==void 0?(n=e.stateNode,i.paired=n,n.paired=i,Ta.delete(t),dn(e,a.onShare)):dn(e,a.onExit):st(e.child,!1)),Ta!==null&&Fo(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)$o(e),e=e.sibling;else Ta!==null&&Fo(e)}function op(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=wt(a,e.stateNode);a=yt(a.default,a.update),e.flags&=-5,a!=="none"&&an(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&op(e);e=e.sibling}}function ec(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,st(e.child,!1))}ec(e)}e=e.sibling}}function Kl(e){if(e.tag===30)e.stateNode.paired=null,st(e.child,!1),ec(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Kl(e),e=e.sibling;else ec(e)}function cp(e){for(e=e.child;e!==null;)e.tag===30?st(e.child,!1):(e.subtreeFlags&33554432)!==0&&cp(e),e=e.sibling}function ac(e,a,t,i,n,r,o){for(var h=!1;a!==null;){if(a.tag===5){var v=a.stateNode;if(r!==null&&fa<r.length){var x=r[fa],N=Oc(v);(x.view||N.view)&&(h=!0);var D;if(D=(e.flags&4)===0)if(N.clip)D=!0;else{D=x.rect;var k=N.rect;D=D.y!==k.y||D.x!==k.x||D.height!==k.height||D.width!==k.width}D&&(e.flags|=4),N.abs?N=!x.abs:(x=x.rect,N=N.rect,N=x.height!==N.height||x.width!==N.width),N&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&lm(v,fa===0?t:t+"_"+fa,n),h&&(e.flags&4)!==0||(lt===null&&(lt=[]),lt.push(v,fa===0?i:i+"_"+fa,a.memoizedProps)),fa++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&o?e.flags|=a.flags&32:ac(e,a.child,t,i,n,r,o)&&(h=!0));a=a.sibling}return h}function dp(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,i=e.stateNode,n=wt(t,i),r=yt(t.default,t.update),o;o=e.memoizedState,e.memoizedState=null,i=e;var h=e.child;fa=0,n=ac(i,h,n,n,r,o,!1),(e.flags&4)!==0&&n&&dn(e,t.onUpdate)}else(e.subtreeFlags&33554432)!==0&&dp(e);e=e.sibling}}var Ie=!1,je=!1,ot=!1,tc=!1,hp=typeof WeakSet=="function"?WeakSet:Set,Fe=null,ct=!1,rr=!1,zl=!1,ic=!1;function Sg(e,a,t){if(e=e.containerInfo,Tc=bn,e=fh(e),Us(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var n=i.getSelection&&i.getSelection();if(n&&n.rangeCount!==0){i=n.anchorNode;var r=n.anchorOffset,o=n.focusNode;n=n.focusOffset;try{i.nodeType,o.nodeType}catch{i=null;break e}var h=0,v=-1,x=-1,N=0,D=0,k=e,M=null;a:for(;;){for(var U;k!==i||r!==0&&k.nodeType!==3||(v=h+r),k!==o||n!==0&&k.nodeType!==3||(x=h+n),k.nodeType===3&&(h+=k.nodeValue.length),(U=k.firstChild)!==null;)M=k,k=U;for(;;){if(k===e)break a;if(M===i&&++N===r&&(v=h),M===o&&++D===n&&(x=h),(U=k.nextSibling)!==null)break;k=M,M=k.parentNode}k=U}i=v===-1||x===-1?null:{start:v,end:x}}else i=null}i=i||{start:0,end:0}}else i=null;for(Nc={focusedElem:e,selectionRange:i},bn=!1,t=(t&335544064)===t,Fe=a,a=t?9270:1024;Fe!==null;){if(e=Fe,t&&(i=e.deletions,i!==null))for(r=0;r<i.length;r++)t&&$o(i[r]);if(e.alternate===null&&(e.flags&2)!==0)t&&rp(e),El(t);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&t&&$o(i),El(t);continue}else if(i!==null&&i.memoizedState!==null){t&&rp(e),El(t);continue}}i=e.child,(e.subtreeFlags&a)!==0&&i!==null?(i.return=e,Fe=i):(t&&op(e),El(t))}}Ta=null}function El(e){for(;Fe!==null;){var a=Fe,t=e,i=a.alternate,n=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&i!==null){t=void 0,n=i.memoizedProps,i=i.memoizedState;var r=a.stateNode;try{var o=xi(a.type,n);t=r.getSnapshotBeforeUpdate(o,i),r.__reactInternalSnapshotBeforeUpdate=t}catch(h){Ae(a,a.return,h)}}break;case 3:if((n&1024)!==0){if(i=a.stateNode.containerInfo,t=i.nodeType,t===9)Bc(i);else if(t===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Bc(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&i!==null&&(t=wt(i.memoizedProps,i.stateNode),n=a.memoizedProps,n=yt(n.default,n.update),n!=="none"&&an(i,t,n,i.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(c(163))}if(i=a.sibling,i!==null){i.return=a.return,Fe=i;break}Fe=a.return}}function up(e,a,t){var i=t.flags;switch(t.tag){case 0:case 11:case 15:dt(e,t),i&4&&ir(5,t);break;case 1:if(dt(e,t),i&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(o){Ae(t,t.return,o)}else{var n=xi(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(n,a,e.__reactInternalSnapshotBeforeUpdate)}catch(o){Ae(t,t.return,o)}}i&64&&ep(t),i&512&&rt(t,t.return);break;case 3:if(dt(e,t),i&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{Vh(e,a)}catch(o){Ae(t,t.return,o)}}break;case 27:a===null&&i&4&&np(t);case 26:case 5:dt(e,t),a===null&&i&4&&Zo(t),i&512&&rt(t,t.return);break;case 12:dt(e,t);break;case 31:dt(e,t),i&4&&vp(e,t);break;case 13:dt(e,t),i&4&&gp(e,t),i&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=Dg.bind(null,t),fw(e,t))));break;case 22:if(i=t.memoizedState!==null||Ie,!i){var r=a!==null&&a.memoizedState!==null||je;a=Ie,n=je,Ie=i,(je=r)&&!n?(i=2,(t.subtreeFlags&8772)!==0&&(i|=1),Ja(e,t,i)):dt(e,t),Ie=a,je=n}break;case 30:dt(e,t),i&512&&rt(t,t.return);break;case 7:i&512&&rt(t,t.return);default:dt(e,t)}}function nc(e,a){for(e=e.child;e!==null;)pp(e,a),e=e.sibling}function pp(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var i=t.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var n=e.stateNode,r=e.memoizedProps.style,o=r!=null&&r.hasOwnProperty("display")?r.display:null;n.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(v){Ae(e,e.return,v)}rc(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,ke=!0}catch(v){Ae(e,e.return,v)}break;case 18:try{var h=e.stateNode;a?rm(h,!0):rm(e.stateNode,!1)}catch(v){Ae(e,e.return,v)}break;case 22:case 23:e.memoizedState===null&&nc(e,a);break;default:nc(e,a)}}function rc(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,i=a;switch(t.tag){case 4:pp(t,i);break e;case 22:t.memoizedState===null&&rc(t,i);break e;default:rc(t,i)}}e=e.sibling}}function mp(e){var a=e.alternate;a!==null&&(e.alternate=null,mp(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Hr(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var _e=null,va=!1;function Qa(e,a,t){for(t=t.child;t!==null;)fp(e,a,t),t=t.sibling}function fp(e,a,t){if(xa&&typeof xa.onCommitFiberUnmount=="function")try{xa.onCommitFiberUnmount(Tn,t)}catch{}switch(t.tag){case 26:je||na(t,a),Qa(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!je&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:je||na(t,a),nr(t);var i=_e,n=va;ei(t.type)&&(_e=t.stateNode,va=!1),Qa(e,a,t),ym(t.stateNode,t.type,t.memoizedProps),_e=i,va=n;break;case 5:je||na(t,a),nr(t);case 6:if(t.tag===6&&nr(t),i=_e,n=va,_e=null,Qa(e,a,t),_e=i,va=n,_e!==null)if(va)try{(_e.nodeType===9?_e.body:_e.nodeName==="HTML"?_e.ownerDocument.body:_e).removeChild(t.stateNode),ke=!0}catch(r){Ae(t,a,r)}else try{_e.removeChild(t.stateNode),ke=!0}catch(r){Ae(t,a,r)}break;case 18:_e!==null&&(va?(e=_e,nm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),kn(e)):nm(_e,t.stateNode));break;case 4:i=_e,n=va,_e=t.stateNode.containerInfo,va=!0,Qa(e,a,t),_e=i,va=n;break;case 0:case 11:case 14:case 15:Zt(2,t,a),je||Zt(4,t,a),Qa(e,a,t);break;case 1:je||(na(t,a),i=t.stateNode,typeof i.componentWillUnmount=="function"&&ap(t,a,i)),Qa(e,a,t);break;case 21:Qa(e,a,t);break;case 22:je=(i=je)||t.memoizedState!==null,Qa(e,a,t),je=i;break;case 30:na(t,a),Qa(e,a,t);break;case 7:je||na(t,a),Qa(e,a,t);break;default:Qa(e,a,t)}}function vp(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{kn(e)}catch(t){Ae(a,a.return,t)}}}function gp(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{kn(e)}catch(t){Ae(a,a.return,t)}}function xg(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new hp),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new hp),a;default:throw Error(c(435,e.tag))}}function Ol(e,a){var t=xg(e);a.forEach(function(i){if(!t.has(i)){t.add(i);var n=_g.bind(null,e,i);i.then(n,n)}})}function ha(e,a,t){var i=a.deletions;if(i!==null)for(var n=0;n<i.length;n++){var r=i[n],o=e,h=a,v=h;e:for(;v!==null;){switch(v.tag){case 27:if(ei(v.type)){_e=v.stateNode,va=!1;break e}break;case 5:_e=v.stateNode,va=!1;break e;case 3:case 4:_e=v.stateNode.containerInfo,va=!0;break e}v=v.return}if(_e===null)throw Error(c(160));fp(o,h,r),_e=null,va=!1,o=r.alternate,o!==null&&(o.return=null),r.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)wp(a,e,t),a=a.sibling}var Xa=null;function wp(e,a,t){var i=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var r=0;r<i.length;r++){var o=i[r];o.ref.impl=o.nextImpl}ha(a,e,t),ua(e),n&4&&(Zt(3,e,e.return),ir(3,e),Zt(5,e,e.return));break;case 1:ha(a,e,t),ua(e),n&512&&(je||i===null||na(i,i.return)),n&64&&Ie&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(r=Xa,ha(a,e,t),ua(e),n&512&&(je||i===null||na(i,i.return)),n&4)if(n=i!==null?i.memoizedState:null,t=e.memoizedState,i===null)if(t===null)if(e.stateNode===null)if(Ie)e.stateNode=am(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,n=r.ownerDocument||r;a:switch(a){case"title":i=n.getElementsByTagName("title")[0],(!i||i[zn]||i[ea]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(a),n.head.insertBefore(i,n.querySelector("head > title"))),ra(i,a,t),i[ea]=e,Xe(i),a=i;break e;case"link":if(r=Cm("link","href",n).get(a+(t.href||""))){for(o=0;o<r.length;o++)if(i=r[o],i.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&i.getAttribute("rel")===(t.rel==null?null:t.rel)&&i.getAttribute("title")===(t.title==null?null:t.title)&&i.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){r.splice(o,1);break a}}i=n.createElement(a),ra(i,a,t),n.head.appendChild(i);break;case"meta":if(r=Cm("meta","content",n).get(a+(t.content||""))){for(o=0;o<r.length;o++)if(i=r[o],i.getAttribute("content")===(t.content==null?null:""+t.content)&&i.getAttribute("name")===(t.name==null?null:t.name)&&i.getAttribute("property")===(t.property==null?null:t.property)&&i.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&i.getAttribute("charset")===(t.charSet==null?null:t.charSet)){r.splice(o,1);break a}}i=n.createElement(a),ra(i,a,t),n.head.appendChild(i);break;default:throw Error(c(468,a))}i[ea]=e,Xe(i),a=i}e.stateNode=a}else Ie||Vc(r,e.type,e.stateNode);else e.stateNode=jm(r,t,e.memoizedProps);else n!==t?(n===null?(a=i.stateNode,a===null||je||a.parentNode.removeChild(a)):n.count--,t===null?Ie||Vc(r,e.type,e.stateNode):jm(r,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Qo(e,e.memoizedProps,i.memoizedProps);break;case 27:ha(a,e,t),ua(e),n&512&&(je||i===null||na(i,i.return)),i!==null&&n&4&&Qo(e,e.memoizedProps,i.memoizedProps);break;case 5:if(r=ot,ot=!1,ha(a,e,t),ot=r,ua(e),n&512&&(je||i===null||na(i,i.return)),e.flags&32){a=e.stateNode;try{Hi(a,""),ke=!0}catch(N){Ae(e,e.return,N)}}n&4&&e.stateNode!=null&&(a=e.memoizedProps,Qo(e,a,i!==null?i.memoizedProps:a)),n&1024&&(tc=!0);break;case 6:if(ha(a,e,t),ua(e),n&4){if(e.stateNode===null)throw Error(c(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,ke=!0}catch(N){Ae(e,e.return,N)}}break;case 3:if(ke=!1,Ql=null,r=Xa,Xa=mr(a.containerInfo),ha(a,e,t),Xa=r,ua(e),n&4&&i!==null&&i.memoizedState.isDehydrated)try{kn(a.containerInfo)}catch(N){Ae(e,e.return,N)}tc&&(tc=!1,yp(e)),ke=!1;break;case 4:n=ot,ot=Ie,i=Rd(),r=Xa,Xa=mr(e.stateNode.containerInfo),ha(a,e,t),ua(e),Xa=r,ke&&rr&&(zl=!0),ke=i,ot=n;break;case 12:ha(a,e,t),ua(e);break;case 31:ha(a,e,t),ua(e),n&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ol(e,a)));break;case 13:ha(a,e,t),ua(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Bl=Sa()),n&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ol(e,a)));break;case 22:r=e.memoizedState!==null,o=i!==null&&i.memoizedState!==null;var h=Ie,v=je,x=ot;Ie=h||r,ot=x||r,je=v||o,ha(a,e,t),je=v,ot=x,Ie=h,ua(e),n&8192&&(a=e.stateNode,a._visibility=r?a._visibility&-2:a._visibility|1,!r||i===null||o||Ie||je||(a=o||je,t=Ie,i=je,Ie=r||Ie,je=a,Qt(e,2),Ie=t,je=i),!r&&ot||nc(e,r)),n&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,Ol(e,t))));break;case 19:ha(a,e,t),ua(e),n&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ol(e,a)));break;case 30:n&512&&(je||i===null||na(i,i.return)),n=Rd(),r=rr,o=(t&335544064)===t,h=e.memoizedProps,rr=o&&yt(h.default,h.update)!=="none",ha(a,e,t),ua(e),o&&i!==null&&ke&&(e.flags|=4),rr=r,ke=n;break;case 21:break;case 7:n&512&&(je||i===null||na(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:ha(a,e,t),ua(e)}}function ua(e){var a=e.flags;if(a&2){try{for(var t,i=e.return;i!==null;){if(ip(i)){t=i;break}i=i.return}i=null;for(var n=e.return;n!==null;){if(Yo(n)){var r=n.stateNode;i===null?i=[r]:i.push(r)}if(Go(n))break;n=n.return}var o=i;if(t==null)throw Error(c(160));switch(t.tag){case 27:var h=t.stateNode,v=Xo(e);Ml(e,v,h,o);break;case 5:var x=t.stateNode;t.flags&32&&(Hi(x,""),t.flags&=-33);var N=Xo(e);Ml(e,N,x,o);break;case 3:case 4:var D=t.stateNode.containerInfo,k=Xo(e);Jo(e,k,D,o);break;default:throw Error(c(161))}}catch(M){Ae(e,e.return,M)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function yp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;yp(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,bn=!0,a.reset(),bn=!1),e=e.sibling}}function tn(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)bp(a,e),a=a.sibling;else dp(a)}function bp(e,a){var t=e.alternate;if(t===null)Io(e,!1);else switch(e.tag){case 3:if(ic=ct=!1,lp(),tn(a,e),!ct&&!zl){if(e=lt,e!==null)for(var i=0;i<e.length;i+=3){t=e[i];var n=e[i+1];sm(t,e[i+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ic=!0}lt=null;break;case 5:tn(a,e);break;case 4:i=ct,ct=!1,tn(a,e),ct&&(zl=!0),ct=i;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Io(e,!1):tn(a,e));break;case 30:i=ct,n=lp(),ct=!1,tn(a,e),ct&&(e.flags|=4);var r=e.memoizedProps,o=e.stateNode;a=wt(r,o),o=wt(t.memoizedProps,o);var h=yt(r.default,r.update);h==="none"?a=!1:(r=t.memoizedState,t.memoizedState=null,t=e.child,fa=0,a=ac(e,t,a,o,h,r,!0),fa!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(dn(e,e.memoizedProps.onUpdate),lt=n):n!==null&&(n.push.apply(n,lt),lt=n),ct=(e.flags&32)!==0?!0:i;break;default:tn(a,e)}}function dt(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)up(e,a.alternate,a),a=a.sibling}function Qt(e,a){for(e=e.child;e!==null;){var t=e,i=a;switch(t.tag){case 0:case 11:case 14:case 15:Zt(4,t,t.return),Qt(t,i);break;case 1:na(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&ap(t,t.return,n),Qt(t,i);break;case 27:(i&2)!==0&&ym(t.stateNode,t.type,t.memoizedProps);case 5:na(t,t.return),t.tag!==5&&t.tag!==27||nr(t),Qt(t,i);break;case 6:nr(t);break;case 26:na(t,t.return),n=t.stateNode,t.memoizedState!==null||n===null||je||n.parentNode.removeChild(n),Qt(t,i);break;case 22:t.memoizedState===null&&Qt(t,i);break;case 30:na(t,t.return),Qt(t,i);break;case 7:na(t,t.return);default:Qt(t,i)}e=e.sibling}}function Ja(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var i=a.alternate,n=e,r=a,o=r.flags,h=(t&1)!==0;switch(r.tag){case 0:case 11:case 15:Ja(n,r,t),ir(4,r);break;case 1:if(Ja(n,r,t),i=r,n=i.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(N){Ae(i,i.return,N)}if(i=r,n=i.updateQueue,n!==null){var v=i.stateNode;try{var x=n.shared.hiddenCallbacks;if(x!==null)for(n.shared.hiddenCallbacks=null,n=0;n<x.length;n++)Uh(x[n],v)}catch(N){Ae(i,i.return,N)}}h&&o&64&&ep(r),rt(r,r.return);break;case 27:(t&2)!==0&&np(r);case 5:r.tag!==5&&r.tag!==27||tp(r),Ja(n,r,t),h&&i===null&&o&4&&Zo(r),rt(r,r.return);break;case 6:tp(r);break;case 26:v=r.stateNode,r.memoizedState!==null||v===null||Ie||Vc(mr(v.ownerDocument),r.type,v),Ja(n,r,t),h&&i===null&&o&4&&Zo(r),rt(r,r.return);break;case 12:Ja(n,r,t);break;case 31:Ja(n,r,t),h&&o&4&&vp(n,r);break;case 13:Ja(n,r,t),h&&o&4&&gp(n,r);break;case 22:r.memoizedState===null&&Ja(n,r,t),rt(r,r.return);break;case 30:Ja(n,r,t),rt(r,r.return);break;case 7:rt(r,r.return);default:Ja(n,r,t)}a=a.sibling}}function lc(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Wn(t))}function sc(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Wn(e))}function Va(e,a,t,i){var n=(t&335544064)===t;if(a.subtreeFlags&(n?10262:10256))for(a=a.child;a!==null;)kp(e,a,t,i),a=a.sibling;else n&&cp(a)}function kp(e,a,t,i){var n=(t&335544064)===t;n&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Kl(a);var r=a.flags;switch(a.tag){case 0:case 11:case 15:Va(e,a,t,i),r&2048&&ir(9,a);break;case 1:Va(e,a,t,i);break;case 3:Va(e,a,t,i),n&&ic&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,a.alternate!==null&&(r=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==r&&(a.refCount++,r!=null&&Wn(r)));break;case 12:if(r&2048){Va(e,a,t,i),r=a.stateNode;try{var o=a.memoizedProps,h=o.id,v=o.onPostCommit;typeof v=="function"&&v(h,a.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(x){Ae(a,a.return,x)}}else Va(e,a,t,i);break;case 31:Va(e,a,t,i);break;case 13:Va(e,a,t,i);break;case 23:break;case 22:o=a.stateNode,h=a.alternate,a.memoizedState!==null?(n&&h!==null&&h.memoizedState===null&&Kl(h),o._visibility&2?Va(e,a,t,i):lr(e,a)):(n&&h!==null&&h.memoizedState!==null&&Kl(a),o._visibility&2?Va(e,a,t,i):(o._visibility|=2,nn(e,a,t,i,(a.subtreeFlags&10256)!==0||!1))),r&2048&&lc(h,a);break;case 24:Va(e,a,t,i),r&2048&&sc(a.alternate,a);break;case 30:n&&(r=a.alternate,r!==null&&(st(r.child,!0),st(a.child,!0))),Va(e,a,t,i);break;default:Va(e,a,t,i)}}function nn(e,a,t,i,n){for(n=n&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var r=e,o=a,h=t,v=i,x=o.flags;switch(o.tag){case 0:case 11:case 15:nn(r,o,h,v,n),ir(8,o);break;case 23:break;case 22:var N=o.stateNode;o.memoizedState!==null?N._visibility&2?nn(r,o,h,v,n):lr(r,o):(N._visibility|=2,nn(r,o,h,v,n)),n&&x&2048&&lc(o.alternate,o);break;case 24:nn(r,o,h,v,n),n&&x&2048&&sc(o.alternate,o);break;default:nn(r,o,h,v,n)}a=a.sibling}}function lr(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,i=a,n=i.flags;switch(i.tag){case 22:lr(t,i),n&2048&&lc(i.alternate,i);break;case 24:lr(t,i),n&2048&&sc(i.alternate,i);break;default:lr(t,i)}a=a.sibling}}var ji=8192;function Ci(e,a,t){if(e.subtreeFlags&ji)for(e=e.child;e!==null;)Sp(e,a,t),e=e.sibling}function Sp(e,a,t){switch(e.tag){case 26:Ci(e,a,t),e.flags&ji&&(e.memoizedState!==null?Nw(t,Xa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&Nm(t,e)));break;case 5:Ci(e,a,t),e.flags&ji&&(e=e.stateNode,(a&335544128)===a&&Nm(t,e));break;case 3:case 4:var i=Xa;Xa=mr(e.stateNode.containerInfo),Ci(e,a,t),Xa=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=ji,ji=16777216,Ci(e,a,t),ji=i):Ci(e,a,t));break;case 30:if((e.flags&ji)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var n=e.stateNode;n.paired=null,Ta===null&&(Ta=new Map),Ta.set(i,n)}Ci(e,a,t);break;default:Ci(e,a,t)}}function xp(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function sr(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var i=a[t];Fe=i,Cp(i,e)}xp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)jp(e),e=e.sibling}function jp(e){switch(e.tag){case 0:case 11:case 15:sr(e),e.flags&2048&&Zt(9,e,e.return);break;case 3:sr(e);break;case 12:sr(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Dl(e)):sr(e);break;default:sr(e)}}function Dl(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var i=a[t];Fe=i,Cp(i,e)}xp(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Zt(8,a,a.return),Dl(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,Dl(a));break;default:Dl(a)}e=e.sibling}}function Cp(e,a){for(;Fe!==null;){var t=Fe;switch(t.tag){case 0:case 11:case 15:Zt(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var i=t.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Wn(t.memoizedState.cache)}if(i=t.child,i!==null)i.return=t,Fe=i;else e:for(t=e;Fe!==null;){i=Fe;var n=i.sibling,r=i.return;if(mp(i),i===t){Fe=null;break e}if(n!==null){n.return=r,Fe=n;break e}Fe=r}}}var jg={getCacheForType:function(e){var a=aa(Ue),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return aa(Ue).controller.signal}},Cg=typeof WeakMap=="function"?WeakMap:Map,xe=0,Ke=null,ue=null,me=0,Ce=0,Na=null,Xt=!1,rn=!1,oc=!1,Tt=0,Re=0,Jt=0,Ai=0,_l=0,Ka=0,ln=0,or=null,ga=null,cc=!1,Bl=0,Ap=0,Hl=1/0,ql=null,It=null,He=0,Ia=null,Mi=null,ht=0,dc=0,hc=null,Mp=null,sn=null,on=null,cn=null,cr=0,Rl=null;function za(){return(xe&2)!==0&&me!==0?me&-me:J.T!==null?kc():Kd()}function Tp(){if(Ka===0)if((me&536870912)===0||de){var e=Or;Or<<=1,(Or&3932160)===0&&(Or=262144),Ka=e}else Ka=536870912;return e=ta.current,e!==null&&(e.flags|=32),Ka}function dn(e,a){if(a!=null){var t=e.stateNode,i=t.ref;i===null&&(i=t.ref=om(wt(e.memoizedProps,t))),on===null&&(on=[]),on.push(a.bind(null,i))}}function wa(e,a,t){(e===Ke&&(Ce===2||Ce===9)||e.cancelPendingCommit!==null)&&(hn(e,0),Ft(e,me,Ka,!1)),Kn(e,t),((xe&2)===0||e!==Ke)&&(e===Ke&&((xe&2)===0&&(Ai|=t),Re===4&&Ft(e,me,Ka,!1)),ut(e))}function Np(e,a,t){if((xe&6)!==0)throw Error(c(327));var i=!t&&(a&127)===0&&(a&e.expiredLanes)===0||Nn(e,a),n=i?Tg(e,a):pc(e,a,!0),r=i;do{if(n===0){rn&&!i&&Ft(e,a,0,!1);break}else{if(t=e.current.alternate,r&&!Ag(t)){n=pc(e,a,!1),r=!1;continue}if(n===2){if(r=a,e.errorRecoveryDisabledLanes&r)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){a=o;e:{var h=e;n=or;var v=h.current.memoizedState.isDehydrated;if(v&&(hn(h,o).flags|=256),o=pc(h,o,!1),o!==2&&o!==6){if(oc&&!v){h.errorRecoveryDisabledLanes|=r,Ai|=r,n=4;break e}r=ga,ga=n,r!==null&&(ga===null?ga=r:ga.push.apply(ga,r))}n=o}if(r=!1,n!==2)continue}}if(n===1){hn(e,0),Ft(e,a,0,!0);break}e:{switch(i=e,r=n,r){case 0:case 1:throw Error(c(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:Ft(i,a,Ka,!Xt);break e;case 2:ga=null;break;case 3:case 5:break;default:throw Error(c(329))}if((a&62914560)===a&&(n=Bl+300-Sa(),10<n)){if(Ft(i,a,Ka,!Xt),_r(i,0,!0)!==0)break e;ht=a,i.timeoutHandle=Ec(Kp.bind(null,i,t,ga,ql,cc,a,Ka,Ai,ln,Xt,r,"Throttled",-0,0),n);break e}Kp(i,t,ga,ql,cc,a,Ka,Ai,ln,Xt,r,null,-0,0)}}break}while(!0);ut(e)}function Kp(e,a,t,i,n,r,o,h,v,x,N,D,k,M){e.timeoutHandle=-1;var U=a.subtreeFlags,X=(r&335544064)===r;if(D=null,(X||U&8192||(U&16785408)===16785408)&&(D={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:tt},Ta=null,Sp(a,r,D),X&&(U=D,X=e.containerInfo,X=(X.nodeType===9?X:X.ownerDocument).__reactViewTransition,X!=null&&(U.count++,U.waitingForViewTransition=!0,U=gr.bind(U),X.finished.then(U,U))),U=(r&62914560)===r?Bl-Sa():(r&4194048)===r?Ap-Sa():0,U=Kw(D,U),U!==null)){ht=r,e.cancelPendingCommit=U(qp.bind(null,e,a,r,t,i,n,o,h,v,x,N,D,null,k,M)),Ft(e,r,o,!x);return}qp(e,a,r,t,i,n,o,h,v,x,N,D)}function Ag(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var i=0;i<t.length;i++){var n=t[i],r=n.getSnapshot;n=n.value;try{if(!Aa(r(),n))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Ft(e,a,t,i){a=Cd(e,a),a&=~_l,a&=~Ai,e.suspendedLanes|=a,e.pingedLanes&=~a,i&&(e.warmLanes|=a),i=e.expirationTimes;for(var n=a;0<n;){var r=31-ja(n),o=1<<r;i[r]=-1,n&=~o}t!==0&&Md(e,t,a)}function Pl(){return(xe&6)===0?(dr(0),!1):!0}function uc(){if(ue!==null){if(Ce===0)var e=ue.return;else e=ue,St=mi=null,bo(e),Ji=null,Zn=0,e=ue;for(;e!==null;)$u(e.alternate,e),e=e.return;ue=null}}function hn(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,Jg(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),ht=0,uc(),Ke=e,ue=t=bt(e.current,null),me=a,Ce=0,Na=null,Xt=!1,rn=Nn(e,a),oc=!1,ln=Ka=_l=Ai=Jt=Re=0,ga=or=null,cc=!1,Tt=Cd(e,a),Qr(),t}function zp(e,a){se=null,J.H=yl,a===Xi||a===rl?(a=qh(),Ce=3):a===lo?(a=qh(),Ce=4):Ce=a===_o?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Na=a,ue===null&&(Re=1,bl(e,Ra(a,e.current)))}function Ep(){var e=ta.current;return e===null?!0:(me&4194048)===me?oa===null:(me&62914560)===me||(me&536870912)!==0?e===oa:!1}function Op(){var e=J.H;return J.H=yl,e===null?yl:e}function Dp(){var e=J.A;return J.A=jg,e}function Ll(){Re=4,Xt||(me&4194048)!==me&&ta.current!==null||(rn=!0),(Jt&134217727)===0&&(Ai&134217727)===0||Ke===null||Ft(Ke,me,Ka,!1)}function pc(e,a,t){var i=xe;xe|=2;var n=Op(),r=Dp();(Ke!==e||me!==a)&&(ql=null,hn(e,a)),a=!1;var o=Re;e:do try{if(Ce!==0&&ue!==null){var h=ue,v=Na;switch(Ce){case 8:uc(),o=6;break e;case 3:case 2:case 9:case 6:ta.current===null&&(a=!0);var x=Ce;if(Ce=0,Na=null,un(e,h,v,x),t&&rn){o=0;break e}break;default:x=Ce,Ce=0,Na=null,un(e,h,v,x)}}Mg(),o=Re;break}catch(N){zp(e,N)}while(!0);return a&&e.shellSuspendCounter++,St=mi=null,xe=i,J.H=n,J.A=r,ue===null&&(Ke=null,me=0,Qr()),o}function Mg(){for(;ue!==null;)_p(ue)}function Tg(e,a){var t=xe;xe|=2;var i=Op(),n=Dp();Ke!==e||me!==a?(ql=null,Hl=Sa()+500,hn(e,a)):rn=Nn(e,a);e:do try{if(Ce!==0&&ue!==null){a=ue;var r=Na;a:switch(Ce){case 1:Ce=0,Na=null,un(e,a,r,1);break;case 2:case 9:if(Bh(r)){Ce=0,Na=null,Bp(a);break}a=function(){Ce!==2&&Ce!==9||Ke!==e||(Ce=7),ut(e)},r.then(a,a);break e;case 3:Ce=7;break e;case 4:Ce=5;break e;case 7:Bh(r)?(Ce=0,Na=null,Bp(a)):(Ce=0,Na=null,un(e,a,r,7));break;case 5:var o=null;switch(ue.tag){case 26:o=ue.memoizedState;case 5:case 27:var h=ue;if(o?Mm(o):h.stateNode.complete){Ce=0,Na=null;var v=h.sibling;if(v!==null)ue=v;else{var x=h.return;x!==null?(ue=x,Ul(x)):ue=null}break a}}Ce=0,Na=null,un(e,a,r,5);break;case 6:Ce=0,Na=null,un(e,a,r,6);break;case 8:uc(),Re=6;break e;default:throw Error(c(462))}}Ng();break}catch(N){zp(e,N)}while(!0);return St=mi=null,J.H=i,J.A=n,xe=t,ue!==null?0:(Ke=null,me=0,Qr(),Re)}function Ng(){for(;ue!==null&&!Yf();)_p(ue)}function _p(e){var a=Iu(e.alternate,e,Tt);e.memoizedProps=e.pendingProps,a===null?Ul(e):ue=a}function Bp(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=Wu(t,a,a.pendingProps,a.type,void 0,me);break;case 11:a=Wu(t,a,a.pendingProps,a.type.render,a.ref,me);break;case 5:bo(a);var i=a;i===Je&&(de?(el(i),i.tag===5&&i.stateNode!=null&&(Ee=i.stateNode)):(el(i),de=!0));default:$u(t,a),a=ue=Ch(a,Tt),a=Iu(t,a,Tt)}e.memoizedProps=e.pendingProps,a===null?Ul(e):ue=a}function un(e,a,t,i){St=mi=null,bo(a),Ji=null,Zn=0;var n=a.return;try{if(vg(e,n,a,t,me)){Re=1,bl(e,Ra(t,e.current)),ue=null;return}}catch(r){if(n!==null)throw ue=n,r;Re=1,bl(e,Ra(t,e.current)),ue=null;return}a.flags&32768?(de||i===1?e=!0:rn||(me&536870912)!==0?e=!1:(Xt=e=!0,(i===2||i===9||i===3||i===6)&&(i=ta.current,i!==null&&i.tag===13&&(i.flags|=16384))),Hp(a,e)):Ul(a)}function Ul(e){var a=e;do{if((a.flags&32768)!==0){Hp(a,Xt);return}e=a.return;var t=bg(a.alternate,a,Tt);if(t!==null){ue=t;return}if(a=a.sibling,a!==null){ue=a;return}ue=a=e}while(a!==null);Re===0&&(Re=5)}function Hp(e,a){do{var t=kg(e.alternate,e);if(t!==null){t.flags&=32767,ue=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){ue=e;return}ue=e=t}while(e!==null);Re=6,ue=null}function qp(e,a,t,i,n,r,o,h,v,x,N,D){e.cancelPendingCommit=null;do Vl();while(He!==0);if((xe&6)!==0)throw Error(c(327));if(a!==null){if(a===e.current)throw Error(c(177));e===Ke&&(ue=Ke=null,me=0),Mi=a,Ia=e,ht=t,hc=n,Mp=i,Kg(e,a,t,o,h,v,D)}}function Kg(e,a,t,i,n,r,o){var h=a.lanes|a.childLanes;if(dc=h,h|=Zs,tv(e,t,h,i,n,r),on=null,(t&335544064)===t?(cn=ng(e),i=10262):(cn=null,i=10256),(a.subtreeFlags&i)!==0||(a.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,Bg(zr,function(){return gc(),null})):(e.callbackNode=null,e.callbackPriority=0),Tl=!1,i=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||i){i=J.T,J.T=null,n=ne.p,ne.p=2,r=xe,xe|=4;try{Sg(e,a,t)}finally{xe=r,ne.p=n,J.T=i}}He=1,Tl?sn=tw(o,e.containerInfo,cn,mc,fc,Eg,vc,gc,zg):(mc(),fc(),vc())}function zg(e){if(He!==0){var a=Ia.onRecoverableError;a(e,{componentStack:null})}}function Eg(){He===3&&(He=0,bp(Mi,Ia),He=4)}function mc(){if(He===1){He=0;var e=Ia,a=Mi,t=ht,i=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||i){i=J.T,J.T=null;var n=ne.p;ne.p=2;var r=xe;xe|=4;try{rr=zl=!1,wp(a,e,t),t=Nc;var o=fh(e.containerInfo),h=t.focusedElem,v=t.selectionRange;if(o!==h&&h&&h.ownerDocument&&mh(h.ownerDocument.documentElement,h)){if(v!==null&&Us(h)){var x=v.start,N=v.end;if(N===void 0&&(N=x),"selectionStart"in h)h.selectionStart=x,h.selectionEnd=Math.min(N,h.value.length);else{var D=h.ownerDocument||document,k=D&&D.defaultView||window;if(k.getSelection){var M=k.getSelection(),U=h.textContent.length,X=Math.min(v.start,U),oe=v.end===void 0?X:Math.min(v.end,U);!M.extend&&X>oe&&(o=oe,oe=X,X=o);var S=ph(h,X),g=ph(h,oe);if(S&&g&&(M.rangeCount!==1||M.anchorNode!==S.node||M.anchorOffset!==S.offset||M.focusNode!==g.node||M.focusOffset!==g.offset)){var A=D.createRange();A.setStart(S.node,S.offset),M.removeAllRanges(),X>oe?(M.addRange(A),M.extend(g.node,g.offset)):(A.setEnd(g.node,g.offset),M.addRange(A))}}}}for(D=[],M=h;M=M.parentNode;)M.nodeType===1&&D.push({element:M,left:M.scrollLeft,top:M.scrollTop});for(typeof h.focus=="function"&&h.focus(),h=0;h<D.length;h++){var O=D[h];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}bn=!!Tc,Nc=Tc=null}finally{xe=r,ne.p=n,J.T=i}}e.current=a,He=2}}function fc(){if(He===2){He=0;var e=Ia,a=Mi,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=J.T,J.T=null;var i=ne.p;ne.p=2;var n=xe;xe|=4;try{up(e,a.alternate,a)}finally{xe=n,ne.p=i,J.T=t}}He=3}}function vc(){if(He===4||He===3){He=0;var e=sn;sn=null,Zf();var a=Ia,t=Mi,i=ht,n=Mp,r=(i&335544064)===i?10262:10256;if((t.subtreeFlags&r)!==0||(t.flags&r)!==0?He=5:(He=0,Mi=Ia=null,Rp(a,a.pendingLanes)),r=a.pendingLanes,r===0&&(It=null),js(i),t=t.stateNode,xa&&typeof xa.onCommitFiberRoot=="function")try{xa.onCommitFiberRoot(Tn,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=J.T,r=ne.p,ne.p=2,J.T=null;try{for(var o=a.onRecoverableError,h=0;h<n.length;h++){var v=n[h];o(v.value,{componentStack:v.stack})}}finally{J.T=t,ne.p=r}}if(n=on,o=cn,cn=null,n!==null&&(on=null,o===null&&(o=[]),e!==null))for(v=0;v<n.length;v++)t=(0,n[v])(o),t!==void 0&&e.finished.finally(t);(ht&3)!==0&&Vl(),ut(a),r=a.pendingLanes,(i&261930)!==0&&(r&42)!==0?a===Rl?cr++:(cr=0,Rl=a):(cr=0,Rl=null),dr(0)}}function Rp(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Wn(a)))}function Vl(){return sn!==null&&(sn.skipTransition(),sn=null),mc(),fc(),vc(),gc()}function gc(){if(He!==5)return!1;var e=Ia,a=dc;dc=0;var t=js(ht),i=J.T,n=ne.p;try{ne.p=32>t?32:t,J.T=null,t=hc,hc=null;var r=Ia,o=ht;if(He=0,Mi=Ia=null,ht=0,(xe&6)!==0)throw Error(c(331));var h=xe;if(xe|=4,jp(r.current),kp(r,r.current,o,t),xe=h,dr(0,!1),xa&&typeof xa.onPostCommitFiberRoot=="function")try{xa.onPostCommitFiberRoot(Tn,r)}catch{}return!0}finally{ne.p=n,J.T=i,Rp(e,a)}}function Pp(e,a,t){a=Ra(t,a),a=Do(e.stateNode,a,2),e=Vt(e,a,2),e!==null&&(Kn(e,2),ut(e))}function Ae(e,a,t){if(e.tag===3)Pp(e,e,t);else for(;a!==null;){if(a.tag===3){Pp(a,e,t);break}else if(a.tag===1){var i=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(It===null||!It.has(i))){e=Ra(t,e),t=Bu(2),i=Vt(a,t,2),i!==null&&(Hu(t,i,a,e),Kn(i,2),ut(i));break}}a=a.return}}function wc(e,a,t){var i=e.pingCache;if(i===null){i=e.pingCache=new Cg;var n=new Set;i.set(a,n)}else n=i.get(a),n===void 0&&(n=new Set,i.set(a,n));n.has(t)||(oc=!0,n.add(t),e=Og.bind(null,e,a,t),a.then(e,e))}function Og(e,a,t){var i=e.pingCache;i!==null&&i.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,Ke===e&&(me&t)===t&&((Re===4||Re===3&&(me&62914560)===me&&300>Sa()-Bl)&&(xe&2)===0?hn(e,0):_l|=t,ln===me&&(ln=0)),ut(e)}function Lp(e,a){a===0&&(a=Ad()),e=hi(e,a),e!==null&&(Kn(e,a),ut(e))}function Dg(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),Lp(e,t)}function _g(e,a){var t=0;switch(e.tag){case 31:case 13:var i=e.stateNode,n=e.memoizedState;n!==null&&(t=n.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(c(314))}i!==null&&i.delete(a),Lp(e,t)}function Bg(e,a){return bs(e,a)}var pn=null,mn=null,yc=!1,Wl=!1,bc=!1,$t=0;function ut(e){e!==mn&&e.next===null&&(mn===null?pn=mn=e:mn=mn.next=e),Wl=!0,yc||(yc=!0,qg())}function dr(e,a){if(!bc&&Wl){bc=!0;do for(var t=!1,i=pn;i!==null;){if(e!==0){var n=i.pendingLanes;if(n===0)var r=0;else{var o=i.suspendedLanes,h=i.pingedLanes;r=(1<<31-ja(42|e)+1)-1,r&=n&~(o&~h),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(t=!0,Gp(i,r))}else r=me,r=_r(i,i===Ke?r:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(r&3)===0||Nn(i,r)||(t=!0,Gp(i,r));i=i.next}while(t);bc=!1}}function Hg(){Up()}function Up(){Wl=yc=!1;var e=0;$t!==0&&Xg()&&(e=$t);for(var a=Sa(),t=null,i=pn;i!==null;){var n=i.next,r=Vp(i,a);r===0?(i.next=null,t===null?pn=n:t.next=n,n===null&&(mn=t)):(t=i,(e!==0||(r&3)!==0)&&(Wl=!0)),i=n}He!==0&&He!==5||dr(e),$t!==0&&($t=0)}function Vp(e,a){for(var t=e.suspendedLanes,i=e.pingedLanes,n=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var o=31-ja(r),h=1<<o,v=n[o];v===-1?((h&t)===0||(h&i)!==0)&&(n[o]=av(h,a)):v<=a&&(e.expiredLanes|=h),r&=~h}if(a=Ke,t=me,t=_r(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,t===0||e===a&&(Ce===2||Ce===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&ks(i),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||Nn(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(i!==null&&ks(i),js(t)){case 2:case 8:t=xd;break;case 32:t=zr;break;case 268435456:t=jd;break;default:t=zr}return i=Wp.bind(null,e),t=bs(t,i),e.callbackPriority=a,e.callbackNode=t,a}return i!==null&&i!==null&&ks(i),e.callbackPriority=2,e.callbackNode=null,2}function Wp(e,a){if(He!==0&&He!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Vl()&&e.callbackNode!==t)return null;var i=me;return i=_r(e,e===Ke?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Np(e,i,a),Vp(e,Sa()),e.callbackNode!=null&&e.callbackNode===t?Wp.bind(null,e):null)}function Gp(e,a){if(Vl())return null;Np(e,a,!0)}function qg(){Ig(function(){(xe&6)!==0?bs(Sd,Hg):Up()})}function kc(){if($t===0){var e=gi;e===0&&(e=Er,Er<<=1,(Er&261888)===0&&(Er=256)),$t=e}return $t}function Yp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Pr(e)}function Rg(e,a,t,i,n){if(a==="submit"&&t&&t.stateNode===n){var r=Yp((n[pa]||null).action),o=i.submitter;o&&(a=(a=o[pa]||null)?Yp(a.formAction):o.getAttribute("formAction"),a!==null&&(r=a,o=null));var h=new Wr("action","action",null,i,n);e.push({event:h,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if($t!==0){var v=new FormData(n,o);No(t,{pending:!0,data:v,method:n.method,action:r},null,v)}}else typeof r=="function"&&(h.preventDefault(),v=new FormData(n,o),No(t,{pending:!0,data:v,method:n.method,action:r},r,v))},currentTarget:n}]})}}for(var Sc=0;Sc<Ys.length;Sc++){var xc=Ys[Sc],Pg=xc.toLowerCase(),Lg=xc[0].toUpperCase()+xc.slice(1);Za(Pg,"on"+Lg)}Za(wh,"onAnimationEnd"),Za(yh,"onAnimationIteration"),Za(bh,"onAnimationStart"),Za("dblclick","onDoubleClick"),Za("focusin","onFocus"),Za("focusout","onBlur"),Za(Jv,"onTransitionRun"),Za(Iv,"onTransitionStart"),Za(Fv,"onTransitionCancel"),Za(kh,"onTransitionEnd"),_i("onMouseEnter",["mouseout","mouseover"]),_i("onMouseLeave",["mouseout","mouseover"]),_i("onPointerEnter",["pointerout","pointerover"]),_i("onPointerLeave",["pointerout","pointerover"]),oi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),oi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),oi("onBeforeInput",["compositionend","keypress","textInput","paste"]),oi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),oi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),oi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ug=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hr));function Zp(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var i=e[t],n=i.event;i=i.listeners;e:{var r=void 0;if(a)for(var o=i.length-1;0<=o;o--){var h=i[o],v=h.instance,x=h.currentTarget;if(h=h.listener,v!==r&&n.isPropagationStopped())break e;r=h,n.currentTarget=x;try{r(n)}catch(N){Zr(N)}n.currentTarget=null,r=v}else for(o=0;o<i.length;o++){if(h=i[o],v=h.instance,x=h.currentTarget,h=h.listener,v!==r&&n.isPropagationStopped())break e;r=h,n.currentTarget=x;try{r(n)}catch(N){Zr(N)}n.currentTarget=null,r=v}}}}function pe(e,a){var t=a[Ed];t===void 0&&(t=a[Ed]=new Set);var i=e+"__bubble";t.has(i)||(Qp(a,e,2,!1),t.add(i))}function jc(e,a,t){var i=0;a&&(i|=4),Qp(t,e,i,a)}var Gl="_reactListening"+Math.random().toString(36).slice(2);function Cc(e){if(!e[Gl]){e[Gl]=!0,_d.forEach(function(t){t!=="selectionchange"&&(Ug.has(t)||jc(t,!1,e),jc(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Gl]||(a[Gl]=!0,jc("selectionchange",!1,a))}}function Qp(e,a,t,i){switch(Hm(a)){case 2:var n=Dw;break;case 8:n=_w;break;default:n=Gc}t=n.bind(null,a,t,e),n=void 0,!Es||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(n=!0),i?n!==void 0?e.addEventListener(a,t,{capture:!0,passive:n}):e.addEventListener(a,t,!0):n!==void 0?e.addEventListener(a,t,{passive:n}):e.addEventListener(a,t,!1)}function Ac(e,a,t,i,n){var r=i;if((a&1)===0&&(a&2)===0&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var h=i.stateNode.containerInfo;if(h===n)break;if(o===4)for(o=i.return;o!==null;){var v=o.tag;if((v===3||v===4)&&o.stateNode.containerInfo===n)return;o=o.return}for(;h!==null;){if(o=si(h),o===null)return;if(v=o.tag,v===5||v===6||v===26||v===27){i=r=o;continue e}h=h.parentNode}}i=i.return}Qd(function(){var x=r,N=Ks(t),D=[];e:{var k=Sh.get(e);if(k!==void 0){var M=Wr,U=e;switch(e){case"keypress":if(Ur(t)===0)break e;case"keydown":case"keyup":M=Av;break;case"focusin":U="focus",M=Bs;break;case"focusout":U="blur",M=Bs;break;case"beforeblur":case"afterblur":M=Bs;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":M=Id;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":M=mv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":M=zv;break;case wh:case yh:case bh:M=gv;break;case kh:M=Ov;break;case"scroll":case"scrollend":M=uv;break;case"wheel":M=_v;break;case"copy":case"cut":case"paste":M=yv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":M=$d;break;case"submit":M=Nv;break;case"toggle":case"beforetoggle":M=Hv}var X=(a&4)!==0,oe=!X&&(e==="scroll"||e==="scrollend"),S=X?k!==null?k+"Capture":null:k;X=[];for(var g=x,A;g!==null;){var O=g;if(A=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||A===null||S===null||(O=On(g,S),O!=null&&X.push(ur(g,O,A))),oe)break;g=g.return}0<X.length&&(k=new M(k,U,null,t,N),D.push({event:k,listeners:X}))}}if((a&7)===0){e:{if(M=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",M&&t!==Ns&&(U=t.relatedTarget||t.fromElement)&&(si(U)||U[Ei]))break e;(k||M)&&(U=N.window===N?N:(M=N.ownerDocument)?M.defaultView||M.parentWindow:window,k?(M=t.relatedTarget||t.toElement,k=x,M=M?si(M):null,M!==null&&(oe=f(M),X=M.tag,M!==oe||X!==5&&X!==27&&X!==6)&&(M=null)):(k=null,M=x),k!==M&&(X=Id,O="onMouseLeave",S="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(X=$d,O="onPointerLeave",S="onPointerEnter",g="pointer"),oe=k==null?U:En(k),A=M==null?U:En(M),U=new X(O,g+"leave",k,t,N),U.target=oe,U.relatedTarget=A,O=null,si(N)===x&&(X=new X(S,g+"enter",M,t,N),X.target=A,X.relatedTarget=oe,O=X),oe=O,X=k&&M?P(k,M,Vg):null,k!==null&&Xp(D,U,k,X,!1),M!==null&&oe!==null&&Xp(D,oe,M,X,!0)))}e:{if(k=x?En(x):window,M=k.nodeName&&k.nodeName.toLowerCase(),M==="select"||M==="input"&&k.type==="file")var Z=sh;else if(rh(k))if(oh)Z=Zv;else{Z=Gv;var fe=Wv}else M=k.nodeName,!M||M.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?x&&Ts(x.elementType)&&(Z=sh):Z=Yv;if(Z&&(Z=Z(e,x))){lh(D,Z,t,N);break e}fe&&fe(e,k,x)}switch(fe=x?En(x):window,e){case"focusin":(rh(fe)||fe.contentEditable==="true")&&(Li=fe,Vs=x,Ln=null);break;case"focusout":Ln=Vs=Li=null;break;case"mousedown":Ws=!0;break;case"contextmenu":case"mouseup":case"dragend":Ws=!1,vh(D,t,N);break;case"selectionchange":if(Xv)break;case"keydown":case"keyup":vh(D,t,N)}var I;if(qs)e:{switch(e){case"compositionstart":var te="onCompositionStart";break e;case"compositionend":te="onCompositionEnd";break e;case"compositionupdate":te="onCompositionUpdate";break e}te=void 0}else Pi?ih(e,t)&&(te="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(te="onCompositionStart");te&&(eh&&t.locale!=="ko"&&(Pi||te!=="onCompositionStart"?te==="onCompositionEnd"&&Pi&&(I=Xd()):(Dt=N,Os="value"in Dt?Dt.value:Dt.textContent,Pi=!0)),fe=Yl(x,te),0<fe.length&&(te=new Fd(te,e,null,t,N),D.push({event:te,listeners:fe}),I?te.data=I:(I=nh(t),I!==null&&(te.data=I)))),(I=Rv?Pv(e,t):Lv(e,t))&&(te=Yl(x,"onBeforeInput"),0<te.length&&(fe=new Fd("onBeforeInput","beforeinput",null,t,N),D.push({event:fe,listeners:te}),fe.data=I)),Rg(D,e,x,t,N)}Zp(D,a)})}function ur(e,a,t){return{instance:e,listener:a,currentTarget:t}}function Yl(e,a){for(var t=a+"Capture",i=[];e!==null;){var n=e,r=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||r===null||(n=On(e,t),n!=null&&i.unshift(ur(e,n,r)),n=On(e,a),n!=null&&i.push(ur(e,n,r))),e.tag===3)return i;e=e.return}return[]}function Vg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xp(e,a,t,i,n){for(var r=a._reactName,o=[];t!==null&&t!==i;){var h=t,v=h.alternate,x=h.stateNode;if(h=h.tag,v!==null&&v===i)break;h!==5&&h!==26&&h!==27||x===null||(v=x,n?(x=On(t,r),x!=null&&o.unshift(ur(t,x,v))):n||(x=On(t,r),x!=null&&o.push(ur(t,x,v)))),t=t.return}o.length!==0&&e.push({event:a,listeners:o})}var Wg=/\r\n?/g,Gg=/\u0000|\uFFFD/g;function Jp(e){return(typeof e=="string"?e:""+e).replace(Wg,`
`).replace(Gg,"")}function Ip(e,a){return a=Jp(a),Jp(e)===a}function Me(e,a,t,i,n,r){switch(t){case"children":if(typeof i=="string")a==="body"||a==="textarea"&&i===""||Hi(e,i);else if(typeof i=="number"||typeof i=="bigint")a!=="body"&&Hi(e,""+i);else return;break;case"className":Rr(e,"class",i);break;case"tabIndex":Rr(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Rr(e,t,i);break;case"style":Yd(e,i,r);return;case"data":if(a!=="object"){Rr(e,"data",i);break}case"src":case"href":if(i===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(t);break}i=Pr(i),e.setAttribute(t,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(t==="formAction"?(a!=="input"&&Me(e,a,"name",n.name,n,null),Me(e,a,"formEncType",n.formEncType,n,null),Me(e,a,"formMethod",n.formMethod,n,null),Me(e,a,"formTarget",n.formTarget,n,null)):(Me(e,a,"encType",n.encType,n,null),Me(e,a,"method",n.method,n,null),Me(e,a,"target",n.target,n,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(t);break}i=Pr(i),e.setAttribute(t,i);break;case"onClick":i!=null&&(e.onclick=tt);return;case"onScroll":i!=null&&pe("scroll",e);return;case"onScrollEnd":i!=null&&pe("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(c(61));if(t=i.__html,t!=null){if(n.children!=null)throw Error(c(60));r?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}t=Pr(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,i):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":i===!0?e.setAttribute(t,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,i):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(t,i):e.removeAttribute(t);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(t):e.setAttribute(t,i);break;case"popover":pe("beforetoggle",e),pe("toggle",e),qr(e,"popover",i);break;case"xlinkActuate":vt(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":vt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":vt(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":vt(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":vt(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":vt(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":vt(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":vt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":vt(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":qr(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=dv.get(t)||t,qr(e,t,i);else return}ke=!0}function Mc(e,a,t,i,n,r){switch(t){case"style":Yd(e,i,r);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(c(61));if(t=i.__html,t!=null){if(n.children!=null)throw Error(c(60));r?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof i=="string")Hi(e,i);else if(typeof i=="number"||typeof i=="bigint")Hi(e,""+i);else return;break;case"onScroll":i!=null&&pe("scroll",e);return;case"onScrollEnd":i!=null&&pe("scrollend",e);return;case"onClick":i!=null&&(e.onclick=tt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Bd.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(n=t.endsWith("Capture"),r=t.slice(2,n?t.length-7:void 0),a=e[pa]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(r,a,n),typeof i=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(r,i,n);break e}ke=!0,t in e?e[t]=i:i===!0?e.setAttribute(t,""):qr(e,t,i)}return}ke=!0}function ra(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pe("error",e),pe("load",e);var i=!1,n=!1,r;for(r in t)if(t.hasOwnProperty(r)){var o=t[r];if(o!=null)switch(r){case"src":i=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,a));default:Me(e,a,r,o,t,null)}}n&&Me(e,a,"srcSet",t.srcSet,t,null),i&&Me(e,a,"src",t.src,t,null);return;case"input":pe("invalid",e);var h=r=o=n=null,v=null,x=null;for(i in t)if(t.hasOwnProperty(i)){var N=t[i];if(N!=null)switch(i){case"name":n=N;break;case"type":o=N;break;case"checked":v=N;break;case"defaultChecked":x=N;break;case"value":r=N;break;case"defaultValue":h=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(c(137,a));break;default:Me(e,a,i,N,t,null)}}Ud(e,r,h,v,x,o,n,!1);return;case"select":pe("invalid",e),i=o=r=null;for(n in t)if(t.hasOwnProperty(n)&&(h=t[n],h!=null))switch(n){case"value":r=h;break;case"defaultValue":o=h;break;case"multiple":i=h;default:Me(e,a,n,h,t,null)}a=r,t=o,e.multiple=!!i,a!=null?Bi(e,!!i,a,!1):t!=null&&Bi(e,!!i,t,!0);return;case"textarea":pe("invalid",e),r=n=i=null;for(o in t)if(t.hasOwnProperty(o)&&(h=t[o],h!=null))switch(o){case"value":i=h;break;case"defaultValue":n=h;break;case"children":r=h;break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(c(91));break;default:Me(e,a,o,h,t,null)}Wd(e,i,n,r);return;case"option":for(v in t)t.hasOwnProperty(v)&&(i=t[v],i!=null)&&(v==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Me(e,a,v,i,t,null));return;case"dialog":pe("beforetoggle",e),pe("toggle",e),pe("cancel",e),pe("close",e);break;case"iframe":case"object":pe("load",e);break;case"video":case"audio":for(i=0;i<hr.length;i++)pe(hr[i],e);break;case"image":pe("error",e),pe("load",e);break;case"details":pe("toggle",e);break;case"embed":case"source":case"link":pe("error",e),pe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(x in t)if(t.hasOwnProperty(x)&&(i=t[x],i!=null))switch(x){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,a));default:Me(e,a,x,i,t,null)}return;default:if(Ts(a)){for(N in t)t.hasOwnProperty(N)&&(i=t[N],i!==void 0&&Mc(e,a,N,i,t,void 0));return}}for(h in t)t.hasOwnProperty(h)&&(i=t[h],i!=null&&Me(e,a,h,i,t,null))}var Yg={};function Zg(e,a,t,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,r=null,o=null,h=null,v=null,x=null,N=null;for(M in t){var D=t[M];if(t.hasOwnProperty(M)&&D!=null)switch(M){case"checked":break;case"value":break;case"defaultValue":v=D;default:i.hasOwnProperty(M)||Me(e,a,M,null,i,D)}}for(var k in i){var M=i[k];if(D=t[k],i.hasOwnProperty(k)&&(M!=null||D!=null))switch(k){case"type":M!==D&&(ke=!0),r=M;break;case"name":M!==D&&(ke=!0),n=M;break;case"checked":M!==D&&(ke=!0),x=M;break;case"defaultChecked":M!==D&&(ke=!0),N=M;break;case"value":M!==D&&(ke=!0),o=M;break;case"defaultValue":M!==D&&(ke=!0),h=M;break;case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(c(137,a));break;default:M!==D&&Me(e,a,k,M,i,D)}}As(e,o,h,v,x,N,r,n);return;case"select":M=o=h=k=null;for(r in t)if(v=t[r],t.hasOwnProperty(r)&&v!=null)switch(r){case"value":break;case"multiple":M=v;default:i.hasOwnProperty(r)||Me(e,a,r,null,i,v)}for(n in i)if(r=i[n],v=t[n],i.hasOwnProperty(n)&&(r!=null||v!=null))switch(n){case"value":r!==v&&(ke=!0),k=r;break;case"defaultValue":r!==v&&(ke=!0),h=r;break;case"multiple":r!==v&&(ke=!0),o=r;default:r!==v&&Me(e,a,n,r,i,v)}a=h,t=o,i=M,k!=null?Bi(e,!!t,k,!1):!!i!=!!t&&(a!=null?Bi(e,!!t,a,!0):Bi(e,!!t,t?[]:"",!1));return;case"textarea":M=k=null;for(h in t)if(n=t[h],t.hasOwnProperty(h)&&n!=null&&!i.hasOwnProperty(h))switch(h){case"value":break;case"children":break;default:Me(e,a,h,null,i,n)}for(o in i)if(n=i[o],r=t[o],i.hasOwnProperty(o)&&(n!=null||r!=null))switch(o){case"value":n!==r&&(ke=!0),k=n;break;case"defaultValue":n!==r&&(ke=!0),M=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(c(91));break;default:n!==r&&Me(e,a,o,n,i,r)}Vd(e,k,M);return;case"option":for(var U in t)k=t[U],t.hasOwnProperty(U)&&k!=null&&!i.hasOwnProperty(U)&&(U==="selected"?e.selected=!1:Me(e,a,U,null,i,k));for(v in i)k=i[v],M=t[v],i.hasOwnProperty(v)&&k!==M&&(k!=null||M!=null)&&(v==="selected"?(k!==M&&(ke=!0),e.selected=k&&typeof k!="function"&&typeof k!="symbol"):Me(e,a,v,k,i,M));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var X in t)k=t[X],t.hasOwnProperty(X)&&k!=null&&!i.hasOwnProperty(X)&&Me(e,a,X,null,i,k);for(x in i)if(k=i[x],M=t[x],i.hasOwnProperty(x)&&k!==M&&(k!=null||M!=null))switch(x){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(c(137,a));break;default:Me(e,a,x,k,i,M)}return;default:if(Ts(a)){for(var oe in t)k=t[oe],t.hasOwnProperty(oe)&&k!==void 0&&!i.hasOwnProperty(oe)&&Mc(e,a,oe,void 0,i,k);for(N in i)k=i[N],M=t[N],!i.hasOwnProperty(N)||k===M||k===void 0&&M===void 0||Mc(e,a,N,k,i,M);return}}for(var S in t)k=t[S],t.hasOwnProperty(S)&&k!=null&&!i.hasOwnProperty(S)&&Me(e,a,S,null,i,k);for(D in i)k=i[D],M=t[D],!i.hasOwnProperty(D)||k===M||k==null&&M==null||Me(e,a,D,k,i,M)}function Fp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Qg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),i=0;i<t.length;i++){var n=t[i],r=n.transferSize,o=n.initiatorType,h=n.duration;if(r&&h&&Fp(o)){for(o=0,h=n.responseEnd,i+=1;i<t.length;i++){var v=t[i],x=v.startTime;if(x>h)break;var N=v.transferSize,D=v.initiatorType;N&&Fp(D)&&(v=v.responseEnd,o+=N*(v<h?1:(h-x)/(v-x)))}if(--i,a+=8*(r+o)/(n.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Tc=null,Nc=null;function pr(e){return e.nodeType===9?e:e.ownerDocument}function $p(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function em(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function am(e,a,t,i){return t=pr(t).createElement(e),t[ea]=i,t[pa]=a,ra(t,e,a),Xe(t),t}function Kc(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var zc=null;function Xg(){var e=window.event;return e&&e.type==="popstate"?e===zc?!1:(zc=e,!0):(zc=null,!1)}var Ec=typeof setTimeout=="function"?setTimeout:void 0,Jg=typeof clearTimeout=="function"?clearTimeout:void 0,tm=typeof Promise=="function"?Promise:void 0,im=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ec,Ig=typeof queueMicrotask=="function"?queueMicrotask:typeof tm<"u"?function(e){return tm.resolve(null).then(e).catch(Fg)}:Ec;function Fg(e){setTimeout(function(){throw e})}function ei(e){return e==="head"}function nm(e,a){var t=a,i=0;do{var n=t.nextSibling;if(e.removeChild(t),n&&n.nodeType===8)if(t=n.data,t==="/$"||t==="/&"){if(i===0){e.removeChild(n),kn(a);return}i--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")i++;else if(t==="html")Pc(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Pc(t);for(var r=t.firstChild;r;){var o=r.nextSibling,h=r.nodeName;r[zn]||h==="SCRIPT"||h==="STYLE"||h==="LINK"&&r.rel.toLowerCase()==="stylesheet"||t.removeChild(r),r=o}}else t==="body"&&Pc(e.ownerDocument.body);t=n}while(t);kn(a)}function rm(e,a){var t=e;e=0;do{var i=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=i}while(t)}function lm(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var i=1;else for(var n=i=0;n<a.length;n++){var r=a[n];0<r.width&&0<r.height&&i++}i===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function sm(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function $g(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Oc(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return $g(a,t,e)}function ew(e){return e.documentElement.clientHeight}function aw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function tw(e,a,t,i,n,r,o,h,v){var x=a.nodeType===9?a:a.ownerDocument;try{var N=x.startViewTransition({update:function(){var k=x.defaultView,M=k.navigation&&k.navigation.transition,U=x.fonts.status;i();var X=[];if(U==="loaded"&&(ew(x),x.fonts.status==="loading"&&X.push(x.fonts.ready)),U=X.length,e!==null)for(var oe=e.suspenseyImages,S=0,g=0;g<oe.length;g++){var A=oe[g];if(!A.complete){var O=A.getBoundingClientRect();if(0<O.bottom&&0<O.right&&O.top<k.innerHeight&&O.left<k.innerWidth){if(S+=Tm(A),S>Xl){X.length=U;break}A=new Promise(aw.bind(A)),X.push(A)}}}if(0<X.length)return k=Promise.race([Promise.all(X),new Promise(function(Z){return setTimeout(Z,500)})]).then(n,n),(M?Promise.allSettled([M.finished,k]):k).then(r,r);if(n(),M)return M.finished.then(r,r);r()},types:t});x.__reactViewTransition=N;var D=[];return N.ready.then(function(){for(var k=x.documentElement.getAnimations({subtree:!0}),M=0;M<k.length;M++){var U=k[M],X=U.effect,oe=X.pseudoElement;if(oe!=null&&oe.startsWith("::view-transition")){D.push(U),U=X.getKeyframes();for(var S=oe=void 0,g=!0,A=0;A<U.length;A++){var O=U[A],Z=O.width;if(oe===void 0)oe=Z;else if(oe!==Z){g=!1;break}if(Z=O.height,S===void 0)S=Z;else if(S!==Z){g=!1;break}delete O.width,delete O.height,O.transform==="none"&&delete O.transform}g&&oe!==void 0&&S!==void 0&&(X.setKeyframes(U),g=getComputedStyle(X.target,X.pseudoElement),g.width!==oe||g.height!==S)&&(g=U[0],g.width=oe,g.height=S,g=U[U.length-1],g.width=oe,g.height=S,X.setKeyframes(U))}}o()},function(k){x.__reactViewTransition===N&&(x.__reactViewTransition=null);try{typeof k=="object"&&k!==null&&k.name==="InvalidStateError"&&(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null),k!==null&&v(k)}finally{i(),n(),o()}}),N.finished.finally(function(){for(var k=0;k<D.length;k++)D[k].cancel();x.__reactViewTransition===N&&(x.__reactViewTransition=null),h()}),N}catch{return i(),n(),o(),null}}function Ti(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}Ti.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:Y({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)},Ti.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),i=[],n=0;n<t.length;n++){var r=t[n].effect;r!==null&&r.target===e&&r.pseudoElement===a&&i.push(t[n])}return i},Ti.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function om(e){return{name:e,group:new Ti("group",e),imagePair:new Ti("image-pair",e),old:new Ti("old",e),new:new Ti("new",e)}}function Ea(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ea.prototype.addEventListener=function(e,a,t){var i=null,n=null;if(!(t!=null&&typeof t!="boolean"&&(i=t.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(dm(r,e,a,t)===-1){var o=this,h=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(h=function(v){o.removeEventListener(e,a,t),typeof a=="function"?a.call(this,v):a.handleEvent(v)}),i!==null&&(n=o.removeEventListener.bind(o,e,a,t),i.addEventListener("abort",n,{once:!0}),n=i.removeEventListener.bind(i,"abort",n)),i=fn(t),r.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:h,cleanup:n}),m(this._fragmentFiber.child,!1,iw,e,h,i)}this._eventListeners=r}};function iw(e,a,t,i){return _(e).addEventListener(a,t,i),!1}Ea.prototype.removeEventListener=function(e,a,t){var i=this._eventListeners;if(i!==null&&(a=dm(i,e,a,t),a!==-1)){var n=i[a];t=n.attachedListener;var r=n.cleanup;n=fn(n.optionsOrUseCapture),m(this._fragmentFiber.child,!1,nw,e,t,n),i.splice(a,1),r!==null&&r()}};function nw(e,a,t,i){return _(e).removeEventListener(a,t,i),!1}function fn(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function cm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function dm(e,a,t,i){if(e.length===0)return-1;i=cm(i);for(var n=0;n<e.length;n++){var r=e[n];if(r.type===a&&r.listener===t&&cm(r.optionsOrUseCapture)===i)return n}return-1}Ea.prototype.dispatchEvent=function(e){var a=K(this._fragmentFiber);if(a===null)return!0;a=_(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var i=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var n=0;n<t.length;n++){var r=t[n];i.addEventListener(r.type,r.attachedListener,fn(r.optionsOrUseCapture))}if(a.appendChild(i),e=i.dispatchEvent(e),t)for(n=0;n<t.length;n++)r=t[n],i.removeEventListener(r.type,r.attachedListener,fn(r.optionsOrUseCapture));return a.removeChild(i),e}return a.dispatchEvent(e)},Ea.prototype.focus=function(e){m(this._fragmentFiber.child,!0,hm,e,void 0,void 0)};function hm(e,a){return e.tag===6?!1:(e=_(e),vw(e,a))}Ea.prototype.focusLast=function(e){var a=[];m(this._fragmentFiber.child,!0,Dc,a,void 0,void 0);for(var t=a.length-1;0<=t&&!hm(a[t],e);t--);};function Dc(e,a){return a.push(e),!1}Ea.prototype.blur=function(){var e=K(this._fragmentFiber);e!==null&&(e=_(e),e=pr(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,rw,e,void 0,void 0))};function rw(e,a){return e.tag===6?!1:(e=_(e),e===a||e.contains(a)?(a.blur(),!0):!1)}Ea.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,lw,e,void 0,void 0)};function lw(e,a){return e.tag===6||(e=_(e),a.observe(e)),!1}Ea.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),m(this._fragmentFiber.child,!1,sw,e,void 0,void 0);for(var t=a=0;t<Fa.length;t++){var i=Fa[t];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Fa[a++]=i}Fa.length=a}};function sw(e,a){return e.tag===6||(e=_(e),a.unobserve(e)),!1}var Fa=[],_c=!1;function ow(e,a,t){Fa.push({fragmentInstance:e,observer:a,instance:t}),_c||(_c=!0,gw(function(){_c=!1;var i=Fa;Fa=[];for(var n=0;n<i.length;n++){var r=i[n];r.observer.unobserve(r.instance)}}))}Ea.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,cw,e,void 0,void 0),e};function cw(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=_(e),a.push.apply(a,e.getClientRects());return!1}Ea.prototype.getRootNode=function(e){var a=K(this._fragmentFiber);return a===null?this:_(a).getRootNode(e)},Ea.prototype.compareDocumentPosition=function(e){var a=K(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];m(this._fragmentFiber.child,!1,Dc,t,void 0,void 0);var i=_(a);if(t.length===0){if(t=i,R(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var n=i=t.compareDocumentPosition(e);return t===e?n=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=V(a)[1],t===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=_(t).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=_(t[0]),n=_(t[t.length-1]);var r=R(this._fragmentFiber)?a.parentElement:i;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=r.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=a.compareDocumentPosition(e),h=n.compareDocumentPosition(e),v=o&Node.DOCUMENT_POSITION_CONTAINED_BY||h&Node.DOCUMENT_POSITION_CONTAINED_BY;return h=i&&r&&o&Node.DOCUMENT_POSITION_FOLLOWING&&h&Node.DOCUMENT_POSITION_PRECEDING,a=i&&a===e||r&&n===e||v||h?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&a===e||!r&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||dw(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function dw(e,a,t,i,n){var r=si(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===a||r.alternate===a)){t=!0;break e}r=r.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=n.ownerDocument,n===r||n===r.documentElement||n===r.body;e:{for(r=a,a=K(a);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==a&&r.alternate!==a)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!r)&&!(a=r===t)&&(a=P(t,r,W),a===null?a=!1:(m(a,!0,le,r,t),r=Q,Q=null,a=r!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!r)&&!(a=r===i)&&(a=P(i,r,W),a===null?a=!1:(m(a,!0,he,r,i),r=Q,F=Q=null,a=r!==null)),a):!1}function um(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ea.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(c(566));var a=[];m(this._fragmentFiber.child,!1,Dc,a,void 0,void 0);var t=e!==!1;if(a.length===0){var i=V(this._fragmentFiber);if(i=t?i[1]||i[0]||K(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=_(i),um(e,t);return}if(i=_(i),i.nodeType!==9){if(i.nodeType===11){t="host"in i?i.host:null,t!==null&&t.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=t?a.length-1:0;i!==(t?-1:a.length);){var n=a[i];n.tag===6?(n=_(n),um(n,t)):_(n).scrollIntoView(e),i+=t?-1:1}};function hw(e,a){return e=_(e),pm(e,a),!1}function pm(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function mm(e,a){var t=a._eventListeners;if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];e.addEventListener(n.type,n.attachedListener,fn(n.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(r){for(var o=0,h=0;h<Fa.length;h++){var v=Fa[h];(v.fragmentInstance!==a||v.observer!==r||v.instance!==e)&&(Fa[o++]=v)}Fa.length=o,r.observe(e)}),pm(e,a))}function uw(e,a){var t=a._eventListeners;if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];e.removeEventListener(n.type,n.attachedListener,fn(n.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(r){typeof r.rootMargin=="string"?ow(a,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function Bc(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Bc(t),Hr(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function pw(e,a,t,i){for(;e.nodeType===1;){var n=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[zn])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var r=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Wa(e.nextSibling),e===null)break}return null}function mw(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Wa(e.nextSibling),e===null))return null;return e}function fm(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Wa(e.nextSibling),e===null))return null;return e}function Hc(e){return e.data==="$?"||e.data==="$~"}function qc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function fw(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var i=function(){a(),t.removeEventListener("DOMContentLoaded",i)};t.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Wa(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var Rc=null;function vm(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return Wa(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function gm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function vw(e,a){function t(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return i}function gw(e){im(function(){im(function(a){return e(a)})})}function wm(e,a,t){switch(a=pr(t),e){case"html":if(e=a.documentElement,!e)throw Error(c(452));return e;case"head":if(e=a.head,!e)throw Error(c(453));return e;case"body":if(e=a.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function ym(e,a,t){for(var i in t){var n=t[i];t.hasOwnProperty(i)&&n!=null&&Me(e,a,i,null,Yg,n)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===tt&&(e.onclick=null),Hr(e)}function Pc(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Hr(e)}var Ga=new Map,bm=new Set;function mr(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var Nt=ne.d;ne.d={f:ww,r:yw,D:bw,C:kw,L:Sw,m:xw,X:Cw,S:jw,M:Aw};function ww(){var e=Nt.f(),a=Pl();return e||a}function yw(e){var a=Oi(e);a!==null&&a.tag===5&&a.type==="form"?Su(a):Nt.r(e)}var vn=typeof document>"u"?null:document;function km(e,a,t){var i=vn;if(i&&typeof a=="string"&&a){var n=Ha(a);n='link[rel="'+e+'"][href="'+n+'"]',typeof t=="string"&&(n+='[crossorigin="'+t+'"]'),bm.has(n)||(bm.add(n),e={rel:e,crossOrigin:t,href:a},i.querySelector(n)===null&&(a=i.createElement("link"),ra(a,"link",e),Xe(a),i.head.appendChild(a)))}}function bw(e){Nt.D(e),km("dns-prefetch",e,null)}function kw(e,a){Nt.C(e,a),km("preconnect",e,a)}function Sw(e,a,t){Nt.L(e,a,t);var i=vn;if(i&&e&&a){var n='link[rel="preload"][as="'+Ha(a)+'"]';a==="image"&&t&&t.imageSrcSet?(n+='[imagesrcset="'+Ha(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(n+='[imagesizes="'+Ha(t.imageSizes)+'"]')):n+='[href="'+Ha(e)+'"]';var r=n;switch(a){case"style":r=gn(e);break;case"script":r=wn(e)}if(!(Ga.has(r)||(e=Y({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),Ga.set(r,e),i.querySelector(n)!==null||a==="style"&&i.querySelector(fr(r))||a==="script"&&i.querySelector(vr(r))))){var o=i.createElement("link");ra(o,"link",e),a==="style"&&(o[Br]=!0,o.onload=o.onerror=function(){Dd(o)}),Xe(o),i.head.appendChild(o)}}}function xw(e,a){Nt.m(e,a);var t=vn;if(t&&e){var i=a&&typeof a.as=="string"?a.as:"script",n='link[rel="modulepreload"][as="'+Ha(i)+'"][href="'+Ha(e)+'"]',r=n;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=wn(e)}if(!Ga.has(r)&&(e=Y({rel:"modulepreload",href:e},a),Ga.set(r,e),t.querySelector(n)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(vr(r)))return}i=t.createElement("link"),ra(i,"link",e),Xe(i),t.head.appendChild(i)}}}function jw(e,a,t){Nt.S(e,a,t);var i=vn;if(i&&e){var n=Di(i).hoistableStyles,r=gn(e);a=a||"default";var o=n.get(r);if(!o){var h={loading:0,preload:null};if(o=i.querySelector(fr(r)))h.loading=5;else{e=Y({rel:"stylesheet",href:e,"data-precedence":a},t),(t=Ga.get(r))&&Lc(e,t);var v=o=i.createElement("link");Xe(v),ra(v,"link",e),v._p=new Promise(function(x,N){v.onload=x,v.onerror=N}),v.addEventListener("load",function(){h.loading|=1}),v.addEventListener("error",function(){h.loading|=2}),h.loading|=4,Zl(o,a,i)}o={type:"stylesheet",instance:o,count:1,state:h},n.set(r,o)}}}function Cw(e,a){Nt.X(e,a);var t=vn;if(t&&e){var i=Di(t).hoistableScripts,n=wn(e),r=i.get(n);r||(r=t.querySelector(vr(n)),r||(e=Y({src:e,async:!0},a),(a=Ga.get(n))&&Uc(e,a),r=t.createElement("script"),Xe(r),ra(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(n,r))}}function Aw(e,a){Nt.M(e,a);var t=vn;if(t&&e){var i=Di(t).hoistableScripts,n=wn(e),r=i.get(n);r||(r=t.querySelector(vr(n)),r||(e=Y({src:e,async:!0,type:"module"},a),(a=Ga.get(n))&&Uc(e,a),r=t.createElement("script"),Xe(r),ra(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(n,r))}}function Sm(e,a,t,i){var n=(n=zt.current)?mr(n):null;if(!n)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=gn(t.href),a=Di(n).hoistableStyles,i=a.get(t),i||(i={type:"style",instance:null,count:0,state:null},a.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=gn(t.href);var r=Di(n).hoistableStyles,o=r.get(e);if(o||(n=n.ownerDocument||n,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,o),(r=n.querySelector(fr(e)))?r._p||(o.instance=r,o.state.loading=5):(r=Ga.get(e),r||(r={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Ga.set(e,r)),Mw(n,e,r,o.state))),a&&i===null)throw Error(c(528,""));return o}if(a&&i!==null)throw Error(c(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=wn(t),a=Di(n).hoistableScripts,i=a.get(t),i||(i={type:"script",instance:null,count:0,state:null},a.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function gn(e){return'href="'+Ha(e)+'"'}function fr(e){return'link[rel="stylesheet"]['+e+"]"}function xm(e){return Y({},e,{"data-precedence":e.precedence,precedence:null})}function Mw(e,a,t,i){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[Br]!==!0){i.loading=1;return}}else a=e.createElement("link"),a[Br]=!0,a.onload=a.onerror=Dd.bind(null,a),ra(a,"link",t),Xe(a),e.head.appendChild(a);i.preload=a,a.addEventListener("load",function(){return i.loading|=1}),a.addEventListener("error",function(){return i.loading|=2})}function wn(e){return'[src="'+Ha(e)+'"]'}function vr(e){return"script[async]"+e}function jm(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var i=e.querySelector('style[data-href~="'+Ha(t.href)+'"]');if(i)return a.instance=i,Xe(i),i;var n=Y({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Xe(i),ra(i,"style",n),Zl(i,t.precedence,e),a.instance=i;case"stylesheet":n=gn(t.href);var r=e.querySelector(fr(n));if(r)return a.state.loading|=4,a.instance=r,Xe(r),r;i=xm(t),(n=Ga.get(n))&&Lc(i,n),r=(e.ownerDocument||e).createElement("link"),Xe(r);var o=r;return o._p=new Promise(function(h,v){o.onload=h,o.onerror=v}),ra(r,"link",i),a.state.loading|=4,Zl(r,t.precedence,e),a.instance=r;case"script":return r=wn(t.src),(n=e.querySelector(vr(r)))?(a.instance=n,Xe(n),n):(i=t,(n=Ga.get(r))&&(i=Y({},t),Uc(i,n)),e=e.ownerDocument||e,n=e.createElement("script"),Xe(n),ra(n,"link",i),e.head.appendChild(n),a.instance=n);case"void":return null;default:throw Error(c(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(i=a.instance,a.state.loading|=4,Zl(i,t.precedence,e));return a.instance}function Zl(e,a,t){for(var i=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=i.length?i[i.length-1]:null,r=n,o=0;o<i.length;o++){var h=i[o];if(h.dataset.precedence===a)r=h;else if(r!==n)break}r?r.parentNode.insertBefore(e,r.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function Lc(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Uc(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Ql=null;function Cm(e,a,t){if(Ql===null){var i=new Map,n=Ql=new Map;n.set(t,i)}else n=Ql,i=n.get(t),i||(i=new Map,n.set(t,i));if(i.has(e))return i;for(i.set(e,null),t=t.getElementsByTagName(e),n=0;n<t.length;n++){var r=t[n];if(!(r[zn]||r[ea]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var o=r.getAttribute(a)||"";o=e+o;var h=i.get(o);h?h.push(r):i.set(o,[r])}}return i}function Vc(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function Tw(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;return a.rel==="stylesheet"?(e=a.disabled,typeof a.precedence=="string"&&e==null):!0;case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function Am(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function Mm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Tm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Nm(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=Tm(a),e.suspenseyImages.push(a)),e=zw.bind(e),a.decode().then(e,e))}function Nw(e,a,t,i){if(t.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var n=gn(i.href),r=a.querySelector(fr(n));if(r){a=r._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=gr.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=r,Xe(r);return}r=a.ownerDocument||a,i=xm(i),(n=Ga.get(n))&&Lc(i,n),r=r.createElement("link"),Xe(r);var o=r;o._p=new Promise(function(h,v){o.onload=h,o.onerror=v}),ra(r,"link",i),t.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=gr.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var Xl=0;function Kw(e,a){return e.stylesheets&&e.count===0&&Il(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var i=setTimeout(function(){if(e.stylesheets&&Il(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+a);0<e.imgBytes&&Xl===0&&(Xl=62500*Qg());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Il(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Xl?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(n)}}:null}function Km(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Il(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function gr(){this.count--,Km(this)}function zw(){this.imgCount--,Km(this)}var Jl=null;function Il(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Jl=new Map,a.forEach(Ew,e),Jl=null,gr.call(e))}function Ew(e,a){if(!(a.state.loading&4)){var t=Jl.get(e);if(t)var i=t.get(null);else{t=new Map,Jl.set(e,t);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<n.length;r++){var o=n[r];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),i=o)}i&&t.set(null,i)}n=a.instance,o=n.getAttribute("data-precedence"),r=t.get(o)||i,r===i&&t.set(null,n),t.set(o,n),this.count++,i=gr.bind(this),n.addEventListener("load",i),n.addEventListener("error",i),r?r.parentNode.insertBefore(n,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),a.state.loading|=4}}var yn={$$typeof:De,Provider:null,Consumer:null,_currentValue:mt,_currentValue2:mt,_threadCount:0};function Ow(e,a,t,i,n,r,o,h,v){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ss(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ss(0),this.hiddenUpdates=Ss(null),this.identifierPrefix=i,this.onUncaughtError=n,this.onCaughtError=r,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=v,this.transitionTypes=null,this.incompleteTransitions=new Map}function zm(e,a,t,i,n,r,o,h,v,x,N,D){return e=new Ow(e,a,t,o,v,x,N,D,h),a=1,r===!0&&(a|=24),r=ma(3,null,null,a),e.current=r,r.stateNode=e,a=io(),a.refCount++,e.pooledCache=a,a.refCount++,r.memoizedState={element:i,isDehydrated:t,cache:a},so(r),e}function Em(e){return e?(e=Wi,e):Wi}function Om(e,a,t,i,n,r){n=Em(n),i.context===null?i.context=n:i.pendingContext=n,i=Ut(a),i.payload={element:t},r=r===void 0?null:r,r!==null&&(i.callback=r),t=Vt(e,i,a),t!==null&&(wa(t,e,a),Qn(t,e,a))}function Dm(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function Wc(e,a){Dm(e,a),(e=e.alternate)&&Dm(e,a)}function _m(e){if(e.tag===13||e.tag===31){var a=hi(e,67108864);a!==null&&wa(a,e,67108864),Wc(e,67108864)}}function Bm(e){if(e.tag===13||e.tag===31){var a=za();a=xs(a);var t=hi(e,a);t!==null&&wa(t,e,a),Wc(e,a)}}var bn=!0;function Dw(e,a,t,i){var n=J.T;J.T=null;var r=ne.p;try{ne.p=2,Gc(e,a,t,i)}finally{ne.p=r,J.T=n}}function _w(e,a,t,i){var n=J.T;J.T=null;var r=ne.p;try{ne.p=8,Gc(e,a,t,i)}finally{ne.p=r,J.T=n}}function Gc(e,a,t,i){if(bn){var n=Yc(i);if(n===null)Ac(e,a,i,Fl,t),qm(e,i);else if(Hw(n,e,a,t,i))i.stopPropagation();else if(qm(e,i),a&4&&-1<Bw.indexOf(e)){for(;n!==null;){var r=Oi(n);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var o=li(r.pendingLanes);if(o!==0){var h=r;for(h.pendingLanes|=2,h.entangledLanes|=2;o;){var v=1<<31-ja(o);h.entanglements[1]|=v,o&=~v}ut(r),(xe&6)===0&&(Hl=Sa()+500,dr(0))}}break;case 31:case 13:h=hi(r,2),h!==null&&wa(h,r,2),Pl(),Wc(r,2)}if(r=Yc(i),r===null&&Ac(e,a,i,Fl,t),r===n)break;n=r}n!==null&&i.stopPropagation()}else Ac(e,a,i,null,t)}}function Yc(e){return e=Ks(e),Zc(e)}var Fl=null;function Zc(e){if(Fl=null,e=si(e),e!==null){var a=f(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=w(a),e!==null)return e;e=null}else if(t===31){if(e=T(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Fl=e,null}function Hm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Qf()){case Sd:return 2;case xd:return 8;case zr:case Xf:return 32;case jd:return 268435456;default:return 32}default:return 32}}var Qc=!1,ai=null,ti=null,ii=null,wr=new Map,yr=new Map,ni=[],Bw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function qm(e,a){switch(e){case"focusin":case"focusout":ai=null;break;case"dragenter":case"dragleave":ti=null;break;case"mouseover":case"mouseout":ii=null;break;case"pointerover":case"pointerout":wr.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":yr.delete(a.pointerId)}}function br(e,a,t,i,n,r){return e===null||e.nativeEvent!==r?(e={blockedOn:a,domEventName:t,eventSystemFlags:i,nativeEvent:r,targetContainers:[n]},a!==null&&(a=Oi(a),a!==null&&_m(a)),e):(e.eventSystemFlags|=i,a=e.targetContainers,n!==null&&a.indexOf(n)===-1&&a.push(n),e)}function Hw(e,a,t,i,n){switch(a){case"focusin":return ai=br(ai,e,a,t,i,n),!0;case"dragenter":return ti=br(ti,e,a,t,i,n),!0;case"mouseover":return ii=br(ii,e,a,t,i,n),!0;case"pointerover":var r=n.pointerId;return wr.set(r,br(wr.get(r)||null,e,a,t,i,n)),!0;case"gotpointercapture":return r=n.pointerId,yr.set(r,br(yr.get(r)||null,e,a,t,i,n)),!0}return!1}function Rm(e){var a=si(e.target);if(a!==null){var t=f(a);if(t!==null){if(a=t.tag,a===13){if(a=w(t),a!==null){e.blockedOn=a,zd(e.priority,function(){Bm(t)});return}}else if(a===31){if(a=T(t),a!==null){e.blockedOn=a,zd(e.priority,function(){Bm(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $l(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=Yc(e.nativeEvent);if(t===null){t=e.nativeEvent;var i=new t.constructor(t.type,t);Ns=i,t.target.dispatchEvent(i),Ns=null}else return a=Oi(t),a!==null&&_m(a),e.blockedOn=t,!1;a.shift()}return!0}function Pm(e,a,t){$l(e)&&t.delete(a)}function qw(){Qc=!1,ai!==null&&$l(ai)&&(ai=null),ti!==null&&$l(ti)&&(ti=null),ii!==null&&$l(ii)&&(ii=null),wr.forEach(Pm),yr.forEach(Pm)}function es(e,a){e.blockedOn===a&&(e.blockedOn=null,Qc||(Qc=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,qw)))}var as=null;function Lm(e){as!==e&&(as=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){as===e&&(as=null);for(var a=0;a<e.length;a+=3){var t=e[a],i=e[a+1],n=e[a+2];if(typeof i!="function"){if(Zc(i||t)===null)continue;break}var r=Oi(t);r!==null&&(e.splice(a,3),a-=3,No(r,{pending:!0,data:n,method:t.method,action:i},i,n))}}))}function kn(e){function a(v){return es(v,e)}ai!==null&&es(ai,e),ti!==null&&es(ti,e),ii!==null&&es(ii,e),wr.forEach(a),yr.forEach(a);for(var t=0;t<ni.length;t++){var i=ni[t];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ni.length&&(t=ni[0],t.blockedOn===null);)Rm(t),t.blockedOn===null&&ni.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(i=0;i<t.length;i+=3){var n=t[i],r=t[i+1],o=n[pa]||null;if(typeof r=="function")o||Lm(t);else if(o){var h=null;if(r&&r.hasAttribute("formAction")){if(n=r,o=r[pa]||null)h=o.formAction;else if(Zc(n)!==null)continue}else h=o.action;typeof h=="function"?t[i+1]=h:(t.splice(i,3),i-=3),Lm(t)}}}function Um(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(o){return n=o})},focusReset:"manual",scroll:"manual"})}function a(){n!==null&&(n(),n=null),i||setTimeout(t,20)}function t(){if(!i&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),n!==null&&(n(),n=null)}}}function Xc(e){this._internalRoot=e}ts.prototype.render=Xc.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(c(409));var t=a.current,i=za();Om(t,i,e,a,null,null)},ts.prototype.unmount=Xc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Om(e.current,2,null,e,null,null),Pl(),a[Ei]=null}};function ts(e){this._internalRoot=e}ts.prototype.unstable_scheduleHydration=function(e){if(e){var a=Kd();e={blockedOn:null,target:e,priority:a};for(var t=0;t<ni.length&&a!==0&&a<ni[t].priority;t++);ni.splice(t,0,e),t===0&&Rm(e)}};var Vm=d.version;if(Vm!=="19.3.1")throw Error(c(527,Vm,"19.3.1"));ne.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=z(a),e=e!==null?y(e):null,e=e===null?null:e.stateNode,e};var Rw={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:J,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var is=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!is.isDisabled&&is.supportsFiber)try{Tn=is.inject(Rw),xa=is}catch{}}return Sr.createRoot=function(e,a){if(!p(e))throw Error(c(299));var t=!1,i="",n=Eu,r=Ou,o=Du;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(n=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError)),a=zm(e,1,!1,null,null,t,i,null,n,r,o,Um),e[Ei]=a.current,Cc(e),new Xc(a)},Sr.hydrateRoot=function(e,a,t){if(!p(e))throw Error(c(299));var i=!1,n="",r=Eu,o=Ou,h=Du,v=null;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(h=t.onRecoverableError),t.formState!==void 0&&(v=t.formState)),a=zm(e,1,!0,a,t??null,i,n,v,r,o,h,Um),a.context=Em(null),t=a.current,i=za(),i=xs(i),n=Ut(i),n.callback=null,Vt(t,n,i),t=i,a.current.lanes=t,Kn(a,t),ut(a),e[Ei]=a.current,Cc(e),new ts(a)},Sr.version="19.3.1",Sr}var $m;function Jw(){if($m)return Fc.exports;$m=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(d){console.error(d)}}return s(),Fc.exports=Xw(),Fc.exports}var Iw=Jw();const Fw=gf(Iw);var os=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,wf=/^[\\/]{2}/;function $w(s,d){return d+s.replace(/\\/g,"/")}var ef="popstate";function af(s){return typeof s=="object"&&s!=null&&"pathname"in s&&"search"in s&&"hash"in s&&"state"in s&&"key"in s}function e0(s={}){function d(c,p){let f=p.state?.masked,{pathname:w,search:T,hash:j}=f||c.location;return ld("",{pathname:w,search:T,hash:j},p.state&&p.state.usr||null,p.state&&p.state.key||"default",f?{pathname:c.location.pathname,search:c.location.search,hash:c.location.hash}:void 0)}function u(c,p){return typeof p=="string"?p:Ni(p)}return t0(d,u,null,s)}function Be(s,d){if(s===!1||s===null||typeof s>"u")throw new Error(d)}function Ya(s,d){if(!s){typeof console<"u"&&console.warn(d);try{throw new Error(d)}catch{}}}function a0(){return Math.random().toString(36).substring(2,10)}function tf(s,d){return{usr:s.state,key:s.key,idx:d,masked:s.mask?{pathname:s.pathname,search:s.search,hash:s.hash}:void 0}}function ld(s,d,u=null,c,p){return{pathname:typeof s=="string"?s:s.pathname,search:"",hash:"",...typeof d=="string"?xn(d):d,state:u,key:d&&d.key||c||a0(),mask:p}}function Ni({pathname:s="/",search:d="",hash:u=""}){return d&&d!=="?"&&(s+=d.charAt(0)==="?"?d:"?"+d),u&&u!=="#"&&(s+=u.charAt(0)==="#"?u:"#"+u),s}function xn(s){let d={};if(s){let u=s.indexOf("#");u>=0&&(d.hash=s.substring(u),s=s.substring(0,u));let c=s.indexOf("?");c>=0&&(d.search=s.substring(c),s=s.substring(0,c)),s&&(d.pathname=s)}return d}function t0(s,d,u,c={}){let{window:p=document.defaultView,v5Compat:f=!1}=c,w=p.history,T="POP",j=null,z=y();z==null&&(z=0,w.replaceState({...w.state,idx:z},""));function y(){return(w.state||{idx:null}).idx}function m(){T="POP";let _=y(),Q=_==null?null:_-z;z=_,j&&j({action:T,location:q.location,delta:Q})}function K(_,Q){T="PUSH";let F=af(_)?_:ld(q.location,_,Q);z=y()+1;let le=tf(F,z),he=q.createHref(F.mask||F);try{w.pushState(le,"",he)}catch(W){if(W instanceof DOMException&&W.name==="DataCloneError")throw W;p.location.assign(he)}f&&j&&j({action:T,location:q.location,delta:1})}function R(_,Q){T="REPLACE";let F=af(_)?_:ld(q.location,_,Q);z=y();let le=tf(F,z),he=q.createHref(F.mask||F);w.replaceState(le,"",he),f&&j&&j({action:T,location:q.location,delta:0})}function V(_){return i0(p,_)}let q={get action(){return T},get location(){return s(p,w)},listen(_){if(j)throw new Error("A history only accepts one active listener");return p.addEventListener(ef,m),j=_,()=>{p.removeEventListener(ef,m),j=null}},createHref(_){return d(p,_)},createURL:V,encodeLocation(_){let Q=V(_);return{pathname:Q.pathname,search:Q.search,hash:Q.hash}},push:K,replace:R,go(_){return w.go(_)}};return q}function i0(s,d,u=!1){let c="http://localhost";s&&(c=s.location.origin!=="null"?s.location.origin:s.location.href),Be(c,"No window.location.(origin|href) available to create URL");let p=typeof d=="string"?d:Ni(d);return p=p.replace(/ $/,"%20"),!u&&wf.test(p)&&(p=c+p),new URL(p,c)}var sd=new URL("http://localhost");function hd(s){if(s.createURL)return s.createURL("/");try{return new URL(s.createHref("/"),sd)}catch{return sd}}function td(s,d){return s.origin===d.origin&&(s.origin!=="null"||s.protocol===d.protocol&&s.host===d.host)}function yf(s,d){if(s.startsWith("//"))return!0;let u=d.protocol.toLowerCase();return s.toLowerCase().startsWith(u)?d.host===""||s.slice(u.length).startsWith("//"):!1}function bf(s){let d=s.replace(/[\t\n\r]/g,""),u=0;for(;d.charCodeAt(u)<=32;)u++;if(d=d.slice(u),!os.test(d))return;let c;try{c=new URL(s,sd)}catch{return}if(!yf(s,c))throw new Error("External navigation is not allowed")}function ud(s,d,u,c){let p=null;try{p=s==null?null:new URL(s,u)}catch{}let f=new URL(d,u),w=p!=null&&!td(p,u),T=!td(f,u);if(c==="reject"){if(w||T)throw new Error("External navigation is not allowed")}else if(T&&(p==null||!yf(s,p)||!td(p,f)))throw new Error("External navigation is not allowed")}function kf(s,d,u="/"){return n0(s,d,u,!1)}function n0(s,d,u,c,p){let f=typeof d=="string"?xn(d):d,w=Kt(f.pathname||"/",u);if(w==null)return null;let T=r0(s),j=null,z=v0(w);for(let y=0;j==null&&y<T.length;++y)j=f0(T[y],z,c);return j}function r0(s){let d=Sf(s);return l0(d),d}function Sf(s,d=[],u=[],c="",p=!1){let f=(w,T,j=p,z)=>{let y={relativePath:z===void 0?w.path||"":z,caseSensitive:w.caseSensitive===!0,childrenIndex:T,route:w};if(y.relativePath.startsWith("/")){if(!y.relativePath.startsWith(c)&&j)return;Be(y.relativePath.startsWith(c),`Absolute route path "${y.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),y.relativePath=y.relativePath.slice(c.length)}let m=$a([c,y.relativePath]),K=u.concat(y);w.children&&w.children.length>0&&(Be(w.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${m}".`),Sf(w.children,d,K,m,j)),!(w.path==null&&!w.index)&&d.push({path:m,score:p0(m,w.index),routesMeta:K.map((R,V)=>{let[q,_]=Cf(R.relativePath,R.caseSensitive,V===K.length-1);return{...R,matcher:q,compiledParams:_}})})};return s.forEach((w,T)=>{if(w.path===""||!w.path?.includes("?"))f(w,T);else for(let j of xf(w.path))f(w,T,!0,j)}),d}function xf(s){let d=s.split("/");if(d.length===0)return[];let[u,...c]=d,p=u.endsWith("?"),f=u.replace(/\?$/,"");if(c.length===0)return p?[f,""]:[f];let w=xf(c.join("/")),T=[];return T.push(...w.map(j=>j===""?f:[f,j].join("/"))),p&&T.push(...w),T.map(j=>s.startsWith("/")&&j===""?"/":j)}function l0(s){s.sort((d,u)=>d.score!==u.score?u.score-d.score:m0(d.routesMeta.map(c=>c.childrenIndex),u.routesMeta.map(c=>c.childrenIndex)))}var s0=/^:[\w-]+$/,o0=3,c0=2,d0=1,h0=10,u0=-2,nf=s=>s==="*";function p0(s,d){let u=s.split("/"),c=u.length;return u.some(nf)&&(c+=u0),d&&(c+=c0),u.filter(p=>!nf(p)).reduce((p,f)=>p+(s0.test(f)?o0:f===""?d0:h0),c)}function m0(s,d){return s.length===d.length&&s.slice(0,-1).every((c,p)=>c===d[p])?s[s.length-1]-d[d.length-1]:0}function f0(s,d,u=!1){let{routesMeta:c}=s,p={},f="/",w=[];for(let T=0;T<c.length;++T){let j=c[T],z=T===c.length-1,y=f==="/"?d:d.slice(f.length)||"/",m={path:j.relativePath,caseSensitive:j.caseSensitive,end:z},K=j.matcher&&j.compiledParams?jf(m,y,j.matcher,j.compiledParams):ss(m,y),R=j.route;if(!K&&z&&u&&!c[c.length-1].route.index&&(K=ss({path:j.relativePath,caseSensitive:j.caseSensitive,end:!1},y)),!K)return null;Object.assign(p,K.params),w.push({params:p,pathname:$a([f,K.pathname]),pathnameBase:y0($a([f,K.pathnameBase])),route:R}),K.pathnameBase!=="/"&&(f=$a([f,K.pathnameBase]))}return w}var rf=12;function ss(s,d){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let{path:u}=s,c=0;for(let w=u.indexOf("?");w!==-1;w=u.indexOf("?",w+1))if(++c>rf)throw new Error(`Path pattern ${JSON.stringify(u)} exceeds the limit of ${rf} optional segments.`);let[p,f]=Cf(u,s.caseSensitive,s.end);return jf(s,d,p,f)}function jf(s,d,u,c){let p=d.match(u);if(!p)return null;let f=p[0],w=Sn(f,1),T=p.slice(1);return{params:c.reduce((z,{paramName:y,isOptional:m},K)=>{if(y==="*"){let V=T[K]||"";w=Sn(f.slice(0,f.length-V.length),1)}const R=T[K];return m&&!R?z[y]=void 0:z[y]=(R||"").replace(/%2F/g,"/"),z},{}),pathname:f,pathnameBase:w,pattern:s}}function Cf(s,d=!1,u=!0){Ya(s==="*"||!s.endsWith("*")||s.endsWith("/*"),`Route path "${s}" will be treated as if it were "${s.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${s.replace(/\*$/,"/*")}".`);let c=[],p="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(w,T,j,z,y)=>{if(c.push({paramName:T,isOptional:j!=null}),j){let m=y.charAt(z+w.length);return m&&m!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return s.endsWith("*")?(c.push({paramName:"*"}),p+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):u?p+="\\/*$":s!==""&&s!=="/"&&(p+="(?:(?=\\/|$))"),[new RegExp(p,d?void 0:"i"),c]}function v0(s){try{return s.split("/").map(d=>decodeURIComponent(d).replace(/\//g,"%2F")).join("/")}catch(d){return Ya(!1,`The URL path "${s}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${d}).`),s}}function Kt(s,d){if(d==="/")return s;if(!s.toLowerCase().startsWith(d.toLowerCase()))return null;let u=d.endsWith("/")?d.length-1:d.length,c=s.charAt(u);return c&&c!=="/"?null:s.slice(u)||"/"}function g0(s,d="/"){let{pathname:u,search:c="",hash:p=""}=typeof s=="string"?xn(s):s,f;return u?(u=Af(u),u.startsWith("/")||u.startsWith("\\")?f=lf(u.substring(1),"/"):f=lf(u,d)):f=d,{pathname:f,search:b0(c),hash:k0(p)}}function lf(s,d){let u=Sn(d).split("/");return s.split("/").forEach(p=>{p===".."?u.length>1&&u.pop():p!=="."&&u.push(p)}),u.length>1?u.join("/"):"/"}function id(s,d,u,c){return`Cannot include a '${s}' character in a manually specified \`to.${d}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${u}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function w0(s){return s.filter((d,u)=>u===0||d.route.path&&d.route.path.length>0)}function pd(s){let d=w0(s);return d.map((u,c)=>c===d.length-1?u.pathname:u.pathnameBase)}function cs(s,d,u,c=!1){let p;typeof s=="string"?p=xn(s):(p={...s},Be(!p.pathname||!p.pathname.includes("?"),id("?","pathname","search",p)),Be(!p.pathname||!p.pathname.includes("#"),id("#","pathname","hash",p)),Be(!p.search||!p.search.includes("#"),id("#","search","hash",p)));let f=s===""||p.pathname==="",w=f?"/":p.pathname,T;if(w==null)T=u;else{let m=d.length-1;if(!c&&w.startsWith("..")){let K=w.split("/");for(;K[0]==="..";)K.shift(),m-=1;p.pathname=K.join("/")}T=m>=0?d[m]:"/"}let j=g0(p,T),z=w&&w!=="/"&&w.endsWith("/"),y=(f||w===".")&&u.endsWith("/");return!j.pathname.endsWith("/")&&(z||y)&&(j.pathname+="/"),j}var Af=s=>s.replace(/[\\/]{2,}/g,"/"),$a=s=>Af(s.join("/"));function Sn(s,d=0){let u=s.length;for(;u>d&&s.charCodeAt(u-1)===47;)u--;return u===s.length?s:s.slice(0,u)}var y0=s=>Sn(s).replace(/^\/*/,"/"),b0=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,k0=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s,S0=class{constructor(s,d,u,c=!1){this.status=s,this.statusText=d||"",this.internal=c,u instanceof Error?(this.data=u.toString(),this.error=u):this.data=u}};function x0(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}function j0(s){let d=s.map(u=>u.route.path).filter(Boolean);return $a(d)||"/"}var Mf=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Tf(s,d){let u=s;if(typeof u!="string"||!os.test(u))return{absoluteURL:void 0,isExternal:!1,to:u};let c=u,p=!1;if(Mf)try{let f=new URL(window.location.href),w=wf.test(u)?new URL($w(u,f.protocol)):new URL(u),T=Kt(w.pathname,d);w.origin===f.origin&&T!=null?u=T+w.search+w.hash:p=!0}catch{Ya(!1,`<Link to="${u}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:c,isExternal:p,to:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Nf=["POST","PUT","PATCH","DELETE"];new Set(Nf);var C0=["GET",...Nf];new Set(C0);var A0=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function M0(s){try{return A0.includes(new URL(s).protocol)}catch{return!1}}var jn=C.createContext(null);jn.displayName="DataRouter";var ds=C.createContext(null);ds.displayName="DataRouterState";var Kf=C.createContext(!1);function T0(){return C.useContext(Kf)}var zf=C.createContext({isTransitioning:!1});zf.displayName="ViewTransition";var N0=C.createContext(new Map);N0.displayName="Fetchers";var K0=C.createContext(null);K0.displayName="Await";var _a=C.createContext(null);_a.displayName="Navigation";var Cr=C.createContext(null);Cr.displayName="Location";var pt=C.createContext({outlet:null,matches:[],isDataRoute:!1});pt.displayName="Route";var md=C.createContext(null);md.displayName="RouteError";var Ef="REACT_ROUTER_ERROR",z0="REDIRECT",E0="ROUTE_ERROR_RESPONSE";function O0(s){if(s.startsWith(`${Ef}:${z0}:{`))try{let d=JSON.parse(s.slice(28));if(typeof d=="object"&&d&&typeof d.status=="number"&&typeof d.statusText=="string"&&typeof d.location=="string"&&typeof d.reloadDocument=="boolean"&&typeof d.replace=="boolean")return d}catch{}}function D0(s){if(s.startsWith(`${Ef}:${E0}:{`))try{let d=JSON.parse(s.slice(40));if(typeof d=="object"&&d&&typeof d.status=="number"&&typeof d.statusText=="string")return new S0(d.status,d.statusText,d.data)}catch{}}function _0(s,{relative:d}={}){Be(Cn(),"useHref() may be used only in the context of a <Router> component.");let{basename:u,navigator:c}=C.useContext(_a),{hash:p,pathname:f,search:w}=Ar(s,{relative:d}),T=f;return u!=="/"&&(T=f==="/"?u:$a([u,f])),c.createHref({pathname:T,search:w,hash:p})}function Cn(){return C.useContext(Cr)!=null}function ya(){return Be(Cn(),"useLocation() may be used only in the context of a <Router> component."),C.useContext(Cr).location}var Of="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Df(s){C.useContext(_a).static||C.useLayoutEffect(s)}function hs(){let{isDataRoute:s}=C.useContext(pt);return s?Q0():B0()}function B0(){Be(Cn(),"useNavigate() may be used only in the context of a <Router> component.");let s=C.useContext(jn),{basename:d,navigator:u}=C.useContext(_a),{matches:c}=C.useContext(pt),{pathname:p}=ya(),f=JSON.stringify(pd(c)),w=C.useRef(!1);return Df(()=>{w.current=!0}),C.useCallback((j,z={})=>{if(Ya(w.current,Of),!w.current)return;if(typeof j=="number"){u.go(j);return}let y=cs(j,JSON.parse(f),p,z.relative==="path");s==null&&d!=="/"&&(y.pathname=y.pathname==="/"?d:$a([d,y.pathname])),ud(typeof j=="string"?j:Ni(j),u.createHref(y),hd(u),"reject"),(z.replace?u.replace:u.push)(y,z.state,z)},[d,u,f,p,s])}C.createContext(null);function Ar(s,{relative:d}={}){let{matches:u}=C.useContext(pt),{pathname:c}=ya(),p=JSON.stringify(pd(u));return C.useMemo(()=>cs(s,JSON.parse(p),c,d==="path"),[s,p,c,d])}function H0(s,d){return _f(s,d)}function _f(s,d,u){Be(Cn(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:c}=C.useContext(_a),{matches:p}=C.useContext(pt),f=p[p.length-1],w=f?f.params:{},T=f?f.pathname:"/",j=f?f.pathnameBase:"/",z=f&&f.route;{let _=z&&z.path||"";Hf(T,!z||_.endsWith("*")||_.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${T}" (under <Route path="${_}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${_}"> to <Route path="${_==="/"?"*":`${_}/*`}">.`)}let y=ya(),m;if(d){let _=typeof d=="string"?xn(d):d;Be(j==="/"||_.pathname?.startsWith(j),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${j}" but pathname "${_.pathname}" was given in the \`location\` prop.`),m=_}else m=y;let K=m.pathname||"/",R=K;if(j!=="/"){let _=j.replace(/^\//,"").split("/");R="/"+K.replace(/^\//,"").split("/").slice(_.length).join("/")}let V=u&&u.state.matches.length?u.state.matches.map(_=>Object.assign(_,{route:u.manifest[_.route.id]||_.route})):kf(s,{pathname:R});Ya(z||V!=null,`No routes matched location "${m.pathname}${m.search}${m.hash}" `),Ya(V==null||V[V.length-1].route.element!==void 0||V[V.length-1].route.Component!==void 0||V[V.length-1].route.lazy!==void 0,`Matched leaf route at location "${m.pathname}${m.search}${m.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let q=U0(V&&V.map(_=>Object.assign({},_,{params:Object.assign({},w,_.params),pathname:$a([j,c.encodeLocation?c.encodeLocation(_.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:_.pathname]),pathnameBase:_.pathnameBase==="/"?j:$a([j,c.encodeLocation?c.encodeLocation(_.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:_.pathnameBase])})),p,u);return d&&q?C.createElement(Cr.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...m},navigationType:"POP"}},q):q}function q0(){let s=Z0(),d=x0(s)?`${s.status} ${s.statusText}`:s instanceof Error?s.message:JSON.stringify(s),u=s instanceof Error?s.stack:null,c="rgba(200,200,200, 0.5)",p={padding:"0.5rem",backgroundColor:c},f={padding:"2px 4px",backgroundColor:c},w=null;return console.error("Error handled by React Router default ErrorBoundary:",s),w=C.createElement(C.Fragment,null,C.createElement("p",null,"💿 Hey developer 👋"),C.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",C.createElement("code",{style:f},"ErrorBoundary")," or"," ",C.createElement("code",{style:f},"errorElement")," prop on your route.")),C.createElement(C.Fragment,null,C.createElement("h2",null,"Unexpected Application Error!"),C.createElement("h3",{style:{fontStyle:"italic"}},d),u?C.createElement("pre",{style:p},u):null,w)}var R0=C.createElement(q0,null),Bf=class extends C.Component{constructor(s){super(s),this.state={location:s.location,revalidation:s.revalidation,error:s.error}}static getDerivedStateFromError(s){return{error:s}}static getDerivedStateFromProps(s,d){return d.location!==s.location||d.revalidation!=="idle"&&s.revalidation==="idle"?{error:s.error,location:s.location,revalidation:s.revalidation}:{error:s.error!==void 0?s.error:d.error,location:d.location,revalidation:s.revalidation||d.revalidation}}componentDidCatch(s,d){this.props.onError?this.props.onError(s,d):console.error("React Router caught the following error during render",s)}render(){let s=this.state.error;if(this.context&&typeof s=="object"&&s&&"digest"in s&&typeof s.digest=="string"){const u=D0(s.digest);u&&(s=u)}let d=s!==void 0?C.createElement(pt.Provider,{value:this.props.routeContext},C.createElement(md.Provider,{value:s,children:this.props.component})):this.props.children;return this.context?C.createElement(P0,{error:s},d):d}};Bf.contextType=Kf;var nd=new WeakMap;function P0({children:s,error:d}){let{basename:u,navigator:c}=C.useContext(_a);if(typeof d=="object"&&d&&"digest"in d&&typeof d.digest=="string"){let p=O0(d.digest);if(p){let f=nd.get(d);if(f)throw f;let w=Tf(p.location,u),T=w.absoluteURL||w.to;if(ud(p.location,T,hd(c),"allow-explicit"),M0(T))throw new Error("Invalid redirect location");if(Mf&&!nd.get(d))if(w.isExternal||p.reloadDocument)window.location.href=T;else{const j=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(w.to,{replace:p.replace}));throw nd.set(d,j),j}return C.createElement("meta",{httpEquiv:"refresh",content:`0;url=${T}`})}}return s}function L0({routeContext:s,match:d,children:u}){let c=C.useContext(jn);return c&&c.static&&c.staticContext&&(d.route.errorElement||d.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=d.route.id),C.createElement(pt.Provider,{value:s},u)}function U0(s,d=[],u){let c=u?.state;if(s==null){if(!c)return null;if(c.errors)s=c.matches;else if(d.length===0&&!c.initialized&&c.matches.length>0)s=c.matches;else return null}let p=s,f=c?.errors;if(f!=null){let y=p.findIndex(m=>m.route.id&&f?.[m.route.id]!==void 0);Be(y>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(f).join(",")}`),p=p.slice(0,Math.min(p.length,y+1))}let w=!1,T=-1;if(u&&c){w=c.renderFallback;for(let y=0;y<p.length;y++){let m=p[y];if((m.route.HydrateFallback||m.route.hydrateFallbackElement)&&(T=y),m.route.id){let{loaderData:K,errors:R}=c,V=m.route.loader&&!K.hasOwnProperty(m.route.id)&&(!R||R[m.route.id]===void 0);if(m.route.lazy||V){u.isStatic&&(w=!0),T>=0?p=p.slice(0,T+1):p=[p[0]];break}}}}let j=u?.onError,z=c&&j?(y,m)=>{j(y,{location:c.location,params:c.matches?.[0]?.params??{},pattern:j0(c.matches),errorInfo:m})}:void 0;return p.reduceRight((y,m,K)=>{let R,V=!1,q=null,_=null;c&&(R=f&&m.route.id?f[m.route.id]:void 0,q=m.route.errorElement||R0,w&&(T<0&&K===0?(Hf("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),V=!0,_=null):T===K&&(V=!0,_=m.route.hydrateFallbackElement||null)));let Q=d.concat(p.slice(0,K+1)),F=()=>{let le;return R?le=q:V?le=_:m.route.Component?le=C.createElement(m.route.Component,null):m.route.element?le=m.route.element:le=y,C.createElement(L0,{match:m,routeContext:{outlet:y,matches:Q,isDataRoute:c!=null},children:le})};return c&&(m.route.ErrorBoundary||m.route.errorElement||K===0)?C.createElement(Bf,{location:c.location,revalidation:c.revalidation,component:q,error:R,children:F(),routeContext:{outlet:null,matches:Q,isDataRoute:!0},onError:z}):F()},null)}function fd(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function V0(s){let d=C.useContext(jn);return Be(d,fd(s)),d}function W0(s){let d=C.useContext(ds);return Be(d,fd(s)),d}function G0(s){let d=C.useContext(pt);return Be(d,fd(s)),d}function vd(s){let d=G0(s),u=d.matches[d.matches.length-1];return Be(u.route.id,`${s} can only be used on routes that contain a unique "id"`),u.route.id}function Y0(){return vd("useRouteId")}function Z0(){let s=C.useContext(md),d=W0("useRouteError"),u=vd("useRouteError");return s!==void 0?s:d.errors?.[u]}function Q0(){let{router:s}=V0("useNavigate"),d=vd("useNavigate"),u=C.useRef(!1);return Df(()=>{u.current=!0}),C.useCallback(async(p,f={})=>{Ya(u.current,Of),u.current&&(typeof p=="number"?await s.navigate(p):await s.navigate(p,{fromRouteId:d,...f}))},[s,d])}var sf={};function Hf(s,d,u){!d&&!sf[s]&&(sf[s]=!0,Ya(!1,u))}C.memo(X0);function X0({routes:s,manifest:d,future:u,state:c,isStatic:p,onError:f}){return _f(s,void 0,{manifest:d,state:c,isStatic:p,onError:f})}function J0({to:s,replace:d,state:u,relative:c}){Be(Cn(),"<Navigate> may be used only in the context of a <Router> component.");let{static:p,navigator:f}=C.useContext(_a);Ya(!p,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:w}=C.useContext(pt),{pathname:T}=ya(),j=hs(),z=cs(s,pd(w),T,c==="path");ud(typeof s=="string"?s:Ni(s),f.createHref(z),hd(f),"reject");let y=JSON.stringify(z);return C.useEffect(()=>{j(JSON.parse(y),{replace:d,state:u,relative:c})},[j,y,c,d,u]),null}function Le(s){Be(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function I0({basename:s="/",children:d=null,location:u,navigationType:c="POP",navigator:p,static:f=!1,useTransitions:w}){Be(!Cn(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let T=s.replace(/^\/*/,"/"),j=C.useMemo(()=>({basename:T,navigator:p,static:f,useTransitions:w,future:{}}),[T,p,f,w]);typeof u=="string"&&(u=xn(u));let{pathname:z="/",search:y="",hash:m="",state:K=null,key:R="default",mask:V}=u,q=C.useMemo(()=>{let _=Kt(z,T);return _==null?null:{location:{pathname:_,search:y,hash:m,state:K,key:R,mask:V},navigationType:c}},[T,z,y,m,K,R,c,V]);return Ya(q!=null,`<Router basename="${T}"> is not able to match the URL "${z}${y}${m}" because it does not start with the basename, so the <Router> won't render anything.`),q==null?null:C.createElement(_a.Provider,{value:j},C.createElement(Cr.Provider,{children:d,value:q}))}function F0({children:s,location:d}){return H0(od(s),d)}function od(s,d=[]){let u=[];return C.Children.forEach(s,(c,p)=>{if(!C.isValidElement(c))return;let f=[...d,p];if(c.type===C.Fragment){u.push.apply(u,od(c.props.children,f));return}Be(c.type===Le,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Be(!c.props.index||!c.props.children,"An index route cannot have child routes.");let w={id:c.props.id||f.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,middleware:c.props.middleware,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(w.children=od(c.props.children,f)),u.push(w)}),u}var rs="get",ls="application/x-www-form-urlencoded";function us(s){return typeof HTMLElement<"u"&&s instanceof HTMLElement}function $0(s){return us(s)&&s.tagName.toLowerCase()==="button"}function ey(s){return us(s)&&s.tagName.toLowerCase()==="form"}function ay(s){return us(s)&&s.tagName.toLowerCase()==="input"}function ty(s){return!!(s.metaKey||s.altKey||s.ctrlKey||s.shiftKey)}function iy(s,d){return s.button===0&&(!d||d==="_self")&&!ty(s)}function cd(s=""){return new URLSearchParams(typeof s=="string"||Array.isArray(s)||s instanceof URLSearchParams?s:Object.keys(s).reduce((d,u)=>{let c=s[u];return d.concat(Array.isArray(c)?c.map(p=>[u,p]):[[u,c]])},[]))}function ny(s,d){let u=cd(s);return d&&d.forEach((c,p)=>{u.has(p)||d.getAll(p).forEach(f=>{u.append(p,f)})}),u}var ns=null;function ry(){if(ns===null)try{new FormData(document.createElement("form"),0),ns=!1}catch{ns=!0}return ns}var ly=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function rd(s){return s!=null&&!ly.has(s)?(Ya(!1,`"${s}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ls}"`),null):s}function sy(s,d){let u,c,p,f,w;if(ey(s)){let T=s.getAttribute("action");c=T?Kt(T,d):null,u=s.getAttribute("method")||rs,p=rd(s.getAttribute("enctype"))||ls,f=new FormData(s)}else if($0(s)||ay(s)&&(s.type==="submit"||s.type==="image")){let T=s.form;if(T==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let j=s.getAttribute("formaction")||T.getAttribute("action");if(c=j?Kt(j,d):null,u=s.getAttribute("formmethod")||T.getAttribute("method")||rs,p=rd(s.getAttribute("formenctype"))||rd(T.getAttribute("enctype"))||ls,f=new FormData(T,s),!ry()){let{name:z,type:y,value:m}=s;if(y==="image"){let K=z?`${z}.`:"";f.append(`${K}x`,"0"),f.append(`${K}y`,"0")}else z&&f.append(z,m)}}else{if(us(s))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');u=rs,c=null,p=ls,w=s}return f&&p==="text/plain"&&(w=f,f=void 0),{action:c,method:u.toLowerCase(),encType:p,formData:f,body:w}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function gd(s,d){if(s===!1||s===null||typeof s>"u")throw new Error(d)}function qf(s,d,u,c){let p=typeof s=="string"?new URL(s,typeof window>"u"?"server://singlefetch/":window.location.origin):s;return u?p.pathname.endsWith("/")?p.pathname=`${p.pathname}_.${c}`:p.pathname=`${p.pathname}.${c}`:p.pathname==="/"?p.pathname=`_root.${c}`:d&&Kt(p.pathname,d)==="/"?p.pathname=`${Sn(d)}/_root.${c}`:p.pathname=`${Sn(p.pathname)}.${c}`,p}async function oy(s,d){if(s.id in d)return d[s.id];try{let u=await import(s.module);return d[s.id]=u,u}catch(u){return console.error(`Error loading route module \`${s.module}\`, reloading page...`),console.error(u),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function cy(s){return s==null?!1:s.href==null?s.rel==="preload"&&typeof s.imageSrcSet=="string"&&typeof s.imageSizes=="string":typeof s.rel=="string"&&typeof s.href=="string"}async function dy(s,d,u){let c=await Promise.all(s.map(async p=>{let f=d.routes[p.route.id];if(f){let w=await oy(f,u);return w.links?w.links():[]}return[]}));return my(c.flat(1).filter(cy).filter(p=>p.rel==="stylesheet"||p.rel==="preload").map(p=>p.rel==="stylesheet"?{...p,rel:"prefetch",as:"style"}:{...p,rel:"prefetch"}))}function of(s,d,u,c,p,f){let w=(j,z)=>u[z]?j.route.id!==u[z].route.id:!0,T=(j,z)=>u[z].pathname!==j.pathname||u[z].route.path?.endsWith("*")&&u[z].params["*"]!==j.params["*"];return f==="assets"?d.filter((j,z)=>w(j,z)||T(j,z)):f==="data"?d.filter((j,z)=>{let y=c.routes[j.route.id];if(!y||!y.hasLoader)return!1;if(w(j,z)||T(j,z))return!0;if(j.route.shouldRevalidate){let m=j.route.shouldRevalidate({currentUrl:new URL(p.pathname+p.search+p.hash,window.origin),currentParams:u[0]?.params||{},nextUrl:new URL(s,window.origin),nextParams:j.params,defaultShouldRevalidate:!0});if(typeof m=="boolean")return m}return!0}):[]}function hy(s,d,{includeHydrateFallback:u}={}){return uy(s.map(c=>{let p=d.routes[c.route.id];if(!p)return[];let f=[p.module];return p.clientActionModule&&(f=f.concat(p.clientActionModule)),p.clientLoaderModule&&(f=f.concat(p.clientLoaderModule)),u&&p.hydrateFallbackModule&&(f=f.concat(p.hydrateFallbackModule)),p.imports&&(f=f.concat(p.imports)),f}).flat(1))}function uy(s){return[...new Set(s)]}function py(s){let d={},u=Object.keys(s).sort();for(let c of u)d[c]=s[c];return d}function my(s,d){let u=new Set;return new Set(d),s.reduce((c,p)=>{let f=JSON.stringify(py(p));return u.has(f)||(u.add(f),c.push({key:f,link:p})),c},[])}function wd(){let s=C.useContext(jn);return gd(s,"You must render this element inside a <DataRouterContext.Provider> element"),s}function fy(){let s=C.useContext(ds);return gd(s,"You must render this element inside a <DataRouterStateContext.Provider> element"),s}var yd=C.createContext(void 0);yd.displayName="FrameworkContext";function ps(){let s=C.useContext(yd);return gd(s,"You must render this element inside a <HydratedRouter> element"),s}function vy(s,d){let u=C.useContext(yd),[c,p]=C.useState(!1),[f,w]=C.useState(!1),{onFocus:T,onBlur:j,onMouseEnter:z,onMouseLeave:y,onTouchStart:m}=d,K=C.useRef(null);C.useEffect(()=>{if(s==="render"&&w(!0),s==="viewport"){let q=Q=>{Q.forEach(F=>{w(F.isIntersecting)})},_=new IntersectionObserver(q,{threshold:.5});return K.current&&_.observe(K.current),()=>{_.disconnect()}}},[s]),C.useEffect(()=>{if(c){let q=setTimeout(()=>{w(!0)},100);return()=>{clearTimeout(q)}}},[c]);let R=()=>{p(!0)},V=()=>{p(!1),w(!1)};return u?s!=="intent"?[f,K,{}]:[f,K,{onFocus:xr(T,R),onBlur:xr(j,V),onMouseEnter:xr(z,R),onMouseLeave:xr(y,V),onTouchStart:xr(m,R)}]:[!1,K,{}]}function xr(s,d){return u=>{s&&s(u),u.defaultPrevented||d(u)}}function gy({page:s,...d}){let u=T0(),{nonce:c}=ps(),{router:p}=wd(),f=C.useMemo(()=>kf(p.routes,s,p.basename),[p.routes,s,p.basename]);return f?(d.nonce==null&&c&&(d={...d,nonce:c}),u?C.createElement(yy,{page:s,matches:f,...d}):C.createElement(by,{page:s,matches:f,...d})):null}function wy(s){let{manifest:d,routeModules:u}=ps(),[c,p]=C.useState([]);return C.useEffect(()=>{let f=!1;return dy(s,d,u).then(w=>{f||p(w)}),()=>{f=!0}},[s,d,u]),c}function yy({page:s,matches:d,...u}){let c=ya(),{future:p}=ps(),{basename:f}=wd(),w=C.useMemo(()=>{if(s===c.pathname+c.search+c.hash)return[];let T=qf(s,f,p.v8_trailingSlashAwareDataRequests,"rsc"),j=!1,z=[];for(let y of d)typeof y.route.shouldRevalidate=="function"?j=!0:z.push(y.route.id);return j&&z.length>0&&T.searchParams.set("_routes",z.join(",")),[T.pathname+T.search]},[f,p.v8_trailingSlashAwareDataRequests,s,c,d]);return C.createElement(C.Fragment,null,w.map(T=>C.createElement("link",{key:T,rel:"prefetch",as:"fetch",href:T,...u})))}function by({page:s,matches:d,...u}){let c=ya(),{future:p,manifest:f,routeModules:w}=ps(),{basename:T}=wd(),{loaderData:j,matches:z}=fy(),y=C.useMemo(()=>of(s,d,z,f,c,"data"),[s,d,z,f,c]),m=C.useMemo(()=>of(s,d,z,f,c,"assets"),[s,d,z,f,c]),K=C.useMemo(()=>{if(s===c.pathname+c.search+c.hash)return[];let q=new Set,_=!1;if(d.forEach(F=>{let le=f.routes[F.route.id];!le||!le.hasLoader||(!y.some(he=>he.route.id===F.route.id)&&F.route.id in j&&w[F.route.id]?.shouldRevalidate||le.hasClientLoader?_=!0:q.add(F.route.id))}),q.size===0)return[];let Q=qf(s,T,p.v8_trailingSlashAwareDataRequests,"data");return _&&q.size>0&&Q.searchParams.set("_routes",d.filter(F=>q.has(F.route.id)).map(F=>F.route.id).join(",")),[Q.pathname+Q.search]},[T,p.v8_trailingSlashAwareDataRequests,j,c,f,y,d,s,w]),R=C.useMemo(()=>hy(m,f),[m,f]),V=wy(m);return C.createElement(C.Fragment,null,K.map(q=>C.createElement("link",{key:q,rel:"prefetch",as:"fetch",href:q,...u})),R.map(q=>C.createElement("link",{key:q,rel:"modulepreload",href:q,...u})),V.map(({key:q,link:_})=>C.createElement("link",{key:q,nonce:u.nonce,..._,crossOrigin:_.crossOrigin??u.crossOrigin})))}function ky(...s){return d=>{s.forEach(u=>{typeof u=="function"?u(d):u!=null&&(u.current=d)})}}var Sy=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Sy&&(window.__reactRouterVersion="7.18.7")}catch{}function xy({basename:s,children:d,useTransitions:u,window:c}){let p=C.useRef();p.current==null&&(p.current=e0({window:c,v5Compat:!0}));let f=p.current,[w,T]=C.useState({action:f.action,location:f.location}),j=C.useCallback(z=>{u===!1?T(z):C.startTransition(()=>T(z))},[u]);return C.useLayoutEffect(()=>f.listen(j),[f,j]),C.createElement(I0,{basename:s,children:d,location:w.location,navigationType:w.action,navigator:f,useTransitions:u})}var B=C.forwardRef(function({onClick:d,discover:u="render",prefetch:c="none",relative:p,reloadDocument:f,replace:w,mask:T,state:j,target:z,to:y,preventScrollReset:m,viewTransition:K,defaultShouldRevalidate:R,...V},q){let{basename:_,navigator:Q,useTransitions:F}=C.useContext(_a),le=typeof y=="string"&&os.test(y),he=Tf(y,_);y=he.to;let W=_0(y,{relative:p}),P=ya(),Y=null;if(T){let L=cs(T,[],P.mask?P.mask.pathname:"/",!0);_!=="/"&&(L.pathname=L.pathname==="/"?_:$a([_,L.pathname])),Y=Q.createHref(L)}let[ce,we,Ze]=vy(c,V),sa=My(y,{replace:w,mask:T,state:j,target:z,preventScrollReset:m,relative:p,viewTransition:K,defaultShouldRevalidate:R,useTransitions:F});function Qe(L){d&&d(L),L.defaultPrevented||sa(L)}let ba=!(he.isExternal||f),ka=(ba?Y:void 0)||he.absoluteURL||W;bf(ka);let De=C.createElement("a",{...V,...Ze,href:ka,onClick:ba?Qe:d,ref:ky(q,we),target:z,"data-discover":!le&&u==="render"?"true":void 0});return ce&&!le?C.createElement(C.Fragment,null,De,C.createElement(gy,{page:W})):De});B.displayName="Link";var jy=C.forwardRef(function({"aria-current":d="page",caseSensitive:u=!1,className:c="",end:p=!1,style:f,to:w,viewTransition:T,children:j,...z},y){let m=Ar(w,{relative:z.relative}),K=ya(),R=C.useContext(ds),{navigator:V,basename:q}=C.useContext(_a),_=R!=null&&Ey(m)&&T===!0,Q=V.encodeLocation?V.encodeLocation(m).pathname:m.pathname,F=K.pathname,le=R&&R.navigation&&R.navigation.location?R.navigation.location.pathname:null;u||(F=F.toLowerCase(),le=le?le.toLowerCase():null,Q=Q.toLowerCase()),le&&q&&(le=Kt(le,q)||le);const he=Q!=="/"&&Q.endsWith("/")?Q.length-1:Q.length;let W=F===Q||!p&&F.startsWith(Q)&&F.charAt(he)==="/",P=le!=null&&(le===Q||!p&&le.startsWith(Q)&&le.charAt(Q.length)==="/"),Y={isActive:W,isPending:P,isTransitioning:_},ce=W?d:void 0,we;typeof c=="function"?we=c(Y):we=[c,W?"active":null,P?"pending":null,_?"transitioning":null].filter(Boolean).join(" ");let Ze=typeof f=="function"?f(Y):f;return C.createElement(B,{...z,"aria-current":ce,className:we,ref:y,style:Ze,to:w,viewTransition:T},typeof j=="function"?j(Y):j)});jy.displayName="NavLink";var Cy=C.forwardRef(({discover:s="render",fetcherKey:d,navigate:u,reloadDocument:c,replace:p,state:f,method:w=rs,action:T,onSubmit:j,relative:z,preventScrollReset:y,viewTransition:m,defaultShouldRevalidate:K,...R},V)=>{let{useTransitions:q}=C.useContext(_a),_=Ky(),Q=zy(T,{relative:z}),F=w.toLowerCase()==="get"?"get":"post",le=typeof T=="string"&&os.test(T),he=W=>{if(j&&j(W),W.defaultPrevented)return;W.preventDefault();let P=W.nativeEvent.submitter,Y=P?.getAttribute("formmethod")||w,ce=()=>_(P||W.currentTarget,{fetcherKey:d,method:Y,navigate:u,replace:p,state:f,relative:z,preventScrollReset:y,viewTransition:m,defaultShouldRevalidate:K});q&&u!==!1?C.startTransition(()=>ce()):ce()};return C.createElement("form",{ref:V,method:F,action:Q,onSubmit:c?j:he,...R,"data-discover":!le&&s==="render"?"true":void 0})});Cy.displayName="Form";function Ay(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Rf(s){let d=C.useContext(jn);return Be(d,Ay(s)),d}function My(s,{target:d,replace:u,mask:c,state:p,preventScrollReset:f,relative:w,viewTransition:T,defaultShouldRevalidate:j,useTransitions:z}={}){let y=hs(),m=ya(),K=Ar(s,{relative:w});return C.useCallback(R=>{if(iy(R,d)){R.preventDefault();let V=u!==void 0?u:Ni(m)===Ni(K),q=()=>y(s,{replace:V,mask:c,state:p,preventScrollReset:f,relative:w,viewTransition:T,defaultShouldRevalidate:j});z?C.startTransition(()=>q()):q()}},[m,y,K,u,c,p,d,s,f,w,T,j,z])}function Pf(s){Ya(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let d=C.useRef(cd(s)),u=C.useRef(!1),c=ya(),p=C.useMemo(()=>ny(c.search,u.current?null:d.current),[c.search]),f=hs(),w=C.useCallback((T,j)=>{const z=cd(typeof T=="function"?T(new URLSearchParams(p)):T);u.current=!0,f("?"+z,j)},[f,p]);return[p,w]}var Ty=0,Ny=()=>`__${String(++Ty)}__`;function Ky(){let{router:s}=Rf("useSubmit"),{basename:d}=C.useContext(_a),u=Y0(),c=s.fetch,p=s.navigate;return C.useCallback(async(f,w={})=>{let{action:T,method:j,encType:z,formData:y,body:m}=sy(f,d);if(w.navigate===!1){let K=w.fetcherKey||Ny();await c(K,u,w.action||T,{defaultShouldRevalidate:w.defaultShouldRevalidate,preventScrollReset:w.preventScrollReset,formData:y,body:m,formMethod:w.method||j,formEncType:w.encType||z,flushSync:w.flushSync})}else await p(w.action||T,{defaultShouldRevalidate:w.defaultShouldRevalidate,preventScrollReset:w.preventScrollReset,formData:y,body:m,formMethod:w.method||j,formEncType:w.encType||z,replace:w.replace,state:w.state,fromRouteId:u,flushSync:w.flushSync,viewTransition:w.viewTransition})},[c,p,d,u])}function zy(s,{relative:d}={}){let{basename:u}=C.useContext(_a),c=C.useContext(pt);Be(c,"useFormAction must be used inside a RouteContext");let[p]=c.matches.slice(-1),f={...Ar(s||".",{relative:d})},w=ya();if(s==null){f.search=w.search;let j=new URLSearchParams(f.search),z=j.getAll("index");if(z.some(m=>m==="")){j.delete("index"),z.filter(K=>K).forEach(K=>j.append("index",K));let m=j.toString();f.search=m?`?${m}`:""}}(!s||s===".")&&p.route.index&&(f.search=f.search?f.search.replace(/^\?/,"?index&"):"?index"),u!=="/"&&(f.pathname=f.pathname==="/"?u:$a([u,f.pathname]));let T=Ni(f);return bf(T),T}function Ey(s,{relative:d}={}){let u=C.useContext(zf);Be(u!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=Rf("useViewTransitionState"),p=Ar(s,{relative:d});if(!u.isTransitioning)return!1;let f=Kt(u.currentLocation.pathname,c)||u.currentLocation.pathname,w=Kt(u.nextLocation.pathname,c)||u.nextLocation.pathname;return ss(p.pathname,w)!=null||ss(p.pathname,f)!=null}const Oy=JSON.parse(`[{"id":"kani-indigo","name":"Kani Pashmina Shawl, Indigo Boteh","shortName":"Kani Pashmina Shawl","category":"pashmina","craft":"Kani","price":55000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-011.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, Kani weave","badge":"Kani","featured":true,"description":"A Kani shawl is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth.","details":[["Origin","Kashmir Valley"],["Technique","Kani twill weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Indigo","Crimson","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"sozni-black","name":"Sozni Pashmina Shawl, Black Garden","shortName":"Sozni Pashmina Shawl","category":"pashmina","craft":"Sozni","price":46000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-boteh.webp","alt":"Dense floral embroidery in green, pink and gold on a black pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-boteh.webp","alt":"Dense floral embroidery in green, pink and gold on a black pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, Sozni embroidery","badge":"Sozni","description":"Fine needlework covers the ground in a garden of leaves and flowers. The reverse is almost as neat as the front, which is one way to tell hand embroidery from a printed pattern.","details":[["Origin","Kashmir Valley"],["Technique","Sozni hand embroidery"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Black","Ivory","Lapis"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"embroidered-ivory","name":"Embroidered Pashmina Shawl, Ivory Vine","shortName":"Embroidered Pashmina Shawl","category":"pashmina","craft":"Sozni","price":28500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp","alt":"An embroidered pashmina shawl in pale ivory with fine floral borders."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp","alt":"An embroidered pashmina shawl in pale ivory with fine floral borders."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, Sozni embroidery","badge":"Sozni","description":"A light shawl with a narrow embroidered border. It works over a plain kurta in the afternoon and over a dark jacket in the evening.","details":[["Origin","Kashmir Valley"],["Technique","Sozni hand embroidery"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 90 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Natural","Lapis"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"handwoven-natural","name":"Handwoven Pashmina Wrap, Natural","shortName":"Handwoven Pashmina Wrap","category":"pashmina","craft":"Handloom","price":18900,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/handwoven-pashmina.webp","alt":"Close-up of a natural undyed handwoven pashmina shawl and its fringe."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/handwoven-pashmina.webp","alt":"Close-up of a natural undyed handwoven pashmina shawl and its fringe."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom weave","badge":"Handloom","description":"Undyed pashmina, finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 70 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Natural","Bone","Walnut"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"carpet-millefleur","name":"Hand-Knotted Silk Carpet, Millefleur","shortName":"Millefleur Silk Carpet","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-061.webp","alt":"Durbar carpet medallion detail."}],"meta":"Kashmir, hand-knotted","badge":"Silk","featured":true,"description":"A dark field of small flowers, framed by a deep red border. The pattern is worked knot by knot, so the surface changes as you walk around it.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Crimson","Ivory"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"carpet-durbar","name":"Kashmir Durbar Carpet, Indigo","shortName":"Kashmir Durbar Carpet","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp","alt":"A long Kashmir Durbar carpet in indigo and gold with repeating floral medallions."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp","alt":"A long Kashmir Durbar carpet in indigo and gold with repeating floral medallions."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, hand-knotted","badge":"Silk","description":"A long carpet in indigo and gold, with repeating floral medallions. It is the kind of piece that sets the room rather than fills it.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool and silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Gold","Crimson"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"carpet-woolen","name":"Woolen Carpet, Crimson Field","shortName":"Crimson Woolen Carpet","category":"carpets","craft":"Wool","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/woolen-carpet.webp","alt":"A woolen carpet with a deep crimson field covered in small flowers."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/woolen-carpet.webp","alt":"A woolen carpet with a deep crimson field covered in small flowers."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, hand-knotted","badge":"Wool","description":"A warm red ground covered in small flowers. Wool gives it a softer surface and a quieter colour than silk.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Indigo","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"box-crimson","name":"Papier-MÃÂ¢chÃÂ© Keepsake Box, Crimson Bloom","shortName":"Papier-MÃÂ¢chÃÂ© Keepsake Box","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":3800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-081.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."}],"meta":"Kashmir, hand-painted","badge":"Papier-mÃÂ¢chÃÂ©","featured":true,"description":"A small lidded box, painted with a dense garden of flowers. Useful for jewellery, cards or the things that collect on a desk.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Crimson","Gold","Ivory"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"box-gold","name":"Papier-MÃÂ¢chÃÂ© Dome Box, Gold Leaf","shortName":"Papier-MÃÂ¢chÃÂ© Dome Box","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":4200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-081.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."}],"meta":"Kashmir, hand-painted","badge":"Papier-mÃÂ¢chÃÂ©","description":"A rounded box with gold leaf and a fine black outline. The painting is done by hand, so no two lids sit exactly alike.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 12 ÃÂ 12 ÃÂ 8 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Gold","Crimson","Ivory"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"walnut-chinar","name":"Walnut Wood Carving, Chinar Leaf","shortName":"Walnut Wood Carving","category":"objects","craft":"Walnut","price":5600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/woodcarving.webp","alt":"Kashmiri walnut wood carving and papier-mÃÂ¢chÃÂ© objects on display."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/woodcarving.webp","alt":"Kashmiri walnut wood carving and papier-mÃÂ¢chÃÂ© objects on display."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, hand-carved","badge":"Walnut","description":"A carved walnut panel with a chinar leaf pattern. The wood is left unpainted so the grain does the second half of the work.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut wood"],["Dimensions","Approx. 30 ÃÂ 12 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Natural","Walnut"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"pash-kani-loom-crimson","name":"Kani Pashmina Shawl (Loom Study), Crimson","shortName":"Kani Pashmina Shawl (Loom Study)","category":"pashmina","craft":"Kani","price":55000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-011.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Crimson","Saffron","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-loom-saffron","name":"Kani Pashmina Shawl (Loom Study), Saffron","shortName":"Kani Pashmina Shawl (Loom Study)","category":"pashmina","craft":"Kani","price":55000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-011.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-011.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This saffron example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Saffron","Crimson","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-night-black","name":"Sozni Pashmina Shawl (Night Garden), Black","shortName":"Sozni Pashmina Shawl (Night Garden)","category":"pashmina","craft":"Sozni","price":46000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-021.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-021.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Black","Ivory","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-night-ivory","name":"Sozni Pashmina Shawl (Night Garden), Ivory","shortName":"Sozni Pashmina Shawl (Night Garden)","category":"pashmina","craft":"Sozni","price":46000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-031.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-031.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Black","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-handloom-plain-natural","name":"Handwoven Pashmina Wrap (Plain Weave), Natural","shortName":"Handwoven Pashmina Wrap (Plain Weave)","category":"pashmina","craft":"Handloom","price":18900,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/shawl-hero.webp","alt":"A Kashmir shawl with an intricate multicolour paisley border, photographed flat."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/shawl-hero.webp","alt":"A Kashmir shawl with an intricate multicolour paisley border, photographed flat."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Natural","Bone"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-handloom-plain-bone","name":"Handwoven Pashmina Wrap (Plain Weave), Bone","shortName":"Handwoven Pashmina Wrap (Plain Weave)","category":"pashmina","craft":"Handloom","price":18900,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-002.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-002.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This bone example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Bone","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-lapis-lapis","name":"Sozni Pashmina Stole (Lapis Border), Lapis","shortName":"Sozni Pashmina Stole (Lapis Border)","category":"pashmina","craft":"Sozni","price":22500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-012.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-012.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This lapis example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Lapis","Almond","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-lapis-almond","name":"Sozni Pashmina Stole (Lapis Border), Almond","shortName":"Sozni Pashmina Stole (Lapis Border)","category":"pashmina","craft":"Sozni","price":22500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-022.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-022.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This almond example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Almond","Lapis","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-saffron-saffron","name":"Kani Pashmina Stole (Saffron Paisley), Saffron","shortName":"Kani Pashmina Stole (Saffron Paisley)","category":"pashmina","craft":"Kani","price":32000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-032.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-032.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This saffron example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Saffron","Walnut","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-saffron-walnut","name":"Kani Pashmina Stole (Saffron Paisley), Walnut","shortName":"Kani Pashmina Stole (Saffron Paisley)","category":"pashmina","craft":"Kani","price":32000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-003.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-003.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Walnut","Saffron","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-reversible-sand-sand","name":"Reversible Pashmina Shawl (Sand), Sand","shortName":"Reversible Pashmina Shawl (Sand)","category":"pashmina","craft":"Handloom","price":26500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-013.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-013.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This sand example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Sand","Rose Ash","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-reversible-sand-rose-ash","name":"Reversible Pashmina Shawl (Sand), Rose Ash","shortName":"Reversible Pashmina Shawl (Sand)","category":"pashmina","craft":"Handloom","price":26500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-023.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-023.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This rose ash example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Rose Ash","Sand","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-chinar-midnight","name":"Sozni Pashmina Shawl (Midnight Chinar), Midnight","shortName":"Sozni Pashmina Shawl (Midnight Chinar)","category":"pashmina","craft":"Sozni","price":52000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-033.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-033.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This midnight example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Midnight","Ivory","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-chinar-ivory","name":"Sozni Pashmina Shawl (Midnight Chinar), Ivory","shortName":"Sozni Pashmina Shawl (Midnight Chinar)","category":"pashmina","craft":"Sozni","price":52000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-004.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-004.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Midnight","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-scarf-undyed-undyed","name":"Handwoven Pashmina Scarf (Undyed), Undyed","shortName":"Handwoven Pashmina Scarf (Undyed)","category":"pashmina","craft":"Handloom","price":9800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-014.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-014.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This undyed example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Undyed","Madder","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-scarf-undyed-madder","name":"Handwoven Pashmina Scarf (Undyed), Madder","shortName":"Handwoven Pashmina Scarf (Undyed)","category":"pashmina","craft":"Handloom","price":9800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-024.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-024.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This madder example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Madder","Undyed","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-emerald-emerald","name":"Kani Pashmina Wrap (Emerald Boteh), Emerald","shortName":"Kani Pashmina Wrap (Emerald Boteh)","category":"pashmina","craft":"Kani","price":62000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-034.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-034.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This emerald example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Emerald","Cobalt","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-emerald-cobalt","name":"Kani Pashmina Wrap (Emerald Boteh), Cobalt","shortName":"Kani Pashmina Wrap (Emerald Boteh)","category":"pashmina","craft":"Kani","price":62000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-005.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-005.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This cobalt example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Cobalt","Emerald","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-gulab-gulab","name":"Sozni Pashmina Wrap (Gulab Garden), Gulab","shortName":"Sozni Pashmina Wrap (Gulab Garden)","category":"pashmina","craft":"Sozni","price":48000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-015.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-015.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This gulab example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Gulab","Neel","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-gulab-neel","name":"Sozni Pashmina Wrap (Gulab Garden), Neel","shortName":"Sozni Pashmina Wrap (Gulab Garden)","category":"pashmina","craft":"Sozni","price":48000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-025.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-025.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This neel example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Neel","Gulab","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-moonlight-ivory","name":"Pashmina Shawl (Moonlight), Ivory","shortName":"Pashmina Shawl (Moonlight)","category":"pashmina","craft":"Sozni","price":24000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-035.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-035.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Silver Grey","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-moonlight-silver-grey","name":"Pashmina Shawl (Moonlight), Silver Grey","shortName":"Pashmina Shawl (Moonlight)","category":"pashmina","craft":"Sozni","price":24000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-006.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-006.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This silver grey example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Silver Grey","Ivory","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-chinar-border-cedar","name":"Pashmina Shawl (Chinar Border), Cedar","shortName":"Pashmina Shawl (Chinar Border)","category":"pashmina","craft":"Sozni","price":27500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-016.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-016.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This cedar example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Cedar","Crimson","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-chinar-border-crimson","name":"Pashmina Shawl (Chinar Border), Crimson","shortName":"Pashmina Shawl (Chinar Border)","category":"pashmina","craft":"Sozni","price":27500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-026.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-026.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Crimson","Cedar","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-needlepoint-black","name":"Pashmina Stole (Needlepoint), Black","shortName":"Pashmina Stole (Needlepoint)","category":"pashmina","craft":"Sozni","price":16500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-036.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-036.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Black","Lapis","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-needlepoint-lapis","name":"Pashmina Stole (Needlepoint), Lapis","shortName":"Pashmina Stole (Needlepoint)","category":"pashmina","craft":"Sozni","price":16500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-007.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-007.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This lapis example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Lapis","Black","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-loom-study-natural","name":"Pashmina Wrap (Loom Study), Natural","shortName":"Pashmina Wrap (Loom Study)","category":"pashmina","craft":"Handloom","price":21000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-017.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-017.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Natural","Ochre"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-loom-study-ochre","name":"Pashmina Wrap (Loom Study), Ochre","shortName":"Pashmina Wrap (Loom Study)","category":"pashmina","craft":"Handloom","price":21000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-027.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-027.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This ochre example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ochre","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-cypress-indigo","name":"Kani Pashmina Shawl (Cypress), Indigo","shortName":"Kani Pashmina Shawl (Cypress)","category":"pashmina","craft":"Kani","price":58000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-037.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-037.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This indigo example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Indigo","Gold","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-cypress-gold","name":"Kani Pashmina Shawl (Cypress), Gold","shortName":"Kani Pashmina Shawl (Cypress)","category":"pashmina","craft":"Kani","price":58000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-008.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-008.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Gold","Indigo","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-border-ivory","name":"Sozni Pashmina Stole (Border), Ivory","shortName":"Sozni Pashmina Stole (Border)","category":"pashmina","craft":"Sozni","price":19500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-018.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-018.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Rose","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-border-rose","name":"Sozni Pashmina Stole (Border), Rose","shortName":"Sozni Pashmina Stole (Border)","category":"pashmina","craft":"Sozni","price":19500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-028.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-028.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This rose example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Rose","Ivory","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-fringe-bone","name":"Handwoven Pashmina Shawl (Fringe), Bone","shortName":"Handwoven Pashmina Shawl (Fringe)","category":"pashmina","craft":"Handloom","price":23500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-038.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-038.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This bone example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Bone","Walnut","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-fringe-walnut","name":"Handwoven Pashmina Shawl (Fringe), Walnut","shortName":"Handwoven Pashmina Shawl (Fringe)","category":"pashmina","craft":"Handloom","price":23500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-009.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-009.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Walnut","Bone","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-winter-garden-black","name":"Pashmina Shawl (Winter Garden), Black","shortName":"Pashmina Shawl (Winter Garden)","category":"pashmina","craft":"Sozni","price":42000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-019.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-019.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Black","Ivory","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-winter-garden-ivory","name":"Pashmina Shawl (Winter Garden), Ivory","shortName":"Pashmina Shawl (Winter Garden)","category":"pashmina","craft":"Sozni","price":42000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-029.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-029.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Black","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"rug-millefleur-indigo","name":"Hand-Knotted Silk Carpet (Millefleur), Indigo","shortName":"Hand-Knotted Silk Carpet (Millefleur)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-061.webp","alt":"Durbar carpet medallion detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This indigo example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Crimson","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-millefleur-crimson","name":"Hand-Knotted Silk Carpet (Millefleur), Crimson","shortName":"Hand-Knotted Silk Carpet (Millefleur)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-061.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-061.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Indigo","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-durbar-medallion-indigo","name":"Kashmir Durbar Carpet (Medallion), Indigo","shortName":"Kashmir Durbar Carpet (Medallion)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-071.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-071.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This indigo example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Gold","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-durbar-medallion-gold","name":"Kashmir Durbar Carpet (Medallion), Gold","shortName":"Kashmir Durbar Carpet (Medallion)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-052.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-052.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Gold","Indigo","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-field-crimson","name":"Woolen Carpet (Crimson Field), Crimson","shortName":"Woolen Carpet (Crimson Field)","category":"carpets","craft":"Wool","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-062.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-062.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Walnut","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-field-walnut","name":"Woolen Carpet (Crimson Field), Walnut","shortName":"Woolen Carpet (Crimson Field)","category":"carpets","craft":"Wool","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-072.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-072.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Walnut","Crimson","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-prayer-mihrab-lapis","name":"Silk Prayer Rug (Mihrab), Lapis","shortName":"Silk Prayer Rug (Mihrab)","category":"carpets","craft":"Silk","price":48000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-053.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-053.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This lapis example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Lapis","Ivory","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-prayer-mihrab-ivory","name":"Silk Prayer Rug (Mihrab), Ivory","shortName":"Silk Prayer Rug (Mihrab)","category":"carpets","craft":"Silk","price":48000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-063.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-063.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Ivory","Lapis","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-runner-chinar-sand","name":"Wool Runner (Chinar), Sand","shortName":"Wool Runner (Chinar)","category":"carpets","craft":"Wool","price":32000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-073.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-073.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This sand example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Sand","Crimson","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-runner-chinar-crimson","name":"Wool Runner (Chinar), Crimson","shortName":"Wool Runner (Chinar)","category":"carpets","craft":"Wool","price":32000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-054.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-054.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Sand","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-gulab-rose","name":"Silk Carpet (Gulab Garden), Rose","shortName":"Silk Carpet (Gulab Garden)","category":"carpets","craft":"Silk","price":95000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-064.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-064.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This rose example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Rose","Ivory","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-gulab-ivory","name":"Silk Carpet (Gulab Garden), Ivory","shortName":"Silk Carpet (Gulab Garden)","category":"carpets","craft":"Silk","price":95000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-074.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-074.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Ivory","Rose","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-paisley-indigo","name":"Wool Carpet (Paisley), Indigo","shortName":"Wool Carpet (Paisley)","category":"carpets","craft":"Wool","price":55000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-055.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-055.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This indigo example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Ochre","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-paisley-ochre","name":"Wool Carpet (Paisley), Ochre","shortName":"Wool Carpet (Paisley)","category":"carpets","craft":"Wool","price":55000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-065.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-065.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This ochre example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Ochre","Indigo","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-night-black","name":"Silk Carpet (Night Garden), Black","shortName":"Silk Carpet (Night Garden)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-075.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-075.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Black","Gold","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-night-gold","name":"Silk Carpet (Night Garden), Gold","shortName":"Silk Carpet (Night Garden)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-056.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-056.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Gold","Black","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-chinar-walnut","name":"Wool Carpet (Chinar Field), Walnut","shortName":"Wool Carpet (Chinar Field)","category":"carpets","craft":"Wool","price":42000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-066.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-066.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Walnut","Bone","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-chinar-bone","name":"Wool Carpet (Chinar Field), Bone","shortName":"Wool Carpet (Chinar Field)","category":"carpets","craft":"Wool","price":42000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-076.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-076.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This bone example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Bone","Walnut","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-lattice-lapis","name":"Silk Carpet (Lattice), Lapis","shortName":"Silk Carpet (Lattice)","category":"carpets","craft":"Silk","price":72000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-057.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-057.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This lapis example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Lapis","Sand","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-lattice-sand","name":"Silk Carpet (Lattice), Sand","shortName":"Silk Carpet (Lattice)","category":"carpets","craft":"Silk","price":72000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-067.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-067.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This sand example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Sand","Lapis","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-border-crimson","name":"Wool Carpet (Border Garden), Crimson","shortName":"Wool Carpet (Border Garden)","category":"carpets","craft":"Wool","price":38000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-077.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-077.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Indigo","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-border-indigo","name":"Wool Carpet (Border Garden), Indigo","shortName":"Wool Carpet (Border Garden)","category":"carpets","craft":"Wool","price":38000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-058.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-058.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This indigo example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Crimson","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-cypress-emerald","name":"Silk Carpet (Cypress), Emerald","shortName":"Silk Carpet (Cypress)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-068.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-068.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This emerald example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Emerald","Gold","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-cypress-gold","name":"Silk Carpet (Cypress), Gold","shortName":"Silk Carpet (Cypress)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-078.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-078.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Gold","Emerald","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-almond-ivory","name":"Wool Carpet (Almond), Ivory","shortName":"Wool Carpet (Almond)","category":"carpets","craft":"Wool","price":36000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-059.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-059.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Ivory","Rose","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-almond-rose","name":"Wool Carpet (Almond), Rose","shortName":"Wool Carpet (Almond)","category":"carpets","craft":"Wool","price":36000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-069.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-069.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This rose example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Rose","Ivory","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-boteh-cobalt","name":"Silk Carpet (Boteh), Cobalt","shortName":"Silk Carpet (Boteh)","category":"carpets","craft":"Silk","price":88000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-079.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-079.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This cobalt example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Cobalt","Crimson","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-boteh-crimson","name":"Silk Carpet (Boteh), Crimson","shortName":"Silk Carpet (Boteh)","category":"carpets","craft":"Silk","price":88000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-060.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-060.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Cobalt","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-loom-natural","name":"Wool Carpet (Loom Study), Natural","shortName":"Wool Carpet (Loom Study)","category":"carpets","craft":"Wool","price":45000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-070.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-070.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Natural","Walnut"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-loom-walnut","name":"Wool Carpet (Loom Study), Walnut","shortName":"Wool Carpet (Loom Study)","category":"carpets","craft":"Wool","price":45000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-080.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-080.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Walnut","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"obj-keepsake-garden-crimson","name":"Papier-MÃÂ¢chÃÂ© Keepsake Box (Garden), Crimson","shortName":"Papier-MÃÂ¢chÃÂ© Keepsake Box (Garden)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":3800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-081.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-081.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Crimson","Gold","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-dome-lattice-gold","name":"Papier-MÃÂ¢chÃÂ© Dome Box (Lattice), Gold","shortName":"Papier-MÃÂ¢chÃÂ© Dome Box (Lattice)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":4200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-042.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-042.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Gold","Ivory","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-dome-lattice-ivory","name":"Papier-MÃÂ¢chÃÂ© Dome Box (Lattice), Ivory","shortName":"Papier-MÃÂ¢chÃÂ© Dome Box (Lattice)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":4200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-082.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-082.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Ivory","Gold","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-walnut-panel-natural","name":"Walnut Wood Carving (Chinar Panel), Natural","shortName":"Walnut Wood Carving (Chinar Panel)","category":"objects","craft":"Walnut","price":5600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-092.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-092.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Natural","Walnut"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-walnut-panel-walnut","name":"Walnut Wood Carving (Chinar Panel), Walnut","shortName":"Walnut Wood Carving (Chinar Panel)","category":"objects","craft":"Walnut","price":5600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/motif.webp","alt":"A study of a turquoise paisley motif from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/motif.webp","alt":"A study of a turquoise paisley motif from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Walnut","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-jewel-gulab-rose","name":"Papier-MÃÂ¢chÃÂ© Jewel Box (Gulab), Rose","shortName":"Papier-MÃÂ¢chÃÂ© Jewel Box (Gulab)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":3200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-043.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-043.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This rose example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Rose","Ivory","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-jewel-gulab-ivory","name":"Papier-MÃÂ¢chÃÂ© Jewel Box (Gulab), Ivory","shortName":"Papier-MÃÂ¢chÃÂ© Jewel Box (Gulab)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":3200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-083.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-083.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Ivory","Rose","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-tray-lattice-lapis","name":"Papier-MÃÂ¢chÃÂ© Desk Tray (Lattice), Lapis","shortName":"Papier-MÃÂ¢chÃÂ© Desk Tray (Lattice)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-093.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-093.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This lapis example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Lapis","Gold","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-tray-lattice-gold","name":"Papier-MÃÂ¢chÃÂ© Desk Tray (Lattice), Gold","shortName":"Papier-MÃÂ¢chÃÂ© Desk Tray (Lattice)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-044.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-044.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Gold","Lapis","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-bookmark-cypress-natural","name":"Walnut Bookmark (Cypress), Natural","shortName":"Walnut Bookmark (Cypress)","category":"objects","craft":"Walnut","price":1200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-084.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-084.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Natural","Walnut"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-bookmark-cypress-walnut","name":"Walnut Bookmark (Cypress), Walnut","shortName":"Walnut Bookmark (Cypress)","category":"objects","craft":"Walnut","price":1200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-094.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-094.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Walnut","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-pen-chinar-crimson","name":"Papier-MÃÂ¢chÃÂ© Pen Box (Chinar), Crimson","shortName":"Papier-MÃÂ¢chÃÂ© Pen Box (Chinar)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-045.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-045.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Crimson","Black","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-pen-chinar-black","name":"Papier-MÃÂ¢chÃÂ© Pen Box (Chinar), Black","shortName":"Papier-MÃÂ¢chÃÂ© Pen Box (Chinar)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-085.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-085.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Black","Crimson","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-frame-boteh-natural","name":"Walnut Photo Frame (Boteh), Natural","shortName":"Walnut Photo Frame (Boteh)","category":"objects","craft":"Walnut","price":3400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-095.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-095.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Natural","Walnut"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-frame-boteh-walnut","name":"Walnut Photo Frame (Boteh), Walnut","shortName":"Walnut Photo Frame (Boteh)","category":"objects","craft":"Walnut","price":3400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-046.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-046.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Walnut","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-trinket-night-black","name":"Papier-MÃÂ¢chÃÂ© Trinket Box (Night Garden), Black","shortName":"Papier-MÃÂ¢chÃÂ© Trinket Box (Night Garden)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-086.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-086.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Black","Gold","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-trinket-night-gold","name":"Papier-MÃÂ¢chÃÂ© Trinket Box (Night Garden), Gold","shortName":"Papier-MÃÂ¢chÃÂ© Trinket Box (Night Garden)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-096.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-096.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Gold","Black","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-board-paisley-natural","name":"Walnut Serving Board (Paisley), Natural","shortName":"Walnut Serving Board (Paisley)","category":"objects","craft":"Walnut","price":4800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-047.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-047.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Natural","Walnut"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-board-paisley-walnut","name":"Walnut Serving Board (Paisley), Walnut","shortName":"Walnut Serving Board (Paisley)","category":"objects","craft":"Walnut","price":4800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-087.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-087.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Walnut","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"pash-embroidered-black-gold","name":"Pure Pashmina Embroidered Shawl, Black & Gold","shortName":"Embroidered Pashmina Shawl","category":"pashmina","craft":"Embroidery","price":2350,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pash-embroidered-black-1.jpeg","alt":"A black pure pashmina shawl with dense gold and silver floral embroidery, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pash-embroidered-black-1.jpeg","alt":"A black pure pashmina shawl with dense gold and silver floral embroidery, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pash-embroidered-black-2.jpeg","alt":"Side view of the black pashmina shawl with gold and silver embroidery on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pash-embroidered-black-3.jpeg","alt":"Close-up of the gold and silver floral embroidery on the black pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/pash-embroidered-black-4.jpeg","alt":"The embroidered black pashmina shawl displayed at the Kashmir Emporium counter."}],"meta":"Kashmir, hand embroidered","badge":"Embroidered","description":"Pure pashmina, hand embroidered all over in gold and silver thread. A dense floral jaal covers the black ground and catches the light as the cloth moves.","details":[["Origin","Kashmir Valley"],["Material","Pure pashmina embroidery"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pashmina-jali-red","name":"Pashmina Jali Work Shawl","shortName":"Pashmina Jali Work","category":"pashmina","craft":"Embroidery","price":34500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-red-1.jpeg","alt":"A red pashmina shawl with white jali work embroidery and a black geometric border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-red-1.jpeg","alt":"A red pashmina shawl with white jali work embroidery and a black geometric border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-red-2.jpeg","alt":"Side view of the red jali work pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-red-3.jpeg","alt":"Close-up of the white floral jali work embroidery on the red pashmina."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-red-4.jpeg","alt":"Close-up of the black geometric border with white jali work on the red pashmina."}],"meta":"Kashmir, jali work embroidery","badge":"Jali Work","description":"A shawl in 100% pashmina worked in jali embroidery Ã¢ÂÂ a red ground covered in fine white flowering vines, edged with a black geometric border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","100% pashmina jali work"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Red"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pashmina-jali-green","name":"Pashmina Jali Work Shawl, Green","shortName":"Pashmina Jali Green","category":"pashmina","craft":"Embroidery","price":3660,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-green-1.jpeg","alt":"A pistachio green pashmina shawl with fine jali work embroidery, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-green-1.jpeg","alt":"A pistachio green pashmina shawl with fine jali work embroidery, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-green-2.jpeg","alt":"Side view of the green jali work pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-green-3.jpeg","alt":"Close-up of the jali work embroidery in pink and orange threads on the green pashmina."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-green-4.jpeg","alt":"Close-up of the embroidered border on the green pashmina jali work shawl."}],"meta":"Kashmir, jali work embroidery","badge":"Jali Work","description":"A shawl in pashmina jali work Ã¢ÂÂ a pistachio green ground scattered with fine flowering vines in pink, orange and grey thread, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina jali work"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Green"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ikkat-fine-kashmir","name":"Ikkat Fine Kashmir Shawl","shortName":"Ikkat Fine Kashmir","category":"pashmina","craft":"Handloom","price":3660,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-fine-kashmir-1.jpeg","alt":"An ikkat fine Kashmir shawl with multicoloured blurred stripes, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-fine-kashmir-1.jpeg","alt":"An ikkat fine Kashmir shawl with multicoloured blurred stripes, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-fine-kashmir-2.jpeg","alt":"Side view of the ikkat shawl hanging long on a mannequin, showing the striped weave."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-fine-kashmir-3.jpeg","alt":"Close-up of the ikkat weave edge where the stripes meet the cream ground."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-fine-kashmir-4.jpeg","alt":"Close-up of the blurred ikkat stripes in red, green, black and pink."}],"meta":"Kashmir, ikkat handloom weave","badge":"Ikkat","description":"A fine Kashmir shawl woven in ikkat Ã¢ÂÂ soft blurred stripes of red, green, blue, black and pink across an ivory ground, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Multicolour"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ikkat-blue-stripe","name":"Ikkat Fine Kashmir Shawl, Blue Stripe","shortName":"Ikkat Blue Stripe","category":"pashmina","craft":"Handloom","price":3660,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-blue-stripe-1.jpeg","alt":"An ikkat fine Kashmir shawl with blue, orange and green stripes, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-blue-stripe-1.jpeg","alt":"An ikkat fine Kashmir shawl with blue, orange and green stripes, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-blue-stripe-2.jpeg","alt":"Side view of the blue striped ikkat shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-blue-stripe-3.jpeg","alt":"Close-up of the ikkat weave edge where the stripes meet the cream ground."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-blue-stripe-4.jpeg","alt":"Close-up of the blue, orange, green and cream stripes of the ikkat weave."}],"meta":"Kashmir, ikkat handloom weave","badge":"Ikkat","description":"A fine Kashmir shawl woven in ikkat Ã¢ÂÂ crisp stripes of blue, orange, green and cream running the length of an ivory ground, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Blue Stripe"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-check-kashmir","name":"Check Kashmir Shawl","shortName":"Check Kashmir","category":"pashmina","craft":"Handloom","price":3660,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-1.jpeg","alt":"A red and ivory check Kashmir shawl draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-1.jpeg","alt":"A red and ivory check Kashmir shawl draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-2.jpeg","alt":"Side view of the red check Kashmir shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-3.jpeg","alt":"Close-up of the fine diamond weave inside the red and ivory checks."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-4.jpeg","alt":"Close-up of the red and ivory check pattern of the Kashmir shawl."}],"meta":"Kashmir, handloom weave","badge":"Check","description":"A Kashmir shawl woven in a bold red and ivory check Ã¢ÂÂ each square carrying a fine diamond weave, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Red Check"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-check-kashmir-blue","name":"Check Kashmir Shawl, Blue","shortName":"Check Kashmir Blue","category":"pashmina","craft":"Handloom","price":3660,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-blue-1.jpeg","alt":"A blue, black and silver check Kashmir shawl draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-blue-1.jpeg","alt":"A blue, black and silver check Kashmir shawl draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-blue-2.jpeg","alt":"Side view of the blue check Kashmir shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-blue-3.jpeg","alt":"Close-up of the twill weave in the blue and silver checks."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-blue-4.jpeg","alt":"Close-up of the blue, black and silver check pattern of the Kashmir shawl."}],"meta":"Kashmir, handloom weave","badge":"Check","description":"A Kashmir shawl woven in a deep blue, black and silver check Ã¢ÂÂ bold windowpane bands over a twill ground, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Blue Check"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-zari-kashmir","name":"Zari Kashmir Shawl","shortName":"Zari Kashmir","category":"pashmina","craft":"Handloom","price":4850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/zari-kashmir-1.jpeg","alt":"An ivory Kashmir shawl with a gold zari border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/zari-kashmir-1.jpeg","alt":"An ivory Kashmir shawl with a gold zari border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/zari-kashmir-2.jpeg","alt":"Side view of the ivory zari border shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/zari-kashmir-3.jpeg","alt":"Close-up of the fine ivory weave meeting the glittering gold zari border."}],"meta":"Kashmir, zari handloom weave","badge":"Zari","description":"An ivory Kashmir shawl finished with a glittering gold zari border Ã¢ÂÂ a fine self-patterned weave across the ground, hand-cut fringe at the ends.","details":[["Origin","Kashmir Valley"],["Material","Pashmina zari"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Gold"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-stole-peach","name":"Jamawar Stole, Peach Stripe","shortName":"Jamawar Peach Stripe","category":"pashmina","craft":"Jamawar","price":3600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-1.jpeg","alt":"A beige and peach striped jamawar stole with a yellow panel, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-1.jpeg","alt":"A beige and peach striped jamawar stole with a yellow panel, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-2.jpeg","alt":"Side view of the peach striped jamawar stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-3.jpeg","alt":"Close-up of the peach, yellow and grey stripes in the jamawar weave."}],"meta":"Kashmir, jamawar handloom weave","badge":"Jamawar","description":"A jamawar stole in soft beige woven with peach and grey stripes and a bright yellow panel, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina jamawar"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Peach Stripe"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"scarf-mens-neck","name":"Men's Neck Scarf","shortName":"Men's Neck Scarf","category":"neckscarf","craft":"Wool","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-1.jpeg","alt":"An ivory men's neck scarf with a gold chevron weave and long fringe, looped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-1.jpeg","alt":"An ivory men's neck scarf with a gold chevron weave and long fringe, looped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-2.jpeg","alt":"A grey men's neck scarf with a black geometric leaf pattern and long fringe."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-3.jpeg","alt":"A blue to cream ombre men's neck scarf with chevron weave and fringe."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-4.jpeg","alt":"A blue ombre men's neck scarf with a cream panel and short fringe."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-5.jpeg","alt":"A grey men's neck scarf with an ivory ikat arrow pattern and fringe."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-6.jpeg","alt":"A cream and brown check men's neck scarf with a diamond border weave."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-7.jpeg","alt":"An ivory men's neck scarf with a black geometric diamond border."}],"meta":"Kashmir, pure wool","badge":"Men's Scarf","description":"A men's neck scarf in soft wool, woven in Kashmir Ã¢ÂÂ seven looks on the counter, from ivory and gold chevron to blue ombre and brown check, each finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure wool"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Gold","Grey Black","Blue Ombre","Blue Cream","Grey Ikat","Brown Check","Ivory Black"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-mens-shawl","name":"Men's Shawl, Different Colours","shortName":"Men's Shawl","category":"pashmina","craft":"Embroidery","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/mens-shawl-1.jpeg","alt":"An ivory men's shawl with a gold and brown embroidered border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/mens-shawl-1.jpeg","alt":"An ivory men's shawl with a gold and brown embroidered border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-shawl-2.jpeg","alt":"An ivory men's shawl with a dark brown embroidered border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-shawl-3.jpeg","alt":"A beige men's shawl with a red and copper embroidered border, draped on a mannequin."}],"meta":"Kashmir, hand embroidery","badge":"Men's Shawl","description":"A men's shawl in fine pashmina, edged with a hand-embroidered border Ã¢ÂÂ ivory with gold, ivory with dark brown, and beige with red on the counter.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Gold","Ivory Brown","Beige Red"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-fine-kashmiri-wool","name":"Fine Kashmiri Wool Shawl","shortName":"Fine Kashmiri Wool","category":"pashmina","craft":"Handloom","price":3250,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-1.jpeg","alt":"A fine Kashmiri wool shawl with a pastel hexagon lattice pattern, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-1.jpeg","alt":"A fine Kashmiri wool shawl with a pastel hexagon lattice pattern, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-2.jpeg","alt":"Side view of the fine Kashmiri wool shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-3.jpeg","alt":"Close-up of the woven hexagon motifs in red, yellow and teal on the wool shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-4.jpeg","alt":"Close-up of the pastel hexagon lattice weave across the fine wool shawl."}],"meta":"Kashmir, handloom weave","badge":"Fine Wool","description":"A fine Kashmiri wool shawl woven with an all-over hexagon lattice Ã¢ÂÂ each cell filled with small floral motifs in pastel pink, blue, yellow and teal, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Fine wool"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Multicolour"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-stole-red","name":"Jamawar Stole, Red Paisley","shortName":"Jamawar Stole","category":"pashmina","craft":"Jamawar","price":1800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-red-1.jpeg","alt":"A red Jamawar stole with dense paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-red-1.jpeg","alt":"A red Jamawar stole with dense paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-red-2.jpeg","alt":"Side view of the red Jamawar stole with paisley borders on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-red-3.jpeg","alt":"Close-up of the red Jamawar weave showing fine paisley and floral detail."}],"meta":"Kashmir, Jamawar weave","badge":"Jamawar","description":"A Jamawar stole woven with an all-over paisley field. The red ground carries fine buti and a layered border, built into the cloth on the loom.","details":[["Origin","Kashmir Valley"],["Style","Jamawar stole"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Red Paisley"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-semi-ivory-paisley","name":"Semi Pashmina Shawl, Ivory Paisley","shortName":"Semi Pashmina Shawl","category":"pashmina","craft":"Handloom","price":3850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/semi-pashmina-ivory-3.jpeg","alt":"An ivory semi pashmina shawl with all-over multicolour paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/semi-pashmina-ivory-3.jpeg","alt":"An ivory semi pashmina shawl with all-over multicolour paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/semi-pashmina-ivory-4.jpeg","alt":"Reverse view of the ivory semi pashmina shawl draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/semi-pashmina-ivory-2.jpeg","alt":"Close-up of paisley and floral motifs on the ivory semi pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/semi-pashmina-ivory-1.jpeg","alt":"Close-up of the ivory semi pashmina shawl showing fine paisley weave in teal, ochre and pink."}],"meta":"Kashmir, handloom weave","badge":"Semi Pashmina","description":"A semi pashmina shawl woven with an all-over paisley field in soft ivory. Fine teal, ochre and pink threads carry the buti across the cloth, light enough for Chennai days.","details":[["Origin","Kashmir Valley"],["Material","Semi pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-ivory-paisley","name":"Kani Pashmina Shawl, Ivory Paisley","shortName":"Kani Pashmina Shawl","category":"pashmina","craft":"Kani","price":6850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kani-ivory-paisley-1.jpeg","alt":"An ivory Kani pashmina shawl with all-over multicolour paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kani-ivory-paisley-1.jpeg","alt":"An ivory Kani pashmina shawl with all-over multicolour paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-ivory-paisley-2.jpeg","alt":"Close-up of paisley and floral motifs on the ivory Kani pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-ivory-paisley-3.jpeg","alt":"Folded stack of the ivory Kani pashmina shawl showing fine weave detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-ivory-paisley-4.jpeg","alt":"Draped folds of the ivory Kani pashmina shawl showing the multicolour Kani weave."}],"meta":"Kashmir, Kani weave","badge":"Kani","description":"A Kani pashmina shawl woven with an all-over paisley field on a soft ivory ground. Teal, ochre, rose and violet threads carry the buti across the cloth, each colour laid in with a small wooden kani on the loom.","details":[["Origin","Kashmir Valley"],["Material","Kani pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-navy-floral","name":"Kani Pashmina Shawl, Navy Floral","shortName":"Kani Pashmina Shawl","category":"pashmina","craft":"Kani","price":5850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kani-navy-floral-1.jpeg","alt":"A navy Kani pashmina shawl with all-over multicolour floral weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kani-navy-floral-1.jpeg","alt":"A navy Kani pashmina shawl with all-over multicolour floral weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-navy-floral-2.jpeg","alt":"Side view of the navy Kani pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-navy-floral-3.jpeg","alt":"Close-up of the multicolour floral Kani weave on the navy pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-navy-floral-4.jpeg","alt":"Close-up of the red and blue woven border on the navy Kani pashmina shawl."}],"meta":"Kashmir, Kani weave","badge":"Kani","description":"A Kani pashmina shawl woven with an all-over floral field on a deep navy ground. Rose, ochre, teal and green threads build the bloom by bloom across the cloth, each colour laid in with a small wooden kani on the loom.","details":[["Origin","Kashmir Valley"],["Material","Kani pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Navy Floral"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kalamkari-ivory","name":"Kalamkari Pashmina Shawl, Ivory Floral","shortName":"Kalamkari Pashmina Shawl","category":"pashmina","craft":"Kalamkari","price":5350,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kalamkari-ivory-1.jpeg","alt":"An ivory Kalamkari pashmina shawl with hand-painted multicolour floral design, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kalamkari-ivory-1.jpeg","alt":"An ivory Kalamkari pashmina shawl with hand-painted multicolour floral design, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kalamkari-ivory-2.jpeg","alt":"Side view of the ivory Kalamkari pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kalamkari-ivory-3.jpeg","alt":"Close-up of the painted floral border on the ivory Kalamkari pashmina shawl."}],"meta":"Kashmir, Kalamkari paint","badge":"Kalamkari","description":"A special pashmina shawl finished in Kalamkari style, with a hand-painted floral field flowing across the ivory ground. Pink, teal and ochre blooms are outlined fine and closed with a deep purple border.","details":[["Origin","Kashmir Valley"],["Material","Kalamkari pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Floral"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kashmiri-wool-orange","name":"Pure Kashmiri Wool Shawl, Orange","shortName":"Kashmiri Wool Shawl","category":"pashmina","craft":"Handloom","price":5350,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-1.jpeg","alt":"A plain bright orange Pure Kashmiri wool shawl, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-1.jpeg","alt":"A plain bright orange Pure Kashmiri wool shawl, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-4.jpeg","alt":"The orange Kashmiri wool shawl knotted at the neck of a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-3.jpeg","alt":"Close-up of the fine plain weave on the orange Kashmiri wool shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-2.jpeg","alt":"Side view of the orange Kashmiri wool shawl hanging long on a mannequin."}],"meta":"Kashmir, pure wool","badge":"Pure Wool","description":"A plain shawl woven from pure Kashmiri wool in a deep bright orange. Soft, warm and light, with a fine even weave and a hand-finished fringe, made for Chennai evenings and hill mornings alike.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri wool"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Orange"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"scarf-neck-different-colours","name":"Neck Scarf, Different Colours","shortName":"Neck Scarf","category":"neckscarf","craft":"Wool","price":2400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/neck-scarf-pink-1.jpeg","alt":"A bright pink wool neck scarf knotted at the neck of a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/neck-scarf-pink-1.jpeg","alt":"A bright pink wool neck scarf knotted at the neck of a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/neck-scarf-gray-1.jpeg","alt":"A light gray wool neck scarf looped at the neck of a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-4.jpeg","alt":"A bright orange wool neck scarf knotted at the neck of a mannequin."}],"meta":"Kashmir, pure wool","badge":"Neck Scarf","description":"A soft wool neck scarf in different colours, light enough to knot at the neck and warm enough for an air-conditioned office. Pink, gray and orange on the counter, with more colours coming.","details":[["Origin","Kashmir Valley"],["Material","Pure wool"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Pink","Gray","Orange"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-silk-copper","name":"Silk Jamawar Shawl, Copper","shortName":"Silk Jamawar Shawl","category":"pashmina","craft":"Jamawar","price":2400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-silk-copper-1.jpeg","alt":"A copper silk Jamawar shawl with all-over paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-silk-copper-1.jpeg","alt":"A copper silk Jamawar shawl with all-over paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-silk-copper-2.jpeg","alt":"Side view of the copper silk Jamawar shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-silk-copper-3.jpeg","alt":"Close-up of the copper, teal and rose Jamawar weave."}],"meta":"Kashmir, silk Jamawar","badge":"Silk Jamawar","description":"A silk Jamawar shawl woven with an all-over paisley field in copper, teal and rose. The silk gives the cloth its sheen, catching the light across the buti and the layered border.","details":[["Origin","Kashmir Valley"],["Material","Silk jamawar"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Copper"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kashmiri-designed","name":"Pure Kashmiri Designed Shawl","shortName":"Pure Kashmiri Shawl","category":"pashmina","craft":"Handloom","price":2400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-designed-1.jpeg","alt":"A pure Kashmiri shawl with a fine stripe design, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-designed-1.jpeg","alt":"A pure Kashmiri shawl with a fine stripe design, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-designed-2.jpeg","alt":"Side view of the pure Kashmiri designed shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-designed-3.jpeg","alt":"The striped end of the Kashmiri shawl worn knotted at the neck."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-designed-4.jpeg","alt":"Close-up of the fine stripe weave on the pure Kashmiri shawl."}],"meta":"Kashmir, handloom weave","badge":"Designed","description":"A pure Kashmiri shawl with a design woven into the cloth Ã¢ÂÂ an ivory ground carrying fine gray stripes that gather into a dark border at the end, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri designed"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Stripe"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kashmiri-gents-stole","name":"Pure Kashmiri Gents Stole","shortName":"Gents Stole","category":"pashmina","craft":"Handloom","price":2500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-gents-stole-1.jpeg","alt":"A pure Kashmiri gents stole in ivory and bronze with a brown border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-gents-stole-1.jpeg","alt":"A pure Kashmiri gents stole in ivory and bronze with a brown border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-gents-stole-2.jpeg","alt":"Side view of the pure Kashmiri gents stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-gents-stole-3.jpeg","alt":"Close-up of the ivory and bronze weave with the brown border on the gents stole."}],"meta":"Kashmir, handloom weave","badge":"Gents Stole","description":"A pure Kashmiri gents stole woven on the handloom Ã¢ÂÂ an ivory ground carrying fine bronze stripes that gather into a warm brown border at the ends, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri gents stole"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Bronze"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-self-designed-kashmiri","name":"Self Designed Kashmiri Shawl","shortName":"Self Designed Shawl","category":"pashmina","craft":"Handloom","price":2400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/self-designed-kashmiri-1.jpeg","alt":"A self designed Kashmiri shawl in rose pink with ivory blocks, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/self-designed-kashmiri-1.jpeg","alt":"A self designed Kashmiri shawl in rose pink with ivory blocks, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/self-designed-kashmiri-2.jpeg","alt":"Side view of the rose pink Kashmiri shawl hanging on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/self-designed-kashmiri-3.jpeg","alt":"Close-up of the fine rose and ivory weave on the self designed shawl."}],"meta":"Kashmir, handloom weave","badge":"Self Designed","description":"A self designed Kashmiri shawl woven on the handloom Ã¢ÂÂ a rose pink ground crossed with ivory blocks, in a fine textured weave that catches the light, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Self designed Kashmiri"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Rose Pink"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-kashmiri-design","name":"Pure Kashmiri Design Shawl","shortName":"Pure Kashmiri Design","category":"pashmina","craft":"Handloom","price":1850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-design-1.jpeg","alt":"A pure Kashmiri design shawl in taupe and ivory blocks, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-design-1.jpeg","alt":"A pure Kashmiri design shawl in taupe and ivory blocks, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-design-2.jpeg","alt":"Side view of the taupe and ivory Kashmiri shawl hanging on a wheeled mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-design-3.jpeg","alt":"Close-up of the herringbone weave where the taupe and ivory blocks meet."}],"meta":"Kashmir, handloom weave","badge":"Pure Design","description":"A pure Kashmiri design shawl woven on the handloom Ã¢ÂÂ large taupe and ivory blocks with fine stripe borders, in a herringbone weave that gives the cloth its quiet texture, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri design"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Taupe Ivory"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-stoel","name":"Jamawar Stole","shortName":"Jamawar Stole (Champagne)","category":"pashmina","craft":"Jamawar","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stoel-1.jpeg","alt":"A champagne Jamawar stole with a chevron weave and bronze border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stoel-1.jpeg","alt":"A champagne Jamawar stole with a chevron weave and bronze border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stoel-2.jpeg","alt":"Side view of the champagne Jamawar stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stoel-3.jpeg","alt":"Close-up of the chevron weave where the champagne and bronze panels meet."}],"meta":"Kashmir, jamawar weave","badge":"Jamawar","description":"A Jamawar stole woven on the handloom Ã¢ÂÂ a champagne ground carrying an all-over chevron weave, edged with a warm bronze border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Jamawar stole"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Champagne"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-kashmiri-teal","name":"Pure Kashmiri Shawl, Teal Border","shortName":"Pure Kashmiri Teal","category":"pashmina","craft":"Handloom","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-1.jpeg","alt":"A pure Kashmiri ivory shawl with a teal paisley border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-1.jpeg","alt":"A pure Kashmiri ivory shawl with a teal paisley border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-2.jpeg","alt":"Side view of the ivory Kashmiri shawl hanging long on a wheeled mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-3.jpeg","alt":"Close-up of the teal and copper paisley border woven into the ivory shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-4.jpeg","alt":"Close-up of the paisley border motifs in teal, copper and charcoal on ivory."}],"meta":"Kashmir, handloom weave","badge":"Teal Border","description":"A pure Kashmiri shawl woven on the handloom Ã¢ÂÂ a soft ivory ground carrying a wide paisley border in teal, copper and charcoal, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Teal"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-kashmiri-paisley","name":"Embroidery Shawl","shortName":"Embroidery Shawl","category":"pashmina","craft":"Handloom","price":24500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-paisley-1.jpeg","alt":"A pure Kashmiri design ivory shawl with a teal paisley border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-paisley-1.jpeg","alt":"A pure Kashmiri design ivory shawl with a teal paisley border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-paisley-2.jpeg","alt":"Side view of the ivory Kashmiri shawl with the paisley border, on a wheeled mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-paisley-3.jpeg","alt":"Close-up of the teal and copper paisley border woven into the ivory shawl."}],"meta":"Kashmir, handloom weave","badge":"Paisley Border","description":"A pure Kashmiri design shawl woven on the handloom Ã¢ÂÂ a soft ivory ground carrying a wide paisley border in teal and copper, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Embroidery Kashmir design"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Teal"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kashmiri-check","name":"Pure Kashmiri Design Shawl, Beige Check","shortName":"Kashmiri Check Shawl","category":"pashmina","craft":"Handloom","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-check-1.jpeg","alt":"A pure Kashmiri design shawl in a beige and ivory check pattern, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-check-1.jpeg","alt":"A pure Kashmiri design shawl in a beige and ivory check pattern, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-check-2.jpeg","alt":"Side view of the beige check Kashmiri shawl hanging long on a wheeled mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-check-3.jpeg","alt":"Close-up of the herringbone weave in beige and ivory on the check shawl."}],"meta":"Kashmir, handloom weave","badge":"Beige Check","description":"A pure Kashmiri design shawl woven on the handloom Ã¢ÂÂ a beige and ivory ground worked into a soft check with a fine herringbone weave, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri design"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Beige Check"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ari-work-stole","name":"Ari Work Woollen Stole","shortName":"Ari Work Stole","category":"pashmina","craft":"Embroidery","price":3250,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-stole-1.jpeg","alt":"A crimson woollen stole with colourful Ari work floral embroidery, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-stole-1.jpeg","alt":"A crimson woollen stole with colourful Ari work floral embroidery, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-stole-2.jpeg","alt":"Side view of the crimson Ari work woollen stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-stole-3.jpeg","alt":"Close-up of the Ari work embroidery with blue and pink flowers on crimson wool."}],"meta":"Kashmir, ari embroidery","badge":"Ari Work","description":"A woollen stole worked entirely in Ari hook embroidery Ã¢ÂÂ a crimson ground covered with winding gold vines and flowers in blue, pink and lilac, edged with a fine embroidered border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Ari work woollen stole"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Crimson Floral"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ari-work-silver","name":"Ari Work Woollen Stole, Silver","shortName":"Ari Work Silver","category":"pashmina","craft":"Embroidery","price":4850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-silver-1.jpeg","alt":"A silver woollen stole with yellow and orange Ari work floral embroidery, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-silver-1.jpeg","alt":"A silver woollen stole with yellow and orange Ari work floral embroidery, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-silver-2.jpeg","alt":"Side view of the silver Ari work woollen stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-silver-3.jpeg","alt":"Close-up of the Ari work embroidery with golden flowers on silver wool."}],"meta":"Kashmir, ari embroidery","badge":"Ari Work","description":"A woollen stole worked in Ari hook embroidery Ã¢ÂÂ a silver ground scattered with golden chrysanthemums and orange vines along an embroidered border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Ari work woollen stole"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Silver Gold"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-pure-pashmina","name":"Jamawar Stole, 100% Pure Pashmina","shortName":"Jamawar Pure Pashmina","category":"pashmina","craft":"Jamawar","price":4350,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-pure-pashmina-1.jpeg","alt":"A 100% pure pashmina Jamawar stole in ivory with a colourful floral border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-pure-pashmina-1.jpeg","alt":"A 100% pure pashmina Jamawar stole in ivory with a colourful floral border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-pure-pashmina-2.jpeg","alt":"Side view of the ivory pure pashmina Jamawar stole hanging long on a wheeled mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-pure-pashmina-3.jpeg","alt":"Close-up of the colourful floral and butterfly border on the ivory pashmina stole."}],"meta":"Kashmir, jamawar weave","badge":"Jamawar","description":"A Jamawar stole in 100% pure pashmina, hand made in Kashmir Ã¢ÂÂ an ivory ground carrying a flowering border of pink roses, blue blooms and butterflies in fine thread, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","100% pure pashmina hand made"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Floral"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-pashmina-floral","name":"Pure Pashmina Shawl, Floral Border","shortName":"Pure Pashmina Floral","category":"pashmina","craft":"Handloom","price":3600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-floral-1.jpeg","alt":"A 100% pure pashmina shawl in ivory with a colourful floral border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-floral-1.jpeg","alt":"A 100% pure pashmina shawl in ivory with a colourful floral border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-floral-2.jpeg","alt":"Full-length view of the ivory pure pashmina shawl with the floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-floral-3.jpeg","alt":"Full-length hanging view of the ivory pure pashmina shawl showing the floral border."}],"meta":"Kashmir, handloom weave","badge":"Pure Pashmina","description":"A shawl in 100% pure pashmina, hand made in Kashmir Ã¢ÂÂ an ivory ground carrying a flowering border of pink roses, blue blooms and butterflies in fine thread, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","100% pure pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Floral"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pashmina-jail-work","name":"Pashmina Shawl, Jail Work","shortName":"Pashmina Jail Work","category":"pashmina","craft":"Embroidery","price":3600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jail-work-1.jpeg","alt":"A lilac pashmina shawl with a colourful jail work embroidered border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jail-work-1.jpeg","alt":"A lilac pashmina shawl with a colourful jail work embroidered border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jail-work-2.jpeg","alt":"Side view of the lilac jail work pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jail-work-3.jpeg","alt":"Close-up of the jail work border with green and orange flowers on lilac pashmina."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jail-work-4.jpeg","alt":"Close-up of the fine lilac weave and the embroidered jail work edge."}],"meta":"Kashmir, jail work embroidery","badge":"Jail Work","description":"A shawl in 100% pashmina worked in jail embroidery Ã¢ÂÂ a lilac ground edged with a lattice border of green, orange and lilac flowers, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","100% pashmina jail work"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Lilac"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-pashmina-lux","name":"Pure Pashmina Shawl","shortName":"Pure Pashmina","category":"pashmina","craft":"Handloom","price":5650,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-lux-1.jpeg","alt":"A pink pure pashmina shawl with an embroidered border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-lux-1.jpeg","alt":"A pink pure pashmina shawl with an embroidered border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-lux-2.jpeg","alt":"Side view of the pink pure pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-lux-3.jpeg","alt":"Close-up of the embroidered border on the pink pure pashmina."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-lux-4.jpeg","alt":"Close-up of the fine pink pashmina weave and the embroidered edge."}],"meta":"Kashmir, handloom weave","badge":"Pure Pashmina","description":"A shawl in 100% pure pashmina, hand made in Kashmir Ã¢ÂÂ a soft pink ground edged with a fine embroidered border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","100% pure pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Pink"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-moon-light-stole","name":"Moon Light Stole","shortName":"Moon Light Stole","category":"pashmina","craft":"Embroidery","price":34500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/moon-light-stole-1.jpeg","alt":"An ivory moon light stole with fine dark floral embroidery, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/moon-light-stole-1.jpeg","alt":"An ivory moon light stole with fine dark floral embroidery, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/moon-light-stole-2.jpeg","alt":"Side view of the ivory moon light stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/moon-light-stole-3.jpeg","alt":"Close-up of the fine dark floral embroidery on the ivory moon light stole."}],"meta":"Kashmir, hand embroidery","badge":"Moon Light","description":"An ivory pashmina stole worked in fine dark floral embroidery across the ground and along the scalloped border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-fine-kashmiri-wool-paisley","name":"Fine Kashmiri Wool Shawl, Paisley","shortName":"Fine Kashmiri Wool (Paisley)","category":"pashmina","craft":"Handloom","price":3850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-paisley-1.jpeg","alt":"A fine Kashmiri wool shawl with an all-over paisley print, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-paisley-1.jpeg","alt":"A fine Kashmiri wool shawl with an all-over paisley print, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-paisley-2.jpeg","alt":"Side view of the paisley print Kashmiri wool shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-paisley-3.jpeg","alt":"Close-up of the paisley motifs printed across the fine wool shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-paisley-4.jpeg","alt":"Close-up of the paisley print detail and woven edge of the fine wool shawl."}],"meta":"Kashmir, handloom weave","badge":"Fine Wool","description":"A fine Kashmiri wool shawl printed with an all-over paisley design in soft muted tones, woven in Kashmir and finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Fine wool"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Paisley"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-shawl","name":"Jamawar Shawl","shortName":"Jamawar Shawl","category":"pashmina","craft":"Jamawar","price":3850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-1.jpeg","alt":"A pink Jamawar shawl with an all-over paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-1.jpeg","alt":"A pink Jamawar shawl with an all-over paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-2.jpeg","alt":"Side view of the pink Jamawar shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-3.jpeg","alt":"Close-up of the pink, gold and teal paisley weave across the Jamawar shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-4.jpeg","alt":"Close-up of the layered paisley and floral border of the pink Jamawar shawl."}],"meta":"Kashmir, jamawar handloom weave","badge":"Jamawar","description":"A Jamawar shawl woven with an all-over paisley field in soft pink, gold and teal, edged with a pink border and finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Jamawar weave"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Pink Paisley"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-shawl-ivory-blue","name":"Jamawar Shawl, Ivory Blue","shortName":"Jamawar Shawl (Ivory Blue)","category":"pashmina","craft":"Jamawar","price":3850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-ivory-blue-1.jpeg","alt":"An ivory Jamawar shawl with blue and peach paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-ivory-blue-1.jpeg","alt":"An ivory Jamawar shawl with blue and peach paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-ivory-blue-2.jpeg","alt":"Side view of the ivory blue Jamawar shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-ivory-blue-3.jpeg","alt":"Close-up of the ivory, blue and peach paisley weave of the Jamawar shawl."}],"meta":"Kashmir, jamawar handloom weave","badge":"Jamawar","description":"A Jamawar shawl woven on an ivory ground with an all-over paisley field in soft blue, peach and grey, edged with a cream border and finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Jamawar weave"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Blue"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ladies-kashmiri-shawl","name":"Ladies Kashmiri Shawl","shortName":"Ladies Kashmiri Shawl","category":"pashmina","craft":"Handloom","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ladies-kashmiri-shawl-1.jpeg","alt":"A ladies Kashmiri shawl in ivory with a fine windowpane check, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ladies-kashmiri-shawl-1.jpeg","alt":"A ladies Kashmiri shawl in ivory with a fine windowpane check, draped on a mannequin."}],"meta":"Kashmir, handloom weave","badge":"Ladies Shawl","description":"A ladies Kashmiri shawl woven in soft ivory with a fine windowpane check in black over a micro houndstooth ground, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Fine wool"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Check"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ladies-pure-kashmiri-shawl","name":"Ladies Pure Kashmiri Shawl","shortName":"Ladies Pure Kashmiri","category":"pashmina","craft":"Handloom","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ladies-pure-kashmiri-shawl-1.jpeg","alt":"A ladies pure Kashmiri shawl in a soft white-to-pink ombre, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ladies-pure-kashmiri-shawl-1.jpeg","alt":"A ladies pure Kashmiri shawl in a soft white-to-pink ombre, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ladies-pure-kashmiri-shawl-2.jpeg","alt":"Close-up of the fine sheer weave of the white and pink ombre Kashmiri shawl."}],"meta":"Kashmir, handloom weave","badge":"Pure Kashmiri","description":"A ladies pure Kashmiri shawl in a soft ombrÃÂ© weave that fades from white to blush pink, light as air and finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Pink OmbrÃÂ©"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-embroidery-pashmina","name":"Embroidery Pashmina","shortName":"Embroidery Pashmina","category":"pashmina","craft":"Embroidery","price":5650,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/embroidery-pashmina-1.jpeg","alt":"A royal blue pashmina shawl with gold aari embroidery along the border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/embroidery-pashmina-1.jpeg","alt":"A royal blue pashmina shawl with gold aari embroidery along the border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/embroidery-pashmina-2.jpeg","alt":"Side view of the royal blue embroidered pashmina hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/embroidery-pashmina-3.jpeg","alt":"Close-up of the gold paisley and vine embroidery on the royal blue pashmina."}],"meta":"Kashmir, hand embroidery","badge":"Embroidery","description":"A royal blue pashmina edged with fine gold aari embroidery Ã¢ÂÂ paisley and vine motifs worked along the border and hem, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Royal Blue"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kashmiri-embroidery-pashmina","name":"Kashmiri Embroidery Pashmina","shortName":"Kashmiri Embroidery Pashmina","category":"pashmina","craft":"Embroidery","price":5650,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-embroidery-pashmina-1.jpeg","alt":"A taupe Kashmiri pashmina with a colourful fern embroidery border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-embroidery-pashmina-1.jpeg","alt":"A taupe Kashmiri pashmina with a colourful fern embroidery border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-embroidery-pashmina-2.jpeg","alt":"Side view of the taupe embroidered Kashmiri pashmina hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-embroidery-pashmina-3.jpeg","alt":"Close-up of the multicolour fern and vine embroidery along the taupe pashmina border."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-embroidery-pashmina-4.jpeg","alt":"Close-up of the hand embroidery in orange, blue and gold on the taupe pashmina."}],"meta":"Kashmir, hand embroidery","badge":"Kashmiri Embroidery","description":"A taupe Kashmiri pashmina worked with a colourful fern and vine embroidery along the border Ã¢ÂÂ orange, blue and gold threads over the plain ground, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Taupe"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-soozni-work-pure-pashmina","name":"Soozni Work Pure Pashmina","shortName":"Soozni Work Pure Pashmina","category":"pashmina","craft":"Sozni","price":24500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/soozni-work-pure-pashmina-1.jpeg","alt":"A mustard pure pashmina with a fine sozni embroidered paisley border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/soozni-work-pure-pashmina-1.jpeg","alt":"A mustard pure pashmina with a fine sozni embroidered paisley border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/soozni-work-pure-pashmina-2.jpeg","alt":"Side view of the mustard sozni work pure pashmina hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/soozni-work-pure-pashmina-3.jpeg","alt":"Close-up of the fine sozni paisley embroidery along the mustard pashmina border."},{"src":"/theexstudio001-yra.github.io/assets/opt/soozni-work-pure-pashmina-4.jpeg","alt":"Close-up of the sozni embroidered border in pink, blue and gold on the mustard pashmina."}],"meta":"Kashmir, sozni hand embroidery","badge":"Sozni","description":"A pure pashmina in deep mustard worked with fine sozni embroidery Ã¢ÂÂ a paisley border in pink, blue and gold stitched along the edge, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Mustard"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-pashmina-soozni-shawl","name":"Pure Pashmina Soozni Shawl","shortName":"Pure Pashmina Soozni Shawl","category":"pashmina","craft":"Sozni","price":6850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-soozni-shawl-1.jpeg","alt":"An ivory striped pure pashmina shawl with a colourful sozni floral border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-soozni-shawl-1.jpeg","alt":"An ivory striped pure pashmina shawl with a colourful sozni floral border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-soozni-shawl-2.jpeg","alt":"Side view of the ivory striped soozni pure pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-soozni-shawl-3.jpeg","alt":"Close-up of the striped weave and multicolour sozni embroidery on the pure pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-soozni-shawl-4.jpeg","alt":"Close-up of the colourful sozni floral border in pink, blue and green on the ivory shawl."}],"meta":"Kashmir, sozni hand embroidery","badge":"Sozni","description":"A pure pashmina shawl in ivory woven with fine grey stripes and worked along one edge with a colourful sozni floral border in pink, blue and green, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Stripe"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-pashmina-kani-border-shawl","name":"Pure Pashmina Kani Border Shawl","shortName":"Pure Pashmina Kani Border","category":"pashmina","craft":"Kani","price":6850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-kani-border-shawl-1.jpeg","alt":"An ivory pure pashmina shawl with a Kani woven paisley border in grey, pink and green, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-kani-border-shawl-1.jpeg","alt":"An ivory pure pashmina shawl with a Kani woven paisley border in grey, pink and green, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-kani-border-shawl-2.jpeg","alt":"Side view of the ivory Kani border pure pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-kani-border-shawl-3.jpeg","alt":"Close-up of the Kani woven paisley pattern in grey, pink and olive on the ivory pashmina."}],"meta":"Kashmir, Kani weave","badge":"Kani","description":"A pure pashmina shawl in ivory covered with an all-over Kani woven paisley pattern in grey, pink and olive, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Paisley"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-pashmina-border-shawl","name":"Pure Pashmina Border Shawl","shortName":"Pure Pashmina Border","category":"pashmina","craft":"Embroidery","price":24500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-border-shawl-1.jpeg","alt":"A mustard pure pashmina shawl with a white paisley buti print and an embroidered floral border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-border-shawl-1.jpeg","alt":"A mustard pure pashmina shawl with a white paisley buti print and an embroidered floral border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-border-shawl-2.jpeg","alt":"Side view of the mustard pure pashmina border shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-border-shawl-3.jpeg","alt":"Close-up of the embroidered floral border in pink, blue and green along the mustard pashmina edge."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-border-shawl-4.jpeg","alt":"Close-up of the white paisley buti print on the mustard pure pashmina ground."}],"meta":"Kashmir, hand embroidery","badge":"Embroidery","description":"A mustard pure pashmina shawl covered with a white paisley buti print and finished along the edge with a hand-embroidered floral border in pink, blue and green, with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Mustard Border"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."}]`);window.KE_IMAGES={shawl:{src:"assets/opt/shawl.webp",alt:"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},shawlHero:{src:"assets/opt/shawl-hero.webp",alt:"A Kashmir shawl with an intricate multicolour paisley border, photographed flat."},motif:{src:"assets/opt/motif.webp",alt:"A study of a turquoise paisley motif from a Kashmir shawl."},pashminaBoteh:{src:"assets/opt/pashmina-boteh.webp",alt:"Dense floral embroidery in green, pink and gold on a black pashmina shawl."},embroidered:{src:"assets/opt/embroidered-pashmina.webp",alt:"An embroidered pashmina shawl in pale ivory with fine floral borders."},handwoven:{src:"assets/opt/handwoven-pashmina.webp",alt:"Close-up of a natural undyed handwoven pashmina shawl and its fringe."},millefleur:{src:"assets/opt/millefleur-carpet.webp",alt:"A hand-knotted carpet with a dark field and a dense millefleur floral border."},durbar:{src:"assets/opt/durbar-carpet.webp",alt:"A long Kashmir Durbar carpet in indigo and gold with repeating floral medallions."},woolen:{src:"assets/opt/woolen-carpet.webp",alt:"A woolen carpet with a deep crimson field covered in small flowers."},boxes:{src:"assets/opt/papier-mache-boxes.webp",alt:"Three hand-painted papier-mâché boxes with floral and bird motifs."},woodcarving:{src:"assets/opt/woodcarving.webp",alt:"Kashmiri walnut wood carving and papier-mâché objects on display."},weaver:{src:"assets/opt/weaver-painting.webp",alt:"A 19th-century painting of a shawl weaver's workshop with men at looms."},colonnade:{src:"assets/opt/spencer-colonnade.webp",alt:"The Gothic colonnade inside Spencer Plaza, Chennai."},exterior:{src:"assets/opt/spencer-exterior.webp",alt:"The exterior of Spencer Plaza on Anna Salai, Chennai."}};window.KE_CATEGORIES={all:{label:"All pieces",title:"The collection",lede:"Pashmina, carpets and small objects, chosen at the counter in Spencer Plaza.",filters:[]},pashmina:{label:"Pashmina",title:"The pashmina counter",lede:"Shawls and wraps woven in the Valley, chosen for the light in Chennai.",filters:["Kani","Sozni","Handloom","Embroidery","Jamawar","Kalamkari"]},carpets:{label:"Carpets",title:"The carpet room",lede:"Hand-knotted carpets in silk and wool, one knot at a time.",filters:["Silk","Wool"]},objects:{label:"Objects",title:"Small objects, fine detail",lede:"Papier-mâché and carved walnut for the shelf and the desk.",filters:["Papier-mâché","Walnut"]},neckscarf:{label:"Neck Scarves",title:"The neck scarf counter",lede:"Soft wool scarves in different colours, knotted at the neck.",filters:["Wool"]}};window.KE_PIECES=Oy;window.KE_formatPrice=function(s){return s==null?"Price on request":new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(s)};window.KE_getPiece=function(s){return window.KE_PIECES.find(function(d){return d.id===s})};(function(){function s(u){return typeof u=="string"&&u.charAt(0)!=="/"?"/"+u:u}(window.KE_PIECES||[]).forEach(function(u){u.image&&(u.image.src=s(u.image.src)),(u.gallery||[]).forEach(function(c){c.src=s(c.src)})});var d=window.KE_IMAGES||{};Object.keys(d).forEach(function(u){var c=d[u];typeof c=="string"?d[u]=s(c):c&&typeof c.src=="string"&&(c.src=s(c.src))})})();const Lf=C.createContext(null),Uf=C.createContext(null);function cf(s){try{const d=JSON.parse(localStorage.getItem(s)||"[]");return Array.isArray(d)?d:[]}catch{return[]}}function df(s){return(window.KE_PIECES||[]).find(function(d){return d.id===s})}function Dy({children:s}){const[d,u]=C.useState(function(){return cf("ke_cart").map(function(m){return{id:m.id,variant:m.variant,qty:m.qty,piece:df(m.id)}}).filter(function(m){return m.piece})}),[c,p]=C.useState(!1),[f,w]=C.useState(""),[T,j]=C.useState(function(){return cf("ke_wishlist")});C.useEffect(function(){localStorage.setItem("ke_cart",JSON.stringify(d.map(function(m){return{id:m.id,variant:m.variant,qty:m.qty}})))},[d]),C.useEffect(function(){localStorage.setItem("ke_wishlist",JSON.stringify(T))},[T]),C.useEffect(function(){if(!f)return;const m=setTimeout(function(){w("")},2400);return function(){clearTimeout(m)}},[f]);C.useEffect(function(){function h(){u(function(q){return q.map(function(Q){const V=df(Q.id);return V?Object.assign({},Q,{piece:V}):null}).filter(Boolean)})}return window.addEventListener("ke:catalog",h),function(){window.removeEventListener("ke:catalog",h)}},[]);const z=C.useMemo(function(){return{items:d,open:c,setOpen:p,count:d.reduce(function(m,K){return m+K.qty},0),subtotal:d.reduce(function(m,K){return m+(K.piece.price||0)*K.qty},0),add:function(m,K,R){const V=df(m);V&&(u(function(q){const _=q.find(function(Q){return Q.id===m&&Q.variant===K});return _?q.map(function(Q){return Q===_?Object.assign({},Q,{qty:Math.min(99,Q.qty+R)}):Q}):q.concat([{id:m,variant:K,qty:R,piece:V}])}),w(V.shortName+" added to your bag"),p(!0))},remove:function(m,K){u(function(R){return R.filter(function(V){return!(V.id===m&&V.variant===K)})})},setQty:function(m,K,R){u(function(V){return V.map(function(q){return q.id===m&&q.variant===K?Object.assign({},q,{qty:Math.max(1,Math.min(99,R))}):q})})},clear:function(){u([])},toast:f}},[d,c,f]),y=C.useMemo(function(){return{ids:T,count:T.length,has:function(m){return T.indexOf(m)!==-1},toggle:function(m){j(function(K){return K.indexOf(m)===-1?K.concat([m]):K.filter(function(R){return R!==m})})}}},[T]);return l.jsx(Lf.Provider,{value:z,children:l.jsx(Uf.Provider,{value:y,children:s})})}function Mr(){return C.useContext(Lf)}function An(){return C.useContext(Uf)}function hf(){return l.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:l.jsx("path",{d:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"})})}function _y(){return l.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:l.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function By({children:s}){const[d,u]=C.useState(!1),c=ya(),p=hs(),f=Mr(),w=An();C.useEffect(function(){u(!1)},[c.pathname,c.search]),C.useEffect(function(){function y(m){m.key==="Escape"&&(u(!1),f.setOpen(!1))}return document.addEventListener("keydown",y),function(){document.removeEventListener("keydown",y)}},[f]);function T(y){y.preventDefault();const m=y.currentTarget.q.value.trim();p(m?"/collection?q="+encodeURIComponent(m):"/collection")}const j=new Date().getFullYear(),z=f.count;return l.jsxs(l.Fragment,{children:[l.jsx("a",{className:"skip-link",href:"#main",children:"Skip to content"}),l.jsx("div",{className:"announcement",children:l.jsxs("div",{className:"wrap announcement-inner",children:[l.jsxs("p",{className:"announcement-note",children:[l.jsx("span",{className:"announcement-dot"})," Handpicked at Spencer Plaza, Chennai"]}),l.jsxs("div",{className:"announcement-links",children:[l.jsx("a",{href:"tel:+919840168196",children:"+91 98401 68196"}),l.jsx("span",{children:"Worldwide shipping"}),l.jsx("span",{children:"UPI accepted"})]})]})}),l.jsxs("header",{className:"site-header",children:[l.jsxs("div",{className:"wrap header-main",children:[l.jsxs("button",{className:"menu-toggle",type:"button",onClick:function(){u(!0)},"aria-label":"Open menu","aria-controls":"menu-drawer","aria-expanded":d?"true":"false",children:[l.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:l.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})}),l.jsx("span",{className:"menu-toggle-text",children:"Menu"})]}),l.jsx(B,{className:"brand",to:"/","aria-label":"Kashmir Emporium, home",children:l.jsx("img",{className:"brand-logo",src:"/theexstudio001-yra.github.io/assets/opt/ke-logo.png",alt:"Kashmir Emporium"})}),l.jsxs("form",{className:"search",role:"search",onSubmit:T,children:[l.jsx("label",{className:"visually-hidden",htmlFor:"site-search",children:"Search the collection"}),l.jsx("input",{className:"search-input",id:"site-search",type:"search",name:"q",placeholder:"Search pashmina, carpets, papier-mâché, walnut",autoComplete:"off"}),l.jsx("button",{className:"search-button",type:"submit","aria-label":"Search",children:l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:[l.jsx("circle",{cx:"11",cy:"11",r:"7"}),l.jsx("path",{d:"m20 20-3.5-3.5"})]})})]}),l.jsxs("div",{className:"header-actions",children:[l.jsxs(B,{className:"header-action",to:"/contact",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),l.jsx("circle",{cx:"12",cy:"10",r:"2.6"})]}),l.jsx("span",{className:"header-action-label",children:"Visit us"})]}),l.jsxs(B,{className:"header-action",to:"/wishlist",children:[l.jsx(hf,{}),l.jsx("span",{className:"header-action-label",children:"Wishlist"}),l.jsx("span",{className:"header-action-count",children:w.count})]}),l.jsxs("button",{className:"header-action header-cart",type:"button",onClick:function(){f.setOpen(!0)},"aria-label":"Open bag, "+z+" items",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M6 8h12l1 12H5L6 8Z"}),l.jsx("path",{d:"M9 8V6a3 3 0 0 1 6 0v2"})]}),l.jsx("span",{className:"header-action-label",children:"Bag"}),l.jsxs("span",{className:"header-action-count",children:["(",z,")"]})]})]})]}),l.jsxs("nav",{className:"category-nav","aria-label":"Shop categories",children:[l.jsxs("details",{className:"category-menu wrap",children:[l.jsx("summary",{className:"category-menu-toggle",children:"Shop categories"}),l.jsxs("div",{className:"category-menu-list",children:[l.jsx(B,{to:"/collection",children:"All pieces"}),l.jsx(B,{to:"/collection?craft=pashmina",children:"Pashmina & Kani"}),l.jsx(B,{to:"/collection?craft=pashmina&filter=Jamawar",children:"Jamawar"}),l.jsx(B,{to:"/collection?craft=carpets",children:"Silk carpets"}),l.jsx(B,{to:"/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9",children:"Papier-mâché"}),l.jsx(B,{to:"/collection?craft=objects&filter=Walnut",children:"Walnut wood"}),l.jsx(B,{to:"/collection?craft=neckscarf",children:"Neck scarves"}),l.jsx(B,{to:"/collection?price=under-25000",children:"Under ₹25,000"}),l.jsx(B,{to:"/journal",children:"Stories"}),l.jsx(B,{to:"/about",children:"About"}),l.jsx(B,{to:"/process",children:"How we work"}),l.jsx(B,{to:"/contact",children:"Visit the shop"})]})]}),l.jsxs("div",{className:"wrap category-nav-inner",children:[l.jsx(B,{to:"/collection",children:"All pieces"}),l.jsx(B,{to:"/collection?craft=pashmina",children:"Pashmina & Kani"}),l.jsx(B,{to:"/collection?craft=pashmina&filter=Jamawar",children:"Jamawar"}),l.jsx(B,{to:"/collection?craft=carpets",children:"Silk carpets"}),l.jsx(B,{to:"/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9",children:"Papier-mâché"}),l.jsx(B,{to:"/collection?craft=objects&filter=Walnut",children:"Walnut wood"}),l.jsx(B,{to:"/collection?craft=neckscarf",children:"Neck scarves"}),l.jsx(B,{to:"/collection?price=under-25000",children:"Under ₹25,000"}),l.jsx(B,{to:"/journal",children:"Stories"}),l.jsx(B,{to:"/about",children:"About"}),l.jsx(B,{to:"/process",children:"How we work"}),l.jsx(B,{to:"/contact",children:"Visit the shop"})]})]})]}),s,l.jsx("footer",{className:"site-footer",children:l.jsxs("div",{className:"footer-shell",children:[l.jsxs("div",{className:"footer-top",children:[l.jsxs("div",{className:"footer-brand",children:[l.jsx("p",{className:"footer-kicker",children:"Kashmir Emporium / Chennai"}),l.jsx("p",{className:"footer-statement",children:"Objects from the Valley, chosen at the counter in Spencer Plaza."}),l.jsxs("div",{className:"footer-contact",children:[l.jsx("a",{href:"tel:+919840168196",children:"+91 98401 68196"}),l.jsx("a",{href:"mailto:shibiramarts@hotmail.com",children:"shibiramarts@hotmail.com"}),l.jsx("span",{children:"First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002"}),l.jsx("span",{children:"Daily, 9:30am–9:00pm"})]})]}),l.jsxs("div",{className:"footer-col",children:[l.jsx("h3",{children:"Shop"}),l.jsx(B,{to:"/collection",children:"All pieces"}),l.jsx(B,{to:"/collection?craft=pashmina",children:"Pashmina & Kani"}),l.jsx(B,{to:"/collection?craft=pashmina&filter=Jamawar",children:"Jamawar"}),l.jsx(B,{to:"/collection?craft=carpets",children:"Silk carpets"}),l.jsx(B,{to:"/collection?craft=objects",children:"Papier-mâché & walnut"}),l.jsx(B,{to:"/collection?craft=neckscarf",children:"Neck scarves"}),l.jsx(B,{to:"/collection?price=under-25000",children:"Under ₹25,000"}),l.jsx(B,{to:"/wishlist",children:"Wishlist"})]}),l.jsxs("div",{className:"footer-col",children:[l.jsx("h3",{children:"Help"}),l.jsx(B,{to:"/shipping",children:"Shipping & returns"}),l.jsx(B,{to:"/care",children:"Care & repair"}),l.jsx(B,{to:"/faq",children:"FAQ"}),l.jsx(B,{to:"/order",children:"Track an order"}),l.jsx(B,{to:"/terms",children:"Terms"}),l.jsx(B,{to:"/privacy",children:"Privacy"}),l.jsx(B,{to:"/credits",children:"Image credits"}),l.jsx("a",{href:"tel:+919840168196",children:"Call the counter"})]}),l.jsxs("div",{className:"footer-col",children:[l.jsx("h3",{children:"Visit"}),l.jsx(B,{to:"/contact",children:"Showroom"}),l.jsx(B,{to:"/contact",children:"Contact"}),l.jsx(B,{to:"/about",children:"About us"}),l.jsx(B,{to:"/process",children:"How we work"}),l.jsx(B,{to:"/journal",children:"Stories"}),l.jsx("a",{href:"https://www.instagram.com/kashmir_emporium_chennai/",target:"_blank",rel:"noopener noreferrer",children:"Instagram"})]}),l.jsxs("div",{className:"footer-cta",children:[l.jsx("p",{children:"Talk to the counter"}),l.jsxs("a",{className:"footer-cta-link",href:"https://wa.me/919840168196",target:"_blank",rel:"noopener noreferrer",children:[l.jsx("span",{children:"WhatsApp"}),l.jsx("span",{className:"footer-cta-arrow",children:l.jsx(_y,{})})]}),l.jsxs("a",{className:"footer-cta-link",href:"tel:+919840168196",children:[l.jsx("span",{children:"Call us"}),l.jsx("span",{className:"footer-cta-arrow footer-cta-arrow--dark",children:l.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:l.jsx("path",{d:"M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"})})})]}),l.jsxs("a",{className:"footer-cta-link",href:"https://www.instagram.com/kashmir_emporium_chennai/",target:"_blank",rel:"noopener noreferrer",children:[l.jsx("span",{children:"Instagram"}),l.jsx("span",{className:"footer-cta-arrow",children:l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5"}),l.jsx("circle",{cx:"12",cy:"12",r:"4"}),l.jsx("path",{d:"M17.5 6.5h.01"})]})})]})]})]}),l.jsxs("div",{className:"footer-service",children:[l.jsxs("span",{className:"footer-service-item",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M3 6h11v11H3z"}),l.jsx("path",{d:"M14 10h4l3 3v4h-7z"}),l.jsx("circle",{cx:"7",cy:"18",r:"1.8"}),l.jsx("circle",{cx:"18",cy:"18",r:"1.8"})]}),"Ships worldwide from Chennai"]}),l.jsxs("span",{className:"footer-service-item",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:["              ",l.jsx("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2"}),l.jsx("path",{d:"M7 10h4M7 14h6"}),l.jsx("circle",{cx:"17",cy:"12",r:"2"})]}),"UPI payments, cash on delivery unavailable"]}),l.jsxs("span",{className:"footer-service-item",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M4 8a8 8 0 1 1-1 8"}),l.jsx("path",{d:"M4 3v5h5"})]}),"7-day returns on ready pieces"]}),l.jsxs("span",{className:"footer-service-item",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M6 3h12v18H6z"}),l.jsx("path",{d:"M9 7h6M9 11h6M9 15h4"})]}),"Craft passport with every piece"]})]}),l.jsx(B,{className:"footer-mega",to:"/","aria-label":"Kashmir Emporium, home",children:"kashmir"}),l.jsxs("div",{className:"footer-bottom",children:[l.jsxs("p",{children:["© ",l.jsx("span",{children:j})," Kashmir Emporium, Chennai. Powered by ",l.jsx("a",{href:"https://thexstudio.in/",target:"_blank",rel:"noopener noreferrer",children:"THEXSTUDIO"})]}),l.jsxs("p",{className:"footer-legal",children:[l.jsx(B,{to:"/privacy",children:"Privacy"}),l.jsx("span",{children:"·"}),l.jsx(B,{to:"/credits",children:"Image credits"}),l.jsx("span",{children:"·"}),l.jsx("span",{children:"Daily, 9:30am–9:00pm"})]})]})]})}),l.jsx("div",{className:"scrim"+(d||f.open?" is-visible":""),onClick:function(){u(!1),f.setOpen(!1)},"aria-hidden":"true"}),l.jsxs("aside",{className:"menu-drawer"+(d?" is-open":""),id:"menu-drawer","aria-label":"Browse menu","aria-hidden":d?"false":"true",children:[l.jsxs("div",{className:"drawer-head",children:[l.jsx("h2",{children:"Browse"}),l.jsx("button",{className:"icon-button",type:"button",onClick:function(){u(!1)},"aria-label":"Close menu",children:l.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:l.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})})]}),l.jsxs("nav",{className:"menu-links","aria-label":"Mobile",children:[l.jsx(B,{to:"/collection",children:"All pieces"}),l.jsx(B,{to:"/collection?craft=pashmina",children:"Pashmina & Kani"}),l.jsx(B,{to:"/collection?craft=pashmina&filter=Jamawar",children:"Jamawar"}),l.jsx(B,{to:"/collection?craft=carpets",children:"Silk carpets"}),l.jsx(B,{to:"/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9",children:"Papier-mâché"}),l.jsx(B,{to:"/collection?craft=objects&filter=Walnut",children:"Walnut wood"}),l.jsx(B,{to:"/collection?craft=neckscarf",children:"Neck scarves"}),l.jsx(B,{to:"/collection?price=under-25000",children:"Under ₹25,000"}),l.jsx(B,{to:"/wishlist",children:"Wishlist"}),l.jsx(B,{to:"/journal",children:"Stories"}),l.jsx(B,{to:"/about",children:"About us"}),l.jsx(B,{to:"/process",children:"How we work"}),l.jsx(B,{to:"/faq",children:"FAQ"}),l.jsx(B,{to:"/order",children:"Track an order"}),l.jsx(B,{to:"/contact",children:"Contact"}),l.jsx(B,{to:"/terms",children:"Terms & privacy"}),l.jsx(B,{to:"/contact",children:"Visit the shop"})]}),l.jsxs("div",{className:"menu-promo",children:[l.jsx("h3",{children:"Need help choosing?"}),l.jsx("p",{children:"Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you."}),l.jsx("a",{className:"btn btn--sm",href:"tel:+919840168196",children:"Call +91 98401 68196"})]}),l.jsxs("div",{className:"menu-foot",children:[l.jsx("p",{children:"First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002."}),l.jsx("p",{children:l.jsx("a",{href:"https://www.instagram.com/kashmir_emporium_chennai/",target:"_blank",rel:"noopener noreferrer",children:"Instagram"})})]})]}),l.jsxs("aside",{className:"cart-drawer"+(f.open?" is-open":""),id:"cart-drawer","aria-label":"Shopping bag","aria-hidden":f.open?"false":"true",children:[l.jsxs("div",{className:"drawer-head",children:[l.jsx("h2",{children:"Your bag"}),l.jsx("button",{className:"icon-button",type:"button",onClick:function(){f.setOpen(!1)},"aria-label":"Close bag",children:l.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:l.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})})]}),l.jsx("div",{className:"cart-body",children:f.items.length===0?l.jsxs("div",{className:"cart-empty",children:[l.jsx("p",{children:"Your bag is empty."}),l.jsx(B,{className:"text-link",to:"/collection",onClick:function(){f.setOpen(!1)},children:"Browse the collection"})]}):f.items.map(function(y){return l.jsxs("div",{className:"cart-line",children:[l.jsx("img",{src:y.piece.image.src,alt:y.piece.image.alt,loading:"lazy"}),l.jsxs("div",{className:"cart-line-info",children:[l.jsx("p",{className:"cart-line-name",children:y.piece.name}),l.jsxs("p",{className:"cart-line-meta",children:[y.variant," · ",window.KE_formatPrice(y.piece.price)]}),l.jsxs("div",{className:"cart-line-actions",children:[l.jsxs("div",{className:"qty-mini",children:[l.jsx("button",{type:"button","aria-label":"Decrease quantity",onClick:function(){f.setQty(y.id,y.variant,y.qty-1)},children:"−"}),l.jsx("span",{children:y.qty}),l.jsx("button",{type:"button","aria-label":"Increase quantity",onClick:function(){f.setQty(y.id,y.variant,y.qty+1)},children:"+"})]}),l.jsx("button",{className:"cart-line-remove",type:"button",onClick:function(){f.remove(y.id,y.variant)},children:"Remove"})]})]})]},y.id+"|"+y.variant)})}),l.jsxs("div",{className:"cart-foot",children:[l.jsxs("div",{className:"cart-total",children:[l.jsx("span",{children:"Subtotal"}),l.jsx("span",{children:window.KE_formatPrice(f.subtotal)})]}),l.jsx("p",{className:"cart-note",children:"Shipping and duties calculated at checkout. Cash on delivery is currently unavailable."}),l.jsx(B,{className:"btn btn--full",to:"/checkout",onClick:function(){f.setOpen(!1)},children:"Go to checkout"}),l.jsx("button",{className:"text-link",type:"button",onClick:function(){f.setOpen(!1)},children:"Continue shopping"})]})]}),l.jsxs("nav",{className:"mobile-nav","aria-label":"Quick links",children:[l.jsxs(B,{className:"mobile-nav-item"+(c.pathname==="/"?" is-active":""),to:"/",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"m3 11 9-8 9 8"}),l.jsx("path",{d:"M5 10v10h14V10"}),l.jsx("path",{d:"M9 20v-6h6v6"})]}),l.jsx("span",{children:"Home"})]}),l.jsxs(B,{className:"mobile-nav-item"+(c.pathname==="/collection"||c.pathname==="/product"?" is-active":""),to:"/collection",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M4 9h16l-1 11H5L4 9Z"}),l.jsx("path",{d:"M8 9V7a4 4 0 0 1 8 0v2"})]}),l.jsx("span",{children:"Shop"})]}),l.jsxs(B,{className:"mobile-nav-item",to:"/collection",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:[l.jsx("circle",{cx:"11",cy:"11",r:"7"}),l.jsx("path",{d:"m20 20-3.5-3.5"})]}),l.jsx("span",{children:"Search"})]}),l.jsxs(B,{className:"mobile-nav-item"+(c.pathname==="/wishlist"?" is-active":""),to:"/wishlist",children:[l.jsx(hf,{}),l.jsx("span",{children:"Wishlist"}),w.count>0&&l.jsx("span",{className:"mobile-nav-count",children:w.count})]}),l.jsxs("button",{className:"mobile-nav-item",type:"button",onClick:function(){f.setOpen(!0)},"aria-label":"Open bag",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M6 8h12l1 12H5L6 8Z"}),l.jsx("path",{d:"M9 8V6a3 3 0 0 1 6 0v2"})]}),l.jsx("span",{children:"Bag"}),l.jsxs("span",{className:"mobile-nav-count",children:["(",z,")"]})]})]}),l.jsx("div",{className:"toast",role:"status","aria-live":"polite",children:f.toast})]})}function Vf({className:s}){return l.jsxs("div",{className:"visit-map-box"+(s?" "+s:""),children:[l.jsxs("div",{className:"visit-map-box-head",children:[l.jsxs("span",{className:"visit-map-live",children:[l.jsx("span",{className:"visit-map-live-dot"}),"Live shop map"]}),l.jsx("h3",{children:"Kashmir Emporium · Spencer Plaza, Chennai"})]}),l.jsx("div",{className:"visit-map-box-frame",children:l.jsx("iframe",{src:"https://www.google.com/maps?q=Kashmir+Emporium+Spencer+Plaza+Chennai&z=16&output=embed",title:"Live map showing Kashmir Emporium at Spencer Plaza, Chennai",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"})}),l.jsxs("div",{className:"visit-map-box-info",children:[l.jsxs("p",{children:[l.jsx("strong",{children:"Kashmir Emporium"})," — F 110 & F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002",l.jsx("br",{}),"Daily, 9:30am–9:00pm · ",l.jsx("a",{href:"tel:+919840168196",children:"+91 98401 68196"})]}),l.jsxs("span",{className:"visit-map-box-pin",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),l.jsx("circle",{cx:"12",cy:"10",r:"2.6"})]}),"Kashmir counter, First Floor"]})]})]})}function jr({piece:s}){const d=Mr(),u=An(),c="/product?piece="+encodeURIComponent(s.id),p=s.variants&&s.variants[0]||"Standard",f=u.has(s.id);return l.jsxs("article",{className:"product-card reveal",children:[l.jsxs("div",{className:"product-media-wrap",children:[l.jsxs(B,{className:"product-media",to:c,"aria-label":"View "+s.name,children:[l.jsx("img",{src:s.image.src,alt:s.image.alt,loading:"lazy"}),l.jsx("span",{className:"product-badge",children:s.badge})]}),l.jsx("button",{className:"wishlist-button",type:"button",onClick:function(){u.toggle(s.id)},"aria-label":"Save "+s.name+" to wishlist","aria-pressed":f?"true":"false",children:l.jsx("svg",{viewBox:"0 0 24 24",fill:f?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:l.jsx("path",{d:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"})})})]}),l.jsxs("div",{className:"product-info",children:[l.jsx("p",{className:"product-meta",children:s.meta}),l.jsx("h3",{className:"product-name",children:l.jsx(B,{to:c,children:s.name})}),l.jsx("p",{className:"product-price",children:window.KE_formatPrice(s.price)}),l.jsx("p",{className:"product-ship",children:"Ships from Chennai"}),s.price===null?l.jsx(B,{className:"card-add card-add--ghost",to:c,children:"Enquire"}):l.jsx("button",{className:"card-add",type:"button",onClick:function(){d.add(s.id,p,1)},children:"Add to bag"})]})]})}function uf(s){return window.KE_getPiece(s)}const Hy=["handwoven-natural","obj-keepsake-garden-crimson","box-gold","obj-walnut-panel-natural"],qy=["kani-indigo","rug-millefleur-indigo","pash-sozni-lapis-lapis","pash-moonlight-ivory"],Ry=[{to:"/collection?craft=pashmina",img:"/theexstudio001-yra.github.io/assets/opt/pashmina-boteh.webp",alt:"Dense floral embroidery in green, pink and gold on a black pashmina shawl.",kicker:"Kani · Sozni · handloom",name:"Pashmina",desc:"Shawls and wraps woven and embroidered by hand."},{to:"/collection?craft=carpets",img:"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp",alt:"A hand-knotted carpet with a dark field and a dense millefleur floral border.",kicker:"Silk · wool",name:"Silk carpets",desc:"Hand-knotted in the Kashmir tradition, one knot at a time."},{to:"/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9",img:"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp",alt:"Three hand-painted papier-mâché boxes with floral and bird motifs.",kicker:"Lacquered · hand-painted",name:"Papier-mâché",desc:"Boxes and small objects, painted in fine detail."},{to:"/collection?craft=objects&filter=Walnut",img:"/theexstudio001-yra.github.io/assets/opt/woodcarving.webp",alt:"Kashmiri walnut wood carving and papier-mâché objects on display.",kicker:"Carved · unpainted",name:"Walnut wood",desc:"Carved objects from the Valley, finished with wax."}];function Py(){return Mr(),An(),l.jsxs("main",{id:"main",children:[l.jsx("section",{className:"hero hero--editorial",children:l.jsxs("div",{className:"wrap",children:[l.jsxs("div",{className:"hero-topline",children:[l.jsx("p",{children:"Kashmir Emporium · Spencer Plaza, Chennai"}),l.jsx("p",{className:"hero-topline-meta",children:"Pashmina · silk · walnut · papier-mâché"})]}),l.jsxs("h1",{className:"hero-display",children:["Objects from the Valley, ",l.jsx("em",{children:"at home"})," in Chennai."]}),l.jsxs("div",{className:"hero-lower",children:[l.jsxs("div",{className:"hero-intro",children:[l.jsx("p",{className:"hero-lede",children:"A working counter at Spencer Plaza, now with a shop window online. Browse the pieces, check delivery, and call us when you want to see something in person."}),l.jsxs("div",{className:"hero-actions",children:[l.jsx(B,{className:"btn",to:"/collection",children:"Shop the collection"}),l.jsx("a",{className:"text-link",href:"#visit",children:"Plan a visit"})]}),l.jsxs("div",{className:"hero-meta",children:[l.jsx("span",{children:"Worldwide shipping"}),l.jsx("span",{children:"COD in India"}),l.jsx("span",{children:"7-day returns on ready pieces"})]})]}),l.jsxs("figure",{className:"hero-plate",children:[l.jsx("img",{src:"/theexstudio001-yra.github.io/assets/opt/shawl-hero.webp",alt:"A Kashmir shawl with an intricate multicolour paisley border, photographed flat.",width:"1800",height:"1723"}),l.jsxs("div",{className:"hero-plate-meta",children:[l.jsx("span",{children:"Counter pick"}),l.jsx(B,{to:"/product?piece=kani-indigo",children:"Kani Pashmina Shawl, Indigo Boteh — ₹55,000"})]}),l.jsx("figcaption",{children:"A Kashmir shawl, mid-19th century. Reference image: The Metropolitan Museum of Art."})]}),l.jsxs("nav",{className:"hero-index","aria-label":"Shop by craft",children:[l.jsx("p",{className:"hero-index-label",children:"Start with a craft"}),l.jsxs(B,{to:"/collection?craft=pashmina",children:[l.jsx("span",{children:"01"}),l.jsxs("span",{className:"hero-index-copy",children:[l.jsx("strong",{children:"Pashmina & Kani"}),l.jsx("em",{children:"Shawls, stoles, wraps"})]})]}),l.jsxs(B,{to:"/collection?craft=carpets",children:[l.jsx("span",{children:"02"}),l.jsxs("span",{className:"hero-index-copy",children:[l.jsx("strong",{children:"Silk carpets"}),l.jsx("em",{children:"Hand-knotted, made to order"})]})]}),l.jsxs(B,{to:"/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9",children:[l.jsx("span",{children:"03"}),l.jsxs("span",{className:"hero-index-copy",children:[l.jsx("strong",{children:"Papier-mâché"}),l.jsx("em",{children:"Boxes and small objects"})]})]}),l.jsxs(B,{to:"/collection?craft=objects&filter=Walnut",children:[l.jsx("span",{children:"04"}),l.jsxs("span",{className:"hero-index-copy",children:[l.jsx("strong",{children:"Walnut wood"}),l.jsx("em",{children:"Carved, unpainted"})]})]})]})]}),l.jsxs("div",{className:"hero-ticker",children:[l.jsx("span",{children:"100+ pieces at the counter"}),l.jsx("span",{children:"Handpicked at Spencer Plaza"}),l.jsx("span",{children:"Worldwide shipping"}),l.jsx("span",{children:"Cash on delivery in India"}),l.jsx("span",{children:"7-day returns on ready pieces"})]})]})}),l.jsx("section",{className:"section section--white",id:"craft",children:l.jsxs("div",{className:"wrap",children:[l.jsxs("div",{className:"section-head",children:[l.jsxs("div",{children:[l.jsx("h2",{children:"Shop by craft"}),l.jsx("p",{children:"Four materials, one counter. Start with the craft, then narrow by price or colour."})]}),l.jsx(B,{className:"section-link",to:"/collection",children:"View all pieces"})]}),l.jsx("div",{className:"category-grid",children:Ry.map(function(s){return l.jsxs(B,{className:"category-card reveal",to:s.to,children:[l.jsx("div",{className:"category-media",children:l.jsx("img",{src:s.img,alt:s.alt,loading:"lazy"})}),l.jsxs("div",{className:"category-info",children:[l.jsx("p",{className:"category-kicker",children:s.kicker}),l.jsx("h3",{className:"category-name",children:s.name}),l.jsx("p",{className:"category-desc",children:s.desc})]})]},s.name)})})]})}),l.jsx("section",{className:"quote-band",children:l.jsxs("div",{className:"wrap",children:[l.jsx("blockquote",{children:"“A good piece should survive the journey home and still look like itself in your room.”"}),l.jsxs("div",{className:"quote-band-foot",children:[l.jsx("span",{children:"Kashmir Emporium, Spencer Plaza"}),l.jsx(B,{className:"text-link text-link--light",to:"/about",children:"Read our story"})]})]})}),l.jsx("section",{className:"section",children:l.jsxs("div",{className:"wrap",children:[l.jsxs("div",{className:"section-head",children:[l.jsxs("div",{children:[l.jsx("h2",{children:"Under ₹25,000"}),l.jsx("p",{children:"Small objects and handwoven wraps that make an easy first piece."})]}),l.jsx(B,{className:"section-link",to:"/collection?price=under-25000",children:"Shop the edit"})]}),l.jsx("div",{className:"product-grid",children:Hy.map(function(s){const d=uf(s);return d?l.jsx(jr,{piece:d},s):null})})]})}),l.jsx("section",{className:"edit-band",children:l.jsxs("div",{className:"wrap edit-band-inner",children:[l.jsxs("div",{children:[l.jsx("h2",{children:"The counter edit"}),l.jsx("p",{children:"One Kani shawl, one silk carpet, one painted box. The pieces we would put on the table first."})]}),l.jsx(B,{className:"btn btn--light",to:"/collection",children:"Shop the collection"})]})}),l.jsx("section",{className:"section section--white",children:l.jsxs("div",{className:"wrap",children:[l.jsxs("div",{className:"section-head",children:[l.jsxs("div",{children:[l.jsx("h2",{children:"At the top of the counter"}),l.jsx("p",{children:"What visitors ask to see first, from the loom to the shelf."})]}),l.jsx(B,{className:"section-link",to:"/collection",children:"View all pieces"})]}),l.jsx("div",{className:"product-grid",children:qy.map(function(s){const d=uf(s);return d?l.jsx(jr,{piece:d},s):null})})]})}),l.jsx("section",{className:"trust-band",children:l.jsxs("div",{className:"wrap trust-grid",children:[l.jsxs("div",{className:"trust-card",children:[l.jsx("div",{className:"trust-icon",children:l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M3 6h11v11H3z"}),l.jsx("path",{d:"M14 10h4l3 3v4h-7z"}),l.jsx("circle",{cx:"7",cy:"18",r:"1.8"}),l.jsx("circle",{cx:"18",cy:"18",r:"1.8"})]})}),l.jsxs("div",{children:[l.jsx("h3",{children:"Ships worldwide"}),l.jsx("p",{children:"Packed in Chennai and sent with tracking."})]})]}),l.jsxs("div",{className:"trust-card",children:[l.jsx("div",{className:"trust-icon",children:l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2"}),l.jsx("path",{d:"M7 10h4M7 14h6"}),l.jsx("circle",{cx:"17",cy:"12",r:"2"})]})}),l.jsxs("div",{children:[l.jsx("h3",{children:"COD in India"}),l.jsx("p",{children:"Pay in cash when the piece arrives."})]})]}),l.jsxs("div",{className:"trust-card",children:[l.jsx("div",{className:"trust-icon",children:l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M4 8a8 8 0 1 1-1 8"}),l.jsx("path",{d:"M4 3v5h5"})]})}),l.jsxs("div",{children:[l.jsx("h3",{children:"7-day returns"}),l.jsx("p",{children:"On ready pieces, in original condition."})]})]}),l.jsxs("div",{className:"trust-card",children:[l.jsx("div",{className:"trust-icon",children:l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M6 3h12v18H6z"}),l.jsx("path",{d:"M9 7h6M9 11h6M9 15h4"})]})}),l.jsxs("div",{children:[l.jsx("h3",{children:"Craft passport"}),l.jsx("p",{children:"Origin, material and care notes with the piece."})]})]})]})}),l.jsx("section",{className:"section",children:l.jsxs("div",{className:"wrap passport-grid",children:[l.jsxs("figure",{className:"passport-media reveal",children:[l.jsx("img",{src:"/theexstudio001-yra.github.io/assets/opt/weaver-painting.webp",alt:"A 19th-century painting of a shawl weaver's workshop with men at looms.",loading:"lazy"}),l.jsx("figcaption",{children:"A shawl weaver's shop, 19th century. Reference image: Wikimedia Commons."})]}),l.jsxs("div",{className:"passport-copy reveal",children:[l.jsx("h2",{children:"The Craft Passport"}),l.jsx("p",{children:"A record of origin, material and care, kept with the piece."}),l.jsx("p",{children:"Every object can leave with a small document: the craft, the region, the materials, the care it needs. It is a record for you, and a way for us to keep the story with the object."}),l.jsxs("dl",{className:"passport-list",children:[l.jsxs("div",{className:"passport-row",children:[l.jsx("dt",{children:"Origin"}),l.jsx("dd",{children:"Kashmir Valley"})]}),l.jsxs("div",{className:"passport-row",children:[l.jsx("dt",{children:"Material"}),l.jsx("dd",{children:"Pashmina, silk, wool, walnut"})]}),l.jsxs("div",{className:"passport-row",children:[l.jsx("dt",{children:"Technique"}),l.jsx("dd",{children:"Handwoven, embroidered, hand-knotted"})]}),l.jsxs("div",{className:"passport-row",children:[l.jsx("dt",{children:"Care"}),l.jsx("dd",{children:"Dry clean, professional clean, dry wipe"})]})]}),l.jsx(B,{className:"text-link",to:"/product?piece=kani-indigo",children:"See a sample passport"})]})]})}),l.jsx("section",{className:"section section--white",children:l.jsxs("div",{className:"wrap",children:[l.jsxs("div",{className:"section-head",children:[l.jsxs("div",{children:[l.jsx("h2",{children:"Stories from the counter"}),l.jsx("p",{children:"Real notes from our counter at Spencer Plaza: the shop's story since 2009, and how each piece is chosen."})]}),l.jsx(B,{className:"section-link",to:"/journal",children:"Read the journal"})]}),l.jsxs("div",{className:"journal-grid",children:[l.jsxs(B,{className:"journal-card reveal",to:"/journal/pashmina",children:[l.jsx("div",{className:"journal-media",children:l.jsx("img",{src:"/theexstudio001-yra.github.io/assets/opt/spencer-colonnade.webp",alt:"The Gothic colonnade inside Spencer Plaza, Chennai, home of Kashmir Emporium.",loading:"lazy"})}),l.jsx("h3",{children:"From Srinagar to Spencer Plaza"}),l.jsx("p",{className:"journal-meta",children:"Our story"}),l.jsx("p",{children:"Mr. Irfan A. Khan, M/s Shabnam Arts and the family craft business that came from Kashmir to Chennai in 2009."})]}),l.jsxs(B,{className:"journal-card reveal",to:"/journal/carpets",children:[l.jsx("div",{className:"journal-media",children:l.jsx("img",{src:"/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp",alt:"A dark-ground Kashmir carpet with a dense floral border.",loading:"lazy"})}),l.jsx("h3",{children:"What we keep from Kashmir"}),l.jsx("p",{className:"journal-meta",children:"Crafts"}),l.jsx("p",{children:"Pashmina, carpets, papier-mâché and walnut — how each piece is chosen, checked and packed at the counter."})]})]})]})}),l.jsx("section",{className:"visit visit--single",id:"visit",children:l.jsxs("div",{className:"wrap visit-grid visit-grid--single",children:[l.jsxs("div",{className:"visit-copy reveal",children:[l.jsx("h2",{children:"Come touch the weave."}),l.jsx("p",{children:"The shop is on the first floor of Spencer Plaza. Ask for the Kashmir counter; we will clear a table and show you the pieces."}),l.jsxs("dl",{className:"visit-details",children:[l.jsxs("div",{children:[l.jsx("dt",{children:"Address"}),l.jsx("dd",{children:"F 110 & F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002"})]}),l.jsxs("div",{children:[l.jsx("dt",{children:"Open"}),l.jsx("dd",{children:"Daily, 9:30am–9:00pm"})]}),l.jsxs("div",{children:[l.jsx("dt",{children:"Call"}),l.jsx("dd",{children:l.jsx("a",{href:"tel:+919840168196",children:"+91 98401 68196"})})]}),l.jsxs("div",{children:[l.jsx("dt",{children:"Instagram"}),l.jsx("dd",{children:l.jsx("a",{href:"https://www.instagram.com/kashmir_emporium_chennai/",target:"_blank",rel:"noopener noreferrer",children:"@kashmir_emporium_chennai"})})]})]}),l.jsx("div",{className:"visit-actions",children:[l.jsx("a",{className:"btn btn--light",href:"https://www.google.com/maps/dir/?api=1&destination=F%20110%20%26%20F%2053%2C%20First%20Floor%2C%20Second%20Phase%2C%20Spencer%20Plaza%2C%20769%20Anna%20Salai%2C%20Chennai%20600002",target:"_blank",rel:"noopener noreferrer",children:"Get directions"}),l.jsx("a",{className:"text-link text-link--light",href:"tel:+919840168196",children:"Call the counter"})]})]})]})})]})}const pf=["all","under-25000","25000-50000","above-50000","request"],Ly={all:"All","under-25000":"Under ₹25,000","25000-50000":"₹25,000–₹50,000","above-50000":"Above ₹50,000",request:"On request"};function Uy(s,d){return d==="under-25000"?s.price!==null&&s.price<25e3:d==="25000-50000"?s.price!==null&&s.price>=25e3&&s.price<=5e4:d==="above-50000"?s.price!==null&&s.price>5e4:d==="request"?s.price===null:!0}function Vy(s,d){if(!d)return!0;const u=[s.name,s.shortName,s.meta,s.craft,s.category,s.badge,s.description,(s.details||[]).map(function(c){return c.join(" ")}).join(" ")].join(" ").toLowerCase();return d.toLowerCase().split(/\s+/).filter(Boolean).every(function(c){return u.indexOf(c)!==-1})}function Wy(){const[s,d]=Pf(),u=An(),c=s.get("craft")||"all",p=window.KE_CATEGORIES[c]?c:"all",f=window.KE_CATEGORIES[p],w=s.get("filter")||"all",T=s.get("price")||"all",j=s.get("wishlist")==="1",z=(s.get("q")||"").trim(),y=f.filters.length?f.filters:Array.from(new Set((window.KE_PIECES||[]).map(function(W){return W.craft}))),m=y.indexOf(w)!==-1?w:"all",K=pf.indexOf(T)!==-1?T:"all",[R,V]=C.useState("featured"),q=C.useMemo(function(){let W=(window.KE_PIECES||[]).filter(function(P){return p==="all"||P.category===p});return m!=="all"&&(W=W.filter(function(P){return P.craft===m})),W=W.filter(function(P){return Uy(P,K)}).filter(function(P){return Vy(P,z)}),j&&(W=W.filter(function(P){return u.ids.indexOf(P.id)!==-1})),R==="price-asc"?W=W.slice().sort(function(P,Y){return P.price===null&&Y.price===null?0:P.price===null?1:Y.price===null?-1:P.price-Y.price}):R==="price-desc"&&(W=W.slice().sort(function(P,Y){return P.price===null&&Y.price===null?0:P.price===null?1:Y.price===null?-1:Y.price-P.price})),W},[p,m,K,z,j,R,u.ids,window.KEAPI&&window.KEAPI.state&&window.KEAPI.state.version]);function _(W,P){const Y=new URLSearchParams(s);P===null||P==="all"?Y.delete(W):Y.set(W,P),d(Y,{replace:!0})}function Q(W){return(window.KE_PIECES||[]).filter(function(P){return P.category===W}).length}const F=j?"Your wishlist":f.title,le=j?"Pieces you have saved for later. Save more with the heart on any product.":f.lede;let he;return j?he=q.length+" saved "+(q.length===1?"piece":"pieces"):z?he=q.length+" "+(q.length===1?"piece":"pieces")+" for “"+z+"”":he=q.length+" "+(q.length===1?"piece":"pieces"),l.jsxs("main",{id:"main","data-collection-page":!0,className:j?"is-wishlist":"",children:[l.jsxs("div",{className:"wrap breadcrumb",children:[l.jsx(B,{to:"/",children:"Home"}),l.jsx("span",{children:"/"}),l.jsx("span",{children:"Collection"})]}),l.jsx("section",{className:"page-hero wrap",children:l.jsxs("div",{className:"page-hero-grid",children:[l.jsxs("div",{children:[l.jsx("h1",{children:F}),l.jsx("p",{children:le})]}),l.jsx(B,{className:"text-link",to:"/wishlist",children:"View wishlist"})]})}),l.jsxs("section",{className:"collection wrap",children:[j&&l.jsxs("div",{className:"wishlist-mode-banner",children:[l.jsxs("div",{children:[l.jsx("h2",{children:"Saved for later"}),l.jsx("p",{children:"Keep the pieces you want to compare, then call us or check out when you are ready."})]}),l.jsx(B,{className:"btn btn--light btn--sm",to:"/collection",children:"Keep shopping"})]}),z&&l.jsxs("div",{className:"search-banner",children:[l.jsxs("p",{children:["Showing results for ",l.jsx("strong",{children:z})]}),l.jsx(B,{to:"/collection",children:"Clear search"})]}),l.jsxs("div",{className:"collection-layout",children:[l.jsxs("aside",{className:"filters-panel","aria-label":"Filters",children:[l.jsxs("div",{className:"filter-group",children:[l.jsx("h2",{children:"Category"}),l.jsxs(B,{className:"filter-link",to:"/collection",children:["All pieces ",l.jsx("span",{children:(window.KE_PIECES||[]).length})]}),l.jsxs(B,{className:"filter-link",to:"/collection?craft=pashmina",children:["Pashmina ",l.jsx("span",{children:Q("pashmina")})]}),l.jsxs(B,{className:"filter-link",to:"/collection?craft=carpets",children:["Carpets ",l.jsx("span",{children:Q("carpets")})]}),l.jsxs(B,{className:"filter-link",to:"/collection?craft=objects",children:["Objects ",l.jsx("span",{children:Q("objects")})]}),l.jsxs(B,{className:"filter-link",to:"/collection?craft=neckscarf",children:["Neck scarves ",l.jsx("span",{children:Q("neckscarf")})]})]}),l.jsxs("div",{className:"filter-group",children:[l.jsx("h2",{children:"Craft"}),l.jsx("div",{className:"filter-list",children:["all"].concat(y).map(function(W){const P=m===W;return l.jsx("button",{className:"filter"+(P?" is-active":""),type:"button","aria-pressed":P?"true":"false",onClick:function(){_("filter",W)},children:W==="all"?"All":W},W)})})]}),l.jsxs("div",{className:"filter-group",children:[l.jsx("h2",{children:"Price"}),l.jsx("div",{className:"filter-list",children:pf.map(function(W){const P=K===W;return l.jsx("button",{className:"filter"+(P?" is-active":""),type:"button","aria-pressed":P?"true":"false",onClick:function(){_("price",W)},children:Ly[W]},W)})})]}),l.jsxs("div",{className:"filter-group",children:[l.jsx("h2",{children:"Saved"}),l.jsxs(B,{className:"filter-link",to:"/wishlist",children:["Wishlist ",l.jsx("span",{children:u.count})]})]}),l.jsx(B,{className:"filter-clear",to:"/collection",children:"Clear all filters"})]}),l.jsxs("div",{className:"collection-main",children:[l.jsxs("div",{className:"collection-bar",children:[l.jsx("nav",{className:"tabs","aria-label":"Craft categories",children:[["all","All"],["pashmina","Pashmina"],["carpets","Carpets"],["objects","Objects"]].map(function(W){const P=p===W[0];return l.jsx(B,{className:"tab"+(P?" is-active":""),to:W[0]==="all"?"/collection":"/collection?craft="+W[0],"aria-current":P?"page":void 0,children:W[1]},W[0])})}),l.jsx("div",{className:"collection-tools",children:l.jsxs("label",{className:"sort",children:[l.jsx("span",{children:"Sort"}),l.jsxs("select",{value:R,onChange:function(W){V(W.target.value)},children:[l.jsx("option",{value:"featured",children:"Featured"}),l.jsx("option",{value:"price-asc",children:"Price, low to high"}),l.jsx("option",{value:"price-desc",children:"Price, high to low"})]})]})})]}),l.jsx("p",{className:"collection-count","aria-live":"polite",children:he}),q.length>0?l.jsx("div",{className:"collection-grid",children:q.map(function(W){return l.jsx(jr,{piece:W},W.id)})}):l.jsxs("div",{className:"collection-empty",style:{display:"block"},children:[l.jsx("p",{children:j&&u.count===0?"Your wishlist is empty. Save a piece with the heart on any product.":z?"No pieces match that search. Try a craft, a colour or a material.":"No pieces match these filters. Clear one and try again."}),l.jsx(B,{className:"text-link",to:j||p==="all"?"/collection":"/collection?craft="+p,children:j?"Browse the collection":"Clear filters"})]})]})]})]})]})}function Gy(){const[s]=Pf(),d=Mr(),u=An(),c=s.get("piece"),p=c&&window.KE_getPiece(c)||(window.KE_PIECES||[])[0],f=window.KE_CATEGORIES[p.category],[w,T]=C.useState(0),[j,z]=C.useState(p.variants&&p.variants[0]||"Standard"),[y,m]=C.useState(1),[K,R]=C.useState(""),[V,q]=C.useState("Enter a 6-digit pincode to check COD and delivery."),[_,Q]=C.useState(!1),F=p.gallery[w]||p.image,le=(window.KE_PIECES||[]).filter(function(P){return P.id!==p.id&&P.category===p.category}).concat((window.KE_PIECES||[]).filter(function(P){return P.id!==p.id&&P.category!==p.category})).slice(0,3);function he(P){if(P.preventDefault(),!/^\d{6}$/.test(K.trim())){q("Enter a 6-digit pincode to check COD and delivery."),Q(!0);return}q("Pincode noted. We will confirm COD and delivery at checkout."),Q(!1)}const W=u.has(p.id);return l.jsxs("main",{id:"main","data-product-page":!0,children:[l.jsxs("div",{className:"wrap breadcrumb",children:[l.jsx(B,{to:"/",children:"Home"}),l.jsx("span",{children:"/"}),l.jsx(B,{to:"/collection?craft="+p.category,children:f?f.label:p.category}),l.jsx("span",{children:"/"}),l.jsx("span",{children:p.name})]}),l.jsx("section",{className:"product-page wrap",children:l.jsxs("div",{className:"product-layout",children:[l.jsxs("div",{className:"product-gallery",children:[l.jsx("div",{className:"product-main",children:l.jsx("img",{src:F.src,alt:F.alt})}),p.gallery.length>1&&l.jsx("div",{className:"product-thumbs",children:p.gallery.map(function(P,Y){return l.jsx("button",{className:"product-thumb"+(Y===w?" is-active":""),type:"button","aria-label":"View image "+(Y+1),"aria-pressed":Y===w?"true":"false",onClick:function(){T(Y)},children:l.jsx("img",{src:P.src,alt:"",loading:"lazy"})},P.src)})})]}),l.jsxs("div",{className:"product-info",children:[l.jsxs("div",{className:"product-badge-row",children:[l.jsx("span",{className:"product-pill",children:p.badge}),l.jsx("span",{className:"product-pill",children:"Handpicked at Spencer Plaza"})]}),l.jsx("h1",{className:"product-title",children:p.name}),l.jsxs("p",{className:"product-craft",children:[p.craft,", Kashmir"]}),l.jsxs("div",{className:"product-price-row",children:[l.jsx("p",{className:"product-price",children:window.KE_formatPrice(p.price)}),l.jsx("p",{className:"product-price-note",children:p.price===null?"Made to order":"Inclusive of taxes"})]}),l.jsx("p",{className:"product-desc",children:p.description}),l.jsxs("button",{className:"product-wishlist",type:"button",onClick:function(){u.toggle(p.id)},"aria-pressed":W?"true":"false",children:[l.jsx("svg",{viewBox:"0 0 24 24",fill:W?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:l.jsx("path",{d:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"})}),W?" Saved to wishlist":" Save to wishlist"]}),p.variants&&p.variants.length>0&&l.jsxs("div",{className:"variant-group",children:[l.jsx("p",{className:"variant-label",children:"Colour"}),l.jsx("div",{className:"variants",children:p.variants.map(function(P){const Y=j===P;return l.jsx("button",{className:"variant"+(Y?" is-active":""),type:"button","aria-pressed":Y?"true":"false",onClick:function(){z(P)},children:P},P)})})]}),l.jsxs("div",{className:"buy-row",children:[l.jsxs("div",{className:"qty","aria-label":"Quantity",children:[l.jsx("button",{type:"button","aria-label":"Decrease quantity",onClick:function(){m(Math.max(1,y-1))},children:"−"}),l.jsx("input",{type:"number",value:y,readOnly:!0,min:"1",max:"99","aria-label":"Quantity"}),l.jsx("button",{type:"button","aria-label":"Increase quantity",onClick:function(){m(Math.min(99,y+1))},children:"+"})]}),l.jsx("button",{className:"btn",type:"button",onClick:function(){p.price===null?window.location.href="tel:+919840168196":d.add(p.id,j,y)},children:p.price===null?"Call the counter":"Add to bag"})]}),p.price!==null&&l.jsx("button",{className:"btn btn--outline buy-now",type:"button",onClick:function(){d.add(p.id,j,y),d.setOpen(!0)},children:"Buy now"}),l.jsx("p",{className:"product-note",children:p.lead}),l.jsxs("div",{className:"product-trust",children:[l.jsxs("div",{className:"product-trust-item",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M3 6h11v11H3z"}),l.jsx("path",{d:"M14 10h4l3 3v4h-7z"}),l.jsx("circle",{cx:"7",cy:"18",r:"1.8"}),l.jsx("circle",{cx:"18",cy:"18",r:"1.8"})]}),l.jsx("span",{children:"Ships worldwide from Chennai with tracking."})]}),l.jsxs("div",{className:"product-trust-item",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2"}),l.jsx("path",{d:"M7 10h4M7 14h6"}),l.jsx("circle",{cx:"17",cy:"12",r:"2"})]}),l.jsx("span",{children:"Cash on delivery available in India."})]}),l.jsxs("div",{className:"product-trust-item",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M4 8a8 8 0 1 1-1 8"}),l.jsx("path",{d:"M4 3v5h5"})]}),l.jsx("span",{children:"7-day returns on ready pieces, in original condition."})]}),l.jsxs("div",{className:"product-trust-item",children:[l.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M6 3h12v18H6z"}),l.jsx("path",{d:"M9 7h6M9 11h6M9 15h4"})]}),l.jsx("span",{children:"Craft passport with origin, material and care notes."})]})]}),l.jsxs("div",{className:"product-seller",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"Sold by Kashmir Emporium"}),l.jsx("span",{children:"First floor, Spencer Plaza, Chennai"})]}),l.jsx("a",{className:"text-link",href:"tel:+919840168196",children:"Call"})]}),l.jsxs("div",{className:"product-links",children:[l.jsx("a",{className:"text-link",href:"tel:+919840168196",children:"Call the counter"}),l.jsx("a",{className:"text-link",href:"https://www.instagram.com/kashmir_emporium_chennai/",target:"_blank",rel:"noopener noreferrer",children:"Message on Instagram"})]}),l.jsxs("form",{className:"pincode",onSubmit:he,children:[l.jsx("label",{htmlFor:"pincode",children:"Check delivery"}),l.jsxs("div",{className:"pincode-row",children:[l.jsx("input",{id:"pincode",type:"text",inputMode:"numeric",autoComplete:"postal-code",placeholder:"Pincode",maxLength:"6",value:K,onChange:function(P){R(P.target.value)}}),l.jsx("button",{type:"submit",children:"Check"})]}),l.jsx("p",{className:"pincode-msg"+(_?" is-error":""),role:"status",children:V})]}),l.jsxs("div",{className:"accordions",children:[l.jsxs("details",{className:"accordion",open:!0,children:[l.jsx("summary",{children:"Craft passport"}),l.jsx("div",{className:"accordion-body",children:l.jsx("dl",{children:p.details.map(function(P){return l.jsxs("div",{className:"passport-row",children:[l.jsx("dt",{children:P[0]}),l.jsx("dd",{children:P[1]})]},P[0])})})})]}),l.jsxs("details",{className:"accordion",id:"shipping",children:[l.jsx("summary",{children:"Shipping & returns"}),l.jsxs("div",{className:"accordion-body",children:[l.jsx("p",{children:p.lead}),l.jsx("p",{children:"Ships worldwide from Chennai. Import duties, where they apply, are paid by the recipient."}),l.jsx("p",{children:"Returns accepted within 7 days of delivery, in original condition. Made-to-order carpets are final sale once the loom work begins."})]})]}),l.jsxs("details",{className:"accordion",id:"care",children:[l.jsx("summary",{children:"Care"}),l.jsx("div",{className:"accordion-body",children:l.jsx("p",{children:"Dry clean pashmina. Professional clean carpets. Dust papier-mâché and walnut with a dry cloth."})})]})]})]})]})}),l.jsxs("section",{className:"related wrap",children:[l.jsxs("div",{className:"section-head",children:[l.jsxs("div",{children:[l.jsx("h2",{children:"More from the counter"}),l.jsx("p",{children:"Pieces that sit well beside this one."})]}),l.jsx(B,{className:"section-link",to:"/collection",children:"View all pieces"})]}),l.jsx("div",{className:"product-grid",children:le.map(function(P){return l.jsx(jr,{piece:P},P.id)})})]})]})}function Yy(){const s=An(),d=(window.KE_PIECES||[]).filter(function(u){return s.ids.indexOf(u.id)!==-1});return l.jsxs("main",{id:"main","data-collection-page":!0,className:"is-wishlist",children:[l.jsxs("div",{className:"wrap breadcrumb",children:[l.jsx(B,{to:"/",children:"Home"}),l.jsx("span",{children:"/"}),l.jsx("span",{children:"Wishlist"})]}),l.jsx("section",{className:"page-hero wrap",children:l.jsxs("div",{className:"page-hero-grid",children:[l.jsxs("div",{children:[l.jsx("h1",{children:"Your wishlist"}),l.jsx("p",{children:"Pieces you have saved for later. Save more with the heart on any product."})]}),l.jsx(B,{className:"text-link",to:"/collection",children:"View all pieces"})]})}),l.jsx("section",{className:"collection wrap",children:l.jsx("div",{className:"collection-layout",children:l.jsxs("div",{className:"collection-main",children:[l.jsxs("p",{className:"collection-count",children:[d.length," saved ",d.length===1?"piece":"pieces"]}),d.length>0?l.jsx("div",{className:"collection-grid",children:d.map(function(u){return l.jsx(jr,{piece:u},u.id)})}):l.jsxs("div",{className:"collection-empty",style:{display:"block"},children:[l.jsx("p",{children:"Your wishlist is empty. Save a piece with the heart on any product."}),l.jsx(B,{className:"text-link",to:"/collection",children:"Browse the collection"})]})]})})})]})}function Zy(){const s=Mr(),[d,u]=C.useState(""),[c,p]=C.useState(!1);function f(w){w.preventDefault();const T=w.currentTarget;if(!T.checkValidity()){T.reportValidity();return}if(s.items.length===0){u("Your bag is empty. Add a piece before placing an order.");return}window.KEAPI.checkoutSubmit(T,s,u,p)}return l.jsxs("main",{id:"main",className:"checkout-page",children:[l.jsxs("div",{className:"wrap breadcrumb",children:[l.jsx(B,{to:"/",children:"Home"}),l.jsx("span",{children:"/"}),l.jsx("span",{children:"Checkout"})]}),l.jsx("section",{className:"page-hero wrap",children:l.jsxs("div",{className:"page-hero-grid",children:[l.jsxs("div",{children:[l.jsx("h1",{children:"Checkout"}),l.jsx("p",{children:"Shipping and duties calculated at checkout. Cash on delivery is currently unavailable."})]}),l.jsx(B,{className:"text-link",to:"/collection",children:"Continue shopping"})]})}),l.jsx("section",{className:"collection wrap",children:l.jsx("div",{className:"collection-layout",children:l.jsx("div",{className:"collection-main",children:l.jsxs("div",{className:"checkout-grid",children:[l.jsxs("div",{children:[l.jsx("h2",{style:{fontSize:"20px",marginBottom:"16px"},children:"Order summary"}),s.items.length===0&&!c&&l.jsxs("div",{className:"collection-empty",style:{display:"block"},children:[l.jsx("p",{children:"Your bag is empty."}),l.jsx(B,{className:"text-link",to:"/collection",children:"Browse the collection"})]}),s.items.map(function(w){return l.jsxs("div",{className:"cart-line",style:{display:"flex",gap:"14px",padding:"14px 0",borderBottom:"1px solid rgba(110,43,38,.14)"},children:[l.jsx("img",{src:w.piece.image.src,alt:w.piece.image.alt,width:"72",height:"90",style:{objectFit:"cover",borderRadius:"8px"},loading:"lazy"}),l.jsxs("div",{className:"cart-line-info",children:[l.jsx("p",{className:"cart-line-name",style:{fontWeight:600},children:w.piece.name}),l.jsxs("p",{className:"cart-line-meta",children:[w.variant," · Qty ",w.qty," · ",window.KE_formatPrice(w.piece.price)]}),l.jsx("button",{className:"cart-line-remove",type:"button",onClick:function(){s.remove(w.id,w.variant)},children:"Remove"})]})]},w.id+"|"+w.variant)}),s.items.length>0&&l.jsxs("div",{className:"cart-total",style:{display:"flex",justifyContent:"space-between",padding:"18px 0",fontWeight:700,fontSize:"17px"},children:[l.jsx("span",{children:"Subtotal"}),l.jsx("span",{children:window.KE_formatPrice(s.subtotal)})]}),l.jsx("p",{className:"cart-note",children:"Shipping and duties calculated at checkout. Cash on delivery is currently unavailable."})]}),l.jsxs("form",{onSubmit:f,noValidate:!1,children:[l.jsx("h2",{style:{fontSize:"20px",marginBottom:"16px"},children:"Delivery details"}),l.jsxs("div",{style:{display:"grid",gap:"12px"},children:[l.jsx("input",{className:"search-input",required:!0,name:"name",placeholder:"Full name","aria-label":"Full name"}),l.jsx("input",{className:"search-input",required:!0,type:"email",name:"email",placeholder:"Email","aria-label":"Email"}),l.jsx("input",{className:"search-input",required:!0,type:"tel",name:"phone",placeholder:"Phone","aria-label":"Phone"}),l.jsxs("div",{className:"checkout-field-row",style:{display:"grid",gap:"12px"},children:[l.jsx("input",{className:"search-input",required:!0,name:"door",placeholder:"Door no. / Flat","aria-label":"Door number"}),l.jsx("input",{className:"search-input",required:!0,name:"city",placeholder:"City","aria-label":"City"})]}),l.jsx("input",{className:"search-input",required:!0,name:"address",placeholder:"Address (street, area)","aria-label":"Address"}),l.jsxs("div",{className:"checkout-field-row",style:{display:"grid",gap:"12px"},children:[l.jsx("input",{className:"search-input",required:!0,name:"pincode",pattern:"[0-9]{6}",placeholder:"Pincode","aria-label":"Pincode"}),l.jsx("input",{className:"search-input",required:!0,name:"state",placeholder:"State","aria-label":"State"})]}),l.jsx("textarea",{className:"search-input",name:"notes",placeholder:"More information — landmark, floor, delivery instructions (optional)","aria-label":"More information",rows:"3"}),l.jsx("div",{"data-ke-payment":!0}),l.jsx("button",{className:"btn btn--full",type:"submit",children:"Place order"}),d&&l.jsx("p",{role:"status",style:{fontSize:"14px",color:"#6e2b26",fontWeight:600},children:d}),l.jsx("div",{"data-ke-checkout-result":!0})]})]})]})})})})]})}function Qy(s){const d=s.indexOf("</header>"),u=s.indexOf("<footer");return d===-1||u===-1||u<d?s:s.slice(d+9,u)}function Oa({html:s,showMap:d,slug:g}){const u=(g&&window.KEAPI&&window.KEAPI.pageHtml&&window.KEAPI.pageHtml(g))||Qy(s);return l.jsxs(l.Fragment,{children:[l.jsx("main",{id:"main",dangerouslySetInnerHTML:{__html:u}}),d&&l.jsx("section",{className:"visit-map-band",children:l.jsx("div",{className:"wrap",children:l.jsx(Vf,{})})})]})}const Xy=["Kani","Sozni","Handloom","Embroidery","Jamawar","Kalamkari","Silk","Wool","Papier-maché","Walnut"],mf=["pashmina","carpets","objects","neckscarf"],ff=".jpeg,.jpg,.png,.webp,.gif,.avif";function Wf(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)}function vf(){return{id:"",name:"",shortName:"",category:"pashmina",craft:"",price:"",badge:"",meta:"",featured:!1,description:"",details:"",variants:"",lead:"Ships from Chennai in 3–5 working days.",image:{src:"",alt:""},gallery:[]}}function Jy(s){return{id:s.id,name:s.name,shortName:s.shortName||"",category:s.category||"pashmina",craft:s.craft||"",price:s.price===null||s.price===void 0?"":String(s.price),badge:s.badge||"",meta:s.meta||"",featured:!!s.featured,description:s.description||"",details:(s.details||[]).map(d=>d.join(": ")).join(`
`),variants:(s.variants||[]).join(", "),lead:s.lead||"",image:{src:s.image&&s.image.src||"",alt:s.image&&s.image.alt||""},gallery:(s.gallery||[]).map(d=>({src:d.src,alt:d.alt||""}))}}function Iy(s,d){const u=s.price.trim();let c=null;if(u!==""&&(c=Number(u),!Number.isFinite(c)||c<0))throw new Error("Price must be a number");const p=s.details.split(`
`).map(m=>m.trim()).filter(Boolean).map(m=>{const K=m.indexOf(":");return K<0?[m,""]:[m.slice(0,K).trim(),m.slice(K+1).trim()]}),f=s.variants.split(",").map(m=>m.trim()).filter(Boolean),w=s.name.trim();if(!w)throw new Error("Name is required");const T=(d||s.id||Wf(w)).trim();if(!/^[a-z0-9-]+$/.test(T))throw new Error("ID: only lowercase letters, numbers and dashes");const j={src:s.image.src,alt:s.image.alt.trim()||w};if(!j.src)throw new Error("Main image is required — upload one");const z=[j,...s.gallery.filter(m=>m.src!==j.src)],y={id:T,name:w,shortName:s.shortName.trim()||w,category:s.category,craft:s.craft.trim(),price:c,image:j,gallery:z,meta:s.meta.trim(),badge:s.badge.trim(),description:s.description.trim(),details:p,variants:f,lead:s.lead.trim()};return s.featured&&(y.featured=!0),y}function Fy(s){return new Promise((d,u)=>{const c=new FileReader;c.onerror=()=>u(new Error("could not read file")),c.onload=async()=>{try{const p=await window.KEAPI.fetchAdmin("/api/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:s.name,data:c.result})}),f=await p.json();if(!p.ok||f.error)throw new Error(f.error||"upload failed");d(f.src)}catch(p){u(p)}},c.readAsDataURL(s)})}const $y=`
.adm{max-width:1100px;margin:0 auto;padding:28px 20px 80px;font-family:inherit;color:#222}
.adm h1{font-size:26px;margin:0 0 4px}
.adm .sub{color:#777;font-size:14px;margin-bottom:18px}
.adm .bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:16px}
.adm button,.adm .btn{font:inherit;font-size:14px;padding:9px 16px;border:1px solid #222;background:#222;color:#fff;cursor:pointer;border-radius:2px}
.adm button.ghost,.adm .btn.ghost{background:#fff;color:#222}
.adm button.mini{padding:4px 10px;font-size:12px;border-color:#bbb;background:#fff;color:#333}
.adm button.mini.del{border-color:#c33;color:#c33}
.adm button:disabled{opacity:.5;cursor:default}
.adm input,.adm select,.adm textarea{font:inherit;font-size:14px;padding:8px 10px;border:1px solid #ccc;border-radius:2px;width:100%;box-sizing:border-box;background:#fff}
.adm textarea{min-height:84px;resize:vertical}
.adm .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}
.adm .grid .full{grid-column:1/-1}
.adm label{display:block;font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#888;margin-bottom:4px}
.adm .card{border:1px solid #e2e2e2;background:#fff;padding:20px;margin-bottom:24px;border-radius:4px}
.adm .toast{background:#e7f6ec;border:1px solid #9fd7b1;color:#1c6b3a;padding:10px 14px;margin-bottom:14px;border-radius:3px;font-size:14px}
.adm .err{background:#fdecec;border:1px solid #eeb;border-color:#e7a;padding:10px 14px;margin-bottom:14px;border-radius:3px;color:#a33;font-size:14px}
.adm table{width:100%;border-collapse:collapse;font-size:14px}
.adm th{text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:#999;padding:8px 10px;border-bottom:2px solid #eee}
.adm td{padding:9px 10px;border-bottom:1px solid #f0f0f0;vertical-align:middle}
.adm tr:hover td{background:#fafafa}
.adm .thumb{width:44px;height:56px;object-fit:cover;border:1px solid #eee;background:#f7f7f7;display:block}
.adm .name{font-weight:600}
.adm .id{color:#999;font-size:12px}
.adm .price{white-space:nowrap;font-variant-numeric:tabular-nums}
.adm .acts{white-space:nowrap;text-align:right}
.adm .acts button{margin-left:6px}
.adm .gal{display:flex;gap:10px;flex-wrap:wrap}
.adm .galitem{width:96px;position:relative}
.adm .galitem img{width:96px;height:120px;object-fit:cover;border:1px solid #ddd}
.adm .galitem input{margin-top:4px;font-size:11px;padding:4px 6px}
.adm .galitem .rm{position:absolute;top:4px;right:4px;padding:2px 7px;font-size:12px;background:#fff;border:1px solid #c33;color:#c33;cursor:pointer;border-radius:2px}
.adm .mainimg{display:flex;gap:14px;align-items:flex-start}
.adm .mainimg img{width:120px;height:150px;object-fit:cover;border:1px solid #ddd}
.adm .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.adm a{color:#222}
`;function e1(){const[s,d]=C.useState([]),[u,c]=C.useState(!1),[p,f]=C.useState(""),[w,T]=C.useState("list"),[j,z]=C.useState(null),[y,m]=C.useState(vf),[K,R]=C.useState(""),[V,q]=C.useState(!1),[_,Q]=C.useState(!1),[F,le]=C.useState(""),[he,W]=C.useState("all"),[P,Y]=C.useState("");C.useEffect(()=>{const E=sessionStorage.getItem("ke_admin_msg");if(E){Y(E),sessionStorage.removeItem("ke_admin_msg");const G=setTimeout(()=>Y(""),4e3);return()=>clearTimeout(G)}},[]),C.useEffect(()=>{let E=!1;return window.KEAPI.fetchAdmin("/api/products").then(G=>{if(!G.ok)throw new Error("HTTP "+G.status);return G.json()}).then(G=>{if(!E){if(!Array.isArray(G))throw new Error("bad payload");d(G),c(!0)}}).catch(G=>{E||(f(String(G.message||G)),c(!0))}),()=>{E=!0}},[]);const ce=C.useMemo(()=>{const E=F.trim().toLowerCase();return s.filter(G=>he!=="all"&&G.category!==he?!1:E?(G.name||"").toLowerCase().includes(E)||(G.id||"").toLowerCase().includes(E)||(G.craft||"").toLowerCase().includes(E):!0)},[s,F,he]);function we(E,G){m(ye=>({...ye,[E]:G}))}function Ze(){m(vf()),z(null),R(""),T("edit"),window.scrollTo(0,0)}function sa(E){m(Jy(E)),z(E.id),R(""),T("edit"),window.scrollTo(0,0)}function Qe(){T("list"),R("")}function ba(){!j&&y.name&&!y.id&&we("id",Wf(y.name))}async function ka(E,G){if(E){Q(!0),R("");try{const ye=await Fy(E);m(G==="main"?Te=>({...Te,image:{...Te.image,src:ye}}):Te=>({...Te,gallery:[...Te.gallery,{src:ye,alt:Te.image.alt||Te.name}]}))}catch(ye){R(String(ye.message||ye))}finally{Q(!1)}}}async function De(E,G){sessionStorage.setItem("ke_admin_msg",G);const ye=await window.KEAPI.fetchAdmin("/api/products",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(E)}),Te=await ye.json().catch(()=>({}));if(!ye.ok||Te.error)throw sessionStorage.removeItem("ke_admin_msg"),new Error(Te.error||"save failed (HTTP "+ye.status+")");d(E)}async function L(E){E.preventDefault(),R(""),q(!0);try{const G=Iy(y,j);if(!j&&s.some(Te=>Te.id===G.id))throw new Error('A product with ID "'+G.id+'" already exists');const ye=j?s.map(Te=>Te.id===j?G:Te):[...s,G];await De(ye,j?"Updated "+G.name:"Added "+G.name)}catch(G){R(String(G.message||G)),q(!1)}}async function ae(E){if(window.confirm('Delete "'+E.name+'"?')){R("");try{const G=s.filter(ye=>ye.id!==E.id);await De(G,"Deleted "+E.name)}catch(G){R(String(G.message||G))}}}function ie(E){return E.price===null||E.price===void 0?"On request":window.KE_formatPrice?window.KE_formatPrice(E.price):"₹"+E.price}return l.jsxs("div",{className:"adm",children:[l.jsx("style",{children:$y}),l.jsx("h1",{children:"Admin — Products"}),l.jsxs("div",{className:"sub",children:[u&&!p?s.length+" products in the catalogue":"Loading…"," · edits are saved to the catalogue file"]}),P?l.jsx("div",{className:"toast",children:P}):null,K?l.jsx("div",{className:"err",children:K}):null,p?l.jsxs("div",{className:"err",children:["Could not load products: ",p]}):null,w==="list"?l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"bar",children:[l.jsx("button",{type:"button",onClick:Ze,children:"+ New product"}),l.jsx("input",{style:{width:240},placeholder:"Search name, ID, craft…",value:F,onChange:E=>le(E.target.value)}),l.jsxs("select",{value:he,onChange:E=>W(E.target.value),style:{width:170},children:[l.jsx("option",{value:"all",children:"All categories"}),mf.map(E=>l.jsx("option",{value:E,children:window.KE_CATEGORIES&&window.KE_CATEGORIES[E]&&window.KE_CATEGORIES[E].label||E},E))]}),l.jsx(B,{className:"btn ghost",to:"/",style:{textDecoration:"none",display:"inline-block"},children:"View site ↗"})]}),l.jsx("div",{className:"card",style:{padding:0},children:l.jsxs("table",{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{}),l.jsx("th",{children:"Name"}),l.jsx("th",{children:"Category"}),l.jsx("th",{children:"Craft"}),l.jsx("th",{children:"Price"}),l.jsx("th",{})]})}),l.jsxs("tbody",{children:[ce.map(E=>l.jsxs("tr",{children:[l.jsx("td",{children:E.image&&E.image.src?l.jsx("img",{className:"thumb",src:E.image.src,alt:"",loading:"lazy"}):l.jsx("span",{className:"thumb"})}),l.jsxs("td",{children:[l.jsx("div",{className:"name",children:E.name}),l.jsx("div",{className:"id",children:E.id})]}),l.jsx("td",{children:E.category}),l.jsx("td",{children:E.craft}),l.jsx("td",{className:"price",children:ie(E)}),l.jsxs("td",{className:"acts",children:[l.jsx("button",{className:"mini",type:"button",onClick:()=>sa(E),children:"Edit"}),l.jsx("button",{className:"mini del",type:"button",onClick:()=>ae(E),children:"Delete"})]})]},E.id)),ce.length===0&&l.jsx("tr",{children:l.jsx("td",{colSpan:"6",style:{color:"#999",padding:24},children:"No products match."})})]})]})})]}):l.jsxs("form",{className:"card",onSubmit:L,children:[l.jsxs("div",{className:"bar",style:{justifyContent:"space-between"},children:[l.jsx("strong",{style:{fontSize:17},children:j?"Edit — "+j:"New product"}),l.jsxs("span",{className:"row",children:[l.jsx("button",{className:"ghost",type:"button",onClick:Qe,disabled:V,children:"Cancel"}),l.jsx("button",{type:"submit",disabled:V||_,children:V?"Saving…":"Save product"})]})]}),l.jsxs("div",{className:"grid",children:[l.jsxs("div",{children:[l.jsx("label",{children:"Name"}),l.jsx("input",{value:y.name,onChange:E=>we("name",E.target.value),onBlur:ba,placeholder:"Pure Pashmina Border Shawl",required:!0})]}),l.jsxs("div",{children:[l.jsxs("label",{children:["ID ",j?"(locked)":"(auto from name)"]}),l.jsx("input",{value:j||y.id,onChange:E=>we("id",E.target.value),disabled:!!j,placeholder:"pash-pure-pashmina-border-shawl"})]}),l.jsxs("div",{children:[l.jsx("label",{children:"Short name"}),l.jsx("input",{value:y.shortName,onChange:E=>we("shortName",E.target.value),placeholder:"shown on cards"})]}),l.jsxs("div",{children:[l.jsx("label",{children:"Badge"}),l.jsx("input",{value:y.badge,onChange:E=>we("badge",E.target.value),placeholder:"Kani, Sozni…"})]}),l.jsxs("div",{children:[l.jsx("label",{children:"Category"}),l.jsx("select",{value:y.category,onChange:E=>we("category",E.target.value),children:mf.map(E=>l.jsx("option",{value:E,children:window.KE_CATEGORIES&&window.KE_CATEGORIES[E]&&window.KE_CATEGORIES[E].label||E},E))})]}),l.jsxs("div",{children:[l.jsx("label",{children:"Craft"}),l.jsx("input",{list:"ke-crafts",value:y.craft,onChange:E=>we("craft",E.target.value),placeholder:"Kani, Sozni, Handloom…"}),l.jsx("datalist",{id:"ke-crafts",children:Xy.map(E=>l.jsx("option",{value:E},E))})]}),l.jsxs("div",{children:[l.jsx("label",{children:"Price (₹, blank = on request)"}),l.jsx("input",{type:"number",min:"0",value:y.price,onChange:E=>we("price",E.target.value),placeholder:"24500"})]}),l.jsxs("div",{children:[l.jsx("label",{children:"Meta line"}),l.jsx("input",{value:y.meta,onChange:E=>we("meta",E.target.value),placeholder:"Kashmir, Kani weave"})]}),l.jsxs("div",{className:"full",children:[l.jsx("label",{children:"Description"}),l.jsx("textarea",{value:y.description,onChange:E=>we("description",E.target.value)})]}),l.jsxs("div",{children:[l.jsx("label",{children:"Details — one per line, “Key: Value”"}),l.jsx("textarea",{value:y.details,onChange:E=>we("details",E.target.value),placeholder:`Origin: Kashmir Valley
Width: 150 cm
Length: 210 cm`})]}),l.jsxs("div",{children:[l.jsx("label",{children:"Variants (comma separated)"}),l.jsx("textarea",{value:y.variants,onChange:E=>we("variants",E.target.value),placeholder:"Ivory Paisley, Mustard",style:{minHeight:60}}),l.jsx("label",{style:{marginTop:10},children:"Lead time"}),l.jsx("input",{value:y.lead,onChange:E=>we("lead",E.target.value)})]}),l.jsx("div",{className:"full row",style:{gap:18},children:l.jsxs("label",{style:{margin:0,display:"flex",gap:8,alignItems:"center",textTransform:"none",letterSpacing:0,fontSize:14,color:"#333"},children:[l.jsx("input",{type:"checkbox",style:{width:"auto"},checked:y.featured,onChange:E=>we("featured",E.target.checked)}),"Featured on home page"]})}),l.jsxs("div",{className:"full",children:[l.jsx("label",{children:"Main image"}),l.jsxs("div",{className:"mainimg",children:[y.image.src?l.jsx("img",{src:y.image.src,alt:""}):l.jsx("div",{className:"thumb",style:{width:120,height:150}}),l.jsxs("div",{style:{flex:1},children:[l.jsxs("div",{className:"row",children:[l.jsxs("label",{style:{margin:0},children:[l.jsx("span",{className:"btn ghost",style:{display:"inline-block",cursor:"pointer"},children:_?"Uploading…":"Upload image"}),l.jsx("input",{type:"file",accept:ff,style:{display:"none"},disabled:_,onChange:E=>{ka(E.target.files[0],"main"),E.target.value=""}})]}),l.jsx("span",{className:"id",children:y.image.src||"no image yet"})]}),l.jsxs("div",{style:{marginTop:8},children:[l.jsx("label",{children:"Alt text"}),l.jsx("input",{value:y.image.alt,onChange:E=>we("image",{...y.image,alt:E.target.value})})]})]})]})]}),l.jsxs("div",{className:"full",children:[l.jsxs("label",{children:["Gallery (",y.gallery.length," extra images — first image above is the main shot)"]}),l.jsxs("div",{className:"gal",children:[y.gallery.map((E,G)=>l.jsxs("div",{className:"galitem",children:[l.jsx("button",{className:"rm",type:"button",onClick:()=>m(ye=>({...ye,gallery:ye.gallery.filter((Te,Ba)=>Ba!==G)})),children:"✕"}),l.jsx("img",{src:E.src,alt:""}),l.jsx("input",{value:E.alt,placeholder:"alt text",onChange:ye=>{const Te=ye.target.value;m(Ba=>({...Ba,gallery:Ba.gallery.map((b,H)=>H===G?{...b,alt:Te}:b)}))}})]},E.src+G)),l.jsx("div",{className:"galitem",children:l.jsxs("label",{style:{margin:0},children:[l.jsx("div",{style:{width:96,height:120,border:"1px dashed #bbb",display:"flex",alignItems:"center",justifyContent:"center",color:"#999",cursor:"pointer",background:"#fafafa",fontSize:24},children:"+"}),l.jsx("input",{type:"file",accept:ff,style:{display:"none"},disabled:_,onChange:E=>{ka(E.target.files[0],"gallery"),E.target.value=""}})]})})]})]})]}),l.jsxs("div",{className:"bar",style:{marginTop:20,justifyContent:"flex-end"},children:[l.jsx("button",{className:"ghost",type:"button",onClick:Qe,disabled:V,children:"Cancel"}),l.jsx("button",{type:"submit",disabled:V||_,children:V?"Saving…":"Save product"})]})]})]})}const Da={about:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About | Kashmir Emporium, Chennai</title>
  <meta name="description" content="A family counter at Spencer Plaza, Chennai, buying pashmina, carpets, papier-mâché and walnut from Kashmir and explaining what it sells.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="About | Kashmir Emporium, Chennai">
  <meta property="og:description" content="A family counter at Spencer Plaza, Chennai, buying pashmina, carpets, papier-mâché and walnut from Kashmir and explaining what it sells.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>About</span>
    </div>
    <section class="about-hero wrap">
      <p class="kicker">Est. in Srinagar · Kept in Chennai</p>
      <h1>Objects with a<br><em>life before</em> the shop.</h1>
      </section>
    <section class="section section--white about-us">
      <div class="wrap">
        <p class="kicker">About us</p>
        <p class="about-us-text">Mr. Irfan A. Khan, the enterprising businessman, inherited his forefather's business from Kashmir in the field of arts and crafts. Mr. Irfan started his first arts and crafts store, M/s Shabnam Arts, in India at Chennai, Spencer Plaza. Kashmir Emporium is the brand name of Shabnam Arts, which is also situated in Spencer Plaza. The store was established in 2009 in Chennai, India. Mr. Irfan has catered and provided fine quality products to various ethnicities around the world.</p>
        <p class="about-us-text">A sustainable luxury brand, with a focus on enhancing commercial and residential spaces with unapologetically authentic rugs, throws and pashmina shawls and jewellery — handcrafted with Pride, Passion &amp; Purpose. First floor, Second Phase, Spencer Plaza, Chennai.</p>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div><h2>Our Pride, Passion &amp; Purpose</h2><p>Three promises, as written in our brochure.</p></div>
        </div>
        <div class="about-values">
          <div class="about-value"><span class="about-value-label">Pride</span><h3>Our Pride</h3><p>A galore of rugs, carpets, throws and shawls and jewellery — Kashmir art pieces enhance spaces in your homes, office and shops with its exquisitely authentic rugs. With a 10 year legacy behind us, we showcase a wealthy and unique collection of rugs from around the world some of which are from Persia, Turkey, Central Asia, Kashmir, Caucasian and Spain making it most valuable as they grow by. We also house modern rugs that are hand knotted.</p></div>
          <div class="about-value"><span class="about-value-label">Passion</span><h3>Our Passion</h3><p>We're there for you because we simply love anything to do with rugs and shawls. We have a diverse variety of products and services to choose from and we're keen to go the extra mile for our clients. We provide online calls for product viewing or for approval and we are there to help you with any other queries as well.</p></div>
          <div class="about-value"><span class="about-value-label">Purpose</span><h3>Our Purpose</h3><p>It's not just about providing premium quality products to our valued customers all these years. It's about giving our customers the best clothing experience &amp; the premium quality handcraft which we have procured all these years. We are extremely ecstatic that we are now able to share this experience with you all.</p></div>
        </div>
      </div>
    </section>
    <section class="about-stats">
      <div class="wrap">
        <div class="about-stats-head">
          <h2>The counter in numbers</h2>
          <p>A small shop, a long memory. The numbers are modest on purpose.</p>
        </div>
        <div class="about-stats-grid">
          <div class="stat"><span class="stat-number" data-count="40" data-suffix="+">40+</span><span class="stat-label">Years at the same counter</span></div>
          <div class="stat"><span class="stat-number" data-count="3">3</span><span class="stat-label">Generations of family trade</span></div>
          <div class="stat"><span class="stat-number" data-count="4">4</span><span class="stat-label">Crafts we can explain</span></div>
          <div class="stat"><span class="stat-number" data-count="100" data-suffix="%">100%</span><span class="stat-label">Pieces chosen by hand</span></div>
        </div>
      </div>
    </section>
    <section class="section section--white">
      <div class="wrap about-counter">
        <figure class="about-counter-media reveal">
          <img src="/theexstudio001-yra.github.io/assets/opt/pashmina-boteh.webp" alt="Dense floral embroidery in green, pink and gold on a black pashmina shawl." loading="lazy">
          <figcaption>A Kani-style boteh border. Reference image: Wikimedia Commons.</figcaption>
        </figure>
        <div class="about-counter-copy reveal">
          <p class="kicker">The shop</p>
          <h2>One counter. Three generations of eye.</h2>
          <p>Kashmir Emporium began in Srinagar, in the trade that has moved pashmina, carpets and carved walnut out of the Valley for centuries. The family moved the business to Chennai and set up at Spencer Plaza, where the counter has stayed.</p>
          <p>What has not changed is the way we buy. A piece is handled, turned over, held to the light. The weave is checked at the edge. The back of an embroidery is read like a signature. Nothing comes into the shop because it looks good in a photograph.</p>
          <a class="text-link" href="/theexstudio001-yra.github.io/process">See how we choose a piece</a>
        </div>
      </div>
    </section>
    <section class="about-pull">
      <div class="wrap">
        <blockquote>“We are not selling the idea of Kashmir. We are selling the thing itself, and the thing has to be good.”</blockquote>
        <p>Haarish, at the counter</p>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div><h2>What we try to do</h2><p>Three rules, learned behind the counter.</p></div>
        </div>
        <div class="about-values">
          <div class="about-value"><span class="about-value-label">01</span><h3>Buy the object, not the story</h3><p>A romantic label is easy. A dense weave, a clean back and a fair price are harder. We start there.</p></div>
          <div class="about-value"><span class="about-value-label">02</span><h3>Explain what you are holding</h3><p>Fibre, knot count, dye, age, repair. If we cannot explain it, we should not be selling it to you.</p></div>
          <div class="about-value"><span class="about-value-label">03</span><h3>Keep the counter open</h3><p>An online shop is useful. A table you can sit at, with the pieces in front of you, is still the point.</p></div>
        </div>
      </div>
    </section>
    <section class="section section--white">
      <div class="wrap about-counter">
        <div class="about-counter-copy">
          <p class="kicker">Visit</p>
          <h2>Come and put your hands on it.</h2>
          <p>We are on the first floor of Spencer Plaza, Second Phase. Ask for the Kashmir counter. We will clear a table and bring out the pieces you want to see.</p>
          <div class="about-visit-actions">
            
            <a class="text-link" href="/theexstudio001-yra.github.io/contact">Contact the shop</a>
          </div>
        </div>
        <figure class="about-counter-media">
          <img src="/theexstudio001-yra.github.io/assets/opt/spencer-colonnade.webp" alt="The Gothic colonnade inside Spencer Plaza, Chennai." loading="lazy">
          <figcaption>Spencer Plaza, Chennai. Reference image: Wikimedia Commons.</figcaption>
        </figure>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,contact:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contact | Kashmir Emporium</title>
  <meta name="description" content="Call, message or visit the Kashmir Emporium counter at Spencer Plaza, Chennai.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Contact | Kashmir Emporium">
  <meta property="og:description" content="Call, message or visit the Kashmir Emporium counter at Spencer Plaza, Chennai.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>Contact</span>
    </div>
    <section class="contact-hero wrap">
      <p class="kicker">Contact</p>
      <h1>Call, write, or come to the counter.</h1>
      <p>The quickest answer is a phone call during shop hours. If you are comparing pieces, message us and we will send photos.</p>
    </section>

    <section class="contact-stage wrap">
      <div class="contact-grid">
        <div class="contact-panel">
          <h2>Send a message</h2>
          <p>Send a message and we will get back to you during shop hours. For a reply today, call the counter.</p>
          <form class="contact-form" data-contact-form>
            <div class="field">
              <label for="contact-name">Name</label>
              <input id="contact-name" name="name" type="text" autocomplete="name" required>
            </div>
            <div class="field">
              <label for="contact-reach">Phone or email</label>
              <input id="contact-reach" name="reach" type="text" autocomplete="email" required>
            </div>
            <div class="field">
              <label for="contact-message">What are you looking for?</label>
              <textarea id="contact-message" name="message" rows="5" required></textarea>
            </div>
            <label class="checkbox"><input type="checkbox" required> I am happy for the shop to reply to this message.</label>
            <button class="btn" type="submit">Send message</button>
            <p class="contact-status" data-contact-status hidden></p>
          </form>
        </div>

        <div class="contact-details">
          <div class="contact-block">
            <h3>Call the counter</h3>
            <p><a href="tel:+919840168196">+91 98401 68196</a></p>
            <p><a href="mailto:shibiramarts@hotmail.com">shibiramarts@hotmail.com</a></p>
            <p>Daily, 9:30am–9:00pm</p>
          </div>
          <div class="contact-block">
            <h3>Message</h3>
            <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">@kashmir_emporium_chennai</a></p>
            <p>Photos and short questions are easiest here.</p>
          </div>
          <div class="contact-block">
            <h3>Visit</h3>
            <p>F 110 &amp; F 53, First Floor, Second Phase,<br>Spencer Plaza, 769 Anna Salai,<br>Chennai 600002</p>
            <p></p>
          </div>
          <figure class="contact-map">
            <img src="/theexstudio001-yra.github.io/assets/opt/spencer-colonnade.webp" alt="The Gothic colonnade inside Spencer Plaza, Chennai." loading="lazy">
            <figcaption>Spencer Plaza, Chennai. Reference image: Wikimedia Commons.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="about-cta wrap">
      <div class="about-cta-inner">
        <div><p class="eyebrow">Visit</p><h2>Ask for the Kashmir counter.</h2><p>We are on the first floor of Spencer Plaza, Second Phase. If you want to see carpets, call ahead and we will clear a table.</p></div>
        <div class="cta-actions"><a class="btn" href="tel:+919840168196">Call before you come</a></div>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,journal:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Stories from the counter | Kashmir Emporium</title>
  <meta name="description" content="Real stories from Kashmir Emporium at Spencer Plaza, Chennai: our family craft business since 2009 and how pashmina, carpets and crafts are chosen for the counter.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Stories from the counter | Kashmir Emporium">
  <meta property="og:description" content="Real stories from Kashmir Emporium at Spencer Plaza, Chennai: our family craft business since 2009 and how pashmina, carpets and crafts are chosen for the counter.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>Stories</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">The journal</p>
          <h1>Stories from the counter.</h1>
          <p>Real notes from our family counter at Spencer Plaza, Chennai — how Kashmir Emporium began in 2009, how each piece is chosen, and what travels home with you.</p>
        </div>
        <a class="text-link" href="/theexstudio001-yra.github.io/collection">Shop the collection</a>
      </div>
    </section>

    <section class="journal-index wrap">
      <a class="journal-feature reveal" href="/theexstudio001-yra.github.io/journal/pashmina">
        <figure class="journal-feature-media">
          <img src="/theexstudio001-yra.github.io/assets/opt/spencer-colonnade.webp" alt="The Gothic colonnade inside Spencer Plaza, Chennai, home of Kashmir Emporium." width="1200" height="800">
        </figure>
        <div class="journal-feature-copy">
          <p class="journal-feature-meta">Our story · 5 min read</p>
          <h2>From Srinagar to Spencer Plaza</h2>
          <p>Mr. Irfan A. Khan, M/s Shabnam Arts and a family arts and crafts business that came from Kashmir to Chennai in 2009.</p>
          <span class="text-link">Read the story <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        </div>
      </a>

      <div class="story-grid">
        <a class="story-card reveal" href="/theexstudio001-yra.github.io/journal/carpets">
          <div class="story-card-media"><img src="/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp" alt="A dark-ground Kashmir carpet with a dense floral border." loading="lazy"></div>
          <p class="story-meta">Crafts · 6 min read</p>
          <h3>What we keep from Kashmir</h3>
          <p>Pashmina, carpets, papier-mâché and walnut — how each piece is chosen, checked and packed at the counter.</p>
        </a>
        <a class="story-card reveal" href="/theexstudio001-yra.github.io/journal/pashmina#counter">
          <div class="story-card-media"><img src="/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp" alt="An embroidered pashmina shawl in pale ivory with fine floral borders." loading="lazy"></div>
          <p class="story-meta">The counter · 3 min read</p>
          <h3>Inside the shop at Spencer Plaza</h3>
          <p>First floor, Second Phase, open daily: what happens when you walk in and ask to compare pieces.</p>
        </a>
        <a class="story-card reveal" href="/theexstudio001-yra.github.io/journal/carpets#passport">
          <div class="story-card-media"><img src="/theexstudio001-yra.github.io/assets/opt/motif.webp" alt="A study of a turquoise paisley motif from a Kashmir shawl." loading="lazy"></div>
          <p class="story-meta">Buying · 3 min read</p>
          <h3>Craft passport, shipping and returns</h3>
          <p>What travels with every piece from Chennai — and how we send it across the world.</p>
        </a>
      </div>
    </section>

    <section class="journal-letter">
      <div class="wrap journal-letter-inner">
        <div>
          <p class="eyebrow">The letter</p>
          <h2>One story, once a month.</h2>
          <p>A short note from the counter: a piece worth looking at, a craft explained, a date for the diary. No noise.</p>
        </div>
        <form class="letter-form" data-letter-form>
          <input id="letter-email" type="email" autocomplete="email" placeholder="you@example.com" required aria-label="Email">
          <button type="submit">Join the letter</button>
        </form>
        <p class="letter-note" data-letter-note>The monthly letter is not automated yet. Follow @kashmir_emporium_chennai or WhatsApp the counter on +91 98401 68196.</p>
      </div>
    </section>

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,journalPashmina:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>From Srinagar to Spencer Plaza | Kashmir Emporium</title>
  <meta name="description" content="The real story of Kashmir Emporium: Mr. Irfan A. Khan, M/s Shabnam Arts, and a family arts and crafts business at Spencer Plaza, Chennai since 2009.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="From Srinagar to Spencer Plaza | Kashmir Emporium">
  <meta property="og:description" content="The real story of Kashmir Emporium: Mr. Irfan A. Khan, M/s Shabnam Arts, and a family arts and crafts business at Spencer Plaza, Chennai since 2009.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  <div class="reading-progress" data-reading-progress></div>
    <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><a href="/theexstudio001-yra.github.io/journal">Stories</a><span>/</span><span>From Srinagar to Spencer Plaza</span>
    </div>
    <section class="article-header wrap">
      <h1>From Srinagar to Spencer Plaza.</h1>
      <p class="article-dek">The real story of Kashmir Emporium — a family craft business that came from Kashmir and opened its counter in Chennai in 2009.</p>
      <div class="article-meta"><span>Our story · The shop</span><span>5 min read</span><span>Chennai</span></div>
    </section>
    <figure class="article-hero wrap">
      <img src="/theexstudio001-yra.github.io/assets/opt/spencer-colonnade.webp" alt="The Gothic colonnade inside Spencer Plaza, Chennai." width="1600" height="1000">
      <figcaption>Spencer Plaza on Anna Salai, Chennai — the shop's home since 2009. Reference image: Wikimedia Commons.</figcaption>
    </figure>

    <section class="journal-page wrap">
      <div class="journal-layout">
        <article class="article">
          <p class="article-lede">Kashmir Emporium is not a chain and not a marketplace. It is a family shop on the first floor of Spencer Plaza, Chennai, where the person behind the counter can tell you where each shawl and carpet came from.</p>

          <h2 id="roots">A family trade from Kashmir</h2>
          <p>Mr. Irfan A. Khan inherited his forefathers' business in the arts and crafts of Kashmir. He started his first arts and crafts store in India, M/s Shabnam Arts, at Spencer Plaza in Chennai. Kashmir Emporium is the brand name of Shabnam Arts, and it stands in the same plaza. The store was established in 2009.</p>
          <p>Over the years Mr. Irfan has supplied fine quality crafts to customers from many cultures around the world — from families furnishing a first home in Chennai to collectors looking for a particular weave.</p>

          <figure>
            <img src="/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp" alt="An embroidered pashmina shawl in pale ivory with fine floral borders." loading="lazy">
            <figcaption>A Sozni-embroidered pashmina, the kind of piece kept at the counter. Reference image: Wikimedia Commons.</figcaption>
          </figure>

          <h2 id="counter">First floor, Second Phase</h2>
          <p>The shop sits at First floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002, and is open daily from 9:30am to 9:00pm. Look for pashmina and Kani shawls, silk and wool carpets, papier-mâché, walnut wood carving, throws and jewellery.</p>
          <p>Kashmir Emporium is a sustainable luxury brand. The aim is to enhance homes, offices, hotels and shops with unapologetically authentic rugs, throws, pashmina shawls and jewellery — handcrafted with Pride, Passion and Purpose.</p>

          <blockquote>A galore of rugs, carpets, throws and shawls and jewellery — Kashmir art pieces enhance spaces with exquisitely authentic rugs.</blockquote>

          <p>Our collection includes rugs from Kashmir, Persia, Turkey, Central Asia, the Caucasus and Spain, alongside modern hand-knotted rugs. Some pieces are heritage; others are made for everyday floors and everyday wear.</p>

          <h2 id="visit">How to buy from the counter</h2>
          <p>Visit the shop and we will unfold a few pieces and compare them with you. If you cannot come in person, call or WhatsApp <a href="tel:+919840168196">+91 98401 68196</a> or message us on Instagram at <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">@kashmir_emporium_chennai</a>. We can arrange an online call for product viewing or approval before you decide.</p>
          <p>Every piece travels with a craft passport, ready pieces carry a 7-day return window, and we ship worldwide from Chennai. Payments by UPI are accepted.</p>

          <a class="text-link" href="/theexstudio001-yra.github.io/about">Read more about the shop</a>

          <div class="article-shop">
            <h2>Shop the story</h2>
            <div class="product-grid">
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/theexstudio001-yra.github.io/product?piece=kani-indigo" aria-label="View Kani Pashmina Shawl, Indigo Boteh">
              <img src="/theexstudio001-yra.github.io/assets/opt/shawl.webp" alt="A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border." loading="lazy">
              <span class="product-badge">Kani</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="kani-indigo" aria-label="Save Kani Pashmina Shawl, Indigo Boteh to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, Kani weave</p>
            <h3 class="product-name"><a href="/theexstudio001-yra.github.io/product?piece=kani-indigo">Kani Pashmina Shawl, Indigo Boteh</a></h3>
            <p class="product-price">₹57,000</p>
            <p class="product-ship">Ships from Chennai</p>
            <button class="card-add" type="button" data-card-add="kani-indigo" data-variant="Indigo">Add to bag</button>
          </div>
        </article>
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/theexstudio001-yra.github.io/product?piece=handwoven-natural" aria-label="View Handwoven Pashmina Wrap, Natural">
              <img src="/theexstudio001-yra.github.io/assets/opt/handwoven-pashmina.webp" alt="Close-up of a natural undyed handwoven pashmina shawl and its fringe." loading="lazy">
              <span class="product-badge">Handloom</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="handwoven-natural" aria-label="Save Handwoven Pashmina Wrap, Natural to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, handloom weave</p>
            <h3 class="product-name"><a href="/theexstudio001-yra.github.io/product?piece=handwoven-natural">Handwoven Pashmina Wrap, Natural</a></h3>
            <p class="product-price">₹18,900</p>
            <p class="product-ship">Ships from Chennai</p>
            <button class="card-add" type="button" data-card-add="handwoven-natural" data-variant="Natural">Add to bag</button>
          </div>
        </article>
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/theexstudio001-yra.github.io/product?piece=embroidered-ivory" aria-label="View Embroidered Pashmina Shawl, Ivory Vine">
              <img src="/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp" alt="An embroidered pashmina shawl in pale ivory with fine floral borders." loading="lazy">
              <span class="product-badge">Sozni</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="embroidered-ivory" aria-label="Save Embroidered Pashmina Shawl, Ivory Vine to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, Sozni embroidery</p>
            <h3 class="product-name"><a href="/theexstudio001-yra.github.io/product?piece=embroidered-ivory">Embroidered Pashmina Shawl, Ivory Vine</a></h3>
            <p class="product-price">₹28,500</p>
            <p class="product-ship">Ships from Chennai</p>
            <button class="card-add" type="button" data-card-add="embroidered-ivory" data-variant="Ivory">Add to bag</button>
          </div>
        </article>
            </div>
          </div>

          <div class="article-next">
            <p>Next story</p>
            <a href="/theexstudio001-yra.github.io/journal/carpets">What we keep from Kashmir <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
          </div>
        </article>

        <aside class="journal-aside">
          <div class="journal-toc">
            <h2>In this story</h2>
            <a href="#roots">A family trade from Kashmir</a>
            <a href="#counter">First floor, Second Phase</a>
            <a href="#visit">How to buy from the counter</a>
            <a href="/theexstudio001-yra.github.io/collection">Shop the collection</a>
          </div>
          <div class="journal-shop">
            <h2>From the counter</h2>
            <p>More than 140 pieces, chosen at Spencer Plaza. Prices and availability are confirmed by phone.</p>
            <a class="btn btn--sm" href="/theexstudio001-yra.github.io/collection">Shop all pieces</a>
          </div>
        </aside>
      </div>
    </section>

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,journalCarpets:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>What we keep from Kashmir | Kashmir Emporium</title>
  <meta name="description" content="How Kashmir Emporium chooses pashmina, carpets, papier-mâché and walnut at Spencer Plaza, Chennai — craft passport, shipping and returns.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="What we keep from Kashmir | Kashmir Emporium">
  <meta property="og:description" content="How Kashmir Emporium chooses pashmina, carpets, papier-mâché and walnut at Spencer Plaza, Chennai — craft passport, shipping and returns.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  <div class="reading-progress" data-reading-progress></div>
    <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><a href="/theexstudio001-yra.github.io/journal">Stories</a><span>/</span><span>What we keep from Kashmir</span>
    </div>
    <section class="article-header wrap">
      <h1>What we keep from Kashmir.</h1>
      <p class="article-dek">Pashmina, carpets, papier-mâché and walnut — how each piece is chosen, checked and packed at our Spencer Plaza counter.</p>
      <div class="article-meta"><span>Crafts · The collection</span><span>6 min read</span><span>Chennai</span></div>
    </section>
    <figure class="article-hero wrap">
      <img src="/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp" alt="A dark-ground Kashmir carpet with a dense floral border." width="1600" height="1000">
      <figcaption>A Kashmir Durbar carpet, late 19th century. Reference image: Wikimedia Commons.</figcaption>
    </figure>

    <section class="journal-page wrap">
      <div class="journal-layout">
        <article class="article">
          <p class="article-lede">Every piece in the shop has been handpicked at Spencer Plaza. We do not stock everything — we keep what we can explain, stand behind and care for.</p>

          <h2 id="choosing">Chosen at the counter</h2>
          <p>Our work follows six steps. We select materials and fibres carefully. We work with traditional Kashmiri weaving and embroidery techniques, through skilled artisans whose designs carry the craft forward. Every shawl and carpet is inspected for finishing, design and overall quality before it is packed, and then packed securely and sent to your door.</p>
          <p>When a piece arrives at the shop, it is unfolded, turned over and looked at in daylight. If we would not put it in our own home, it does not go on the shelf.</p>

          <figure>
            <img src="/theexstudio001-yra.github.io/assets/opt/weaver-painting.webp" alt="A historical painting of a shawl weaver's shop with bolts of cloth and seated weavers." loading="lazy">
            <figcaption>A shawl weaver's shop, likely Amritsar, ca. 1874–75. Reference image: Wikimedia Commons.</figcaption>
          </figure>

          <h2 id="crafts">What we keep</h2>
          <p><strong>Pashmina and Kani shawls.</strong> Plain handloom pashmina, Kani shawls where the pattern is woven in with small wooden sticks, and Sozni embroidery worked finely on both sides. Start with a wrap or shawl you will actually wear; the counter can show you the weight and drape side by side.</p>
          <p><strong>Carpets and rugs.</strong> Hand-knotted silk and wool carpets, including millefleur and durbar patterns, alongside rugs from Kashmir, Persia, Turkey, Central Asia, the Caucasus and Spain. Some are heritage pieces; others are modern hand-knotted rugs made for daily life.</p>
          <p><strong>Papier-mâché and walnut wood.</strong> Hand-painted papier-mâché keepsake and dome boxes, and walnut wood carving such as our Chinar Leaf piece. <strong>Throws and jewellery</strong> complete the range for a room or an outfit.</p>

          <blockquote>Our Pride, Passion and Purpose: authentic Kashmir crafts, honest advice and a shop you can call before you buy.</blockquote>

          <figure>
            <img src="/theexstudio001-yra.github.io/assets/opt/woodcarving.webp" alt="Kashmiri walnut wood carving and papier-mâché objects on display." loading="lazy">
            <figcaption>Walnut wood carving and papier-mâché at the counter. Reference image: Wikimedia Commons.</figcaption>
          </figure>

          <h2 id="passport">Craft passport, shipping and returns</h2>
          <p>Every piece leaves the shop with a craft passport. Ready pieces carry a 7-day return window, payments by UPI are accepted, and we ship worldwide from Chennai. If you are choosing for a particular room, bring the measurements and a photo of the light — it is easier than guessing. We also offer online calls for product viewing and approval.</p>
          <p>Prices run from under ₹25,000 for smaller pieces to heritage carpets and shawls on request. Call or WhatsApp <a href="tel:+919840168196">+91 98401 68196</a> and we will confirm price and availability from the counter.</p>

          <a class="text-link" href="/theexstudio001-yra.github.io/collection?craft=carpets">See the carpets in the collection</a>

          <div class="article-shop">
            <h2>Shop the story</h2>
            <div class="product-grid">
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/theexstudio001-yra.github.io/product?piece=carpet-millefleur" aria-label="View Hand-Knotted Silk Carpet, Millefleur">
              <img src="/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp" alt="A hand-knotted carpet with a dark field and a dense millefleur floral border." loading="lazy">
              <span class="product-badge">Silk</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="carpet-millefleur" aria-label="Save Hand-Knotted Silk Carpet, Millefleur to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, hand-knotted</p>
            <h3 class="product-name"><a href="/theexstudio001-yra.github.io/product?piece=carpet-millefleur">Hand-Knotted Silk Carpet, Millefleur</a></h3>
            <p class="product-price">Price on request</p>
            <p class="product-ship">Ships from Chennai</p>
            <a class="card-add card-add--ghost" href="/theexstudio001-yra.github.io/product?piece=carpet-millefleur">Enquire</a>
          </div>
        </article>
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/theexstudio001-yra.github.io/product?piece=kani-indigo" aria-label="View Kani Pashmina Shawl, Indigo Boteh">
              <img src="/theexstudio001-yra.github.io/assets/opt/shawl.webp" alt="A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border." loading="lazy">
              <span class="product-badge">Kani</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="kani-indigo" aria-label="Save Kani Pashmina Shawl, Indigo Boteh to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, Kani weave</p>
            <h3 class="product-name"><a href="/theexstudio001-yra.github.io/product?piece=kani-indigo">Kani Pashmina Shawl, Indigo Boteh</a></h3>
            <p class="product-price">₹57,000</p>
            <p class="product-ship">Ships from Chennai</p>
            <button class="card-add" type="button" data-card-add="kani-indigo" data-variant="Indigo">Add to bag</button>
          </div>
        </article>
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/theexstudio001-yra.github.io/product?piece=walnut-chinar" aria-label="View Walnut Wood Carving, Chinar Leaf">
              <img src="/theexstudio001-yra.github.io/assets/opt/woodcarving.webp" alt="Kashmiri walnut wood carving and papier-mâché objects on display." loading="lazy">
              <span class="product-badge">Walnut</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="walnut-chinar" aria-label="Save Walnut Wood Carving, Chinar Leaf to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, hand-carved</p>
            <h3 class="product-name"><a href="/theexstudio001-yra.github.io/product?piece=walnut-chinar">Walnut Wood Carving, Chinar Leaf</a></h3>
            <p class="product-price">₹5,600</p>
            <p class="product-ship">Ships from Chennai</p>
            <button class="card-add" type="button" data-card-add="walnut-chinar" data-variant="Natural">Add to bag</button>
          </div>
        </article>
            </div>
          </div>

          <div class="article-next">
            <p>Next story</p>
            <a href="/theexstudio001-yra.github.io/journal/pashmina">From Srinagar to Spencer Plaza <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
          </div>
        </article>

        <aside class="journal-aside">
          <div class="journal-toc">
            <h2>In this story</h2>
            <a href="#choosing">Chosen at the counter</a>
            <a href="#crafts">What we keep</a>
            <a href="#passport">Craft passport, shipping and returns</a>
            <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Shop carpets</a>
          </div>
          <div class="journal-shop">
            <h2>From the counter</h2>
            <p>More than 140 pieces, chosen at Spencer Plaza. Prices and availability are confirmed by phone.</p>
            <a class="btn btn--sm" href="/theexstudio001-yra.github.io/collection">Shop all pieces</a>
          </div>
        </aside>
      </div>
    </section>

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,faq:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Frequently Asked Questions | Kashmir Emporium</title>
  <meta name="description" content="Answers to frequently asked questions about Kashmir Emporium products, authenticity, orders, payments, shipping, returns, refunds, care and customer support.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Frequently Asked Questions | Kashmir Emporium">
  <meta property="og:description" content="Answers to frequently asked questions about Kashmir Emporium products, authenticity, orders, payments, shipping, returns, refunds, care and customer support.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

      <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>FAQ</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">Kashmir Emporium</p>
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about our Kashmiri shawls, orders and services.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap legal-layout">
        <aside class="legal-toc">
          <h2>On this page</h2>
          <a href="#products-authenticity">1. Products &amp; Authenticity</a>
          <a href="#orders-payments">2. Orders &amp; Payments</a>
          <a href="#shipping-delivery">3. Shipping &amp; Delivery</a>
          <a href="#returns-refunds">4. Returns &amp; Refunds</a>
          <a href="#care-maintenance">5. Care &amp; Maintenance</a>
          <a href="#account-support">6. Account &amp; Customer Support</a>
        </aside>
        <div class="panel-card faq-panel">
          <section class="faq-group" id="products-authenticity">
            <h2>1. Products &amp; Authenticity</h2>
            <details class="faq-item" open>
              <summary>Q1. What types of shawls do you offer?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>We offer a collection of Kashmiri shawls, including Pashmina, embroidered, woollen and traditional handcrafted shawls.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q2. Are your shawls handmade?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Our collection includes traditional handcrafted pieces and other selected designs. Please check the individual product description for details.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q3. How can I know the authenticity of a Pashmina shawl?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Please refer to the product description and any authenticity documentation provided with the product.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q4. Will the actual product look exactly like the website image?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Slight colour variations may occur due to lighting, photography and screen settings.</p></div></div>
            </details>
          </section>

          <section class="faq-group" id="orders-payments">
            <h2>2. Orders &amp; Payments</h2>
            <details class="faq-item">
              <summary>Q5. How can I place an order?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Select your favourite shawl, add it to your shopping bag, proceed to checkout and complete your payment.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q6. Can I modify my order after placing it?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Please contact our customer support team as soon as possible. Changes depend on the order processing status.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q7. Which payment methods are accepted?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Available payment methods will be displayed during checkout.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q8. Will I receive an order confirmation?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Yes, an order confirmation will be sent to your registered email or phone number.</p></div></div>
            </details>
          </section>

          <section class="faq-group" id="shipping-delivery">
            <h2>3. Shipping &amp; Delivery</h2>
            <details class="faq-item">
              <summary>Q9. How long does delivery take?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Delivery timelines depend on your location and are displayed during checkout or in our Shipping &amp; Returns policy.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q10. Do you offer international shipping?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>International shipping availability will be displayed during checkout.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q11. How can I track my order?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Visit the Track an Order page and enter your order details.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q12. What should I do if my order is delayed?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Contact our customer support team with your Order ID for assistance.</p></div></div>
            </details>
          </section>

          <section class="faq-group" id="returns-refunds">
            <h2>4. Returns &amp; Refunds</h2>
            <details class="faq-item">
              <summary>Q13. Can I return my shawl?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Eligible products can be returned according to our Returns Policy.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q14. Can I exchange my product?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Exchange requests are subject to eligibility and product availability.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q15. How long does a refund take?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Approved refunds are generally processed within the timeline mentioned in our Refund Policy.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q16. What if I receive a damaged product?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Contact our support team with your Order ID and clear product photographs.</p></div></div>
            </details>
          </section>

          <section class="faq-group" id="care-maintenance">
            <h2>5. Care &amp; Maintenance</h2>
            <details class="faq-item">
              <summary>Q17. How should I care for my Kashmiri shawl?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Follow the care instructions provided with your product. Delicate Pashmina and embroidered shawls may require professional dry cleaning.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q18. How should I store my shawl?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Store it clean and completely dry in a breathable fabric bag, away from moisture and direct sunlight.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q19. Can I iron my shawl?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Avoid direct high heat. Follow the product-specific care instructions.</p></div></div>
            </details>
          </section>

          <section class="faq-group" id="account-support">
            <h2>6. Account &amp; Customer Support</h2>
            <details class="faq-item">
              <summary>Q20. Do I need an account to place an order?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Follow the checkout options available on our website. Guest checkout may be available if enabled.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q21. How can I reset my password?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Select Forgot Password on the login page and follow the instructions.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Q22. How can I contact Kashmir Emporium?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Visit our Contact Us page for customer support details.</p></div></div>
            </details>
          </section>
        </div>
      </div>
    </section>

    <section class="about-cta wrap">
      <div class="about-cta-inner">
        <div><p class="eyebrow">Still have questions?</p><h2>We're happy to help you.</h2><p>Contact Kashmir Emporium through our Contact Us page.</p></div>
        <div class="cta-actions"><a class="btn" href="/theexstudio001-yra.github.io/contact">Contact Us</a></div>
      </div>
    </section>


  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,care:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Care & Repair | Kashmir Emporium</title>
  <meta name="description" content="Care and repair guide for Kashmir Emporium shawls: cleaning, drying, storage, embroidery care, repair services and how to request a repair.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Care & Repair | Kashmir Emporium">
  <meta property="og:description" content="Care and repair guide for Kashmir Emporium shawls: cleaning, drying, storage, embroidery care, repair services and how to request a repair.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

      <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>Care &amp; Repair</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">Kashmir Emporium</p>
          <h1>Care &amp; Repair</h1>
          <p>Preserving the Beauty of Kashmiri Craftsmanship</p>
        </div>
      </div>
    </section>

    <section class="legal-stage wrap">
      <div class="legal-layout">
        <aside class="legal-toc">
          <h2>Contents</h2>
          <a href="#shawl-care">1. How to Care for Your Shawl</a>
          <a href="#embroidery-care">2. Embroidery Care</a>
          <a href="#repair-services">3. Repair Services</a>
          <a href="#request-repair">4. Request a Repair</a>
          <a href="#important-information">5. Important Information</a>
          <a href="#our-promise">Our Promise</a>
        </aside>
        <article class="legal-body">
          <p>Every Kashmir Emporium shawl is a piece of art. With proper care and gentle handling, you can preserve its beauty, softness and craftsmanship for years to come.</p>

          <h2 id="shawl-care">1. How to Care for Your Shawl</h2>
          <h3>Gentle Handling</h3>
          <ul>
            <li>Handle your shawl with clean, dry hands.</li>
            <li>Avoid pulling delicate threads or embroidery.</li>
            <li>Keep away from rough surfaces and sharp objects.</li>
          </ul>
          <h3>Cleaning</h3>
          <ul>
            <li>Professional dry cleaning is recommended for delicate Pashmina and embroidered shawls.</li>
            <li>Avoid harsh detergents and bleach.</li>
            <li>Do not scrub or wring the fabric.</li>
            <li>Always follow the care instructions provided with your product.</li>
          </ul>
          <h3>Drying</h3>
          <ul>
            <li>Avoid direct sunlight for long periods.</li>
            <li>Do not tumble dry.</li>
            <li>Lay the shawl flat on a clean, dry surface when appropriate.</li>
          </ul>
          <h3>Storage</h3>
          <ul>
            <li>Store in a clean, dry and breathable fabric bag.</li>
            <li>Avoid damp places and excessive humidity.</li>
            <li>Fold gently and refold occasionally.</li>
            <li>Keep away from perfumes, sprays and direct heat.</li>
          </ul>

          <h2 id="embroidery-care">2. Embroidery Care</h2>
          <p>Our embroidered shawls require extra attention.</p>
          <ul>
            <li>Avoid snagging embroidery on jewellery or sharp accessories.</li>
            <li>Do not pull loose threads.</li>
            <li>Avoid excessive friction.</li>
            <li>Store embroidered shawls separately from rough fabrics.</li>
          </ul>

          <h2 id="repair-services">3. Repair Services</h2>
          <p>We understand that treasured shawls may need occasional care and restoration.</p>
          <p>Kashmir Emporium offers assistance for eligible repair enquiries, subject to product condition and service availability.</p>
          <p>Our repair assistance may include:</p>
          <ul>
            <li>Minor thread repairs.</li>
            <li>Loose embroidery assistance.</li>
            <li>Small fabric damage assessment.</li>
            <li>Tassel and fringe repair assessment.</li>
            <li>Guidance on professional shawl restoration.</li>
          </ul>
          <p>Repair services, charges and turnaround times will be confirmed after inspection.</p>

          <h2 id="request-repair">4. Request a Repair</h2>
          <p>If your shawl needs attention, please contact our team.</p>
          <h3>Repair Request Details</h3>
          <ul>
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Phone Number</li>
            <li>Order ID</li>
            <li>Product Name</li>
            <li>Type of Repair</li>
            <li>Description of the Issue</li>
            <li>Upload Product Images</li>
          </ul>
          <p>Our customer care team will review your request and contact you with the next steps.</p>

          <h2 id="important-information">5. Important Information</h2>
          <ul>
            <li>Repair approval depends on product condition.</li>
            <li>Repair charges may apply.</li>
            <li>Repair timelines depend on the nature of the damage.</li>
            <li>Please do not send your product before receiving instructions from our team.</li>
            <li>Normal wear and tear may not qualify for complimentary repair.</li>
          </ul>

          <h2 id="our-promise">Our Promise</h2>
          <p>At Kashmir Emporium, we believe every shawl deserves thoughtful care. Our aim is to help preserve the beauty, artistry and tradition woven into every piece.</p>
          <p class="care-signature"><strong>Kashmir Emporium – A Tradition Woven with Love.</strong></p>
        </article>
      </div>
    </section>


  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,shipping:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shipping & Returns | Kashmir Emporium</title>
  <meta name="description" content="Shipping and returns policy for Kashmir Emporium: dispatch times, delivery windows, packaging, returns, exchanges, refunds and customer support.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Shipping & Returns | Kashmir Emporium">
  <meta property="og:description" content="Shipping and returns policy for Kashmir Emporium: dispatch times, delivery windows, packaging, returns, exchanges, refunds and customer support.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

      <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>Shipping &amp; Returns</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">Kashmir Emporium</p>
          <h1>Shipping &amp; Returns</h1>
          <p>Every shawl carries a story. We make sure it reaches you with care.</p>
        </div>
      </div>
    </section>

    <section class="section section--white shipping-highlights">
      <div class="wrap">
        <div class="about-values about-values--four">
          <div class="about-value"><span class="about-value-label">01</span><h3>Secure Packaging</h3><p>Carefully packed for delivery.</p></div>
          <div class="about-value"><span class="about-value-label">02</span><h3>Order Tracking</h3><p>Track your parcel online.</p></div>
          <div class="about-value"><span class="about-value-label">03</span><h3>Easy Returns</h3><p>Eligible products can be returned.</p></div>
          <div class="about-value"><span class="about-value-label">04</span><h3>Customer Support</h3><p>We're here to help.</p></div>
        </div>
      </div>
    </section>

    <section class="legal-stage wrap shipping-policy-stage">
      <div class="legal-layout">
        <aside class="legal-toc">
          <h2>Contents</h2>
          <a href="#shipping-policy">1. Shipping Policy</a>
          <a href="#packaging-safety">2. Packaging &amp; Product Safety</a>
          <a href="#return-policy">3. Return Policy</a>
          <a href="#exchange-policy">4. Exchange Policy</a>
          <a href="#refund-policy">5. Refund Policy</a>
          <a href="#order-cancellation">6. Order Cancellation</a>
          <a href="#damaged-incorrect">7. Damaged or Incorrect Products</a>
          <a href="#delayed-undelivered">8. Delayed or Undelivered Orders</a>
          <a href="#international-shipping">9. International Shipping</a>
          <a href="#contact-support">10. Contact &amp; Customer Support</a>
        </aside>
        <article class="legal-body">
          <p>At Kashmir Emporium, every shawl represents the beauty of Kashmiri craftsmanship, tradition and artistry. We take special care in preparing and delivering your order.</p>
          <p>Our goal is to ensure that your shopping experience is smooth, secure and convenient.</p>

          <h2 id="shipping-policy">1. Shipping Policy</h2>
          <p>We aim to deliver every order safely and in excellent condition.</p>
          <h3>Order Processing</h3>
          <ul>
            <li>Orders are generally processed within 1–3 business days after successful payment.</li>
            <li>Orders placed on Sundays or public holidays may be processed on the next working day.</li>
            <li>Each product is checked and carefully packed before dispatch.</li>
            <li>You will receive an order confirmation after placing your order.</li>
            <li>A shipping confirmation with tracking details will be shared once your order is dispatched.</li>
          </ul>
          <h3>Delivery Time</h3>
          <p>Estimated delivery timelines:</p>
          <div class="rate-table-wrap">
            <table class="rate-table">
              <thead>
                <tr><th>Delivery Location</th><th>Estimated Time</th></tr>
              </thead>
              <tbody>
                <tr><td>Within India – Major Cities</td><td>3–7 business days</td></tr>
                <tr><td>Other Indian Locations</td><td>5–10 business days</td></tr>
                <tr><td>Remote / Difficult-to-Reach Areas</td><td>7–12 business days</td></tr>
                <tr><td>International Orders</td><td>10–20 business days</td></tr>
              </tbody>
            </table>
          </div>
          <p class="legal-note">Delivery times are estimates and may vary depending on courier availability, location, weather, customs clearance and other circumstances.</p>
          <h3>Shipping Charges</h3>
          <ul>
            <li>Shipping charges will be displayed during checkout before payment.</li>
            <li>Any free-shipping offer will be clearly mentioned on the website.</li>
            <li>Additional charges, if applicable, will be shown before order confirmation.</li>
            <li>International customers may be responsible for applicable customs duties, import taxes and other local charges.</li>
          </ul>
          <h3>Order Tracking</h3>
          <p>Once your order has been dispatched:</p>
          <ol>
            <li>You will receive a tracking number.</li>
            <li>Open the Track an Order page.</li>
            <li>Enter your Order ID and registered email or phone number.</li>
            <li>View your shipment status.</li>
          </ol>

          <h2 id="packaging-safety">2. Packaging &amp; Product Safety</h2>
          <p>We understand the value of every Kashmiri shawl.</p>
          <p>Therefore:</p>
          <ul>
            <li>Products are inspected before dispatch.</li>
            <li>Shawls are folded carefully.</li>
            <li>Suitable protective packaging is used.</li>
            <li>Embroidered and delicate products receive additional care.</li>
            <li>Orders are packed to reduce the risk of damage during transportation.</li>
          </ul>

          <h2 id="return-policy">3. Return Policy</h2>
          <p>We want you to be happy with your purchase.</p>
          <p>Eligible products may be returned within 7 calendar days from the date of delivery.</p>
          <h3>Return Eligibility</h3>
          <p>A return request may be accepted if:</p>
          <ul>
            <li>You received a damaged product.</li>
            <li>You received a defective product.</li>
            <li>The product is different from what you ordered.</li>
            <li>The product does not match its description.</li>
            <li>You received an incorrect item.</li>
          </ul>
          <p>For a change-of-mind return, the product must:</p>
          <ul>
            <li>Be unused and unworn.</li>
            <li>Be in its original condition.</li>
            <li>Have all original tags and packaging.</li>
            <li>Include any accessories or certificates supplied with it.</li>
          </ul>
          <p>Products that are personalised or specially customised may not qualify for change-of-mind returns. This does not affect your legal rights where a product is defective, deficient, spurious or not as described.</p>
          <h3>How to Request a Return</h3>
          <ol>
            <li>Visit our Contact Us or Returns page.</li>
            <li>Enter your Order ID.</li>
            <li>Select the reason for return.</li>
            <li>Upload photographs of the product if relevant.</li>
            <li>Submit your request.</li>
            <li>Our customer support team will review your request and provide return instructions.</li>
          </ol>
          <p>Please wait for return instructions before sending a product back.</p>

          <h2 id="exchange-policy">4. Exchange Policy</h2>
          <p>Exchange requests may be accepted for eligible products, subject to stock availability.</p>
          <p>Exchange may be requested when:</p>
          <ul>
            <li>The wrong product was delivered.</li>
            <li>The product arrived damaged.</li>
            <li>An eligible product has a manufacturing defect.</li>
          </ul>
          <p>Contact our customer support team with your Order ID and product details.</p>

          <h2 id="refund-policy">5. Refund Policy</h2>
          <p>Once an approved return reaches us, the product will be inspected.</p>
          <p>After the return is approved:</p>
          <ul>
            <li>Prepaid orders will generally be refunded to the original payment method.</li>
            <li>For Cash on Delivery orders, refund arrangements will be communicated by our support team.</li>
            <li>Refund processing will generally take 5–7 business days after approval, subject to the payment provider and bank.</li>
            <li>Any applicable refund status will be shared with the customer.</li>
          </ul>
          <p>Shipping charges, if any, will be refunded according to the applicable return reason and policy.</p>

          <h2 id="order-cancellation">6. Order Cancellation</h2>
          <p>Customers may request cancellation before the order is dispatched.</p>
          <p>Once an order has been dispatched, cancellation may no longer be possible through the normal cancellation process. Customers may contact support for assistance.</p>
          <p>Approved prepaid cancellations will be refunded through the applicable payment method.</p>
          <p>No unfair cancellation charges will be imposed.</p>

          <h2 id="damaged-incorrect">7. Damaged or Incorrect Products</h2>
          <p>If your order arrives damaged or incorrect:</p>
          <ol>
            <li>Contact us as soon as reasonably possible.</li>
            <li>Share your Order ID.</li>
            <li>Provide clear photographs of the product and packaging.</li>
            <li>Our team will review the issue.</li>
            <li>We will arrange an appropriate resolution, such as replacement, return or refund, as applicable.</li>
          </ol>
          <p>Please retain the original packaging until the issue is resolved.</p>

          <h2 id="delayed-undelivered">8. Delayed or Undelivered Orders</h2>
          <p>If your order is delayed:</p>
          <ul>
            <li>Check your tracking information.</li>
            <li>Contact our support team if tracking is not updated.</li>
            <li>We will coordinate with the courier partner.</li>
            <li>We will assist you in resolving delivery issues.</li>
          </ul>
          <p>Delivery delays caused by circumstances beyond our control may affect estimated delivery dates. Your applicable consumer rights remain unaffected.</p>

          <h2 id="international-shipping">9. International Shipping</h2>
          <p>International orders may be subject to:</p>
          <ul>
            <li>Customs duties.</li>
            <li>Import taxes.</li>
            <li>Local delivery charges.</li>
            <li>Customs inspections.</li>
            <li>Country-specific import restrictions.</li>
          </ul>
          <p>Any applicable customs charges and responsibilities will be communicated as clearly as possible before purchase.</p>

          <h2 id="contact-support">10. Contact &amp; Customer Support</h2>
          <p>For shipping, returns, exchanges and refund assistance:</p>
          <ul>
            <li><strong>Email:</strong> <a href="mailto:shibiramarts@hotmail.com">shibiramarts@hotmail.com</a></li>
            <li><strong>Phone:</strong> <a href="tel:+919840168196">+91 98401 68196</a></li>
            <li><strong>Business Address:</strong> F 110 &amp; F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002</li>
            <li><strong>Customer Support Hours:</strong> Daily, 9:30am–9:00pm</li>
            <li><strong>Grievance Officer:</strong> [Name and Designation]</li>
            <li><strong>Grievance Email:</strong> [Official Grievance Email]</li>
          </ul>
          <p>We aim to acknowledge consumer complaints within 48 hours and resolve them within the applicable legal timeline.</p>
        </article>
      </div>
    </section>


  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,terms:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Terms & Conditions | Kashmir Emporium</title>
  <meta name="description" content="Terms and conditions for Kashmir Emporium: website usage, products, pricing, payments, orders, shipping, returns, intellectual property, privacy and contact information.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Terms & Conditions | Kashmir Emporium">
  <meta property="og:description" content="Terms and conditions for Kashmir Emporium: website usage, products, pricing, payments, orders, shipping, returns, intellectual property, privacy and contact information.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

      <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>Terms</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">Kashmir Emporium</p>
          <h1>Terms &amp; Conditions</h1>
          <p>Welcome to Kashmir Emporium. By accessing or using our website, you agree to the following Terms &amp; Conditions. Please read them carefully before making a purchase.</p>
        </div>
      </div>
    </section>

    <section class="legal-stage wrap">
      <div class="legal-layout">
        <aside class="legal-toc">
          <h2>Contents</h2>
          <a href="#website-usage">1. Website Usage</a>
          <a href="#products-descriptions">2. Products &amp; Descriptions</a>
          <a href="#pricing-payments">3. Pricing &amp; Payments</a>
          <a href="#orders-confirmation">4. Orders &amp; Confirmation</a>
          <a href="#shipping-delivery">5. Shipping &amp; Delivery</a>
          <a href="#returns-exchanges-refunds">6. Returns, Exchanges &amp; Refunds</a>
          <a href="#intellectual-property">7. Intellectual Property</a>
          <a href="#user-accounts">8. User Accounts</a>
          <a href="#privacy-security">9. Privacy &amp; Security</a>
          <a href="#product-authenticity">10. Product Authenticity</a>
          <a href="#limitation-liability">11. Limitation of Liability</a>
          <a href="#changes-to-terms">12. Changes to Terms</a>
          <a href="#governing-law">13. Governing Law</a>
          <a href="#contact-information">14. Contact Information</a>
        </aside>
        <article class="legal-body">
          <p class="legal-note">Last Updated: 24 December 2026</p>

          <h2 id="website-usage">1. Website Usage</h2>
          <ul>
            <li>Users must use this website for lawful purposes only.</li>
            <li>You must not misuse, damage or disrupt the website.</li>
            <li>All website content is protected by applicable intellectual property laws.</li>
          </ul>

          <h2 id="products-descriptions">2. Products &amp; Descriptions</h2>
          <ul>
            <li>We aim to display accurate product descriptions, images and details.</li>
            <li>Colours may vary slightly due to screen settings and lighting.</li>
            <li>Product availability is subject to stock.</li>
          </ul>

          <h2 id="pricing-payments">3. Pricing &amp; Payments</h2>
          <ul>
            <li>All product prices are displayed in the selected currency.</li>
            <li>Prices may change without prior notice.</li>
            <li>Orders are subject to successful payment confirmation.</li>
            <li>Applicable taxes and delivery charges will be displayed at checkout.</li>
          </ul>

          <h2 id="orders-confirmation">4. Orders &amp; Confirmation</h2>
          <ul>
            <li>Customers must provide accurate contact and delivery details.</li>
            <li>Order confirmation will be sent after successful placement.</li>
            <li>Kashmir Emporium reserves the right to cancel orders for valid reasons, subject to applicable law.</li>
          </ul>

          <h2 id="shipping-delivery">5. Shipping &amp; Delivery</h2>
          <ul>
            <li>Orders will be processed and dispatched according to our <a href="/theexstudio001-yra.github.io/shipping">Shipping Policy</a>.</li>
            <li>Delivery timelines are estimates and may vary by location.</li>
            <li>Customers can track eligible orders through our <a href="/theexstudio001-yra.github.io/order">Track an Order</a> page.</li>
          </ul>

          <h2 id="returns-exchanges-refunds">6. Returns, Exchanges &amp; Refunds</h2>
          <ul>
            <li>Returns, exchanges and refunds are governed by our <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; Returns Policy</a>.</li>
            <li>Customers must follow the applicable return procedure.</li>
            <li>Defective, damaged or incorrectly delivered products will be handled according to applicable consumer laws.</li>
          </ul>

          <h2 id="intellectual-property">7. Intellectual Property</h2>
          <p>All website content, including logos, photographs, designs, text, graphics and product descriptions, belongs to Kashmir Emporium or its respective rights holders.</p>
          <p>Unauthorised copying, reproduction or commercial use is prohibited.</p>

          <h2 id="user-accounts">8. User Accounts</h2>
          <ul>
            <li>Customers are responsible for maintaining the confidentiality of their login details.</li>
            <li>Information provided during registration must be accurate.</li>
            <li>Any suspicious account activity should be reported to customer support.</li>
          </ul>

          <h2 id="privacy-security">9. Privacy &amp; Security</h2>
          <p>Customer information is handled according to our <a href="/theexstudio001-yra.github.io/privacy">Privacy Policy</a>. We take reasonable measures to protect personal information and secure transactions.</p>

          <h2 id="product-authenticity">10. Product Authenticity</h2>
          <p>Product descriptions and authenticity claims will be based on the actual characteristics and supporting documentation of the products offered. Customers can contact us for product-related information.</p>

          <h2 id="limitation-liability">11. Limitation of Liability</h2>
          <p>Kashmir Emporium will take reasonable steps to maintain website availability and accurate information. Nothing in these Terms excludes or limits any consumer rights or liability that cannot legally be excluded.</p>

          <h2 id="changes-to-terms">12. Changes to Terms</h2>
          <p>Kashmir Emporium may update these Terms &amp; Conditions when necessary. Updated terms will be published on this page with a revised date.</p>

          <h2 id="governing-law">13. Governing Law</h2>
          <p>These Terms &amp; Conditions are governed by the applicable laws of India. Any disputes will be handled by the competent courts having jurisdiction, subject to applicable law.</p>

          <h2 id="contact-information">14. Contact Information</h2>
          <p>For questions regarding these Terms &amp; Conditions, contact us:</p>
          <ul>
            <li><strong>Brand:</strong> Kashmir Emporium</li>
            <li><strong>Email:</strong> <a href="mailto:shibiramarts@hotmail.com">shibiramarts@hotmail.com</a></li>
            <li><strong>Phone:</strong> <a href="tel:+919840168196">+91 98401 68196</a></li>
            <li><strong>Address:</strong> F 110 &amp; F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002</li>
          </ul>

          <p class="care-signature"><strong>Kashmir Emporium – A Tradition Woven with Love.</strong></p>
        </article>
      </div>
    </section>


  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,privacy:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Privacy Policy | Kashmir Emporium</title>
  <meta name="description" content="Kashmir Emporium Privacy Policy: information we collect, how we use it, payment security, cookies, sharing, data protection, your privacy rights and contact details.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Privacy Policy | Kashmir Emporium">
  <meta property="og:description" content="Kashmir Emporium Privacy Policy: information we collect, how we use it, payment security, cookies, sharing, data protection, your privacy rights and contact details.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

      <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>Privacy</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">Kashmir Emporium</p>
          <h1>Privacy Policy</h1>
          <p>At Kashmir Emporium, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store and protect your information when you visit or shop on our website.</p>
        </div>
      </div>
    </section>

    <section class="legal-stage wrap">
      <div class="legal-layout">
        <aside class="legal-toc">
          <h2>Contents</h2>
          <a href="#information-we-collect">1. Information We Collect</a>
          <a href="#how-we-use-your-information">2. How We Use Your Information</a>
          <a href="#payment-security">3. Payment Security</a>
          <a href="#cookies">4. Cookies</a>
          <a href="#sharing-of-information">5. Sharing of Information</a>
          <a href="#data-protection">6. Data Protection</a>
          <a href="#your-privacy-rights">7. Your Privacy Rights</a>
          <a href="#third-party-websites">8. Third-Party Websites</a>
          <a href="#childrens-privacy">9. Children's Privacy</a>
          <a href="#changes-to-this-privacy-policy">10. Changes to This Privacy Policy</a>
          <a href="#contact-us">11. Contact Us</a>
        </aside>
        <article class="legal-body">
          <p class="legal-note">Last Updated: 24 December 2026</p>

          <h2 id="information-we-collect">1. Information We Collect</h2>
          <p>We may collect the following information:</p>
          <ul>
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Billing and shipping address</li>
            <li>Order and purchase details</li>
            <li>Payment transaction details</li>
            <li>Website usage and browsing information</li>
          </ul>

          <h2 id="how-we-use-your-information">2. How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul>
            <li>Process and deliver your orders.</li>
            <li>Send order confirmations and updates.</li>
            <li>Provide customer support.</li>
            <li>Manage returns, refunds and exchanges.</li>
            <li>Improve our website and shopping experience.</li>
            <li>Send promotional updates where you have given consent.</li>
            <li>Prevent fraudulent transactions.</li>
          </ul>

          <h2 id="payment-security">3. Payment Security</h2>
          <p>Payments are processed through secure third-party payment providers. Kashmir Emporium does not store complete debit card, credit card or banking passwords on its website.</p>

          <h2 id="cookies">4. Cookies</h2>
          <p>Our website may use cookies to:</p>
          <ul>
            <li>Remember your shopping cart.</li>
            <li>Improve website performance.</li>
            <li>Understand website traffic.</li>
            <li>Provide a better browsing experience.</li>
          </ul>
          <p>You can manage cookies through your browser settings.</p>

          <h2 id="sharing-of-information">5. Sharing of Information</h2>
          <p>We do not sell your personal information. We may share necessary information with trusted service providers such as:</p>
          <ul>
            <li>Payment gateways</li>
            <li>Delivery and courier partners</li>
            <li>Website hosting providers</li>
            <li>Customer support services</li>
          </ul>
          <p>Information is shared only when necessary for business operations, legal compliance or providing our services.</p>

          <h2 id="data-protection">6. Data Protection</h2>
          <p>We take reasonable technical and organisational measures to protect customer information against unauthorised access, misuse, loss or disclosure.</p>

          <h2 id="your-privacy-rights">7. Your Privacy Rights</h2>
          <p>You may request to:</p>
          <ul>
            <li>Access your personal information.</li>
            <li>Correct inaccurate information.</li>
            <li>Update your account details.</li>
            <li>Request deletion of eligible personal information.</li>
            <li>Withdraw consent for promotional communications.</li>
          </ul>
          <p>Some information may need to be retained where required by law.</p>

          <h2 id="third-party-websites">8. Third-Party Websites</h2>
          <p>Our website may contain links to third-party websites. We are not responsible for their privacy policies or practices. Please review their policies before sharing personal information.</p>

          <h2 id="childrens-privacy">9. Children's Privacy</h2>
          <p>Our website is not intended for children under 18 to make purchases independently. We do not knowingly collect children's personal information without appropriate consent.</p>

          <h2 id="changes-to-this-privacy-policy">10. Changes to This Privacy Policy</h2>
          <p>Kashmir Emporium may update this Privacy Policy from time to time. Any changes will be published on this page with the updated effective date.</p>

          <h2 id="contact-us">11. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us:</p>
          <ul>
            <li><strong>Brand:</strong> Kashmir Emporium</li>
            <li><strong>Email:</strong> <a href="mailto:shibiramarts@hotmail.com">shibiramarts@hotmail.com</a></li>
            <li><strong>Phone:</strong> <a href="tel:+919840168196">+91 98401 68196</a></li>
            <li><strong>Address:</strong> F 110 &amp; F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002</li>
          </ul>

          <p class="care-signature"><strong>© Kashmir Emporium. All Rights Reserved.</strong></p>
        </article>
      </div>
    </section>


  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,order:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Track Your Order | Kashmir Emporium</title>
  <meta name="description" content="Track a Kashmir Emporium order: enter your Order ID and registered email address to check the status of your order.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Track Your Order | Kashmir Emporium">
  <meta property="og:description" content="Track a Kashmir Emporium order: enter your Order ID and registered email address to check the status of your order.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

      <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>Track an order</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">Kashmir Emporium</p>
          <h1>Track Your Order</h1>
          <p>Enter your Order ID and registered email address to check the status of your order.</p>
        </div>
      </div>
    </section>

    <section class="section order-track-section">
      <div class="wrap order-track-grid">
        <div class="panel-card order-track-card">
          <form class="order-track-form" data-order-form>
            <div class="field">
              <label for="order-id">Order ID</label>
              <input id="order-id" name="order_id" type="text" autocomplete="off" placeholder="Enter your order number" required>
            </div>
            <div class="field">
              <label for="order-email">Email Address</label>
              <input id="order-email" name="email" type="email" autocomplete="email" placeholder="Enter your registered email" required>
            </div>
            <button class="btn order-track-submit" type="submit">TRACK ORDER</button>
            <p class="order-track-help">Need help? <a href="/theexstudio001-yra.github.io/contact">Contact our customer support team</a>.</p>
          </form>
        </div>

        <div class="panel-card order-status-card">
          <h2>Order Status</h2>
          <ol class="order-timeline">
            <li class="order-step is-done"><span class="order-dot"></span><div><strong>Order Placed</strong></div></li>
            <li class="order-step is-done"><span class="order-dot"></span><div><strong>Order Confirmed</strong></div></li>
            <li class="order-step is-current"><span class="order-dot"></span><div><strong>Processing</strong></div></li>
            <li class="order-step"><span class="order-dot"></span><div><strong>Shipped</strong></div></li>
            <li class="order-step"><span class="order-dot"></span><div><strong>Out for Delivery</strong></div></li>
            <li class="order-step"><span class="order-dot"></span><div><strong>Delivered</strong></div></li>
          </ol>
        </div>
      </div>
    </section>


  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,process:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>How We Work | Kashmir Emporium</title>
  <meta name="description" content="How Kashmir Emporium works: selecting materials, traditional Kashmiri craftsmanship, skilled artisans, quality inspection, careful packaging and delivery to your doorstep.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="How We Work | Kashmir Emporium">
  <meta property="og:description" content="How Kashmir Emporium works: selecting materials, traditional Kashmiri craftsmanship, skilled artisans, quality inspection, careful packaging and delivery to your doorstep.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

      <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>How we work</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">How We Work</p>
          <h1>The Art Behind Every Shawl</h1>
          <p>At Kashmir Emporium, every shawl tells a story of tradition, patience and craftsmanship. From selecting fine materials to the final finishing, every step is handled with care and attention to detail.</p>
        </div>
      </div>
    </section>

    <section class="section section--white">
      <div class="wrap">
        <ol class="process-timeline" data-process-timeline>
          <li class="process-step reveal"><span class="process-step-num">01</span><div><h3>Selection of Materials</h3><p>We carefully select quality materials and fibres to create beautiful and timeless shawls.</p></div></li>
          <li class="process-step reveal"><span class="process-step-num">02</span><div><h3>Traditional Craftsmanship</h3><p>Our shawls celebrate the beauty of traditional Kashmiri weaving and embroidery techniques.</p></div></li>
          <li class="process-step reveal"><span class="process-step-num">03</span><div><h3>Skilled Artisans</h3><p>Each design reflects the dedication, creativity and skill of experienced craftspeople.</p></div></li>
          <li class="process-step reveal"><span class="process-step-num">04</span><div><h3>Quality Inspection</h3><p>Every shawl is carefully inspected for finishing, design and overall quality before packaging.</p></div></li>
          <li class="process-step reveal"><span class="process-step-num">05</span><div><h3>Careful Packaging</h3><p>Our products are neatly and securely packed to ensure they reach you in excellent condition.</p></div></li>
          <li class="process-step reveal"><span class="process-step-num">06</span><div><h3>Delivery to Your Doorstep</h3><p>We work to deliver your chosen shawl safely, bringing the beauty of Kashmiri craftsmanship closer to you.</p></div></li>
        </ol>
      </div>
    </section>

    <section class="about-cta wrap">
      <div class="about-cta-inner">
        <div>
          <p class="eyebrow">Kashmir Emporium</p>
          <h2>Woven with Tradition. Delivered with Care.</h2>
          <p>Kashmir Emporium – Every Thread Tells a Story.</p>
        </div>
      </div>
    </section>


  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`,credits:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Image credits | Kashmir Emporium</title>
  <meta name="description" content="Image credits for the Kashmir Emporium design prototype.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Image credits | Kashmir Emporium">
  <meta property="og:description" content="Image credits for the Kashmir Emporium design prototype.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/opt/shawl-hero.webp">
  <link rel="icon" href="/theexstudio001-yra.github.io/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/theexstudio001-yra.github.io/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/market.css">
  <link rel="stylesheet" href="css/editorial.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="announcement">
    <div class="wrap announcement-inner">
      <p class="announcement-note"><span class="announcement-dot"></span> Handpicked at Spencer Plaza, Chennai</p>
      <div class="announcement-links">
        <a href="tel:+919840168196">+91 98401 68196</a>
        <span>Worldwide shipping</span>
        <span>COD in India</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-main">
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span class="menu-toggle-text">Menu</span>
      </button>
      <a class="brand" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza · Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mâché, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/theexstudio001-yra.github.io/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/theexstudio001-yra.github.io/wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
          <span class="header-action-label">Wishlist</span>
          <span class="header-action-count">0</span>
        </a>
        <button class="header-action header-cart" type="button" data-cart-open aria-label="Open bag, 0 items">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="header-action-label">Bag</span>
          <span class="header-action-count">(0)</span>
        </button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <div class="wrap category-nav-inner">
        <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
        <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
        <a href="/theexstudio001-yra.github.io/journal">Stories</a>
        <a href="/theexstudio001-yra.github.io/about">About</a>
        <a href="/theexstudio001-yra.github.io/process">How we work</a>
        <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/theexstudio001-yra.github.io/">Home</a><span>/</span><span>Image credits</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <h1>Image credits</h1>
          <p>Reference images for the design prototype. They will be replaced with photography of the shop's own stock.</p>
        </div>
        <a class="text-link" href="/theexstudio001-yra.github.io/collection">Shop the collection</a>
      </div>
    </section>

    <section class="credits-page wrap">
      <p class="credits-intro">These images are used to show the kind of object the shop carries, not to represent specific stock. Files have been cropped and resized for the web. Where an image is licensed CC BY-SA, the cropped and resized version on this site is shared under the same licence.</p>
      <ul class="credits-list">
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/shawl.webp" alt="" loading="lazy">
          <div>
            <h2>Shawl</h2>
            <p>Mid-19th century. Public domain (CC0), via The Metropolitan Museum of Art.</p>
            <p><a href="https://www.metmuseum.org/art/collection/search/444836" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/motif.webp" alt="" loading="lazy">
          <div>
            <h2>Motif from Kashmir Shawl: Pheerozee (Turquoise Color), No. 23</h2>
            <p>Anonymous, Indian, 19th century, ca. 1822–23. Public domain (CC0), via The Metropolitan Museum of Art.</p>
            <p><a href="https://www.metmuseum.org/art/collection/search/359318" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp" alt="" loading="lazy">
          <div>
            <h2>Millefleur Carpet with a Flower-and-Trellis Pattern</h2>
            <p>Late 18th–early 19th century. Public domain (CC0), via The Metropolitan Museum of Art.</p>
            <p><a href="https://www.metmuseum.org/art/collection/search/451982" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/handwoven-pashmina.webp" alt="" loading="lazy">
          <div>
            <h2>Handwoven-kashmir-pashmina</h2>
            <p>AG, 2022. CC BY-SA 4.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Handwoven-kashmir-pashmina.jpg" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp" alt="" loading="lazy">
          <div>
            <h2>Embroidered-pashmina-shawl</h2>
            <p>AG, 2022. CC BY-SA 4.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Embroidered-pashmina-shawl.jpg" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/pashmina-boteh.webp" alt="" loading="lazy">
          <div>
            <h2>Pashmina-boteh</h2>
            <p>AG, 2022. CC BY-SA 4.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Pashmina-boteh.jpg" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp" alt="" loading="lazy">
          <div>
            <h2>Kashmir papier-mâché trinket boxes</h2>
            <p>Catlemur, 2023. CC BY-SA 4.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Kashmir_papier-m%C3%A2ch%C3%A9_trinket_boxes.jpg" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/woodcarving.webp" alt="" loading="lazy">
          <div>
            <h2>Kashmiri Woodcarving And Papier-mâché</h2>
            <p>Sheen2024, 2024. CC BY-SA 4.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Kashmiri_Woodcarving_And_Paper_mach%C3%A9.jpg" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/weaver-painting.webp" alt="" loading="lazy">
          <div>
            <h2>A shawl weaver's shop, by Bishan Singh</h2>
            <p>Likely Amritsar, ca. 1874–75. Public domain, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:A_shawl_weaver%27s_shop,_by_Bishan_Singh,_likely_Amritsar,_ca.1874%E2%80%9375.jpg" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/publicdomain/mark/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/spencer-colonnade.webp" alt="" loading="lazy">
          <div>
            <h2>Spencer Plaza colonnade</h2>
            <p>Rajeev Nair, 2007. CC BY 2.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Spencer_Plaza_colonnade.jpg" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp" alt="" loading="lazy">
          <div>
            <h2>Kashmir Durbar Carpet, North India, late 19th century</h2>
            <p>Unknown Kashmiri weavers. Public domain, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Kashmir_Durbar_Carpet,_North_India,_late_19th_century.jpeg" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/publicdomain/mark/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/woolen-carpet.webp" alt="" loading="lazy">
          <div>
            <h2>Woolen carpet with millefleurs decoration</h2>
            <p>Kashmir, 17th century. CC0, via Wikimedia Commons and the Cleveland Museum of Art.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:India,_Mughal,_Kashmir,_17th_century_-_Woolen_carpet_with_millefleurs_decoration_-_1936.17_-_Cleveland_Museum_of_Art.tif" target="_blank" rel="noopener">Source</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
      </ul>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="footer-kicker">Kashmir Emporium / Chennai</p>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30am–9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
          <a href="/theexstudio001-yra.github.io/collection?craft=objects">Papier-mâché &amp; walnut</a>
          <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
          <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/theexstudio001-yra.github.io/shipping">Shipping &amp; returns</a>
          <a href="/theexstudio001-yra.github.io/care">Care &amp; repair</a>
          <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
          <a href="/theexstudio001-yra.github.io/order">Track an order</a>
          <a href="/theexstudio001-yra.github.io/terms">Terms</a>
          <a href="/theexstudio001-yra.github.io/privacy">Privacy</a>
          <a href="/theexstudio001-yra.github.io/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/theexstudio001-yra.github.io/#visit">Showroom</a>
          <a href="/theexstudio001-yra.github.io/contact">Contact</a>
          <a href="/theexstudio001-yra.github.io/about">About us</a>
          <a href="/theexstudio001-yra.github.io/process">How we work</a>
          <a href="/theexstudio001-yra.github.io/journal">Stories</a>
          
          <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div class="footer-cta">
          <p>Talk to the counter</p>
          <a class="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener"><span>WhatsApp</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
          <a class="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span class="footer-cta-arrow footer-cta-arrow--dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg></span></a>
          <a class="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener"><span>Instagram</span><span class="footer-cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></span></a>
        </div>
      </div>
      <div class="footer-service">
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg> Ships worldwide from Chennai</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="2"/></svg> Cash on delivery in India</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8"/><path d="M4 3v5h5"/></svg> 7-day returns on ready pieces</span>
        <span class="footer-service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg> Craft passport with every piece</span>
      </div>
      <a class="footer-mega" href="/theexstudio001-yra.github.io/" aria-label="Kashmir Emporium, home">kashmir</a>
      <div class="footer-bottom">
        <p>© <span>2026</span> Kashmir Emporium, Chennai. Powered by <a href="https://thexstudio.in/" target="_blank" rel="noopener noreferrer">THEXSTUDIO</a></p>
        <p class="footer-legal"><a href="/theexstudio001-yra.github.io/privacy">Privacy</a><span>·</span><a href="/theexstudio001-yra.github.io/credits">Image credits</a><span>·</span><span>Daily, 9:30am–9:00pm</span></p>
      </div>
    </div>
  </footer>

  <div class="scrim" data-scrim aria-hidden="true"></div>

  <aside class="menu-drawer" id="menu-drawer" data-menu-drawer aria-label="Browse menu" aria-hidden="true">
    <div class="drawer-head">
      <h2>Browse</h2>
      <button class="icon-button" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <nav class="menu-links" aria-label="Mobile">
      <a href="/theexstudio001-yra.github.io/collection">All pieces</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=carpets">Silk carpets</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mâché</a>
      <a href="/theexstudio001-yra.github.io/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/theexstudio001-yra.github.io/collection?price=under-25000">Under ₹25,000</a>
      <a href="/theexstudio001-yra.github.io/wishlist">Wishlist</a>
      <a href="/theexstudio001-yra.github.io/journal">Stories</a>
      <a href="/theexstudio001-yra.github.io/about">About us</a>
      <a href="/theexstudio001-yra.github.io/process">How we work</a>
      <a href="/theexstudio001-yra.github.io/faq">FAQ</a>
      <a href="/theexstudio001-yra.github.io/order">Track an order</a>
      <a href="/theexstudio001-yra.github.io/contact">Contact</a>
      <a href="/theexstudio001-yra.github.io/terms">Terms &amp; privacy</a>
      <a href="/theexstudio001-yra.github.io/#visit">Visit the shop</a>
    </nav>
    <div class="menu-promo">
      <h3>Need help choosing?</h3>
      <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
      <a class="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
    </div>
    <div class="menu-foot">
      <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
      <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </aside>

  <aside class="cart-drawer" id="cart-drawer" data-cart-drawer aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-head">
      <h2>Your bag</h2>
      <button class="icon-button" type="button" data-cart-close aria-label="Close bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="cart-body" data-cart-items></div>
    <div class="cart-foot" data-cart-foot>
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>₹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/theexstudio001-yra.github.io/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/theexstudio001-yra.github.io/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`};function a1(){const s=ya(),d=s.pathname+s.search,u=C.useRef(d);return C.useEffect(function(){if(d!==u.current){u.current=d;return}if(s.hash){const c=document.querySelector(s.hash);c&&c.scrollIntoView({behavior:"instant"})}},[s,d]),null}function t1(){const s=ya(),d=s.pathname+s.search,[u,c]=C.useState(function(){return{route:d,location:s,phase:"in"}});return C.useEffect(function(){if(d===u.route)return;c({route:d,location:s,phase:"in"}),window.scrollTo({top:0,left:0,behavior:"instant"}),s.hash&&setTimeout(function(){const f=document.querySelector(s.hash);f&&f.scrollIntoView({behavior:"instant"})},0)},[d,s,u.route]),l.jsx("div",{className:"page-transition page-transition--"+u.phase,children:l.jsxs(F0,{location:u.location,children:[l.jsx(Le,{path:"/",element:l.jsx(Py,{})}),l.jsx(Le,{path:"/collection",element:l.jsx(Wy,{})}),l.jsx(Le,{path:"/product",element:l.jsx(Gy,{})}),l.jsx(Le,{path:"/wishlist",element:l.jsx(Yy,{})}),l.jsx(Le,{path:"/checkout",element:l.jsx(Zy,{})}),l.jsx(Le,{path:"/about",element:l.jsx(Oa,{html:Da.about,showMap:!1})}),l.jsx(Le,{path:"/contact",element:l.jsx(Oa,{html:Da.contact,showMap:!1})}),l.jsx(Le,{path:"/journal",element:l.jsx(Oa,{html:Da.journal})}),l.jsx(Le,{path:"/journal/pashmina",element:l.jsx(Oa,{html:Da.journalPashmina})}),l.jsx(Le,{path:"/journal/carpets",element:l.jsx(Oa,{html:Da.journalCarpets})}),l.jsx(Le,{path:"/faq",element:l.jsx(Oa,{html:Da.faq,slug:"faq"})}),l.jsx(Le,{path:"/care",element:l.jsx(Oa,{html:Da.care,slug:"care"})}),l.jsx(Le,{path:"/shipping",element:l.jsx(Oa,{html:Da.shipping,slug:"shipping"})}),l.jsx(Le,{path:"/terms",element:l.jsx(Oa,{html:Da.terms,slug:"terms"})}),l.jsx(Le,{path:"/privacy",element:l.jsx(Oa,{html:Da.privacy,slug:"privacy"})}),l.jsx(Le,{path:"/order",element:l.jsx(Oa,{html:Da.order})}),l.jsx(Le,{path:"/process",element:l.jsx(Oa,{html:Da.process})}),l.jsx(Le,{path:"/credits",element:l.jsx(Oa,{html:Da.credits,slug:"credits"})}),l.jsx(Le,{path:"*",element:l.jsx(J0,{to:"/",replace:!0})})]})},u.route)}function i1(){const[,n]=C.useState(0);C.useEffect(function(){function u(){n(function(x){return x+1})}return window.addEventListener("ke:catalog",u),function(){window.removeEventListener("ke:catalog",u)}},[]);return l.jsxs(By,{children:[l.jsx(a1,{}),l.jsx(t1,{})]})}(function(){var done=!1;function go(){if(done)return;done=!0;Fw.createRoot(document.getElementById("root")).render(l.jsx(Ww.StrictMode,{children:l.jsx(xy,{basename:"/theexstudio001-yra.github.io/",children:l.jsx(Dy,{children:l.jsx(i1,{})})})}))}if(!window.KEAPI||(window.KEAPI.state&&window.KEAPI.state.loaded))go();else{window.addEventListener("ke:ready",go);setTimeout(go,6000)}})();
