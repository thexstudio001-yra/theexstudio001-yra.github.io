(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))p(h);new MutationObserver(h=>{for(const u of h)if(u.type==="childList")for(const w of u.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&p(w)}).observe(document,{childList:!0,subtree:!0});function l(h){const u={};return h.integrity&&(u.integrity=h.integrity),h.referrerPolicy&&(u.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?u.credentials="include":h.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function p(h){if(h.ep)return;h.ep=!0;const u=l(h);fetch(h.href,u)}})();function Vd(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var ao={exports:{}},Wr={},to={exports:{}},ie={};var yd;function mu(){if(yd)return ie;yd=1;var s=Symbol.for("react.element"),c=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),p=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),w=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),M=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),k=Symbol.iterator;function E(g){return g===null||typeof g!="object"?null:(g=k&&g[k]||g["@@iterator"],typeof g=="function"?g:null)}var O={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,_={};function A(g,N,te){this.props=g,this.context=N,this.refs=_,this.updater=te||O}A.prototype.isReactComponent={},A.prototype.setState=function(g,N){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,N,"setState")},A.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function U(){}U.prototype=A.prototype;function Z(g,N,te){this.props=g,this.context=N,this.refs=_,this.updater=te||O}var X=Z.prototype=new U;X.constructor=Z,H(X,A.prototype),X.isPureReactComponent=!0;var re=Array.isArray,R=Object.prototype.hasOwnProperty,I={current:null},ae={key:!0,ref:!0,__self:!0,__source:!0};function Ce(g,N,te){var ne,se={},le=null,ue=null;if(N!=null)for(ne in N.ref!==void 0&&(ue=N.ref),N.key!==void 0&&(le=""+N.key),N)R.call(N,ne)&&!ae.hasOwnProperty(ne)&&(se[ne]=N[ne]);var he=arguments.length-2;if(he===1)se.children=te;else if(1<he){for(var ye=Array(he),aa=0;aa<he;aa++)ye[aa]=arguments[aa+2];se.children=ye}if(g&&g.defaultProps)for(ne in he=g.defaultProps,he)se[ne]===void 0&&(se[ne]=he[ne]);return{$$typeof:s,type:g,key:le,ref:ue,props:se,_owner:I.current}}function de(g,N){return{$$typeof:s,type:g.type,key:N,ref:g.ref,props:g.props,_owner:g._owner}}function Ve(g){return typeof g=="object"&&g!==null&&g.$$typeof===s}function wa(g){var N={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(te){return N[te]})}var Fe=/\/+/g;function ze(g,N){return typeof g=="object"&&g!==null&&g.key!=null?wa(""+g.key):N.toString(36)}function _e(g,N,te,ne,se){var le=typeof g;(le==="undefined"||le==="boolean")&&(g=null);var ue=!1;if(g===null)ue=!0;else switch(le){case"string":case"number":ue=!0;break;case"object":switch(g.$$typeof){case s:case c:ue=!0}}if(ue)return ue=g,se=se(ue),g=ne===""?"."+ze(ue,0):ne,re(se)?(te="",g!=null&&(te=g.replace(Fe,"$&/")+"/"),_e(se,N,te,"",function(aa){return aa})):se!=null&&(Ve(se)&&(se=de(se,te+(!se.key||ue&&ue.key===se.key?"":(""+se.key).replace(Fe,"$&/")+"/")+g)),N.push(se)),1;if(ue=0,ne=ne===""?".":ne+":",re(g))for(var he=0;he<g.length;he++){le=g[he];var ye=ne+ze(le,he);ue+=_e(le,N,te,ye,se)}else if(ye=E(g),typeof ye=="function")for(g=ye.call(g),he=0;!(le=g.next()).done;)le=le.value,ye=ne+ze(le,he++),ue+=_e(le,N,te,ye,se);else if(le==="object")throw N=String(g),Error("Objects are not valid as a React child (found: "+(N==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":N)+"). If you meant to render a collection of children, use an array instead.");return ue}function Ie(g,N,te){if(g==null)return g;var ne=[],se=0;return _e(g,ne,"","",function(le){return N.call(te,le,se++)}),ne}function fe(g){if(g._status===-1){var N=g._result;N=N(),N.then(function(te){(g._status===0||g._status===-1)&&(g._status=1,g._result=te)},function(te){(g._status===0||g._status===-1)&&(g._status=2,g._result=te)}),g._status===-1&&(g._status=0,g._result=N)}if(g._status===1)return g._result.default;throw g._result}var ge={current:null},q={transition:null},P={ReactCurrentDispatcher:ge,ReactCurrentBatchConfig:q,ReactCurrentOwner:I};function z(){throw Error("act(...) is not supported in production builds of React.")}return ie.Children={map:Ie,forEach:function(g,N,te){Ie(g,function(){N.apply(this,arguments)},te)},count:function(g){var N=0;return Ie(g,function(){N++}),N},toArray:function(g){return Ie(g,function(N){return N})||[]},only:function(g){if(!Ve(g))throw Error("React.Children.only expected to receive a single React element child.");return g}},ie.Component=A,ie.Fragment=l,ie.Profiler=h,ie.PureComponent=Z,ie.StrictMode=p,ie.Suspense=y,ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=P,ie.act=z,ie.cloneElement=function(g,N,te){if(g==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+g+".");var ne=H({},g.props),se=g.key,le=g.ref,ue=g._owner;if(N!=null){if(N.ref!==void 0&&(le=N.ref,ue=I.current),N.key!==void 0&&(se=""+N.key),g.type&&g.type.defaultProps)var he=g.type.defaultProps;for(ye in N)R.call(N,ye)&&!ae.hasOwnProperty(ye)&&(ne[ye]=N[ye]===void 0&&he!==void 0?he[ye]:N[ye])}var ye=arguments.length-2;if(ye===1)ne.children=te;else if(1<ye){he=Array(ye);for(var aa=0;aa<ye;aa++)he[aa]=arguments[aa+2];ne.children=he}return{$$typeof:s,type:g.type,key:se,ref:le,props:ne,_owner:ue}},ie.createContext=function(g){return g={$$typeof:w,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},g.Provider={$$typeof:u,_context:g},g.Consumer=g},ie.createElement=Ce,ie.createFactory=function(g){var N=Ce.bind(null,g);return N.type=g,N},ie.createRef=function(){return{current:null}},ie.forwardRef=function(g){return{$$typeof:C,render:g}},ie.isValidElement=Ve,ie.lazy=function(g){return{$$typeof:x,_payload:{_status:-1,_result:g},_init:fe}},ie.memo=function(g,N){return{$$typeof:M,type:g,compare:N===void 0?null:N}},ie.startTransition=function(g){var N=q.transition;q.transition={};try{g()}finally{q.transition=N}},ie.unstable_act=z,ie.useCallback=function(g,N){return ge.current.useCallback(g,N)},ie.useContext=function(g){return ge.current.useContext(g)},ie.useDebugValue=function(){},ie.useDeferredValue=function(g){return ge.current.useDeferredValue(g)},ie.useEffect=function(g,N){return ge.current.useEffect(g,N)},ie.useId=function(){return ge.current.useId()},ie.useImperativeHandle=function(g,N,te){return ge.current.useImperativeHandle(g,N,te)},ie.useInsertionEffect=function(g,N){return ge.current.useInsertionEffect(g,N)},ie.useLayoutEffect=function(g,N){return ge.current.useLayoutEffect(g,N)},ie.useMemo=function(g,N){return ge.current.useMemo(g,N)},ie.useReducer=function(g,N,te){return ge.current.useReducer(g,N,te)},ie.useRef=function(g){return ge.current.useRef(g)},ie.useState=function(g){return ge.current.useState(g)},ie.useSyncExternalStore=function(g,N,te){return ge.current.useSyncExternalStore(g,N,te)},ie.useTransition=function(){return ge.current.useTransition()},ie.version="18.3.1",ie}var kd;function fo(){return kd||(kd=1,to.exports=mu()),to.exports}var bd;function fu(){if(bd)return Wr;bd=1;var s=fo(),c=Symbol.for("react.element"),l=Symbol.for("react.fragment"),p=Object.prototype.hasOwnProperty,h=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function w(C,y,M){var x,k={},E=null,O=null;M!==void 0&&(E=""+M),y.key!==void 0&&(E=""+y.key),y.ref!==void 0&&(O=y.ref);for(x in y)p.call(y,x)&&!u.hasOwnProperty(x)&&(k[x]=y[x]);if(C&&C.defaultProps)for(x in y=C.defaultProps,y)k[x]===void 0&&(k[x]=y[x]);return{$$typeof:c,type:C,key:E,ref:O,props:k,_owner:h.current}}return Wr.Fragment=l,Wr.jsx=w,Wr.jsxs=w,Wr}var xd;function wu(){return xd||(xd=1,ao.exports=fu()),ao.exports}var n=wu(),b=fo();const vu=Vd(b);var Jn={},ro={exports:{}},Xe={},no={exports:{}},io={};var Sd;function gu(){return Sd||(Sd=1,(function(s){function c(q,P){var z=q.length;q.push(P);e:for(;0<z;){var g=z-1>>>1,N=q[g];if(0<h(N,P))q[g]=P,q[z]=N,z=g;else break e}}function l(q){return q.length===0?null:q[0]}function p(q){if(q.length===0)return null;var P=q[0],z=q.pop();if(z!==P){q[0]=z;e:for(var g=0,N=q.length,te=N>>>1;g<te;){var ne=2*(g+1)-1,se=q[ne],le=ne+1,ue=q[le];if(0>h(se,z))le<N&&0>h(ue,se)?(q[g]=ue,q[le]=z,g=le):(q[g]=se,q[ne]=z,g=ne);else if(le<N&&0>h(ue,z))q[g]=ue,q[le]=z,g=le;else break e}}return P}function h(q,P){var z=q.sortIndex-P.sortIndex;return z!==0?z:q.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;s.unstable_now=function(){return u.now()}}else{var w=Date,C=w.now();s.unstable_now=function(){return w.now()-C}}var y=[],M=[],x=1,k=null,E=3,O=!1,H=!1,_=!1,A=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,Z=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function X(q){for(var P=l(M);P!==null;){if(P.callback===null)p(M);else if(P.startTime<=q)p(M),P.sortIndex=P.expirationTime,c(y,P);else break;P=l(M)}}function re(q){if(_=!1,X(q),!H)if(l(y)!==null)H=!0,fe(R);else{var P=l(M);P!==null&&ge(re,P.startTime-q)}}function R(q,P){H=!1,_&&(_=!1,U(Ce),Ce=-1),O=!0;var z=E;try{for(X(P),k=l(y);k!==null&&(!(k.expirationTime>P)||q&&!wa());){var g=k.callback;if(typeof g=="function"){k.callback=null,E=k.priorityLevel;var N=g(k.expirationTime<=P);P=s.unstable_now(),typeof N=="function"?k.callback=N:k===l(y)&&p(y),X(P)}else p(y);k=l(y)}if(k!==null)var te=!0;else{var ne=l(M);ne!==null&&ge(re,ne.startTime-P),te=!1}return te}finally{k=null,E=z,O=!1}}var I=!1,ae=null,Ce=-1,de=5,Ve=-1;function wa(){return!(s.unstable_now()-Ve<de)}function Fe(){if(ae!==null){var q=s.unstable_now();Ve=q;var P=!0;try{P=ae(!0,q)}finally{P?ze():(I=!1,ae=null)}}else I=!1}var ze;if(typeof Z=="function")ze=function(){Z(Fe)};else if(typeof MessageChannel<"u"){var _e=new MessageChannel,Ie=_e.port2;_e.port1.onmessage=Fe,ze=function(){Ie.postMessage(null)}}else ze=function(){A(Fe,0)};function fe(q){ae=q,I||(I=!0,ze())}function ge(q,P){Ce=A(function(){q(s.unstable_now())},P)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(q){q.callback=null},s.unstable_continueExecution=function(){H||O||(H=!0,fe(R))},s.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):de=0<q?Math.floor(1e3/q):5},s.unstable_getCurrentPriorityLevel=function(){return E},s.unstable_getFirstCallbackNode=function(){return l(y)},s.unstable_next=function(q){switch(E){case 1:case 2:case 3:var P=3;break;default:P=E}var z=E;E=P;try{return q()}finally{E=z}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(q,P){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var z=E;E=q;try{return P()}finally{E=z}},s.unstable_scheduleCallback=function(q,P,z){var g=s.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?g+z:g):z=g,q){case 1:var N=-1;break;case 2:N=250;break;case 5:N=1073741823;break;case 4:N=1e4;break;default:N=5e3}return N=z+N,q={id:x++,callback:P,priorityLevel:q,startTime:z,expirationTime:N,sortIndex:-1},z>g?(q.sortIndex=z,c(M,q),l(y)===null&&q===l(M)&&(_?(U(Ce),Ce=-1):_=!0,ge(re,z-g))):(q.sortIndex=N,c(y,q),H||O||(H=!0,fe(R))),q},s.unstable_shouldYield=wa,s.unstable_wrapCallback=function(q){var P=E;return function(){var z=E;E=P;try{return q.apply(this,arguments)}finally{E=z}}}})(io)),io}var Cd;function yu(){return Cd||(Cd=1,no.exports=gu()),no.exports}var jd;function ku(){if(jd)return Xe;jd=1;var s=fo(),c=yu();function l(e){for(var a="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var p=new Set,h={};function u(e,a){w(e,a),w(e+"Capture",a)}function w(e,a){for(h[e]=a,e=0;e<a.length;e++)p.add(a[e])}var C=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),y=Object.prototype.hasOwnProperty,M=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},k={};function E(e){return y.call(k,e)?!0:y.call(x,e)?!1:M.test(e)?k[e]=!0:(x[e]=!0,!1)}function O(e,a,t,r){if(t!==null&&t.type===0)return!1;switch(typeof a){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function H(e,a,t,r){if(a===null||typeof a>"u"||O(e,a,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!a;case 4:return a===!1;case 5:return isNaN(a);case 6:return isNaN(a)||1>a}return!1}function _(e,a,t,r,i,o,d){this.acceptsBooleans=a===2||a===3||a===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=t,this.propertyName=e,this.type=a,this.sanitizeURL=o,this.removeEmptyString=d}var A={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){A[e]=new _(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var a=e[0];A[a]=new _(a,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){A[e]=new _(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){A[e]=new _(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){A[e]=new _(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){A[e]=new _(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){A[e]=new _(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){A[e]=new _(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){A[e]=new _(e,5,!1,e.toLowerCase(),null,!1,!1)});var U=/[\-:]([a-z])/g;function Z(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var a=e.replace(U,Z);A[a]=new _(a,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var a=e.replace(U,Z);A[a]=new _(a,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var a=e.replace(U,Z);A[a]=new _(a,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){A[e]=new _(e,1,!1,e.toLowerCase(),null,!1,!1)}),A.xlinkHref=new _("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){A[e]=new _(e,1,!1,e.toLowerCase(),null,!0,!0)});function X(e,a,t,r){var i=A.hasOwnProperty(a)?A[a]:null;(i!==null?i.type!==0:r||!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(H(a,t,i,r)&&(t=null),r||i===null?E(a)&&(t===null?e.removeAttribute(a):e.setAttribute(a,""+t)):i.mustUseProperty?e[i.propertyName]=t===null?i.type===3?!1:"":t:(a=i.attributeName,r=i.attributeNamespace,t===null?e.removeAttribute(a):(i=i.type,t=i===3||i===4&&t===!0?"":""+t,r?e.setAttributeNS(r,a,t):e.setAttribute(a,t))))}var re=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,R=Symbol.for("react.element"),I=Symbol.for("react.portal"),ae=Symbol.for("react.fragment"),Ce=Symbol.for("react.strict_mode"),de=Symbol.for("react.profiler"),Ve=Symbol.for("react.provider"),wa=Symbol.for("react.context"),Fe=Symbol.for("react.forward_ref"),ze=Symbol.for("react.suspense"),_e=Symbol.for("react.suspense_list"),Ie=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),ge=Symbol.for("react.offscreen"),q=Symbol.iterator;function P(e){return e===null||typeof e!="object"?null:(e=q&&e[q]||e["@@iterator"],typeof e=="function"?e:null)}var z=Object.assign,g;function N(e){if(g===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);g=a&&a[1]||""}return`
`+g+e}var te=!1;function ne(e,a){if(!e||te)return"";te=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(a)if(a=function(){throw Error()},Object.defineProperty(a.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(a,[])}catch(K){var r=K}Reflect.construct(e,[],a)}else{try{a.call()}catch(K){r=K}e.call(a.prototype)}else{try{throw Error()}catch(K){r=K}e()}}catch(K){if(K&&r&&typeof K.stack=="string"){for(var i=K.stack.split(`
`),o=r.stack.split(`
`),d=i.length-1,m=o.length-1;1<=d&&0<=m&&i[d]!==o[m];)m--;for(;1<=d&&0<=m;d--,m--)if(i[d]!==o[m]){if(d!==1||m!==1)do if(d--,m--,0>m||i[d]!==o[m]){var f=`
`+i[d].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=d&&0<=m);break}}}finally{te=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?N(e):""}function se(e){switch(e.tag){case 5:return N(e.type);case 16:return N("Lazy");case 13:return N("Suspense");case 19:return N("SuspenseList");case 0:case 2:case 15:return e=ne(e.type,!1),e;case 11:return e=ne(e.type.render,!1),e;case 1:return e=ne(e.type,!0),e;default:return""}}function le(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ae:return"Fragment";case I:return"Portal";case de:return"Profiler";case Ce:return"StrictMode";case ze:return"Suspense";case _e:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case wa:return(e.displayName||"Context")+".Consumer";case Ve:return(e._context.displayName||"Context")+".Provider";case Fe:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ie:return a=e.displayName||null,a!==null?a:le(e.type)||"Memo";case fe:a=e._payload,e=e._init;try{return le(e(a))}catch{}}return null}function ue(e){var a=e.type;switch(e.tag){case 24:return"Cache";case 9:return(a.displayName||"Context")+".Consumer";case 10:return(a._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=a.render,e=e.displayName||e.name||"",a.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return a;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return le(a);case 8:return a===Ce?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof a=="function")return a.displayName||a.name||null;if(typeof a=="string")return a}return null}function he(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ye(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function aa(e){var a=ye(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,a),r=""+e[a];if(!e.hasOwnProperty(a)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,o=t.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return i.call(this)},set:function(d){r=""+d,o.call(this,d)}}),Object.defineProperty(e,a,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(d){r=""+d},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Or(e){e._valueTracker||(e._valueTracker=aa(e))}function jo(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),r="";return e&&(r=ye(e)?e.checked?"true":"false":e.value),e=r,e!==t?(a.setValue(e),!0):!1}function Rr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function li(e,a){var t=a.checked;return z({},a,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Po(e,a){var t=a.defaultValue==null?"":a.defaultValue,r=a.checked!=null?a.checked:a.defaultChecked;t=he(a.value!=null?a.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:a.type==="checkbox"||a.type==="radio"?a.checked!=null:a.value!=null}}function Ko(e,a){a=a.checked,a!=null&&X(e,"checked",a,!1)}function ci(e,a){Ko(e,a);var t=he(a.value),r=a.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}a.hasOwnProperty("value")?di(e,a.type,t):a.hasOwnProperty("defaultValue")&&di(e,a.type,he(a.defaultValue)),a.checked==null&&a.defaultChecked!=null&&(e.defaultChecked=!!a.defaultChecked)}function Mo(e,a,t){if(a.hasOwnProperty("value")||a.hasOwnProperty("defaultValue")){var r=a.type;if(!(r!=="submit"&&r!=="reset"||a.value!==void 0&&a.value!==null))return;a=""+e._wrapperState.initialValue,t||a===e.value||(e.value=a),e.defaultValue=a}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function di(e,a,t){(a!=="number"||Rr(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Qt=Array.isArray;function yt(e,a,t,r){if(e=e.options,a){a={};for(var i=0;i<t.length;i++)a["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=a.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&r&&(e[t].defaultSelected=!0)}else{for(t=""+he(t),a=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}a!==null||e[i].disabled||(a=e[i])}a!==null&&(a.selected=!0)}}function hi(e,a){if(a.dangerouslySetInnerHTML!=null)throw Error(l(91));return z({},a,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function No(e,a){var t=a.value;if(t==null){if(t=a.children,a=a.defaultValue,t!=null){if(a!=null)throw Error(l(92));if(Qt(t)){if(1<t.length)throw Error(l(93));t=t[0]}a=t}a==null&&(a=""),t=a}e._wrapperState={initialValue:he(t)}}function Ao(e,a){var t=he(a.value),r=he(a.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),a.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Eo(e){var a=e.textContent;a===e._wrapperState.initialValue&&a!==""&&a!==null&&(e.value=a)}function zo(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pi(e,a){return e==null||e==="http://www.w3.org/1999/xhtml"?zo(a):e==="http://www.w3.org/2000/svg"&&a==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Hr,To=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(a,t,r,i){MSApp.execUnsafeLocalFunction(function(){return e(a,t,r,i)})}:e})(function(e,a){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=a;else{for(Hr=Hr||document.createElement("div"),Hr.innerHTML="<svg>"+a.valueOf().toString()+"</svg>",a=Hr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;a.firstChild;)e.appendChild(a.firstChild)}});function Zt(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var Jt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},gh=["Webkit","ms","Moz","O"];Object.keys(Jt).forEach(function(e){gh.forEach(function(a){a=a+e.charAt(0).toUpperCase()+e.substring(1),Jt[a]=Jt[e]})});function Wo(e,a,t){return a==null||typeof a=="boolean"||a===""?"":t||typeof a!="number"||a===0||Jt.hasOwnProperty(e)&&Jt[e]?(""+a).trim():a+"px"}function Lo(e,a){e=e.style;for(var t in a)if(a.hasOwnProperty(t)){var r=t.indexOf("--")===0,i=Wo(t,a[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,i):e[t]=i}}var yh=z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ui(e,a){if(a){if(yh[e]&&(a.children!=null||a.dangerouslySetInnerHTML!=null))throw Error(l(137,e));if(a.dangerouslySetInnerHTML!=null){if(a.children!=null)throw Error(l(60));if(typeof a.dangerouslySetInnerHTML!="object"||!("__html"in a.dangerouslySetInnerHTML))throw Error(l(61))}if(a.style!=null&&typeof a.style!="object")throw Error(l(62))}}function mi(e,a){if(e.indexOf("-")===-1)return typeof a.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fi=null;function wi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var vi=null,kt=null,bt=null;function _o(e){if(e=yr(e)){if(typeof vi!="function")throw Error(l(280));var a=e.stateNode;a&&(a=pn(a),vi(e.stateNode,e.type,a))}}function Bo(e){kt?bt?bt.push(e):bt=[e]:kt=e}function Do(){if(kt){var e=kt,a=bt;if(bt=kt=null,_o(e),a)for(e=0;e<a.length;e++)_o(a[e])}}function Io(e,a){return e(a)}function Oo(){}var gi=!1;function Ro(e,a,t){if(gi)return e(a,t);gi=!0;try{return Io(e,a,t)}finally{gi=!1,(kt!==null||bt!==null)&&(Oo(),Do())}}function Yt(e,a){var t=e.stateNode;if(t===null)return null;var r=pn(t);if(r===null)return null;t=r[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(l(231,a,typeof t));return t}var yi=!1;if(C)try{var Xt={};Object.defineProperty(Xt,"passive",{get:function(){yi=!0}}),window.addEventListener("test",Xt,Xt),window.removeEventListener("test",Xt,Xt)}catch{yi=!1}function kh(e,a,t,r,i,o,d,m,f){var K=Array.prototype.slice.call(arguments,3);try{a.apply(t,K)}catch(L){this.onError(L)}}var er=!1,qr=null,Vr=!1,ki=null,bh={onError:function(e){er=!0,qr=e}};function xh(e,a,t,r,i,o,d,m,f){er=!1,qr=null,kh.apply(bh,arguments)}function Sh(e,a,t,r,i,o,d,m,f){if(xh.apply(this,arguments),er){if(er){var K=qr;er=!1,qr=null}else throw Error(l(198));Vr||(Vr=!0,ki=K)}}function it(e){var a=e,t=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,(a.flags&4098)!==0&&(t=a.return),e=a.return;while(e)}return a.tag===3?t:null}function Ho(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function qo(e){if(it(e)!==e)throw Error(l(188))}function Ch(e){var a=e.alternate;if(!a){if(a=it(e),a===null)throw Error(l(188));return a!==e?null:e}for(var t=e,r=a;;){var i=t.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){t=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===t)return qo(i),e;if(o===r)return qo(i),a;o=o.sibling}throw Error(l(188))}if(t.return!==r.return)t=i,r=o;else{for(var d=!1,m=i.child;m;){if(m===t){d=!0,t=i,r=o;break}if(m===r){d=!0,r=i,t=o;break}m=m.sibling}if(!d){for(m=o.child;m;){if(m===t){d=!0,t=o,r=i;break}if(m===r){d=!0,r=o,t=i;break}m=m.sibling}if(!d)throw Error(l(189))}}if(t.alternate!==r)throw Error(l(190))}if(t.tag!==3)throw Error(l(188));return t.stateNode.current===t?e:a}function Vo(e){return e=Ch(e),e!==null?Fo(e):null}function Fo(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var a=Fo(e);if(a!==null)return a;e=e.sibling}return null}var Uo=c.unstable_scheduleCallback,Go=c.unstable_cancelCallback,jh=c.unstable_shouldYield,Ph=c.unstable_requestPaint,Pe=c.unstable_now,Kh=c.unstable_getCurrentPriorityLevel,bi=c.unstable_ImmediatePriority,$o=c.unstable_UserBlockingPriority,Fr=c.unstable_NormalPriority,Mh=c.unstable_LowPriority,Qo=c.unstable_IdlePriority,Ur=null,ja=null;function Nh(e){if(ja&&typeof ja.onCommitFiberRoot=="function")try{ja.onCommitFiberRoot(Ur,e,void 0,(e.current.flags&128)===128)}catch{}}var va=Math.clz32?Math.clz32:zh,Ah=Math.log,Eh=Math.LN2;function zh(e){return e>>>=0,e===0?32:31-(Ah(e)/Eh|0)|0}var Gr=64,$r=4194304;function ar(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Qr(e,a){var t=e.pendingLanes;if(t===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,d=t&268435455;if(d!==0){var m=d&~i;m!==0?r=ar(m):(o&=d,o!==0&&(r=ar(o)))}else d=t&~i,d!==0?r=ar(d):o!==0&&(r=ar(o));if(r===0)return 0;if(a!==0&&a!==r&&(a&i)===0&&(i=r&-r,o=a&-a,i>=o||i===16&&(o&4194240)!==0))return a;if((r&4)!==0&&(r|=t&16),a=e.entangledLanes,a!==0)for(e=e.entanglements,a&=r;0<a;)t=31-va(a),i=1<<t,r|=e[t],a&=~i;return r}function Th(e,a){switch(e){case 1:case 2:case 4:return a+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wh(e,a){for(var t=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var d=31-va(o),m=1<<d,f=i[d];f===-1?((m&t)===0||(m&r)!==0)&&(i[d]=Th(m,a)):f<=a&&(e.expiredLanes|=m),o&=~m}}function xi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Zo(){var e=Gr;return Gr<<=1,(Gr&4194240)===0&&(Gr=64),e}function Si(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function tr(e,a,t){e.pendingLanes|=a,a!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,a=31-va(a),e[a]=t}function Lh(e,a){var t=e.pendingLanes&~a;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=a,e.mutableReadLanes&=a,e.entangledLanes&=a,a=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var i=31-va(t),o=1<<i;a[i]=0,r[i]=-1,e[i]=-1,t&=~o}}function Ci(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var r=31-va(t),i=1<<r;i&a|e[r]&a&&(e[r]|=a),t&=~i}}var pe=0;function Jo(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Yo,ji,Xo,el,al,Pi=!1,Zr=[],Oa=null,Ra=null,Ha=null,rr=new Map,nr=new Map,qa=[],_h="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function tl(e,a){switch(e){case"focusin":case"focusout":Oa=null;break;case"dragenter":case"dragleave":Ra=null;break;case"mouseover":case"mouseout":Ha=null;break;case"pointerover":case"pointerout":rr.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":nr.delete(a.pointerId)}}function ir(e,a,t,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:a,domEventName:t,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},a!==null&&(a=yr(a),a!==null&&ji(a)),e):(e.eventSystemFlags|=r,a=e.targetContainers,i!==null&&a.indexOf(i)===-1&&a.push(i),e)}function Bh(e,a,t,r,i){switch(a){case"focusin":return Oa=ir(Oa,e,a,t,r,i),!0;case"dragenter":return Ra=ir(Ra,e,a,t,r,i),!0;case"mouseover":return Ha=ir(Ha,e,a,t,r,i),!0;case"pointerover":var o=i.pointerId;return rr.set(o,ir(rr.get(o)||null,e,a,t,r,i)),!0;case"gotpointercapture":return o=i.pointerId,nr.set(o,ir(nr.get(o)||null,e,a,t,r,i)),!0}return!1}function rl(e){var a=st(e.target);if(a!==null){var t=it(a);if(t!==null){if(a=t.tag,a===13){if(a=Ho(t),a!==null){e.blockedOn=a,al(e.priority,function(){Xo(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Jr(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=Mi(e.domEventName,e.eventSystemFlags,a[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);fi=r,t.target.dispatchEvent(r),fi=null}else return a=yr(t),a!==null&&ji(a),e.blockedOn=t,!1;a.shift()}return!0}function nl(e,a,t){Jr(e)&&t.delete(a)}function Dh(){Pi=!1,Oa!==null&&Jr(Oa)&&(Oa=null),Ra!==null&&Jr(Ra)&&(Ra=null),Ha!==null&&Jr(Ha)&&(Ha=null),rr.forEach(nl),nr.forEach(nl)}function sr(e,a){e.blockedOn===a&&(e.blockedOn=null,Pi||(Pi=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,Dh)))}function or(e){function a(i){return sr(i,e)}if(0<Zr.length){sr(Zr[0],e);for(var t=1;t<Zr.length;t++){var r=Zr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Oa!==null&&sr(Oa,e),Ra!==null&&sr(Ra,e),Ha!==null&&sr(Ha,e),rr.forEach(a),nr.forEach(a),t=0;t<qa.length;t++)r=qa[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<qa.length&&(t=qa[0],t.blockedOn===null);)rl(t),t.blockedOn===null&&qa.shift()}var xt=re.ReactCurrentBatchConfig,Yr=!0;function Ih(e,a,t,r){var i=pe,o=xt.transition;xt.transition=null;try{pe=1,Ki(e,a,t,r)}finally{pe=i,xt.transition=o}}function Oh(e,a,t,r){var i=pe,o=xt.transition;xt.transition=null;try{pe=4,Ki(e,a,t,r)}finally{pe=i,xt.transition=o}}function Ki(e,a,t,r){if(Yr){var i=Mi(e,a,t,r);if(i===null)Fi(e,a,r,Xr,t),tl(e,r);else if(Bh(i,e,a,t,r))r.stopPropagation();else if(tl(e,r),a&4&&-1<_h.indexOf(e)){for(;i!==null;){var o=yr(i);if(o!==null&&Yo(o),o=Mi(e,a,t,r),o===null&&Fi(e,a,r,Xr,t),o===i)break;i=o}i!==null&&r.stopPropagation()}else Fi(e,a,r,null,t)}}var Xr=null;function Mi(e,a,t,r){if(Xr=null,e=wi(r),e=st(e),e!==null)if(a=it(e),a===null)e=null;else if(t=a.tag,t===13){if(e=Ho(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null);return Xr=e,null}function il(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Kh()){case bi:return 1;case $o:return 4;case Fr:case Mh:return 16;case Qo:return 536870912;default:return 16}default:return 16}}var Va=null,Ni=null,en=null;function sl(){if(en)return en;var e,a=Ni,t=a.length,r,i="value"in Va?Va.value:Va.textContent,o=i.length;for(e=0;e<t&&a[e]===i[e];e++);var d=t-e;for(r=1;r<=d&&a[t-r]===i[o-r];r++);return en=i.slice(e,1<r?1-r:void 0)}function an(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function tn(){return!0}function ol(){return!1}function ta(e){function a(t,r,i,o,d){this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=d,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(t=e[m],this[m]=t?t(o):o[m]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?tn:ol,this.isPropagationStopped=ol,this}return z(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=tn)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=tn)},persist:function(){},isPersistent:tn}),a}var St={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ai=ta(St),lr=z({},St,{view:0,detail:0}),Rh=ta(lr),Ei,zi,cr,rn=z({},lr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==cr&&(cr&&e.type==="mousemove"?(Ei=e.screenX-cr.screenX,zi=e.screenY-cr.screenY):zi=Ei=0,cr=e),Ei)},movementY:function(e){return"movementY"in e?e.movementY:zi}}),ll=ta(rn),Hh=z({},rn,{dataTransfer:0}),qh=ta(Hh),Vh=z({},lr,{relatedTarget:0}),Ti=ta(Vh),Fh=z({},St,{animationName:0,elapsedTime:0,pseudoElement:0}),Uh=ta(Fh),Gh=z({},St,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),$h=ta(Gh),Qh=z({},St,{data:0}),cl=ta(Qh),Zh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Jh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xh(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Yh[e])?!!a[e]:!1}function Wi(){return Xh}var ep=z({},lr,{key:function(e){if(e.key){var a=Zh[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=an(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Jh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wi,charCode:function(e){return e.type==="keypress"?an(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?an(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ap=ta(ep),tp=z({},rn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),dl=ta(tp),rp=z({},lr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wi}),np=ta(rp),ip=z({},St,{propertyName:0,elapsedTime:0,pseudoElement:0}),sp=ta(ip),op=z({},rn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),lp=ta(op),cp=[9,13,27,32],Li=C&&"CompositionEvent"in window,dr=null;C&&"documentMode"in document&&(dr=document.documentMode);var dp=C&&"TextEvent"in window&&!dr,hl=C&&(!Li||dr&&8<dr&&11>=dr),pl=" ",ul=!1;function ml(e,a){switch(e){case"keyup":return cp.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ct=!1;function hp(e,a){switch(e){case"compositionend":return fl(a);case"keypress":return a.which!==32?null:(ul=!0,pl);case"textInput":return e=a.data,e===pl&&ul?null:e;default:return null}}function pp(e,a){if(Ct)return e==="compositionend"||!Li&&ml(e,a)?(e=sl(),en=Ni=Va=null,Ct=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return hl&&a.locale!=="ko"?null:a.data;default:return null}}var up={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wl(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!up[e.type]:a==="textarea"}function vl(e,a,t,r){Bo(r),a=cn(a,"onChange"),0<a.length&&(t=new Ai("onChange","change",null,t,r),e.push({event:t,listeners:a}))}var hr=null,pr=null;function mp(e){Ll(e,0)}function nn(e){var a=Nt(e);if(jo(a))return e}function fp(e,a){if(e==="change")return a}var gl=!1;if(C){var _i;if(C){var Bi="oninput"in document;if(!Bi){var yl=document.createElement("div");yl.setAttribute("oninput","return;"),Bi=typeof yl.oninput=="function"}_i=Bi}else _i=!1;gl=_i&&(!document.documentMode||9<document.documentMode)}function kl(){hr&&(hr.detachEvent("onpropertychange",bl),pr=hr=null)}function bl(e){if(e.propertyName==="value"&&nn(pr)){var a=[];vl(a,pr,e,wi(e)),Ro(mp,a)}}function wp(e,a,t){e==="focusin"?(kl(),hr=a,pr=t,hr.attachEvent("onpropertychange",bl)):e==="focusout"&&kl()}function vp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return nn(pr)}function gp(e,a){if(e==="click")return nn(a)}function yp(e,a){if(e==="input"||e==="change")return nn(a)}function kp(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var ga=typeof Object.is=="function"?Object.is:kp;function ur(e,a){if(ga(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),r=Object.keys(a);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var i=t[r];if(!y.call(a,i)||!ga(e[i],a[i]))return!1}return!0}function xl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sl(e,a){var t=xl(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=a&&r>=a)return{node:t,offset:a-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=xl(t)}}function Cl(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Cl(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function jl(){for(var e=window,a=Rr();a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=Rr(e.document)}return a}function Di(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}function bp(e){var a=jl(),t=e.focusedElem,r=e.selectionRange;if(a!==t&&t&&t.ownerDocument&&Cl(t.ownerDocument.documentElement,t)){if(r!==null&&Di(t)){if(a=r.start,e=r.end,e===void 0&&(e=a),"selectionStart"in t)t.selectionStart=a,t.selectionEnd=Math.min(e,t.value.length);else if(e=(a=t.ownerDocument||document)&&a.defaultView||window,e.getSelection){e=e.getSelection();var i=t.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=Sl(t,o);var d=Sl(t,r);i&&d&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==d.node||e.focusOffset!==d.offset)&&(a=a.createRange(),a.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(a),e.extend(d.node,d.offset)):(a.setEnd(d.node,d.offset),e.addRange(a)))}}for(a=[],e=t;e=e.parentNode;)e.nodeType===1&&a.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<a.length;t++)e=a[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var xp=C&&"documentMode"in document&&11>=document.documentMode,jt=null,Ii=null,mr=null,Oi=!1;function Pl(e,a,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Oi||jt==null||jt!==Rr(r)||(r=jt,"selectionStart"in r&&Di(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),mr&&ur(mr,r)||(mr=r,r=cn(Ii,"onSelect"),0<r.length&&(a=new Ai("onSelect","select",null,a,t),e.push({event:a,listeners:r}),a.target=jt)))}function sn(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var Pt={animationend:sn("Animation","AnimationEnd"),animationiteration:sn("Animation","AnimationIteration"),animationstart:sn("Animation","AnimationStart"),transitionend:sn("Transition","TransitionEnd")},Ri={},Kl={};C&&(Kl=document.createElement("div").style,"AnimationEvent"in window||(delete Pt.animationend.animation,delete Pt.animationiteration.animation,delete Pt.animationstart.animation),"TransitionEvent"in window||delete Pt.transitionend.transition);function on(e){if(Ri[e])return Ri[e];if(!Pt[e])return e;var a=Pt[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in Kl)return Ri[e]=a[t];return e}var Ml=on("animationend"),Nl=on("animationiteration"),Al=on("animationstart"),El=on("transitionend"),zl=new Map,Tl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Fa(e,a){zl.set(e,a),u(a,[e])}for(var Hi=0;Hi<Tl.length;Hi++){var qi=Tl[Hi],Sp=qi.toLowerCase(),Cp=qi[0].toUpperCase()+qi.slice(1);Fa(Sp,"on"+Cp)}Fa(Ml,"onAnimationEnd"),Fa(Nl,"onAnimationIteration"),Fa(Al,"onAnimationStart"),Fa("dblclick","onDoubleClick"),Fa("focusin","onFocus"),Fa("focusout","onBlur"),Fa(El,"onTransitionEnd"),w("onMouseEnter",["mouseout","mouseover"]),w("onMouseLeave",["mouseout","mouseover"]),w("onPointerEnter",["pointerout","pointerover"]),w("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jp=new Set("cancel close invalid load scroll toggle".split(" ").concat(fr));function Wl(e,a,t){var r=e.type||"unknown-event";e.currentTarget=t,Sh(r,a,void 0,e),e.currentTarget=null}function Ll(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],i=r.event;r=r.listeners;e:{var o=void 0;if(a)for(var d=r.length-1;0<=d;d--){var m=r[d],f=m.instance,K=m.currentTarget;if(m=m.listener,f!==o&&i.isPropagationStopped())break e;Wl(i,m,K),o=f}else for(d=0;d<r.length;d++){if(m=r[d],f=m.instance,K=m.currentTarget,m=m.listener,f!==o&&i.isPropagationStopped())break e;Wl(i,m,K),o=f}}}if(Vr)throw e=ki,Vr=!1,ki=null,e}function we(e,a){var t=a[Ji];t===void 0&&(t=a[Ji]=new Set);var r=e+"__bubble";t.has(r)||(_l(a,e,2,!1),t.add(r))}function Vi(e,a,t){var r=0;a&&(r|=4),_l(t,e,r,a)}var ln="_reactListening"+Math.random().toString(36).slice(2);function wr(e){if(!e[ln]){e[ln]=!0,p.forEach(function(t){t!=="selectionchange"&&(jp.has(t)||Vi(t,!1,e),Vi(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[ln]||(a[ln]=!0,Vi("selectionchange",!1,a))}}function _l(e,a,t,r){switch(il(a)){case 1:var i=Ih;break;case 4:i=Oh;break;default:i=Ki}t=i.bind(null,a,t,e),i=void 0,!yi||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(a,t,{capture:!0,passive:i}):e.addEventListener(a,t,!0):i!==void 0?e.addEventListener(a,t,{passive:i}):e.addEventListener(a,t,!1)}function Fi(e,a,t,r,i){var o=r;if((a&1)===0&&(a&2)===0&&r!==null)e:for(;;){if(r===null)return;var d=r.tag;if(d===3||d===4){var m=r.stateNode.containerInfo;if(m===i||m.nodeType===8&&m.parentNode===i)break;if(d===4)for(d=r.return;d!==null;){var f=d.tag;if((f===3||f===4)&&(f=d.stateNode.containerInfo,f===i||f.nodeType===8&&f.parentNode===i))return;d=d.return}for(;m!==null;){if(d=st(m),d===null)return;if(f=d.tag,f===5||f===6){r=o=d;continue e}m=m.parentNode}}r=r.return}Ro(function(){var K=o,L=wi(t),B=[];e:{var W=zl.get(e);if(W!==void 0){var V=Ai,G=e;switch(e){case"keypress":if(an(t)===0)break e;case"keydown":case"keyup":V=ap;break;case"focusin":G="focus",V=Ti;break;case"focusout":G="blur",V=Ti;break;case"beforeblur":case"afterblur":V=Ti;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":V=ll;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":V=qh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":V=np;break;case Ml:case Nl:case Al:V=Uh;break;case El:V=sp;break;case"scroll":V=Rh;break;case"wheel":V=lp;break;case"copy":case"cut":case"paste":V=$h;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":V=dl}var $=(a&4)!==0,Ke=!$&&e==="scroll",S=$?W!==null?W+"Capture":null:W;$=[];for(var v=K,j;v!==null;){j=v;var D=j.stateNode;if(j.tag===5&&D!==null&&(j=D,S!==null&&(D=Yt(v,S),D!=null&&$.push(vr(v,D,j)))),Ke)break;v=v.return}0<$.length&&(W=new V(W,G,null,t,L),B.push({event:W,listeners:$}))}}if((a&7)===0){e:{if(W=e==="mouseover"||e==="pointerover",V=e==="mouseout"||e==="pointerout",W&&t!==fi&&(G=t.relatedTarget||t.fromElement)&&(st(G)||G[Ea]))break e;if((V||W)&&(W=L.window===L?L:(W=L.ownerDocument)?W.defaultView||W.parentWindow:window,V?(G=t.relatedTarget||t.toElement,V=K,G=G?st(G):null,G!==null&&(Ke=it(G),G!==Ke||G.tag!==5&&G.tag!==6)&&(G=null)):(V=null,G=K),V!==G)){if($=ll,D="onMouseLeave",S="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&($=dl,D="onPointerLeave",S="onPointerEnter",v="pointer"),Ke=V==null?W:Nt(V),j=G==null?W:Nt(G),W=new $(D,v+"leave",V,t,L),W.target=Ke,W.relatedTarget=j,D=null,st(L)===K&&($=new $(S,v+"enter",G,t,L),$.target=j,$.relatedTarget=Ke,D=$),Ke=D,V&&G)a:{for($=V,S=G,v=0,j=$;j;j=Kt(j))v++;for(j=0,D=S;D;D=Kt(D))j++;for(;0<v-j;)$=Kt($),v--;for(;0<j-v;)S=Kt(S),j--;for(;v--;){if($===S||S!==null&&$===S.alternate)break a;$=Kt($),S=Kt(S)}$=null}else $=null;V!==null&&Bl(B,W,V,$,!1),G!==null&&Ke!==null&&Bl(B,Ke,G,$,!0)}}e:{if(W=K?Nt(K):window,V=W.nodeName&&W.nodeName.toLowerCase(),V==="select"||V==="input"&&W.type==="file")var Q=fp;else if(wl(W))if(gl)Q=yp;else{Q=vp;var J=wp}else(V=W.nodeName)&&V.toLowerCase()==="input"&&(W.type==="checkbox"||W.type==="radio")&&(Q=gp);if(Q&&(Q=Q(e,K))){vl(B,Q,t,L);break e}J&&J(e,W,K),e==="focusout"&&(J=W._wrapperState)&&J.controlled&&W.type==="number"&&di(W,"number",W.value)}switch(J=K?Nt(K):window,e){case"focusin":(wl(J)||J.contentEditable==="true")&&(jt=J,Ii=K,mr=null);break;case"focusout":mr=Ii=jt=null;break;case"mousedown":Oi=!0;break;case"contextmenu":case"mouseup":case"dragend":Oi=!1,Pl(B,t,L);break;case"selectionchange":if(xp)break;case"keydown":case"keyup":Pl(B,t,L)}var Y;if(Li)e:{switch(e){case"compositionstart":var ee="onCompositionStart";break e;case"compositionend":ee="onCompositionEnd";break e;case"compositionupdate":ee="onCompositionUpdate";break e}ee=void 0}else Ct?ml(e,t)&&(ee="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(ee="onCompositionStart");ee&&(hl&&t.locale!=="ko"&&(Ct||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&Ct&&(Y=sl()):(Va=L,Ni="value"in Va?Va.value:Va.textContent,Ct=!0)),J=cn(K,ee),0<J.length&&(ee=new cl(ee,e,null,t,L),B.push({event:ee,listeners:J}),Y?ee.data=Y:(Y=fl(t),Y!==null&&(ee.data=Y)))),(Y=dp?hp(e,t):pp(e,t))&&(K=cn(K,"onBeforeInput"),0<K.length&&(L=new cl("onBeforeInput","beforeinput",null,t,L),B.push({event:L,listeners:K}),L.data=Y))}Ll(B,a)})}function vr(e,a,t){return{instance:e,listener:a,currentTarget:t}}function cn(e,a){for(var t=a+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=Yt(e,t),o!=null&&r.unshift(vr(e,o,i)),o=Yt(e,a),o!=null&&r.push(vr(e,o,i))),e=e.return}return r}function Kt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Bl(e,a,t,r,i){for(var o=a._reactName,d=[];t!==null&&t!==r;){var m=t,f=m.alternate,K=m.stateNode;if(f!==null&&f===r)break;m.tag===5&&K!==null&&(m=K,i?(f=Yt(t,o),f!=null&&d.unshift(vr(t,f,m))):i||(f=Yt(t,o),f!=null&&d.push(vr(t,f,m)))),t=t.return}d.length!==0&&e.push({event:a,listeners:d})}var Pp=/\r\n?/g,Kp=/\u0000|\uFFFD/g;function Dl(e){return(typeof e=="string"?e:""+e).replace(Pp,`
`).replace(Kp,"")}function dn(e,a,t){if(a=Dl(a),Dl(e)!==a&&t)throw Error(l(425))}function hn(){}var Ui=null,Gi=null;function $i(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var Qi=typeof setTimeout=="function"?setTimeout:void 0,Mp=typeof clearTimeout=="function"?clearTimeout:void 0,Il=typeof Promise=="function"?Promise:void 0,Np=typeof queueMicrotask=="function"?queueMicrotask:typeof Il<"u"?function(e){return Il.resolve(null).then(e).catch(Ap)}:Qi;function Ap(e){setTimeout(function(){throw e})}function Zi(e,a){var t=a,r=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(r===0){e.removeChild(i),or(a);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=i}while(t);or(a)}function Ua(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?")break;if(a==="/$")return null}}return e}function Ol(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(a===0)return e;a--}else t==="/$"&&a++}e=e.previousSibling}return null}var Mt=Math.random().toString(36).slice(2),Pa="__reactFiber$"+Mt,gr="__reactProps$"+Mt,Ea="__reactContainer$"+Mt,Ji="__reactEvents$"+Mt,Ep="__reactListeners$"+Mt,zp="__reactHandles$"+Mt;function st(e){var a=e[Pa];if(a)return a;for(var t=e.parentNode;t;){if(a=t[Ea]||t[Pa]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=Ol(e);e!==null;){if(t=e[Pa])return t;e=Ol(e)}return a}e=t,t=e.parentNode}return null}function yr(e){return e=e[Pa]||e[Ea],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Nt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(l(33))}function pn(e){return e[gr]||null}var Yi=[],At=-1;function Ga(e){return{current:e}}function ve(e){0>At||(e.current=Yi[At],Yi[At]=null,At--)}function me(e,a){At++,Yi[At]=e.current,e.current=a}var $a={},Oe=Ga($a),$e=Ga(!1),ot=$a;function Et(e,a){var t=e.type.contextTypes;if(!t)return $a;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===a)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in t)i[o]=a[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),i}function Qe(e){return e=e.childContextTypes,e!=null}function un(){ve($e),ve(Oe)}function Rl(e,a,t){if(Oe.current!==$a)throw Error(l(168));me(Oe,a),me($e,t)}function Hl(e,a,t){var r=e.stateNode;if(a=a.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var i in r)if(!(i in a))throw Error(l(108,ue(e)||"Unknown",i));return z({},t,r)}function mn(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||$a,ot=Oe.current,me(Oe,e),me($e,$e.current),!0}function ql(e,a,t){var r=e.stateNode;if(!r)throw Error(l(169));t?(e=Hl(e,a,ot),r.__reactInternalMemoizedMergedChildContext=e,ve($e),ve(Oe),me(Oe,e)):ve($e),me($e,t)}var za=null,fn=!1,Xi=!1;function Vl(e){za===null?za=[e]:za.push(e)}function Tp(e){fn=!0,Vl(e)}function Qa(){if(!Xi&&za!==null){Xi=!0;var e=0,a=pe;try{var t=za;for(pe=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}za=null,fn=!1}catch(i){throw za!==null&&(za=za.slice(e+1)),Uo(bi,Qa),i}finally{pe=a,Xi=!1}}return null}var zt=[],Tt=0,wn=null,vn=0,ca=[],da=0,lt=null,Ta=1,Wa="";function ct(e,a){zt[Tt++]=vn,zt[Tt++]=wn,wn=e,vn=a}function Fl(e,a,t){ca[da++]=Ta,ca[da++]=Wa,ca[da++]=lt,lt=e;var r=Ta;e=Wa;var i=32-va(r)-1;r&=~(1<<i),t+=1;var o=32-va(a)+i;if(30<o){var d=i-i%5;o=(r&(1<<d)-1).toString(32),r>>=d,i-=d,Ta=1<<32-va(a)+i|t<<i|r,Wa=o+e}else Ta=1<<o|t<<i|r,Wa=e}function es(e){e.return!==null&&(ct(e,1),Fl(e,1,0))}function as(e){for(;e===wn;)wn=zt[--Tt],zt[Tt]=null,vn=zt[--Tt],zt[Tt]=null;for(;e===lt;)lt=ca[--da],ca[da]=null,Wa=ca[--da],ca[da]=null,Ta=ca[--da],ca[da]=null}var ra=null,na=null,ke=!1,ya=null;function Ul(e,a){var t=ma(5,null,null,0);t.elementType="DELETED",t.stateNode=a,t.return=e,a=e.deletions,a===null?(e.deletions=[t],e.flags|=16):a.push(t)}function Gl(e,a){switch(e.tag){case 5:var t=e.type;return a=a.nodeType!==1||t.toLowerCase()!==a.nodeName.toLowerCase()?null:a,a!==null?(e.stateNode=a,ra=e,na=Ua(a.firstChild),!0):!1;case 6:return a=e.pendingProps===""||a.nodeType!==3?null:a,a!==null?(e.stateNode=a,ra=e,na=null,!0):!1;case 13:return a=a.nodeType!==8?null:a,a!==null?(t=lt!==null?{id:Ta,overflow:Wa}:null,e.memoizedState={dehydrated:a,treeContext:t,retryLane:1073741824},t=ma(18,null,null,0),t.stateNode=a,t.return=e,e.child=t,ra=e,na=null,!0):!1;default:return!1}}function ts(e){return(e.mode&1)!==0&&(e.flags&128)===0}function rs(e){if(ke){var a=na;if(a){var t=a;if(!Gl(e,a)){if(ts(e))throw Error(l(418));a=Ua(t.nextSibling);var r=ra;a&&Gl(e,a)?Ul(r,t):(e.flags=e.flags&-4097|2,ke=!1,ra=e)}}else{if(ts(e))throw Error(l(418));e.flags=e.flags&-4097|2,ke=!1,ra=e}}}function $l(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ra=e}function gn(e){if(e!==ra)return!1;if(!ke)return $l(e),ke=!0,!1;var a;if((a=e.tag!==3)&&!(a=e.tag!==5)&&(a=e.type,a=a!=="head"&&a!=="body"&&!$i(e.type,e.memoizedProps)),a&&(a=na)){if(ts(e))throw Ql(),Error(l(418));for(;a;)Ul(e,a),a=Ua(a.nextSibling)}if($l(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));e:{for(e=e.nextSibling,a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(a===0){na=Ua(e.nextSibling);break e}a--}else t!=="$"&&t!=="$!"&&t!=="$?"||a++}e=e.nextSibling}na=null}}else na=ra?Ua(e.stateNode.nextSibling):null;return!0}function Ql(){for(var e=na;e;)e=Ua(e.nextSibling)}function Wt(){na=ra=null,ke=!1}function ns(e){ya===null?ya=[e]:ya.push(e)}var Wp=re.ReactCurrentBatchConfig;function kr(e,a,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(l(309));var r=t.stateNode}if(!r)throw Error(l(147,e));var i=r,o=""+e;return a!==null&&a.ref!==null&&typeof a.ref=="function"&&a.ref._stringRef===o?a.ref:(a=function(d){var m=i.refs;d===null?delete m[o]:m[o]=d},a._stringRef=o,a)}if(typeof e!="string")throw Error(l(284));if(!t._owner)throw Error(l(290,e))}return e}function yn(e,a){throw e=Object.prototype.toString.call(a),Error(l(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e))}function Zl(e){var a=e._init;return a(e._payload)}function Jl(e){function a(S,v){if(e){var j=S.deletions;j===null?(S.deletions=[v],S.flags|=16):j.push(v)}}function t(S,v){if(!e)return null;for(;v!==null;)a(S,v),v=v.sibling;return null}function r(S,v){for(S=new Map;v!==null;)v.key!==null?S.set(v.key,v):S.set(v.index,v),v=v.sibling;return S}function i(S,v){return S=rt(S,v),S.index=0,S.sibling=null,S}function o(S,v,j){return S.index=j,e?(j=S.alternate,j!==null?(j=j.index,j<v?(S.flags|=2,v):j):(S.flags|=2,v)):(S.flags|=1048576,v)}function d(S){return e&&S.alternate===null&&(S.flags|=2),S}function m(S,v,j,D){return v===null||v.tag!==6?(v=Qs(j,S.mode,D),v.return=S,v):(v=i(v,j),v.return=S,v)}function f(S,v,j,D){var Q=j.type;return Q===ae?L(S,v,j.props.children,D,j.key):v!==null&&(v.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===fe&&Zl(Q)===v.type)?(D=i(v,j.props),D.ref=kr(S,v,j),D.return=S,D):(D=qn(j.type,j.key,j.props,null,S.mode,D),D.ref=kr(S,v,j),D.return=S,D)}function K(S,v,j,D){return v===null||v.tag!==4||v.stateNode.containerInfo!==j.containerInfo||v.stateNode.implementation!==j.implementation?(v=Zs(j,S.mode,D),v.return=S,v):(v=i(v,j.children||[]),v.return=S,v)}function L(S,v,j,D,Q){return v===null||v.tag!==7?(v=vt(j,S.mode,D,Q),v.return=S,v):(v=i(v,j),v.return=S,v)}function B(S,v,j){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Qs(""+v,S.mode,j),v.return=S,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case R:return j=qn(v.type,v.key,v.props,null,S.mode,j),j.ref=kr(S,null,v),j.return=S,j;case I:return v=Zs(v,S.mode,j),v.return=S,v;case fe:var D=v._init;return B(S,D(v._payload),j)}if(Qt(v)||P(v))return v=vt(v,S.mode,j,null),v.return=S,v;yn(S,v)}return null}function W(S,v,j,D){var Q=v!==null?v.key:null;if(typeof j=="string"&&j!==""||typeof j=="number")return Q!==null?null:m(S,v,""+j,D);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case R:return j.key===Q?f(S,v,j,D):null;case I:return j.key===Q?K(S,v,j,D):null;case fe:return Q=j._init,W(S,v,Q(j._payload),D)}if(Qt(j)||P(j))return Q!==null?null:L(S,v,j,D,null);yn(S,j)}return null}function V(S,v,j,D,Q){if(typeof D=="string"&&D!==""||typeof D=="number")return S=S.get(j)||null,m(v,S,""+D,Q);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case R:return S=S.get(D.key===null?j:D.key)||null,f(v,S,D,Q);case I:return S=S.get(D.key===null?j:D.key)||null,K(v,S,D,Q);case fe:var J=D._init;return V(S,v,j,J(D._payload),Q)}if(Qt(D)||P(D))return S=S.get(j)||null,L(v,S,D,Q,null);yn(v,D)}return null}function G(S,v,j,D){for(var Q=null,J=null,Y=v,ee=v=0,Le=null;Y!==null&&ee<j.length;ee++){Y.index>ee?(Le=Y,Y=null):Le=Y.sibling;var ce=W(S,Y,j[ee],D);if(ce===null){Y===null&&(Y=Le);break}e&&Y&&ce.alternate===null&&a(S,Y),v=o(ce,v,ee),J===null?Q=ce:J.sibling=ce,J=ce,Y=Le}if(ee===j.length)return t(S,Y),ke&&ct(S,ee),Q;if(Y===null){for(;ee<j.length;ee++)Y=B(S,j[ee],D),Y!==null&&(v=o(Y,v,ee),J===null?Q=Y:J.sibling=Y,J=Y);return ke&&ct(S,ee),Q}for(Y=r(S,Y);ee<j.length;ee++)Le=V(Y,S,ee,j[ee],D),Le!==null&&(e&&Le.alternate!==null&&Y.delete(Le.key===null?ee:Le.key),v=o(Le,v,ee),J===null?Q=Le:J.sibling=Le,J=Le);return e&&Y.forEach(function(nt){return a(S,nt)}),ke&&ct(S,ee),Q}function $(S,v,j,D){var Q=P(j);if(typeof Q!="function")throw Error(l(150));if(j=Q.call(j),j==null)throw Error(l(151));for(var J=Q=null,Y=v,ee=v=0,Le=null,ce=j.next();Y!==null&&!ce.done;ee++,ce=j.next()){Y.index>ee?(Le=Y,Y=null):Le=Y.sibling;var nt=W(S,Y,ce.value,D);if(nt===null){Y===null&&(Y=Le);break}e&&Y&&nt.alternate===null&&a(S,Y),v=o(nt,v,ee),J===null?Q=nt:J.sibling=nt,J=nt,Y=Le}if(ce.done)return t(S,Y),ke&&ct(S,ee),Q;if(Y===null){for(;!ce.done;ee++,ce=j.next())ce=B(S,ce.value,D),ce!==null&&(v=o(ce,v,ee),J===null?Q=ce:J.sibling=ce,J=ce);return ke&&ct(S,ee),Q}for(Y=r(S,Y);!ce.done;ee++,ce=j.next())ce=V(Y,S,ee,ce.value,D),ce!==null&&(e&&ce.alternate!==null&&Y.delete(ce.key===null?ee:ce.key),v=o(ce,v,ee),J===null?Q=ce:J.sibling=ce,J=ce);return e&&Y.forEach(function(uu){return a(S,uu)}),ke&&ct(S,ee),Q}function Ke(S,v,j,D){if(typeof j=="object"&&j!==null&&j.type===ae&&j.key===null&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case R:e:{for(var Q=j.key,J=v;J!==null;){if(J.key===Q){if(Q=j.type,Q===ae){if(J.tag===7){t(S,J.sibling),v=i(J,j.props.children),v.return=S,S=v;break e}}else if(J.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===fe&&Zl(Q)===J.type){t(S,J.sibling),v=i(J,j.props),v.ref=kr(S,J,j),v.return=S,S=v;break e}t(S,J);break}else a(S,J);J=J.sibling}j.type===ae?(v=vt(j.props.children,S.mode,D,j.key),v.return=S,S=v):(D=qn(j.type,j.key,j.props,null,S.mode,D),D.ref=kr(S,v,j),D.return=S,S=D)}return d(S);case I:e:{for(J=j.key;v!==null;){if(v.key===J)if(v.tag===4&&v.stateNode.containerInfo===j.containerInfo&&v.stateNode.implementation===j.implementation){t(S,v.sibling),v=i(v,j.children||[]),v.return=S,S=v;break e}else{t(S,v);break}else a(S,v);v=v.sibling}v=Zs(j,S.mode,D),v.return=S,S=v}return d(S);case fe:return J=j._init,Ke(S,v,J(j._payload),D)}if(Qt(j))return G(S,v,j,D);if(P(j))return $(S,v,j,D);yn(S,j)}return typeof j=="string"&&j!==""||typeof j=="number"?(j=""+j,v!==null&&v.tag===6?(t(S,v.sibling),v=i(v,j),v.return=S,S=v):(t(S,v),v=Qs(j,S.mode,D),v.return=S,S=v),d(S)):t(S,v)}return Ke}var Lt=Jl(!0),Yl=Jl(!1),kn=Ga(null),bn=null,_t=null,is=null;function ss(){is=_t=bn=null}function os(e){var a=kn.current;ve(kn),e._currentValue=a}function ls(e,a,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,r!==null&&(r.childLanes|=a)):r!==null&&(r.childLanes&a)!==a&&(r.childLanes|=a),e===t)break;e=e.return}}function Bt(e,a){bn=e,is=_t=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&a)!==0&&(Ze=!0),e.firstContext=null)}function ha(e){var a=e._currentValue;if(is!==e)if(e={context:e,memoizedValue:a,next:null},_t===null){if(bn===null)throw Error(l(308));_t=e,bn.dependencies={lanes:0,firstContext:e}}else _t=_t.next=e;return a}var dt=null;function cs(e){dt===null?dt=[e]:dt.push(e)}function Xl(e,a,t,r){var i=a.interleaved;return i===null?(t.next=t,cs(a)):(t.next=i.next,i.next=t),a.interleaved=t,La(e,r)}function La(e,a){e.lanes|=a;var t=e.alternate;for(t!==null&&(t.lanes|=a),t=e,e=e.return;e!==null;)e.childLanes|=a,t=e.alternate,t!==null&&(t.childLanes|=a),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Za=!1;function ds(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ec(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function _a(e,a){return{eventTime:e,lane:a,tag:0,payload:null,callback:null,next:null}}function Ja(e,a,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(oe&2)!==0){var i=r.pending;return i===null?a.next=a:(a.next=i.next,i.next=a),r.pending=a,La(e,t)}return i=r.interleaved,i===null?(a.next=a,cs(r)):(a.next=i.next,i.next=a),r.interleaved=a,La(e,t)}function xn(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194240)!==0)){var r=a.lanes;r&=e.pendingLanes,t|=r,a.lanes=t,Ci(e,t)}}function ac(e,a){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var i=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var d={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};o===null?i=o=d:o=o.next=d,t=t.next}while(t!==null);o===null?i=o=a:o=o.next=a}else i=o=a;t={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}function Sn(e,a,t,r){var i=e.updateQueue;Za=!1;var o=i.firstBaseUpdate,d=i.lastBaseUpdate,m=i.shared.pending;if(m!==null){i.shared.pending=null;var f=m,K=f.next;f.next=null,d===null?o=K:d.next=K,d=f;var L=e.alternate;L!==null&&(L=L.updateQueue,m=L.lastBaseUpdate,m!==d&&(m===null?L.firstBaseUpdate=K:m.next=K,L.lastBaseUpdate=f))}if(o!==null){var B=i.baseState;d=0,L=K=f=null,m=o;do{var W=m.lane,V=m.eventTime;if((r&W)===W){L!==null&&(L=L.next={eventTime:V,lane:0,tag:m.tag,payload:m.payload,callback:m.callback,next:null});e:{var G=e,$=m;switch(W=a,V=t,$.tag){case 1:if(G=$.payload,typeof G=="function"){B=G.call(V,B,W);break e}B=G;break e;case 3:G.flags=G.flags&-65537|128;case 0:if(G=$.payload,W=typeof G=="function"?G.call(V,B,W):G,W==null)break e;B=z({},B,W);break e;case 2:Za=!0}}m.callback!==null&&m.lane!==0&&(e.flags|=64,W=i.effects,W===null?i.effects=[m]:W.push(m))}else V={eventTime:V,lane:W,tag:m.tag,payload:m.payload,callback:m.callback,next:null},L===null?(K=L=V,f=B):L=L.next=V,d|=W;if(m=m.next,m===null){if(m=i.shared.pending,m===null)break;W=m,m=W.next,W.next=null,i.lastBaseUpdate=W,i.shared.pending=null}}while(!0);if(L===null&&(f=B),i.baseState=f,i.firstBaseUpdate=K,i.lastBaseUpdate=L,a=i.shared.interleaved,a!==null){i=a;do d|=i.lane,i=i.next;while(i!==a)}else o===null&&(i.shared.lanes=0);ut|=d,e.lanes=d,e.memoizedState=B}}function tc(e,a,t){if(e=a.effects,a.effects=null,e!==null)for(a=0;a<e.length;a++){var r=e[a],i=r.callback;if(i!==null){if(r.callback=null,r=t,typeof i!="function")throw Error(l(191,i));i.call(r)}}}var br={},Ka=Ga(br),xr=Ga(br),Sr=Ga(br);function ht(e){if(e===br)throw Error(l(174));return e}function hs(e,a){switch(me(Sr,a),me(xr,e),me(Ka,br),e=a.nodeType,e){case 9:case 11:a=(a=a.documentElement)?a.namespaceURI:pi(null,"");break;default:e=e===8?a.parentNode:a,a=e.namespaceURI||null,e=e.tagName,a=pi(a,e)}ve(Ka),me(Ka,a)}function Dt(){ve(Ka),ve(xr),ve(Sr)}function rc(e){ht(Sr.current);var a=ht(Ka.current),t=pi(a,e.type);a!==t&&(me(xr,e),me(Ka,t))}function ps(e){xr.current===e&&(ve(Ka),ve(xr))}var xe=Ga(0);function Cn(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!==void 0){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var us=[];function ms(){for(var e=0;e<us.length;e++)us[e]._workInProgressVersionPrimary=null;us.length=0}var jn=re.ReactCurrentDispatcher,fs=re.ReactCurrentBatchConfig,pt=0,Se=null,Ae=null,Te=null,Pn=!1,Cr=!1,jr=0,Lp=0;function Re(){throw Error(l(321))}function ws(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!ga(e[t],a[t]))return!1;return!0}function vs(e,a,t,r,i,o){if(pt=o,Se=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,jn.current=e===null||e.memoizedState===null?Ip:Op,e=t(r,i),Cr){o=0;do{if(Cr=!1,jr=0,25<=o)throw Error(l(301));o+=1,Te=Ae=null,a.updateQueue=null,jn.current=Rp,e=t(r,i)}while(Cr)}if(jn.current=Nn,a=Ae!==null&&Ae.next!==null,pt=0,Te=Ae=Se=null,Pn=!1,a)throw Error(l(300));return e}function gs(){var e=jr!==0;return jr=0,e}function Ma(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Te===null?Se.memoizedState=Te=e:Te=Te.next=e,Te}function pa(){if(Ae===null){var e=Se.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var a=Te===null?Se.memoizedState:Te.next;if(a!==null)Te=a,Ae=e;else{if(e===null)throw Error(l(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Te===null?Se.memoizedState=Te=e:Te=Te.next=e}return Te}function Pr(e,a){return typeof a=="function"?a(e):a}function ys(e){var a=pa(),t=a.queue;if(t===null)throw Error(l(311));t.lastRenderedReducer=e;var r=Ae,i=r.baseQueue,o=t.pending;if(o!==null){if(i!==null){var d=i.next;i.next=o.next,o.next=d}r.baseQueue=i=o,t.pending=null}if(i!==null){o=i.next,r=r.baseState;var m=d=null,f=null,K=o;do{var L=K.lane;if((pt&L)===L)f!==null&&(f=f.next={lane:0,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),r=K.hasEagerState?K.eagerState:e(r,K.action);else{var B={lane:L,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null};f===null?(m=f=B,d=r):f=f.next=B,Se.lanes|=L,ut|=L}K=K.next}while(K!==null&&K!==o);f===null?d=r:f.next=m,ga(r,a.memoizedState)||(Ze=!0),a.memoizedState=r,a.baseState=d,a.baseQueue=f,t.lastRenderedState=r}if(e=t.interleaved,e!==null){i=e;do o=i.lane,Se.lanes|=o,ut|=o,i=i.next;while(i!==e)}else i===null&&(t.lanes=0);return[a.memoizedState,t.dispatch]}function ks(e){var a=pa(),t=a.queue;if(t===null)throw Error(l(311));t.lastRenderedReducer=e;var r=t.dispatch,i=t.pending,o=a.memoizedState;if(i!==null){t.pending=null;var d=i=i.next;do o=e(o,d.action),d=d.next;while(d!==i);ga(o,a.memoizedState)||(Ze=!0),a.memoizedState=o,a.baseQueue===null&&(a.baseState=o),t.lastRenderedState=o}return[o,r]}function nc(){}function ic(e,a){var t=Se,r=pa(),i=a(),o=!ga(r.memoizedState,i);if(o&&(r.memoizedState=i,Ze=!0),r=r.queue,bs(lc.bind(null,t,r,e),[e]),r.getSnapshot!==a||o||Te!==null&&Te.memoizedState.tag&1){if(t.flags|=2048,Kr(9,oc.bind(null,t,r,i,a),void 0,null),We===null)throw Error(l(349));(pt&30)!==0||sc(t,a,i)}return i}function sc(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=Se.updateQueue,a===null?(a={lastEffect:null,stores:null},Se.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function oc(e,a,t,r){a.value=t,a.getSnapshot=r,cc(a)&&dc(e)}function lc(e,a,t){return t(function(){cc(a)&&dc(e)})}function cc(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!ga(e,t)}catch{return!0}}function dc(e){var a=La(e,1);a!==null&&Sa(a,e,1,-1)}function hc(e){var a=Ma();return typeof e=="function"&&(e=e()),a.memoizedState=a.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Pr,lastRenderedState:e},a.queue=e,e=e.dispatch=Dp.bind(null,Se,e),[a.memoizedState,e]}function Kr(e,a,t,r){return e={tag:e,create:a,destroy:t,deps:r,next:null},a=Se.updateQueue,a===null?(a={lastEffect:null,stores:null},Se.updateQueue=a,a.lastEffect=e.next=e):(t=a.lastEffect,t===null?a.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,a.lastEffect=e)),e}function pc(){return pa().memoizedState}function Kn(e,a,t,r){var i=Ma();Se.flags|=e,i.memoizedState=Kr(1|a,t,void 0,r===void 0?null:r)}function Mn(e,a,t,r){var i=pa();r=r===void 0?null:r;var o=void 0;if(Ae!==null){var d=Ae.memoizedState;if(o=d.destroy,r!==null&&ws(r,d.deps)){i.memoizedState=Kr(a,t,o,r);return}}Se.flags|=e,i.memoizedState=Kr(1|a,t,o,r)}function uc(e,a){return Kn(8390656,8,e,a)}function bs(e,a){return Mn(2048,8,e,a)}function mc(e,a){return Mn(4,2,e,a)}function fc(e,a){return Mn(4,4,e,a)}function wc(e,a){if(typeof a=="function")return e=e(),a(e),function(){a(null)};if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function vc(e,a,t){return t=t!=null?t.concat([e]):null,Mn(4,4,wc.bind(null,a,e),t)}function xs(){}function gc(e,a){var t=pa();a=a===void 0?null:a;var r=t.memoizedState;return r!==null&&a!==null&&ws(a,r[1])?r[0]:(t.memoizedState=[e,a],e)}function yc(e,a){var t=pa();a=a===void 0?null:a;var r=t.memoizedState;return r!==null&&a!==null&&ws(a,r[1])?r[0]:(e=e(),t.memoizedState=[e,a],e)}function kc(e,a,t){return(pt&21)===0?(e.baseState&&(e.baseState=!1,Ze=!0),e.memoizedState=t):(ga(t,a)||(t=Zo(),Se.lanes|=t,ut|=t,e.baseState=!0),a)}function _p(e,a){var t=pe;pe=t!==0&&4>t?t:4,e(!0);var r=fs.transition;fs.transition={};try{e(!1),a()}finally{pe=t,fs.transition=r}}function bc(){return pa().memoizedState}function Bp(e,a,t){var r=at(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},xc(e))Sc(a,t);else if(t=Xl(e,a,t,r),t!==null){var i=Ge();Sa(t,e,r,i),Cc(t,a,r)}}function Dp(e,a,t){var r=at(e),i={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(xc(e))Sc(a,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=a.lastRenderedReducer,o!==null))try{var d=a.lastRenderedState,m=o(d,t);if(i.hasEagerState=!0,i.eagerState=m,ga(m,d)){var f=a.interleaved;f===null?(i.next=i,cs(a)):(i.next=f.next,f.next=i),a.interleaved=i;return}}catch{}t=Xl(e,a,i,r),t!==null&&(i=Ge(),Sa(t,e,r,i),Cc(t,a,r))}}function xc(e){var a=e.alternate;return e===Se||a!==null&&a===Se}function Sc(e,a){Cr=Pn=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function Cc(e,a,t){if((t&4194240)!==0){var r=a.lanes;r&=e.pendingLanes,t|=r,a.lanes=t,Ci(e,t)}}var Nn={readContext:ha,useCallback:Re,useContext:Re,useEffect:Re,useImperativeHandle:Re,useInsertionEffect:Re,useLayoutEffect:Re,useMemo:Re,useReducer:Re,useRef:Re,useState:Re,useDebugValue:Re,useDeferredValue:Re,useTransition:Re,useMutableSource:Re,useSyncExternalStore:Re,useId:Re,unstable_isNewReconciler:!1},Ip={readContext:ha,useCallback:function(e,a){return Ma().memoizedState=[e,a===void 0?null:a],e},useContext:ha,useEffect:uc,useImperativeHandle:function(e,a,t){return t=t!=null?t.concat([e]):null,Kn(4194308,4,wc.bind(null,a,e),t)},useLayoutEffect:function(e,a){return Kn(4194308,4,e,a)},useInsertionEffect:function(e,a){return Kn(4,2,e,a)},useMemo:function(e,a){var t=Ma();return a=a===void 0?null:a,e=e(),t.memoizedState=[e,a],e},useReducer:function(e,a,t){var r=Ma();return a=t!==void 0?t(a):a,r.memoizedState=r.baseState=a,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},r.queue=e,e=e.dispatch=Bp.bind(null,Se,e),[r.memoizedState,e]},useRef:function(e){var a=Ma();return e={current:e},a.memoizedState=e},useState:hc,useDebugValue:xs,useDeferredValue:function(e){return Ma().memoizedState=e},useTransition:function(){var e=hc(!1),a=e[0];return e=_p.bind(null,e[1]),Ma().memoizedState=e,[a,e]},useMutableSource:function(){},useSyncExternalStore:function(e,a,t){var r=Se,i=Ma();if(ke){if(t===void 0)throw Error(l(407));t=t()}else{if(t=a(),We===null)throw Error(l(349));(pt&30)!==0||sc(r,a,t)}i.memoizedState=t;var o={value:t,getSnapshot:a};return i.queue=o,uc(lc.bind(null,r,o,e),[e]),r.flags|=2048,Kr(9,oc.bind(null,r,o,t,a),void 0,null),t},useId:function(){var e=Ma(),a=We.identifierPrefix;if(ke){var t=Wa,r=Ta;t=(r&~(1<<32-va(r)-1)).toString(32)+t,a=":"+a+"R"+t,t=jr++,0<t&&(a+="H"+t.toString(32)),a+=":"}else t=Lp++,a=":"+a+"r"+t.toString(32)+":";return e.memoizedState=a},unstable_isNewReconciler:!1},Op={readContext:ha,useCallback:gc,useContext:ha,useEffect:bs,useImperativeHandle:vc,useInsertionEffect:mc,useLayoutEffect:fc,useMemo:yc,useReducer:ys,useRef:pc,useState:function(){return ys(Pr)},useDebugValue:xs,useDeferredValue:function(e){var a=pa();return kc(a,Ae.memoizedState,e)},useTransition:function(){var e=ys(Pr)[0],a=pa().memoizedState;return[e,a]},useMutableSource:nc,useSyncExternalStore:ic,useId:bc,unstable_isNewReconciler:!1},Rp={readContext:ha,useCallback:gc,useContext:ha,useEffect:bs,useImperativeHandle:vc,useInsertionEffect:mc,useLayoutEffect:fc,useMemo:yc,useReducer:ks,useRef:pc,useState:function(){return ks(Pr)},useDebugValue:xs,useDeferredValue:function(e){var a=pa();return Ae===null?a.memoizedState=e:kc(a,Ae.memoizedState,e)},useTransition:function(){var e=ks(Pr)[0],a=pa().memoizedState;return[e,a]},useMutableSource:nc,useSyncExternalStore:ic,useId:bc,unstable_isNewReconciler:!1};function ka(e,a){if(e&&e.defaultProps){a=z({},a),e=e.defaultProps;for(var t in e)a[t]===void 0&&(a[t]=e[t]);return a}return a}function Ss(e,a,t,r){a=e.memoizedState,t=t(r,a),t=t==null?a:z({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var An={isMounted:function(e){return(e=e._reactInternals)?it(e)===e:!1},enqueueSetState:function(e,a,t){e=e._reactInternals;var r=Ge(),i=at(e),o=_a(r,i);o.payload=a,t!=null&&(o.callback=t),a=Ja(e,o,i),a!==null&&(Sa(a,e,i,r),xn(a,e,i))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var r=Ge(),i=at(e),o=_a(r,i);o.tag=1,o.payload=a,t!=null&&(o.callback=t),a=Ja(e,o,i),a!==null&&(Sa(a,e,i,r),xn(a,e,i))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=Ge(),r=at(e),i=_a(t,r);i.tag=2,a!=null&&(i.callback=a),a=Ja(e,i,r),a!==null&&(Sa(a,e,r,t),xn(a,e,r))}};function jc(e,a,t,r,i,o,d){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,d):a.prototype&&a.prototype.isPureReactComponent?!ur(t,r)||!ur(i,o):!0}function Pc(e,a,t){var r=!1,i=$a,o=a.contextType;return typeof o=="object"&&o!==null?o=ha(o):(i=Qe(a)?ot:Oe.current,r=a.contextTypes,o=(r=r!=null)?Et(e,i):$a),a=new a(t,o),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=An,e.stateNode=a,a._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),a}function Kc(e,a,t,r){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,r),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,r),a.state!==e&&An.enqueueReplaceState(a,a.state,null)}function Cs(e,a,t,r){var i=e.stateNode;i.props=t,i.state=e.memoizedState,i.refs={},ds(e);var o=a.contextType;typeof o=="object"&&o!==null?i.context=ha(o):(o=Qe(a)?ot:Oe.current,i.context=Et(e,o)),i.state=e.memoizedState,o=a.getDerivedStateFromProps,typeof o=="function"&&(Ss(e,a,o,t),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(a=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),a!==i.state&&An.enqueueReplaceState(i,i.state,null),Sn(e,t,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function It(e,a){try{var t="",r=a;do t+=se(r),r=r.return;while(r);var i=t}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:a,stack:i,digest:null}}function js(e,a,t){return{value:e,source:null,stack:t??null,digest:a??null}}function Ps(e,a){try{console.error(a.value)}catch(t){setTimeout(function(){throw t})}}var Hp=typeof WeakMap=="function"?WeakMap:Map;function Mc(e,a,t){t=_a(-1,t),t.tag=3,t.payload={element:null};var r=a.value;return t.callback=function(){Bn||(Bn=!0,Rs=r),Ps(e,a)},t}function Nc(e,a,t){t=_a(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;t.payload=function(){return r(i)},t.callback=function(){Ps(e,a)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){Ps(e,a),typeof r!="function"&&(Xa===null?Xa=new Set([this]):Xa.add(this));var d=a.stack;this.componentDidCatch(a.value,{componentStack:d!==null?d:""})}),t}function Ac(e,a,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Hp;var i=new Set;r.set(a,i)}else i=r.get(a),i===void 0&&(i=new Set,r.set(a,i));i.has(t)||(i.add(t),e=tu.bind(null,e,a,t),a.then(e,e))}function Ec(e){do{var a;if((a=e.tag===13)&&(a=e.memoizedState,a=a!==null?a.dehydrated!==null:!0),a)return e;e=e.return}while(e!==null);return null}function zc(e,a,t,r,i){return(e.mode&1)===0?(e===a?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(a=_a(-1,1),a.tag=2,Ja(t,a,1))),t.lanes|=1),e):(e.flags|=65536,e.lanes=i,e)}var qp=re.ReactCurrentOwner,Ze=!1;function Ue(e,a,t,r){a.child=e===null?Yl(a,null,t,r):Lt(a,e.child,t,r)}function Tc(e,a,t,r,i){t=t.render;var o=a.ref;return Bt(a,i),r=vs(e,a,t,r,o,i),t=gs(),e!==null&&!Ze?(a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~i,Ba(e,a,i)):(ke&&t&&es(a),a.flags|=1,Ue(e,a,r,i),a.child)}function Wc(e,a,t,r,i){if(e===null){var o=t.type;return typeof o=="function"&&!$s(o)&&o.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(a.tag=15,a.type=o,Lc(e,a,o,r,i)):(e=qn(t.type,null,r,a,a.mode,i),e.ref=a.ref,e.return=a,a.child=e)}if(o=e.child,(e.lanes&i)===0){var d=o.memoizedProps;if(t=t.compare,t=t!==null?t:ur,t(d,r)&&e.ref===a.ref)return Ba(e,a,i)}return a.flags|=1,e=rt(o,r),e.ref=a.ref,e.return=a,a.child=e}function Lc(e,a,t,r,i){if(e!==null){var o=e.memoizedProps;if(ur(o,r)&&e.ref===a.ref)if(Ze=!1,a.pendingProps=r=o,(e.lanes&i)!==0)(e.flags&131072)!==0&&(Ze=!0);else return a.lanes=e.lanes,Ba(e,a,i)}return Ks(e,a,t,r,i)}function _c(e,a,t){var r=a.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((a.mode&1)===0)a.memoizedState={baseLanes:0,cachePool:null,transitions:null},me(Rt,ia),ia|=t;else{if((t&1073741824)===0)return e=o!==null?o.baseLanes|t:t,a.lanes=a.childLanes=1073741824,a.memoizedState={baseLanes:e,cachePool:null,transitions:null},a.updateQueue=null,me(Rt,ia),ia|=e,null;a.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:t,me(Rt,ia),ia|=r}else o!==null?(r=o.baseLanes|t,a.memoizedState=null):r=t,me(Rt,ia),ia|=r;return Ue(e,a,i,t),a.child}function Bc(e,a){var t=a.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(a.flags|=512,a.flags|=2097152)}function Ks(e,a,t,r,i){var o=Qe(t)?ot:Oe.current;return o=Et(a,o),Bt(a,i),t=vs(e,a,t,r,o,i),r=gs(),e!==null&&!Ze?(a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~i,Ba(e,a,i)):(ke&&r&&es(a),a.flags|=1,Ue(e,a,t,i),a.child)}function Dc(e,a,t,r,i){if(Qe(t)){var o=!0;mn(a)}else o=!1;if(Bt(a,i),a.stateNode===null)zn(e,a),Pc(a,t,r),Cs(a,t,r,i),r=!0;else if(e===null){var d=a.stateNode,m=a.memoizedProps;d.props=m;var f=d.context,K=t.contextType;typeof K=="object"&&K!==null?K=ha(K):(K=Qe(t)?ot:Oe.current,K=Et(a,K));var L=t.getDerivedStateFromProps,B=typeof L=="function"||typeof d.getSnapshotBeforeUpdate=="function";B||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(m!==r||f!==K)&&Kc(a,d,r,K),Za=!1;var W=a.memoizedState;d.state=W,Sn(a,r,d,i),f=a.memoizedState,m!==r||W!==f||$e.current||Za?(typeof L=="function"&&(Ss(a,t,L,r),f=a.memoizedState),(m=Za||jc(a,t,m,r,W,f,K))?(B||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(a.flags|=4194308)):(typeof d.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=r,a.memoizedState=f),d.props=r,d.state=f,d.context=K,r=m):(typeof d.componentDidMount=="function"&&(a.flags|=4194308),r=!1)}else{d=a.stateNode,ec(e,a),m=a.memoizedProps,K=a.type===a.elementType?m:ka(a.type,m),d.props=K,B=a.pendingProps,W=d.context,f=t.contextType,typeof f=="object"&&f!==null?f=ha(f):(f=Qe(t)?ot:Oe.current,f=Et(a,f));var V=t.getDerivedStateFromProps;(L=typeof V=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(m!==B||W!==f)&&Kc(a,d,r,f),Za=!1,W=a.memoizedState,d.state=W,Sn(a,r,d,i);var G=a.memoizedState;m!==B||W!==G||$e.current||Za?(typeof V=="function"&&(Ss(a,t,V,r),G=a.memoizedState),(K=Za||jc(a,t,K,r,W,G,f)||!1)?(L||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(r,G,f),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(r,G,f)),typeof d.componentDidUpdate=="function"&&(a.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof d.componentDidUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(a.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(a.flags|=1024),a.memoizedProps=r,a.memoizedState=G),d.props=r,d.state=G,d.context=f,r=K):(typeof d.componentDidUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(a.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(a.flags|=1024),r=!1)}return Ms(e,a,t,r,o,i)}function Ms(e,a,t,r,i,o){Bc(e,a);var d=(a.flags&128)!==0;if(!r&&!d)return i&&ql(a,t,!1),Ba(e,a,o);r=a.stateNode,qp.current=a;var m=d&&typeof t.getDerivedStateFromError!="function"?null:r.render();return a.flags|=1,e!==null&&d?(a.child=Lt(a,e.child,null,o),a.child=Lt(a,null,m,o)):Ue(e,a,m,o),a.memoizedState=r.state,i&&ql(a,t,!0),a.child}function Ic(e){var a=e.stateNode;a.pendingContext?Rl(e,a.pendingContext,a.pendingContext!==a.context):a.context&&Rl(e,a.context,!1),hs(e,a.containerInfo)}function Oc(e,a,t,r,i){return Wt(),ns(i),a.flags|=256,Ue(e,a,t,r),a.child}var Ns={dehydrated:null,treeContext:null,retryLane:0};function As(e){return{baseLanes:e,cachePool:null,transitions:null}}function Rc(e,a,t){var r=a.pendingProps,i=xe.current,o=!1,d=(a.flags&128)!==0,m;if((m=d)||(m=e!==null&&e.memoizedState===null?!1:(i&2)!==0),m?(o=!0,a.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),me(xe,i&1),e===null)return rs(a),e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((a.mode&1)===0?a.lanes=1:e.data==="$!"?a.lanes=8:a.lanes=1073741824,null):(d=r.children,e=r.fallback,o?(r=a.mode,o=a.child,d={mode:"hidden",children:d},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=d):o=Vn(d,r,0,null),e=vt(e,r,t,null),o.return=a,e.return=a,o.sibling=e,a.child=o,a.child.memoizedState=As(t),a.memoizedState=Ns,e):Es(a,d));if(i=e.memoizedState,i!==null&&(m=i.dehydrated,m!==null))return Vp(e,a,d,r,m,i,t);if(o){o=r.fallback,d=a.mode,i=e.child,m=i.sibling;var f={mode:"hidden",children:r.children};return(d&1)===0&&a.child!==i?(r=a.child,r.childLanes=0,r.pendingProps=f,a.deletions=null):(r=rt(i,f),r.subtreeFlags=i.subtreeFlags&14680064),m!==null?o=rt(m,o):(o=vt(o,d,t,null),o.flags|=2),o.return=a,r.return=a,r.sibling=o,a.child=r,r=o,o=a.child,d=e.child.memoizedState,d=d===null?As(t):{baseLanes:d.baseLanes|t,cachePool:null,transitions:d.transitions},o.memoizedState=d,o.childLanes=e.childLanes&~t,a.memoizedState=Ns,r}return o=e.child,e=o.sibling,r=rt(o,{mode:"visible",children:r.children}),(a.mode&1)===0&&(r.lanes=t),r.return=a,r.sibling=null,e!==null&&(t=a.deletions,t===null?(a.deletions=[e],a.flags|=16):t.push(e)),a.child=r,a.memoizedState=null,r}function Es(e,a){return a=Vn({mode:"visible",children:a},e.mode,0,null),a.return=e,e.child=a}function En(e,a,t,r){return r!==null&&ns(r),Lt(a,e.child,null,t),e=Es(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function Vp(e,a,t,r,i,o,d){if(t)return a.flags&256?(a.flags&=-257,r=js(Error(l(422))),En(e,a,d,r)):a.memoizedState!==null?(a.child=e.child,a.flags|=128,null):(o=r.fallback,i=a.mode,r=Vn({mode:"visible",children:r.children},i,0,null),o=vt(o,i,d,null),o.flags|=2,r.return=a,o.return=a,r.sibling=o,a.child=r,(a.mode&1)!==0&&Lt(a,e.child,null,d),a.child.memoizedState=As(d),a.memoizedState=Ns,o);if((a.mode&1)===0)return En(e,a,d,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var m=r.dgst;return r=m,o=Error(l(419)),r=js(o,r,void 0),En(e,a,d,r)}if(m=(d&e.childLanes)!==0,Ze||m){if(r=We,r!==null){switch(d&-d){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=(i&(r.suspendedLanes|d))!==0?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,La(e,i),Sa(r,e,i,-1))}return Gs(),r=js(Error(l(421))),En(e,a,d,r)}return i.data==="$?"?(a.flags|=128,a.child=e.child,a=ru.bind(null,e),i._reactRetry=a,null):(e=o.treeContext,na=Ua(i.nextSibling),ra=a,ke=!0,ya=null,e!==null&&(ca[da++]=Ta,ca[da++]=Wa,ca[da++]=lt,Ta=e.id,Wa=e.overflow,lt=a),a=Es(a,r.children),a.flags|=4096,a)}function Hc(e,a,t){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a),ls(e.return,a,t)}function zs(e,a,t,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:i}:(o.isBackwards=a,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=t,o.tailMode=i)}function qc(e,a,t){var r=a.pendingProps,i=r.revealOrder,o=r.tail;if(Ue(e,a,r.children,t),r=xe.current,(r&2)!==0)r=r&1|2,a.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Hc(e,t,a);else if(e.tag===19)Hc(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(me(xe,r),(a.mode&1)===0)a.memoizedState=null;else switch(i){case"forwards":for(t=a.child,i=null;t!==null;)e=t.alternate,e!==null&&Cn(e)===null&&(i=t),t=t.sibling;t=i,t===null?(i=a.child,a.child=null):(i=t.sibling,t.sibling=null),zs(a,!1,i,t,o);break;case"backwards":for(t=null,i=a.child,a.child=null;i!==null;){if(e=i.alternate,e!==null&&Cn(e)===null){a.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}zs(a,!0,t,null,o);break;case"together":zs(a,!1,null,null,void 0);break;default:a.memoizedState=null}return a.child}function zn(e,a){(a.mode&1)===0&&e!==null&&(e.alternate=null,a.alternate=null,a.flags|=2)}function Ba(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),ut|=a.lanes,(t&a.childLanes)===0)return null;if(e!==null&&a.child!==e.child)throw Error(l(153));if(a.child!==null){for(e=a.child,t=rt(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=rt(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function Fp(e,a,t){switch(a.tag){case 3:Ic(a),Wt();break;case 5:rc(a);break;case 1:Qe(a.type)&&mn(a);break;case 4:hs(a,a.stateNode.containerInfo);break;case 10:var r=a.type._context,i=a.memoizedProps.value;me(kn,r._currentValue),r._currentValue=i;break;case 13:if(r=a.memoizedState,r!==null)return r.dehydrated!==null?(me(xe,xe.current&1),a.flags|=128,null):(t&a.child.childLanes)!==0?Rc(e,a,t):(me(xe,xe.current&1),e=Ba(e,a,t),e!==null?e.sibling:null);me(xe,xe.current&1);break;case 19:if(r=(t&a.childLanes)!==0,(e.flags&128)!==0){if(r)return qc(e,a,t);a.flags|=128}if(i=a.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),me(xe,xe.current),r)break;return null;case 22:case 23:return a.lanes=0,_c(e,a,t)}return Ba(e,a,t)}var Vc,Ts,Fc,Uc;Vc=function(e,a){for(var t=a.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===a)break;for(;t.sibling===null;){if(t.return===null||t.return===a)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},Ts=function(){},Fc=function(e,a,t,r){var i=e.memoizedProps;if(i!==r){e=a.stateNode,ht(Ka.current);var o=null;switch(t){case"input":i=li(e,i),r=li(e,r),o=[];break;case"select":i=z({},i,{value:void 0}),r=z({},r,{value:void 0}),o=[];break;case"textarea":i=hi(e,i),r=hi(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=hn)}ui(t,r);var d;t=null;for(K in i)if(!r.hasOwnProperty(K)&&i.hasOwnProperty(K)&&i[K]!=null)if(K==="style"){var m=i[K];for(d in m)m.hasOwnProperty(d)&&(t||(t={}),t[d]="")}else K!=="dangerouslySetInnerHTML"&&K!=="children"&&K!=="suppressContentEditableWarning"&&K!=="suppressHydrationWarning"&&K!=="autoFocus"&&(h.hasOwnProperty(K)?o||(o=[]):(o=o||[]).push(K,null));for(K in r){var f=r[K];if(m=i?.[K],r.hasOwnProperty(K)&&f!==m&&(f!=null||m!=null))if(K==="style")if(m){for(d in m)!m.hasOwnProperty(d)||f&&f.hasOwnProperty(d)||(t||(t={}),t[d]="");for(d in f)f.hasOwnProperty(d)&&m[d]!==f[d]&&(t||(t={}),t[d]=f[d])}else t||(o||(o=[]),o.push(K,t)),t=f;else K==="dangerouslySetInnerHTML"?(f=f?f.__html:void 0,m=m?m.__html:void 0,f!=null&&m!==f&&(o=o||[]).push(K,f)):K==="children"?typeof f!="string"&&typeof f!="number"||(o=o||[]).push(K,""+f):K!=="suppressContentEditableWarning"&&K!=="suppressHydrationWarning"&&(h.hasOwnProperty(K)?(f!=null&&K==="onScroll"&&we("scroll",e),o||m===f||(o=[])):(o=o||[]).push(K,f))}t&&(o=o||[]).push("style",t);var K=o;(a.updateQueue=K)&&(a.flags|=4)}},Uc=function(e,a,t,r){t!==r&&(a.flags|=4)};function Mr(e,a){if(!ke)switch(e.tailMode){case"hidden":a=e.tail;for(var t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function He(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(a)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=t,a}function Up(e,a,t){var r=a.pendingProps;switch(as(a),a.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return He(a),null;case 1:return Qe(a.type)&&un(),He(a),null;case 3:return r=a.stateNode,Dt(),ve($e),ve(Oe),ms(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(gn(a)?a.flags|=4:e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,ya!==null&&(Vs(ya),ya=null))),Ts(e,a),He(a),null;case 5:ps(a);var i=ht(Sr.current);if(t=a.type,e!==null&&a.stateNode!=null)Fc(e,a,t,r,i),e.ref!==a.ref&&(a.flags|=512,a.flags|=2097152);else{if(!r){if(a.stateNode===null)throw Error(l(166));return He(a),null}if(e=ht(Ka.current),gn(a)){r=a.stateNode,t=a.type;var o=a.memoizedProps;switch(r[Pa]=a,r[gr]=o,e=(a.mode&1)!==0,t){case"dialog":we("cancel",r),we("close",r);break;case"iframe":case"object":case"embed":we("load",r);break;case"video":case"audio":for(i=0;i<fr.length;i++)we(fr[i],r);break;case"source":we("error",r);break;case"img":case"image":case"link":we("error",r),we("load",r);break;case"details":we("toggle",r);break;case"input":Po(r,o),we("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},we("invalid",r);break;case"textarea":No(r,o),we("invalid",r)}ui(t,o),i=null;for(var d in o)if(o.hasOwnProperty(d)){var m=o[d];d==="children"?typeof m=="string"?r.textContent!==m&&(o.suppressHydrationWarning!==!0&&dn(r.textContent,m,e),i=["children",m]):typeof m=="number"&&r.textContent!==""+m&&(o.suppressHydrationWarning!==!0&&dn(r.textContent,m,e),i=["children",""+m]):h.hasOwnProperty(d)&&m!=null&&d==="onScroll"&&we("scroll",r)}switch(t){case"input":Or(r),Mo(r,o,!0);break;case"textarea":Or(r),Eo(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=hn)}r=i,a.updateQueue=r,r!==null&&(a.flags|=4)}else{d=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=zo(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=d.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=d.createElement(t,{is:r.is}):(e=d.createElement(t),t==="select"&&(d=e,r.multiple?d.multiple=!0:r.size&&(d.size=r.size))):e=d.createElementNS(e,t),e[Pa]=a,e[gr]=r,Vc(e,a,!1,!1),a.stateNode=e;e:{switch(d=mi(t,r),t){case"dialog":we("cancel",e),we("close",e),i=r;break;case"iframe":case"object":case"embed":we("load",e),i=r;break;case"video":case"audio":for(i=0;i<fr.length;i++)we(fr[i],e);i=r;break;case"source":we("error",e),i=r;break;case"img":case"image":case"link":we("error",e),we("load",e),i=r;break;case"details":we("toggle",e),i=r;break;case"input":Po(e,r),i=li(e,r),we("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=z({},r,{value:void 0}),we("invalid",e);break;case"textarea":No(e,r),i=hi(e,r),we("invalid",e);break;default:i=r}ui(t,i),m=i;for(o in m)if(m.hasOwnProperty(o)){var f=m[o];o==="style"?Lo(e,f):o==="dangerouslySetInnerHTML"?(f=f?f.__html:void 0,f!=null&&To(e,f)):o==="children"?typeof f=="string"?(t!=="textarea"||f!=="")&&Zt(e,f):typeof f=="number"&&Zt(e,""+f):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(h.hasOwnProperty(o)?f!=null&&o==="onScroll"&&we("scroll",e):f!=null&&X(e,o,f,d))}switch(t){case"input":Or(e),Mo(e,r,!1);break;case"textarea":Or(e),Eo(e);break;case"option":r.value!=null&&e.setAttribute("value",""+he(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?yt(e,!!r.multiple,o,!1):r.defaultValue!=null&&yt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=hn)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(a.flags|=4)}a.ref!==null&&(a.flags|=512,a.flags|=2097152)}return He(a),null;case 6:if(e&&a.stateNode!=null)Uc(e,a,e.memoizedProps,r);else{if(typeof r!="string"&&a.stateNode===null)throw Error(l(166));if(t=ht(Sr.current),ht(Ka.current),gn(a)){if(r=a.stateNode,t=a.memoizedProps,r[Pa]=a,(o=r.nodeValue!==t)&&(e=ra,e!==null))switch(e.tag){case 3:dn(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&dn(r.nodeValue,t,(e.mode&1)!==0)}o&&(a.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Pa]=a,a.stateNode=r}return He(a),null;case 13:if(ve(xe),r=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ke&&na!==null&&(a.mode&1)!==0&&(a.flags&128)===0)Ql(),Wt(),a.flags|=98560,o=!1;else if(o=gn(a),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(l(318));if(o=a.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(l(317));o[Pa]=a}else Wt(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;He(a),o=!1}else ya!==null&&(Vs(ya),ya=null),o=!0;if(!o)return a.flags&65536?a:null}return(a.flags&128)!==0?(a.lanes=t,a):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(a.child.flags|=8192,(a.mode&1)!==0&&(e===null||(xe.current&1)!==0?Ee===0&&(Ee=3):Gs())),a.updateQueue!==null&&(a.flags|=4),He(a),null);case 4:return Dt(),Ts(e,a),e===null&&wr(a.stateNode.containerInfo),He(a),null;case 10:return os(a.type._context),He(a),null;case 17:return Qe(a.type)&&un(),He(a),null;case 19:if(ve(xe),o=a.memoizedState,o===null)return He(a),null;if(r=(a.flags&128)!==0,d=o.rendering,d===null)if(r)Mr(o,!1);else{if(Ee!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(d=Cn(e),d!==null){for(a.flags|=128,Mr(o,!1),r=d.updateQueue,r!==null&&(a.updateQueue=r,a.flags|=4),a.subtreeFlags=0,r=t,t=a.child;t!==null;)o=t,e=r,o.flags&=14680066,d=o.alternate,d===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=d.childLanes,o.lanes=d.lanes,o.child=d.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=d.memoizedProps,o.memoizedState=d.memoizedState,o.updateQueue=d.updateQueue,o.type=d.type,e=d.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return me(xe,xe.current&1|2),a.child}e=e.sibling}o.tail!==null&&Pe()>Ht&&(a.flags|=128,r=!0,Mr(o,!1),a.lanes=4194304)}else{if(!r)if(e=Cn(d),e!==null){if(a.flags|=128,r=!0,t=e.updateQueue,t!==null&&(a.updateQueue=t,a.flags|=4),Mr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!ke)return He(a),null}else 2*Pe()-o.renderingStartTime>Ht&&t!==1073741824&&(a.flags|=128,r=!0,Mr(o,!1),a.lanes=4194304);o.isBackwards?(d.sibling=a.child,a.child=d):(t=o.last,t!==null?t.sibling=d:a.child=d,o.last=d)}return o.tail!==null?(a=o.tail,o.rendering=a,o.tail=a.sibling,o.renderingStartTime=Pe(),a.sibling=null,t=xe.current,me(xe,r?t&1|2:t&1),a):(He(a),null);case 22:case 23:return Us(),r=a.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(a.flags|=8192),r&&(a.mode&1)!==0?(ia&1073741824)!==0&&(He(a),a.subtreeFlags&6&&(a.flags|=8192)):He(a),null;case 24:return null;case 25:return null}throw Error(l(156,a.tag))}function Gp(e,a){switch(as(a),a.tag){case 1:return Qe(a.type)&&un(),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Dt(),ve($e),ve(Oe),ms(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 5:return ps(a),null;case 13:if(ve(xe),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(l(340));Wt()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return ve(xe),null;case 4:return Dt(),null;case 10:return os(a.type._context),null;case 22:case 23:return Us(),null;case 24:return null;default:return null}}var Tn=!1,qe=!1,$p=typeof WeakSet=="function"?WeakSet:Set,F=null;function Ot(e,a){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){je(e,a,r)}else t.current=null}function Ws(e,a,t){try{t()}catch(r){je(e,a,r)}}var Gc=!1;function Qp(e,a){if(Ui=Yr,e=jl(),Di(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{t.nodeType,o.nodeType}catch{t=null;break e}var d=0,m=-1,f=-1,K=0,L=0,B=e,W=null;a:for(;;){for(var V;B!==t||i!==0&&B.nodeType!==3||(m=d+i),B!==o||r!==0&&B.nodeType!==3||(f=d+r),B.nodeType===3&&(d+=B.nodeValue.length),(V=B.firstChild)!==null;)W=B,B=V;for(;;){if(B===e)break a;if(W===t&&++K===i&&(m=d),W===o&&++L===r&&(f=d),(V=B.nextSibling)!==null)break;B=W,W=B.parentNode}B=V}t=m===-1||f===-1?null:{start:m,end:f}}else t=null}t=t||{start:0,end:0}}else t=null;for(Gi={focusedElem:e,selectionRange:t},Yr=!1,F=a;F!==null;)if(a=F,e=a.child,(a.subtreeFlags&1028)!==0&&e!==null)e.return=a,F=e;else for(;F!==null;){a=F;try{var G=a.alternate;if((a.flags&1024)!==0)switch(a.tag){case 0:case 11:case 15:break;case 1:if(G!==null){var $=G.memoizedProps,Ke=G.memoizedState,S=a.stateNode,v=S.getSnapshotBeforeUpdate(a.elementType===a.type?$:ka(a.type,$),Ke);S.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var j=a.stateNode.containerInfo;j.nodeType===1?j.textContent="":j.nodeType===9&&j.documentElement&&j.removeChild(j.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(l(163))}}catch(D){je(a,a.return,D)}if(e=a.sibling,e!==null){e.return=a.return,F=e;break}F=a.return}return G=Gc,Gc=!1,G}function Nr(e,a,t){var r=a.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&Ws(a,t,o)}i=i.next}while(i!==r)}}function Wn(e,a){if(a=a.updateQueue,a=a!==null?a.lastEffect:null,a!==null){var t=a=a.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==a)}}function Ls(e){var a=e.ref;if(a!==null){var t=e.stateNode;e.tag,e=t,typeof a=="function"?a(e):a.current=e}}function $c(e){var a=e.alternate;a!==null&&(e.alternate=null,$c(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&(delete a[Pa],delete a[gr],delete a[Ji],delete a[Ep],delete a[zp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Qc(e){return e.tag===5||e.tag===3||e.tag===4}function Zc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Qc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _s(e,a,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,a?t.nodeType===8?t.parentNode.insertBefore(e,a):t.insertBefore(e,a):(t.nodeType===8?(a=t.parentNode,a.insertBefore(e,t)):(a=t,a.appendChild(e)),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=hn));else if(r!==4&&(e=e.child,e!==null))for(_s(e,a,t),e=e.sibling;e!==null;)_s(e,a,t),e=e.sibling}function Bs(e,a,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,a?t.insertBefore(e,a):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Bs(e,a,t),e=e.sibling;e!==null;)Bs(e,a,t),e=e.sibling}var Be=null,ba=!1;function Ya(e,a,t){for(t=t.child;t!==null;)Jc(e,a,t),t=t.sibling}function Jc(e,a,t){if(ja&&typeof ja.onCommitFiberUnmount=="function")try{ja.onCommitFiberUnmount(Ur,t)}catch{}switch(t.tag){case 5:qe||Ot(t,a);case 6:var r=Be,i=ba;Be=null,Ya(e,a,t),Be=r,ba=i,Be!==null&&(ba?(e=Be,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Be.removeChild(t.stateNode));break;case 18:Be!==null&&(ba?(e=Be,t=t.stateNode,e.nodeType===8?Zi(e.parentNode,t):e.nodeType===1&&Zi(e,t),or(e)):Zi(Be,t.stateNode));break;case 4:r=Be,i=ba,Be=t.stateNode.containerInfo,ba=!0,Ya(e,a,t),Be=r,ba=i;break;case 0:case 11:case 14:case 15:if(!qe&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,d=o.destroy;o=o.tag,d!==void 0&&((o&2)!==0||(o&4)!==0)&&Ws(t,a,d),i=i.next}while(i!==r)}Ya(e,a,t);break;case 1:if(!qe&&(Ot(t,a),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(m){je(t,a,m)}Ya(e,a,t);break;case 21:Ya(e,a,t);break;case 22:t.mode&1?(qe=(r=qe)||t.memoizedState!==null,Ya(e,a,t),qe=r):Ya(e,a,t);break;default:Ya(e,a,t)}}function Yc(e){var a=e.updateQueue;if(a!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new $p),a.forEach(function(r){var i=nu.bind(null,e,r);t.has(r)||(t.add(r),r.then(i,i))})}}function xa(e,a){var t=a.deletions;if(t!==null)for(var r=0;r<t.length;r++){var i=t[r];try{var o=e,d=a,m=d;e:for(;m!==null;){switch(m.tag){case 5:Be=m.stateNode,ba=!1;break e;case 3:Be=m.stateNode.containerInfo,ba=!0;break e;case 4:Be=m.stateNode.containerInfo,ba=!0;break e}m=m.return}if(Be===null)throw Error(l(160));Jc(o,d,i),Be=null,ba=!1;var f=i.alternate;f!==null&&(f.return=null),i.return=null}catch(K){je(i,a,K)}}if(a.subtreeFlags&12854)for(a=a.child;a!==null;)Xc(a,e),a=a.sibling}function Xc(e,a){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(xa(a,e),Na(e),r&4){try{Nr(3,e,e.return),Wn(3,e)}catch($){je(e,e.return,$)}try{Nr(5,e,e.return)}catch($){je(e,e.return,$)}}break;case 1:xa(a,e),Na(e),r&512&&t!==null&&Ot(t,t.return);break;case 5:if(xa(a,e),Na(e),r&512&&t!==null&&Ot(t,t.return),e.flags&32){var i=e.stateNode;try{Zt(i,"")}catch($){je(e,e.return,$)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,d=t!==null?t.memoizedProps:o,m=e.type,f=e.updateQueue;if(e.updateQueue=null,f!==null)try{m==="input"&&o.type==="radio"&&o.name!=null&&Ko(i,o),mi(m,d);var K=mi(m,o);for(d=0;d<f.length;d+=2){var L=f[d],B=f[d+1];L==="style"?Lo(i,B):L==="dangerouslySetInnerHTML"?To(i,B):L==="children"?Zt(i,B):X(i,L,B,K)}switch(m){case"input":ci(i,o);break;case"textarea":Ao(i,o);break;case"select":var W=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var V=o.value;V!=null?yt(i,!!o.multiple,V,!1):W!==!!o.multiple&&(o.defaultValue!=null?yt(i,!!o.multiple,o.defaultValue,!0):yt(i,!!o.multiple,o.multiple?[]:"",!1))}i[gr]=o}catch($){je(e,e.return,$)}}break;case 6:if(xa(a,e),Na(e),r&4){if(e.stateNode===null)throw Error(l(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch($){je(e,e.return,$)}}break;case 3:if(xa(a,e),Na(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{or(a.containerInfo)}catch($){je(e,e.return,$)}break;case 4:xa(a,e),Na(e);break;case 13:xa(a,e),Na(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(Os=Pe())),r&4&&Yc(e);break;case 22:if(L=t!==null&&t.memoizedState!==null,e.mode&1?(qe=(K=qe)||L,xa(a,e),qe=K):xa(a,e),Na(e),r&8192){if(K=e.memoizedState!==null,(e.stateNode.isHidden=K)&&!L&&(e.mode&1)!==0)for(F=e,L=e.child;L!==null;){for(B=F=L;F!==null;){switch(W=F,V=W.child,W.tag){case 0:case 11:case 14:case 15:Nr(4,W,W.return);break;case 1:Ot(W,W.return);var G=W.stateNode;if(typeof G.componentWillUnmount=="function"){r=W,t=W.return;try{a=r,G.props=a.memoizedProps,G.state=a.memoizedState,G.componentWillUnmount()}catch($){je(r,t,$)}}break;case 5:Ot(W,W.return);break;case 22:if(W.memoizedState!==null){td(B);continue}}V!==null?(V.return=W,F=V):td(B)}L=L.sibling}e:for(L=null,B=e;;){if(B.tag===5){if(L===null){L=B;try{i=B.stateNode,K?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(m=B.stateNode,f=B.memoizedProps.style,d=f!=null&&f.hasOwnProperty("display")?f.display:null,m.style.display=Wo("display",d))}catch($){je(e,e.return,$)}}}else if(B.tag===6){if(L===null)try{B.stateNode.nodeValue=K?"":B.memoizedProps}catch($){je(e,e.return,$)}}else if((B.tag!==22&&B.tag!==23||B.memoizedState===null||B===e)&&B.child!==null){B.child.return=B,B=B.child;continue}if(B===e)break e;for(;B.sibling===null;){if(B.return===null||B.return===e)break e;L===B&&(L=null),B=B.return}L===B&&(L=null),B.sibling.return=B.return,B=B.sibling}}break;case 19:xa(a,e),Na(e),r&4&&Yc(e);break;case 21:break;default:xa(a,e),Na(e)}}function Na(e){var a=e.flags;if(a&2){try{e:{for(var t=e.return;t!==null;){if(Qc(t)){var r=t;break e}t=t.return}throw Error(l(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Zt(i,""),r.flags&=-33);var o=Zc(e);Bs(e,o,i);break;case 3:case 4:var d=r.stateNode.containerInfo,m=Zc(e);_s(e,m,d);break;default:throw Error(l(161))}}catch(f){je(e,e.return,f)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Zp(e,a,t){F=e,ed(e)}function ed(e,a,t){for(var r=(e.mode&1)!==0;F!==null;){var i=F,o=i.child;if(i.tag===22&&r){var d=i.memoizedState!==null||Tn;if(!d){var m=i.alternate,f=m!==null&&m.memoizedState!==null||qe;m=Tn;var K=qe;if(Tn=d,(qe=f)&&!K)for(F=i;F!==null;)d=F,f=d.child,d.tag===22&&d.memoizedState!==null?rd(i):f!==null?(f.return=d,F=f):rd(i);for(;o!==null;)F=o,ed(o),o=o.sibling;F=i,Tn=m,qe=K}ad(e)}else(i.subtreeFlags&8772)!==0&&o!==null?(o.return=i,F=o):ad(e)}}function ad(e){for(;F!==null;){var a=F;if((a.flags&8772)!==0){var t=a.alternate;try{if((a.flags&8772)!==0)switch(a.tag){case 0:case 11:case 15:qe||Wn(5,a);break;case 1:var r=a.stateNode;if(a.flags&4&&!qe)if(t===null)r.componentDidMount();else{var i=a.elementType===a.type?t.memoizedProps:ka(a.type,t.memoizedProps);r.componentDidUpdate(i,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=a.updateQueue;o!==null&&tc(a,o,r);break;case 3:var d=a.updateQueue;if(d!==null){if(t=null,a.child!==null)switch(a.child.tag){case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}tc(a,d,t)}break;case 5:var m=a.stateNode;if(t===null&&a.flags&4){t=m;var f=a.memoizedProps;switch(a.type){case"button":case"input":case"select":case"textarea":f.autoFocus&&t.focus();break;case"img":f.src&&(t.src=f.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(a.memoizedState===null){var K=a.alternate;if(K!==null){var L=K.memoizedState;if(L!==null){var B=L.dehydrated;B!==null&&or(B)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(l(163))}qe||a.flags&512&&Ls(a)}catch(W){je(a,a.return,W)}}if(a===e){F=null;break}if(t=a.sibling,t!==null){t.return=a.return,F=t;break}F=a.return}}function td(e){for(;F!==null;){var a=F;if(a===e){F=null;break}var t=a.sibling;if(t!==null){t.return=a.return,F=t;break}F=a.return}}function rd(e){for(;F!==null;){var a=F;try{switch(a.tag){case 0:case 11:case 15:var t=a.return;try{Wn(4,a)}catch(f){je(a,t,f)}break;case 1:var r=a.stateNode;if(typeof r.componentDidMount=="function"){var i=a.return;try{r.componentDidMount()}catch(f){je(a,i,f)}}var o=a.return;try{Ls(a)}catch(f){je(a,o,f)}break;case 5:var d=a.return;try{Ls(a)}catch(f){je(a,d,f)}}}catch(f){je(a,a.return,f)}if(a===e){F=null;break}var m=a.sibling;if(m!==null){m.return=a.return,F=m;break}F=a.return}}var Jp=Math.ceil,Ln=re.ReactCurrentDispatcher,Ds=re.ReactCurrentOwner,ua=re.ReactCurrentBatchConfig,oe=0,We=null,Ne=null,De=0,ia=0,Rt=Ga(0),Ee=0,Ar=null,ut=0,_n=0,Is=0,Er=null,Je=null,Os=0,Ht=1/0,Da=null,Bn=!1,Rs=null,Xa=null,Dn=!1,et=null,In=0,zr=0,Hs=null,On=-1,Rn=0;function Ge(){return(oe&6)!==0?Pe():On!==-1?On:On=Pe()}function at(e){return(e.mode&1)===0?1:(oe&2)!==0&&De!==0?De&-De:Wp.transition!==null?(Rn===0&&(Rn=Zo()),Rn):(e=pe,e!==0||(e=window.event,e=e===void 0?16:il(e.type)),e)}function Sa(e,a,t,r){if(50<zr)throw zr=0,Hs=null,Error(l(185));tr(e,t,r),((oe&2)===0||e!==We)&&(e===We&&((oe&2)===0&&(_n|=t),Ee===4&&tt(e,De)),Ye(e,r),t===1&&oe===0&&(a.mode&1)===0&&(Ht=Pe()+500,fn&&Qa()))}function Ye(e,a){var t=e.callbackNode;Wh(e,a);var r=Qr(e,e===We?De:0);if(r===0)t!==null&&Go(t),e.callbackNode=null,e.callbackPriority=0;else if(a=r&-r,e.callbackPriority!==a){if(t!=null&&Go(t),a===1)e.tag===0?Tp(id.bind(null,e)):Vl(id.bind(null,e)),Np(function(){(oe&6)===0&&Qa()}),t=null;else{switch(Jo(r)){case 1:t=bi;break;case 4:t=$o;break;case 16:t=Fr;break;case 536870912:t=Qo;break;default:t=Fr}t=ud(t,nd.bind(null,e))}e.callbackPriority=a,e.callbackNode=t}}function nd(e,a){if(On=-1,Rn=0,(oe&6)!==0)throw Error(l(327));var t=e.callbackNode;if(qt()&&e.callbackNode!==t)return null;var r=Qr(e,e===We?De:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||a)a=Hn(e,r);else{a=r;var i=oe;oe|=2;var o=od();(We!==e||De!==a)&&(Da=null,Ht=Pe()+500,ft(e,a));do try{eu();break}catch(m){sd(e,m)}while(!0);ss(),Ln.current=o,oe=i,Ne!==null?a=0:(We=null,De=0,a=Ee)}if(a!==0){if(a===2&&(i=xi(e),i!==0&&(r=i,a=qs(e,i))),a===1)throw t=Ar,ft(e,0),tt(e,r),Ye(e,Pe()),t;if(a===6)tt(e,r);else{if(i=e.current.alternate,(r&30)===0&&!Yp(i)&&(a=Hn(e,r),a===2&&(o=xi(e),o!==0&&(r=o,a=qs(e,o))),a===1))throw t=Ar,ft(e,0),tt(e,r),Ye(e,Pe()),t;switch(e.finishedWork=i,e.finishedLanes=r,a){case 0:case 1:throw Error(l(345));case 2:wt(e,Je,Da);break;case 3:if(tt(e,r),(r&130023424)===r&&(a=Os+500-Pe(),10<a)){if(Qr(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){Ge(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Qi(wt.bind(null,e,Je,Da),a);break}wt(e,Je,Da);break;case 4:if(tt(e,r),(r&4194240)===r)break;for(a=e.eventTimes,i=-1;0<r;){var d=31-va(r);o=1<<d,d=a[d],d>i&&(i=d),r&=~o}if(r=i,r=Pe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Jp(r/1960))-r,10<r){e.timeoutHandle=Qi(wt.bind(null,e,Je,Da),r);break}wt(e,Je,Da);break;case 5:wt(e,Je,Da);break;default:throw Error(l(329))}}}return Ye(e,Pe()),e.callbackNode===t?nd.bind(null,e):null}function qs(e,a){var t=Er;return e.current.memoizedState.isDehydrated&&(ft(e,a).flags|=256),e=Hn(e,a),e!==2&&(a=Je,Je=t,a!==null&&Vs(a)),e}function Vs(e){Je===null?Je=e:Je.push.apply(Je,e)}function Yp(e){for(var a=e;;){if(a.flags&16384){var t=a.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var i=t[r],o=i.getSnapshot;i=i.value;try{if(!ga(o(),i))return!1}catch{return!1}}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function tt(e,a){for(a&=~Is,a&=~_n,e.suspendedLanes|=a,e.pingedLanes&=~a,e=e.expirationTimes;0<a;){var t=31-va(a),r=1<<t;e[t]=-1,a&=~r}}function id(e){if((oe&6)!==0)throw Error(l(327));qt();var a=Qr(e,0);if((a&1)===0)return Ye(e,Pe()),null;var t=Hn(e,a);if(e.tag!==0&&t===2){var r=xi(e);r!==0&&(a=r,t=qs(e,r))}if(t===1)throw t=Ar,ft(e,0),tt(e,a),Ye(e,Pe()),t;if(t===6)throw Error(l(345));return e.finishedWork=e.current.alternate,e.finishedLanes=a,wt(e,Je,Da),Ye(e,Pe()),null}function Fs(e,a){var t=oe;oe|=1;try{return e(a)}finally{oe=t,oe===0&&(Ht=Pe()+500,fn&&Qa())}}function mt(e){et!==null&&et.tag===0&&(oe&6)===0&&qt();var a=oe;oe|=1;var t=ua.transition,r=pe;try{if(ua.transition=null,pe=1,e)return e()}finally{pe=r,ua.transition=t,oe=a,(oe&6)===0&&Qa()}}function Us(){ia=Rt.current,ve(Rt)}function ft(e,a){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Mp(t)),Ne!==null)for(t=Ne.return;t!==null;){var r=t;switch(as(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&un();break;case 3:Dt(),ve($e),ve(Oe),ms();break;case 5:ps(r);break;case 4:Dt();break;case 13:ve(xe);break;case 19:ve(xe);break;case 10:os(r.type._context);break;case 22:case 23:Us()}t=t.return}if(We=e,Ne=e=rt(e.current,null),De=ia=a,Ee=0,Ar=null,Is=_n=ut=0,Je=Er=null,dt!==null){for(a=0;a<dt.length;a++)if(t=dt[a],r=t.interleaved,r!==null){t.interleaved=null;var i=r.next,o=t.pending;if(o!==null){var d=o.next;o.next=i,r.next=d}t.pending=r}dt=null}return e}function sd(e,a){do{var t=Ne;try{if(ss(),jn.current=Nn,Pn){for(var r=Se.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Pn=!1}if(pt=0,Te=Ae=Se=null,Cr=!1,jr=0,Ds.current=null,t===null||t.return===null){Ee=1,Ar=a,Ne=null;break}e:{var o=e,d=t.return,m=t,f=a;if(a=De,m.flags|=32768,f!==null&&typeof f=="object"&&typeof f.then=="function"){var K=f,L=m,B=L.tag;if((L.mode&1)===0&&(B===0||B===11||B===15)){var W=L.alternate;W?(L.updateQueue=W.updateQueue,L.memoizedState=W.memoizedState,L.lanes=W.lanes):(L.updateQueue=null,L.memoizedState=null)}var V=Ec(d);if(V!==null){V.flags&=-257,zc(V,d,m,o,a),V.mode&1&&Ac(o,K,a),a=V,f=K;var G=a.updateQueue;if(G===null){var $=new Set;$.add(f),a.updateQueue=$}else G.add(f);break e}else{if((a&1)===0){Ac(o,K,a),Gs();break e}f=Error(l(426))}}else if(ke&&m.mode&1){var Ke=Ec(d);if(Ke!==null){(Ke.flags&65536)===0&&(Ke.flags|=256),zc(Ke,d,m,o,a),ns(It(f,m));break e}}o=f=It(f,m),Ee!==4&&(Ee=2),Er===null?Er=[o]:Er.push(o),o=d;do{switch(o.tag){case 3:o.flags|=65536,a&=-a,o.lanes|=a;var S=Mc(o,f,a);ac(o,S);break e;case 1:m=f;var v=o.type,j=o.stateNode;if((o.flags&128)===0&&(typeof v.getDerivedStateFromError=="function"||j!==null&&typeof j.componentDidCatch=="function"&&(Xa===null||!Xa.has(j)))){o.flags|=65536,a&=-a,o.lanes|=a;var D=Nc(o,m,a);ac(o,D);break e}}o=o.return}while(o!==null)}cd(t)}catch(Q){a=Q,Ne===t&&t!==null&&(Ne=t=t.return);continue}break}while(!0)}function od(){var e=Ln.current;return Ln.current=Nn,e===null?Nn:e}function Gs(){(Ee===0||Ee===3||Ee===2)&&(Ee=4),We===null||(ut&268435455)===0&&(_n&268435455)===0||tt(We,De)}function Hn(e,a){var t=oe;oe|=2;var r=od();(We!==e||De!==a)&&(Da=null,ft(e,a));do try{Xp();break}catch(i){sd(e,i)}while(!0);if(ss(),oe=t,Ln.current=r,Ne!==null)throw Error(l(261));return We=null,De=0,Ee}function Xp(){for(;Ne!==null;)ld(Ne)}function eu(){for(;Ne!==null&&!jh();)ld(Ne)}function ld(e){var a=pd(e.alternate,e,ia);e.memoizedProps=e.pendingProps,a===null?cd(e):Ne=a,Ds.current=null}function cd(e){var a=e;do{var t=a.alternate;if(e=a.return,(a.flags&32768)===0){if(t=Up(t,a,ia),t!==null){Ne=t;return}}else{if(t=Gp(t,a),t!==null){t.flags&=32767,Ne=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ee=6,Ne=null;return}}if(a=a.sibling,a!==null){Ne=a;return}Ne=a=e}while(a!==null);Ee===0&&(Ee=5)}function wt(e,a,t){var r=pe,i=ua.transition;try{ua.transition=null,pe=1,au(e,a,t,r)}finally{ua.transition=i,pe=r}return null}function au(e,a,t,r){do qt();while(et!==null);if((oe&6)!==0)throw Error(l(327));t=e.finishedWork;var i=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(l(177));e.callbackNode=null,e.callbackPriority=0;var o=t.lanes|t.childLanes;if(Lh(e,o),e===We&&(Ne=We=null,De=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||Dn||(Dn=!0,ud(Fr,function(){return qt(),null})),o=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||o){o=ua.transition,ua.transition=null;var d=pe;pe=1;var m=oe;oe|=4,Ds.current=null,Qp(e,t),Xc(t,e),bp(Gi),Yr=!!Ui,Gi=Ui=null,e.current=t,Zp(t),Ph(),oe=m,pe=d,ua.transition=o}else e.current=t;if(Dn&&(Dn=!1,et=e,In=i),o=e.pendingLanes,o===0&&(Xa=null),Nh(t.stateNode),Ye(e,Pe()),a!==null)for(r=e.onRecoverableError,t=0;t<a.length;t++)i=a[t],r(i.value,{componentStack:i.stack,digest:i.digest});if(Bn)throw Bn=!1,e=Rs,Rs=null,e;return(In&1)!==0&&e.tag!==0&&qt(),o=e.pendingLanes,(o&1)!==0?e===Hs?zr++:(zr=0,Hs=e):zr=0,Qa(),null}function qt(){if(et!==null){var e=Jo(In),a=ua.transition,t=pe;try{if(ua.transition=null,pe=16>e?16:e,et===null)var r=!1;else{if(e=et,et=null,In=0,(oe&6)!==0)throw Error(l(331));var i=oe;for(oe|=4,F=e.current;F!==null;){var o=F,d=o.child;if((F.flags&16)!==0){var m=o.deletions;if(m!==null){for(var f=0;f<m.length;f++){var K=m[f];for(F=K;F!==null;){var L=F;switch(L.tag){case 0:case 11:case 15:Nr(8,L,o)}var B=L.child;if(B!==null)B.return=L,F=B;else for(;F!==null;){L=F;var W=L.sibling,V=L.return;if($c(L),L===K){F=null;break}if(W!==null){W.return=V,F=W;break}F=V}}}var G=o.alternate;if(G!==null){var $=G.child;if($!==null){G.child=null;do{var Ke=$.sibling;$.sibling=null,$=Ke}while($!==null)}}F=o}}if((o.subtreeFlags&2064)!==0&&d!==null)d.return=o,F=d;else e:for(;F!==null;){if(o=F,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:Nr(9,o,o.return)}var S=o.sibling;if(S!==null){S.return=o.return,F=S;break e}F=o.return}}var v=e.current;for(F=v;F!==null;){d=F;var j=d.child;if((d.subtreeFlags&2064)!==0&&j!==null)j.return=d,F=j;else e:for(d=v;F!==null;){if(m=F,(m.flags&2048)!==0)try{switch(m.tag){case 0:case 11:case 15:Wn(9,m)}}catch(Q){je(m,m.return,Q)}if(m===d){F=null;break e}var D=m.sibling;if(D!==null){D.return=m.return,F=D;break e}F=m.return}}if(oe=i,Qa(),ja&&typeof ja.onPostCommitFiberRoot=="function")try{ja.onPostCommitFiberRoot(Ur,e)}catch{}r=!0}return r}finally{pe=t,ua.transition=a}}return!1}function dd(e,a,t){a=It(t,a),a=Mc(e,a,1),e=Ja(e,a,1),a=Ge(),e!==null&&(tr(e,1,a),Ye(e,a))}function je(e,a,t){if(e.tag===3)dd(e,e,t);else for(;a!==null;){if(a.tag===3){dd(a,e,t);break}else if(a.tag===1){var r=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Xa===null||!Xa.has(r))){e=It(t,e),e=Nc(a,e,1),a=Ja(a,e,1),e=Ge(),a!==null&&(tr(a,1,e),Ye(a,e));break}}a=a.return}}function tu(e,a,t){var r=e.pingCache;r!==null&&r.delete(a),a=Ge(),e.pingedLanes|=e.suspendedLanes&t,We===e&&(De&t)===t&&(Ee===4||Ee===3&&(De&130023424)===De&&500>Pe()-Os?ft(e,0):Is|=t),Ye(e,a)}function hd(e,a){a===0&&((e.mode&1)===0?a=1:(a=$r,$r<<=1,($r&130023424)===0&&($r=4194304)));var t=Ge();e=La(e,a),e!==null&&(tr(e,a,t),Ye(e,t))}function ru(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),hd(e,t)}function nu(e,a){var t=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(l(314))}r!==null&&r.delete(a),hd(e,t)}var pd;pd=function(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps||$e.current)Ze=!0;else{if((e.lanes&t)===0&&(a.flags&128)===0)return Ze=!1,Fp(e,a,t);Ze=(e.flags&131072)!==0}else Ze=!1,ke&&(a.flags&1048576)!==0&&Fl(a,vn,a.index);switch(a.lanes=0,a.tag){case 2:var r=a.type;zn(e,a),e=a.pendingProps;var i=Et(a,Oe.current);Bt(a,t),i=vs(null,a,r,e,i,t);var o=gs();return a.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(a.tag=1,a.memoizedState=null,a.updateQueue=null,Qe(r)?(o=!0,mn(a)):o=!1,a.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,ds(a),i.updater=An,a.stateNode=i,i._reactInternals=a,Cs(a,r,e,t),a=Ms(null,a,r,!0,o,t)):(a.tag=0,ke&&o&&es(a),Ue(null,a,i,t),a=a.child),a;case 16:r=a.elementType;e:{switch(zn(e,a),e=a.pendingProps,i=r._init,r=i(r._payload),a.type=r,i=a.tag=su(r),e=ka(r,e),i){case 0:a=Ks(null,a,r,e,t);break e;case 1:a=Dc(null,a,r,e,t);break e;case 11:a=Tc(null,a,r,e,t);break e;case 14:a=Wc(null,a,r,ka(r.type,e),t);break e}throw Error(l(306,r,""))}return a;case 0:return r=a.type,i=a.pendingProps,i=a.elementType===r?i:ka(r,i),Ks(e,a,r,i,t);case 1:return r=a.type,i=a.pendingProps,i=a.elementType===r?i:ka(r,i),Dc(e,a,r,i,t);case 3:e:{if(Ic(a),e===null)throw Error(l(387));r=a.pendingProps,o=a.memoizedState,i=o.element,ec(e,a),Sn(a,r,null,t);var d=a.memoizedState;if(r=d.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:d.cache,pendingSuspenseBoundaries:d.pendingSuspenseBoundaries,transitions:d.transitions},a.updateQueue.baseState=o,a.memoizedState=o,a.flags&256){i=It(Error(l(423)),a),a=Oc(e,a,r,t,i);break e}else if(r!==i){i=It(Error(l(424)),a),a=Oc(e,a,r,t,i);break e}else for(na=Ua(a.stateNode.containerInfo.firstChild),ra=a,ke=!0,ya=null,t=Yl(a,null,r,t),a.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Wt(),r===i){a=Ba(e,a,t);break e}Ue(e,a,r,t)}a=a.child}return a;case 5:return rc(a),e===null&&rs(a),r=a.type,i=a.pendingProps,o=e!==null?e.memoizedProps:null,d=i.children,$i(r,i)?d=null:o!==null&&$i(r,o)&&(a.flags|=32),Bc(e,a),Ue(e,a,d,t),a.child;case 6:return e===null&&rs(a),null;case 13:return Rc(e,a,t);case 4:return hs(a,a.stateNode.containerInfo),r=a.pendingProps,e===null?a.child=Lt(a,null,r,t):Ue(e,a,r,t),a.child;case 11:return r=a.type,i=a.pendingProps,i=a.elementType===r?i:ka(r,i),Tc(e,a,r,i,t);case 7:return Ue(e,a,a.pendingProps,t),a.child;case 8:return Ue(e,a,a.pendingProps.children,t),a.child;case 12:return Ue(e,a,a.pendingProps.children,t),a.child;case 10:e:{if(r=a.type._context,i=a.pendingProps,o=a.memoizedProps,d=i.value,me(kn,r._currentValue),r._currentValue=d,o!==null)if(ga(o.value,d)){if(o.children===i.children&&!$e.current){a=Ba(e,a,t);break e}}else for(o=a.child,o!==null&&(o.return=a);o!==null;){var m=o.dependencies;if(m!==null){d=o.child;for(var f=m.firstContext;f!==null;){if(f.context===r){if(o.tag===1){f=_a(-1,t&-t),f.tag=2;var K=o.updateQueue;if(K!==null){K=K.shared;var L=K.pending;L===null?f.next=f:(f.next=L.next,L.next=f),K.pending=f}}o.lanes|=t,f=o.alternate,f!==null&&(f.lanes|=t),ls(o.return,t,a),m.lanes|=t;break}f=f.next}}else if(o.tag===10)d=o.type===a.type?null:o.child;else if(o.tag===18){if(d=o.return,d===null)throw Error(l(341));d.lanes|=t,m=d.alternate,m!==null&&(m.lanes|=t),ls(d,t,a),d=o.sibling}else d=o.child;if(d!==null)d.return=o;else for(d=o;d!==null;){if(d===a){d=null;break}if(o=d.sibling,o!==null){o.return=d.return,d=o;break}d=d.return}o=d}Ue(e,a,i.children,t),a=a.child}return a;case 9:return i=a.type,r=a.pendingProps.children,Bt(a,t),i=ha(i),r=r(i),a.flags|=1,Ue(e,a,r,t),a.child;case 14:return r=a.type,i=ka(r,a.pendingProps),i=ka(r.type,i),Wc(e,a,r,i,t);case 15:return Lc(e,a,a.type,a.pendingProps,t);case 17:return r=a.type,i=a.pendingProps,i=a.elementType===r?i:ka(r,i),zn(e,a),a.tag=1,Qe(r)?(e=!0,mn(a)):e=!1,Bt(a,t),Pc(a,r,i),Cs(a,r,i,t),Ms(null,a,r,!0,e,t);case 19:return qc(e,a,t);case 22:return _c(e,a,t)}throw Error(l(156,a.tag))};function ud(e,a){return Uo(e,a)}function iu(e,a,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ma(e,a,t,r){return new iu(e,a,t,r)}function $s(e){return e=e.prototype,!(!e||!e.isReactComponent)}function su(e){if(typeof e=="function")return $s(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Fe)return 11;if(e===Ie)return 14}return 2}function rt(e,a){var t=e.alternate;return t===null?(t=ma(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function qn(e,a,t,r,i,o){var d=2;if(r=e,typeof e=="function")$s(e)&&(d=1);else if(typeof e=="string")d=5;else e:switch(e){case ae:return vt(t.children,i,o,a);case Ce:d=8,i|=8;break;case de:return e=ma(12,t,a,i|2),e.elementType=de,e.lanes=o,e;case ze:return e=ma(13,t,a,i),e.elementType=ze,e.lanes=o,e;case _e:return e=ma(19,t,a,i),e.elementType=_e,e.lanes=o,e;case ge:return Vn(t,i,o,a);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ve:d=10;break e;case wa:d=9;break e;case Fe:d=11;break e;case Ie:d=14;break e;case fe:d=16,r=null;break e}throw Error(l(130,e==null?e:typeof e,""))}return a=ma(d,t,a,i),a.elementType=e,a.type=r,a.lanes=o,a}function vt(e,a,t,r){return e=ma(7,e,r,a),e.lanes=t,e}function Vn(e,a,t,r){return e=ma(22,e,r,a),e.elementType=ge,e.lanes=t,e.stateNode={isHidden:!1},e}function Qs(e,a,t){return e=ma(6,e,null,a),e.lanes=t,e}function Zs(e,a,t){return a=ma(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}function ou(e,a,t,r,i){this.tag=a,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Si(0),this.expirationTimes=Si(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Si(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Js(e,a,t,r,i,o,d,m,f){return e=new ou(e,a,t,m,f),a===1?(a=1,o===!0&&(a|=8)):a=0,o=ma(3,null,null,a),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},ds(o),e}function lu(e,a,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:r==null?null:""+r,children:e,containerInfo:a,implementation:t}}function md(e){if(!e)return $a;e=e._reactInternals;e:{if(it(e)!==e||e.tag!==1)throw Error(l(170));var a=e;do{switch(a.tag){case 3:a=a.stateNode.context;break e;case 1:if(Qe(a.type)){a=a.stateNode.__reactInternalMemoizedMergedChildContext;break e}}a=a.return}while(a!==null);throw Error(l(171))}if(e.tag===1){var t=e.type;if(Qe(t))return Hl(e,t,a)}return a}function fd(e,a,t,r,i,o,d,m,f){return e=Js(t,r,!0,e,i,o,d,m,f),e.context=md(null),t=e.current,r=Ge(),i=at(t),o=_a(r,i),o.callback=a??null,Ja(t,o,i),e.current.lanes=i,tr(e,i,r),Ye(e,r),e}function Fn(e,a,t,r){var i=a.current,o=Ge(),d=at(i);return t=md(t),a.context===null?a.context=t:a.pendingContext=t,a=_a(o,d),a.payload={element:e},r=r===void 0?null:r,r!==null&&(a.callback=r),e=Ja(i,a,d),e!==null&&(Sa(e,i,d,o),xn(e,i,d)),d}function Un(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function wd(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function Ys(e,a){wd(e,a),(e=e.alternate)&&wd(e,a)}function cu(){return null}var vd=typeof reportError=="function"?reportError:function(e){console.error(e)};function Xs(e){this._internalRoot=e}Gn.prototype.render=Xs.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(l(409));Fn(e,a,null,null)},Gn.prototype.unmount=Xs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;mt(function(){Fn(null,e,null,null)}),a[Ea]=null}};function Gn(e){this._internalRoot=e}Gn.prototype.unstable_scheduleHydration=function(e){if(e){var a=el();e={blockedOn:null,target:e,priority:a};for(var t=0;t<qa.length&&a!==0&&a<qa[t].priority;t++);qa.splice(t,0,e),t===0&&rl(e)}};function eo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function $n(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function gd(){}function du(e,a,t,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var K=Un(d);o.call(K)}}var d=fd(a,r,e,0,null,!1,!1,"",gd);return e._reactRootContainer=d,e[Ea]=d.current,wr(e.nodeType===8?e.parentNode:e),mt(),d}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var m=r;r=function(){var K=Un(f);m.call(K)}}var f=Js(e,0,!1,null,null,!1,!1,"",gd);return e._reactRootContainer=f,e[Ea]=f.current,wr(e.nodeType===8?e.parentNode:e),mt(function(){Fn(a,f,t,r)}),f}function Qn(e,a,t,r,i){var o=t._reactRootContainer;if(o){var d=o;if(typeof i=="function"){var m=i;i=function(){var f=Un(d);m.call(f)}}Fn(a,d,e,i)}else d=du(t,a,e,i,r);return Un(d)}Yo=function(e){switch(e.tag){case 3:var a=e.stateNode;if(a.current.memoizedState.isDehydrated){var t=ar(a.pendingLanes);t!==0&&(Ci(a,t|1),Ye(a,Pe()),(oe&6)===0&&(Ht=Pe()+500,Qa()))}break;case 13:mt(function(){var r=La(e,1);if(r!==null){var i=Ge();Sa(r,e,1,i)}}),Ys(e,1)}},ji=function(e){if(e.tag===13){var a=La(e,134217728);if(a!==null){var t=Ge();Sa(a,e,134217728,t)}Ys(e,134217728)}},Xo=function(e){if(e.tag===13){var a=at(e),t=La(e,a);if(t!==null){var r=Ge();Sa(t,e,a,r)}Ys(e,a)}},el=function(){return pe},al=function(e,a){var t=pe;try{return pe=e,a()}finally{pe=t}},vi=function(e,a,t){switch(a){case"input":if(ci(e,t),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+a)+'][type="radio"]'),a=0;a<t.length;a++){var r=t[a];if(r!==e&&r.form===e.form){var i=pn(r);if(!i)throw Error(l(90));jo(r),ci(r,i)}}}break;case"textarea":Ao(e,t);break;case"select":a=t.value,a!=null&&yt(e,!!t.multiple,a,!1)}},Io=Fs,Oo=mt;var hu={usingClientEntryPoint:!1,Events:[yr,Nt,pn,Bo,Do,Fs]},Tr={findFiberByHostInstance:st,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},pu={bundleType:Tr.bundleType,version:Tr.version,rendererPackageName:Tr.rendererPackageName,rendererConfig:Tr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:re.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Vo(e),e===null?null:e.stateNode},findFiberByHostInstance:Tr.findFiberByHostInstance||cu,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zn=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zn.isDisabled&&Zn.supportsFiber)try{Ur=Zn.inject(pu),ja=Zn}catch{}}return Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hu,Xe.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!eo(a))throw Error(l(200));return lu(e,a,null,t)},Xe.createRoot=function(e,a){if(!eo(e))throw Error(l(299));var t=!1,r="",i=vd;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(r=a.identifierPrefix),a.onRecoverableError!==void 0&&(i=a.onRecoverableError)),a=Js(e,1,!1,null,null,t,!1,r,i),e[Ea]=a.current,wr(e.nodeType===8?e.parentNode:e),new Xs(a)},Xe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(l(188)):(e=Object.keys(e).join(","),Error(l(268,e)));return e=Vo(a),e=e===null?null:e.stateNode,e},Xe.flushSync=function(e){return mt(e)},Xe.hydrate=function(e,a,t){if(!$n(a))throw Error(l(200));return Qn(null,e,a,!0,t)},Xe.hydrateRoot=function(e,a,t){if(!eo(e))throw Error(l(405));var r=t!=null&&t.hydratedSources||null,i=!1,o="",d=vd;if(t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(d=t.onRecoverableError)),a=fd(a,null,e,1,t??null,i,!1,o,d),e[Ea]=a.current,wr(e),r)for(e=0;e<r.length;e++)t=r[e],i=t._getVersion,i=i(t._source),a.mutableSourceEagerHydrationData==null?a.mutableSourceEagerHydrationData=[t,i]:a.mutableSourceEagerHydrationData.push(t,i);return new Gn(a)},Xe.render=function(e,a,t){if(!$n(a))throw Error(l(200));return Qn(null,e,a,!1,t)},Xe.unmountComponentAtNode=function(e){if(!$n(e))throw Error(l(40));return e._reactRootContainer?(mt(function(){Qn(null,null,e,!1,function(){e._reactRootContainer=null,e[Ea]=null})}),!0):!1},Xe.unstable_batchedUpdates=Fs,Xe.unstable_renderSubtreeIntoContainer=function(e,a,t,r){if(!$n(t))throw Error(l(200));if(e==null||e._reactInternals===void 0)throw Error(l(38));return Qn(e,a,t,!1,r)},Xe.version="18.3.1-next-f1338f8080-20240426",Xe}var Pd;function bu(){if(Pd)return ro.exports;Pd=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(c){console.error(c)}}return s(),ro.exports=ku(),ro.exports}var Kd;function xu(){if(Kd)return Jn;Kd=1;var s=bu();return Jn.createRoot=s.createRoot,Jn.hydrateRoot=s.hydrateRoot,Jn}var Su=xu();const Cu=Vd(Su);var ti=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,Fd=/^[\\/]{2}/;function ju(s,c){return c+s.replace(/\\/g,"/")}var Md="popstate";function Nd(s){return typeof s=="object"&&s!=null&&"pathname"in s&&"search"in s&&"hash"in s&&"state"in s&&"key"in s}function Pu(s={}){function c(p,h){let u=h.state?.masked,{pathname:w,search:C,hash:y}=u||p.location;return ho("",{pathname:w,search:C,hash:y},h.state&&h.state.usr||null,h.state&&h.state.key||"default",u?{pathname:p.location.pathname,search:p.location.search,hash:p.location.hash}:void 0)}function l(p,h){return typeof h=="string"?h:gt(h)}return Mu(c,l,null,s)}function be(s,c){if(s===!1||s===null||typeof s>"u")throw new Error(c)}function fa(s,c){if(!s){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function Ku(){return Math.random().toString(36).substring(2,10)}function Ad(s,c){return{usr:s.state,key:s.key,idx:c,masked:s.mask?{pathname:s.pathname,search:s.search,hash:s.hash}:void 0}}function ho(s,c,l=null,p,h){return{pathname:typeof s=="string"?s:s.pathname,search:"",hash:"",...typeof c=="string"?Ft(c):c,state:l,key:c&&c.key||p||Ku(),mask:h}}function gt({pathname:s="/",search:c="",hash:l=""}){return c&&c!=="?"&&(s+=c.charAt(0)==="?"?c:"?"+c),l&&l!=="#"&&(s+=l.charAt(0)==="#"?l:"#"+l),s}function Ft(s){let c={};if(s){let l=s.indexOf("#");l>=0&&(c.hash=s.substring(l),s=s.substring(0,l));let p=s.indexOf("?");p>=0&&(c.search=s.substring(p),s=s.substring(0,p)),s&&(c.pathname=s)}return c}function Mu(s,c,l,p={}){let{window:h=document.defaultView,v5Compat:u=!1}=p,w=h.history,C="POP",y=null,M=x();M==null&&(M=0,w.replaceState({...w.state,idx:M},""));function x(){return(w.state||{idx:null}).idx}function k(){C="POP";let A=x(),U=A==null?null:A-M;M=A,y&&y({action:C,location:_.location,delta:U})}function E(A,U){C="PUSH";let Z=Nd(A)?A:ho(_.location,A,U);M=x()+1;let X=Ad(Z,M),re=_.createHref(Z.mask||Z);try{w.pushState(X,"",re)}catch(R){if(R instanceof DOMException&&R.name==="DataCloneError")throw R;h.location.assign(re)}u&&y&&y({action:C,location:_.location,delta:1})}function O(A,U){C="REPLACE";let Z=Nd(A)?A:ho(_.location,A,U);M=x();let X=Ad(Z,M),re=_.createHref(Z.mask||Z);w.replaceState(X,"",re),u&&y&&y({action:C,location:_.location,delta:0})}function H(A){return Nu(h,A)}let _={get action(){return C},get location(){return s(h,w)},listen(A){if(y)throw new Error("A history only accepts one active listener");return h.addEventListener(Md,k),y=A,()=>{h.removeEventListener(Md,k),y=null}},createHref(A){return c(h,A)},createURL:H,encodeLocation(A){let U=H(A);return{pathname:U.pathname,search:U.search,hash:U.hash}},push:E,replace:O,go(A){return w.go(A)}};return _}function Nu(s,c,l=!1){let p="http://localhost";s&&(p=s.location.origin!=="null"?s.location.origin:s.location.href),be(p,"No window.location.(origin|href) available to create URL");let h=typeof c=="string"?c:gt(c);return h=h.replace(/ $/,"%20"),!l&&Fd.test(h)&&(h=p+h),new URL(h,p)}var po=new URL("http://localhost");function wo(s){if(s.createURL)return s.createURL("/");try{return new URL(s.createHref("/"),po)}catch{return po}}function so(s,c){return s.origin===c.origin&&(s.origin!=="null"||s.protocol===c.protocol&&s.host===c.host)}function Ud(s,c){if(s.startsWith("//"))return!0;let l=c.protocol.toLowerCase();return s.toLowerCase().startsWith(l)?c.host===""||s.slice(l.length).startsWith("//"):!1}function Gd(s){let c=s.replace(/[\t\n\r]/g,""),l=0;for(;c.charCodeAt(l)<=32;)l++;if(c=c.slice(l),!ti.test(c))return;let p;try{p=new URL(s,po)}catch{return}if(!Ud(s,p))throw new Error("External navigation is not allowed")}function vo(s,c,l,p){let h=null;try{h=s==null?null:new URL(s,l)}catch{}let u=new URL(c,l),w=h!=null&&!so(h,l),C=!so(u,l);if(p==="reject"){if(w||C)throw new Error("External navigation is not allowed")}else if(C&&(h==null||!Ud(s,h)||!so(h,u)))throw new Error("External navigation is not allowed")}function $d(s,c,l="/"){return Au(s,c,l,!1)}function Au(s,c,l,p,h){let u=typeof c=="string"?Ft(c):c,w=Ia(u.pathname||"/",l);if(w==null)return null;let C=Eu(s),y=null,M=Hu(w);for(let x=0;y==null&&x<C.length;++x)y=Ru(C[x],M,p);return y}function Eu(s){let c=Qd(s);return zu(c),c}function Qd(s,c=[],l=[],p="",h=!1){let u=(w,C,y=h,M)=>{let x={relativePath:M===void 0?w.path||"":M,caseSensitive:w.caseSensitive===!0,childrenIndex:C,route:w};if(x.relativePath.startsWith("/")){if(!x.relativePath.startsWith(p)&&y)return;be(x.relativePath.startsWith(p),`Absolute route path "${x.relativePath}" nested under path "${p}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),x.relativePath=x.relativePath.slice(p.length)}let k=Ca([p,x.relativePath]),E=l.concat(x);w.children&&w.children.length>0&&(be(w.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${k}".`),Qd(w.children,c,E,k,y)),!(w.path==null&&!w.index)&&c.push({path:k,score:Iu(k,w.index),routesMeta:E.map((O,H)=>{let[_,A]=Yd(O.relativePath,O.caseSensitive,H===E.length-1);return{...O,matcher:_,compiledParams:A}})})};return s.forEach((w,C)=>{if(w.path===""||!w.path?.includes("?"))u(w,C);else for(let y of Zd(w.path))u(w,C,!0,y)}),c}function Zd(s){let c=s.split("/");if(c.length===0)return[];let[l,...p]=c,h=l.endsWith("?"),u=l.replace(/\?$/,"");if(p.length===0)return h?[u,""]:[u];let w=Zd(p.join("/")),C=[];return C.push(...w.map(y=>y===""?u:[u,y].join("/"))),h&&C.push(...w),C.map(y=>s.startsWith("/")&&y===""?"/":y)}function zu(s){s.sort((c,l)=>c.score!==l.score?l.score-c.score:Ou(c.routesMeta.map(p=>p.childrenIndex),l.routesMeta.map(p=>p.childrenIndex)))}var Tu=/^:[\w-]+$/,Wu=3,Lu=2,_u=1,Bu=10,Du=-2,Ed=s=>s==="*";function Iu(s,c){let l=s.split("/"),p=l.length;return l.some(Ed)&&(p+=Du),c&&(p+=Lu),l.filter(h=>!Ed(h)).reduce((h,u)=>h+(Tu.test(u)?Wu:u===""?_u:Bu),p)}function Ou(s,c){return s.length===c.length&&s.slice(0,-1).every((p,h)=>p===c[h])?s[s.length-1]-c[c.length-1]:0}function Ru(s,c,l=!1){let{routesMeta:p}=s,h={},u="/",w=[];for(let C=0;C<p.length;++C){let y=p[C],M=C===p.length-1,x=u==="/"?c:c.slice(u.length)||"/",k={path:y.relativePath,caseSensitive:y.caseSensitive,end:M},E=y.matcher&&y.compiledParams?Jd(k,x,y.matcher,y.compiledParams):ai(k,x),O=y.route;if(!E&&M&&l&&!p[p.length-1].route.index&&(E=ai({path:y.relativePath,caseSensitive:y.caseSensitive,end:!1},x)),!E)return null;Object.assign(h,E.params),w.push({params:h,pathname:Ca([u,E.pathname]),pathnameBase:Fu(Ca([u,E.pathnameBase])),route:O}),E.pathnameBase!=="/"&&(u=Ca([u,E.pathnameBase]))}return w}var zd=12;function ai(s,c){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let{path:l}=s,p=0;for(let w=l.indexOf("?");w!==-1;w=l.indexOf("?",w+1))if(++p>zd)throw new Error(`Path pattern ${JSON.stringify(l)} exceeds the limit of ${zd} optional segments.`);let[h,u]=Yd(l,s.caseSensitive,s.end);return Jd(s,c,h,u)}function Jd(s,c,l,p){let h=c.match(l);if(!h)return null;let u=h[0],w=Vt(u,1),C=h.slice(1);return{params:p.reduce((M,{paramName:x,isOptional:k},E)=>{if(x==="*"){let H=C[E]||"";w=Vt(u.slice(0,u.length-H.length),1)}const O=C[E];return k&&!O?M[x]=void 0:M[x]=(O||"").replace(/%2F/g,"/"),M},{}),pathname:u,pathnameBase:w,pattern:s}}function Yd(s,c=!1,l=!0){fa(s==="*"||!s.endsWith("*")||s.endsWith("/*"),`Route path "${s}" will be treated as if it were "${s.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${s.replace(/\*$/,"/*")}".`);let p=[],h="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(w,C,y,M,x)=>{if(p.push({paramName:C,isOptional:y!=null}),y){let k=x.charAt(M+w.length);return k&&k!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return s.endsWith("*")?(p.push({paramName:"*"}),h+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):l?h+="\\/*$":s!==""&&s!=="/"&&(h+="(?:(?=\\/|$))"),[new RegExp(h,c?void 0:"i"),p]}function Hu(s){try{return s.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return fa(!1,`The URL path "${s}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),s}}function Ia(s,c){if(c==="/")return s;if(!s.toLowerCase().startsWith(c.toLowerCase()))return null;let l=c.endsWith("/")?c.length-1:c.length,p=s.charAt(l);return p&&p!=="/"?null:s.slice(l)||"/"}function qu(s,c="/"){let{pathname:l,search:p="",hash:h=""}=typeof s=="string"?Ft(s):s,u;return l?(l=Xd(l),l.startsWith("/")||l.startsWith("\\")?u=Td(l.substring(1),"/"):u=Td(l,c)):u=c,{pathname:u,search:Uu(p),hash:Gu(h)}}function Td(s,c){let l=Vt(c).split("/");return s.split("/").forEach(h=>{h===".."?l.length>1&&l.pop():h!=="."&&l.push(h)}),l.length>1?l.join("/"):"/"}function oo(s,c,l,p){return`Cannot include a '${s}' character in a manually specified \`to.${c}\` field [${JSON.stringify(p)}].  Please separate it out to the \`to.${l}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Vu(s){return s.filter((c,l)=>l===0||c.route.path&&c.route.path.length>0)}function go(s){let c=Vu(s);return c.map((l,p)=>p===c.length-1?l.pathname:l.pathnameBase)}function ri(s,c,l,p=!1){let h;typeof s=="string"?h=Ft(s):(h={...s},be(!h.pathname||!h.pathname.includes("?"),oo("?","pathname","search",h)),be(!h.pathname||!h.pathname.includes("#"),oo("#","pathname","hash",h)),be(!h.search||!h.search.includes("#"),oo("#","search","hash",h)));let u=s===""||h.pathname==="",w=u?"/":h.pathname,C;if(w==null)C=l;else{let k=c.length-1;if(!p&&w.startsWith("..")){let E=w.split("/");for(;E[0]==="..";)E.shift(),k-=1;h.pathname=E.join("/")}C=k>=0?c[k]:"/"}let y=qu(h,C),M=w&&w!=="/"&&w.endsWith("/"),x=(u||w===".")&&l.endsWith("/");return!y.pathname.endsWith("/")&&(M||x)&&(y.pathname+="/"),y}var Xd=s=>s.replace(/[\\/]{2,}/g,"/"),Ca=s=>Xd(s.join("/"));function Vt(s,c=0){let l=s.length;for(;l>c&&s.charCodeAt(l-1)===47;)l--;return l===s.length?s:s.slice(0,l)}var Fu=s=>Vt(s).replace(/^\/*/,"/"),Uu=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,Gu=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s,$u=class{constructor(s,c,l,p=!1){this.status=s,this.statusText=c||"",this.internal=p,l instanceof Error?(this.data=l.toString(),this.error=l):this.data=l}};function Qu(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}function Zu(s){let c=s.map(l=>l.route.path).filter(Boolean);return Ca(c)||"/"}var eh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function ah(s,c){let l=s;if(typeof l!="string"||!ti.test(l))return{absoluteURL:void 0,isExternal:!1,to:l};let p=l,h=!1;if(eh)try{let u=new URL(window.location.href),w=Fd.test(l)?new URL(ju(l,u.protocol)):new URL(l),C=Ia(w.pathname,c);w.origin===u.origin&&C!=null?l=C+w.search+w.hash:h=!0}catch{fa(!1,`<Link to="${l}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:p,isExternal:h,to:l}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var th=["POST","PUT","PATCH","DELETE"];new Set(th);var Ju=["GET",...th];new Set(Ju);var Yu=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function Xu(s){try{return Yu.includes(new URL(s).protocol)}catch{return!1}}var Ut=b.createContext(null);Ut.displayName="DataRouter";var ni=b.createContext(null);ni.displayName="DataRouterState";var rh=b.createContext(!1);function em(){return b.useContext(rh)}var nh=b.createContext({isTransitioning:!1});nh.displayName="ViewTransition";var am=b.createContext(new Map);am.displayName="Fetchers";var tm=b.createContext(null);tm.displayName="Await";var la=b.createContext(null);la.displayName="Navigation";var Br=b.createContext(null);Br.displayName="Location";var Aa=b.createContext({outlet:null,matches:[],isDataRoute:!1});Aa.displayName="Route";var yo=b.createContext(null);yo.displayName="RouteError";var ih="REACT_ROUTER_ERROR",rm="REDIRECT",nm="ROUTE_ERROR_RESPONSE";function im(s){if(s.startsWith(`${ih}:${rm}:{`))try{let c=JSON.parse(s.slice(28));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.location=="string"&&typeof c.reloadDocument=="boolean"&&typeof c.replace=="boolean")return c}catch{}}function sm(s){if(s.startsWith(`${ih}:${nm}:{`))try{let c=JSON.parse(s.slice(40));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string")return new $u(c.status,c.statusText,c.data)}catch{}}function om(s,{relative:c}={}){be(Gt(),"useHref() may be used only in the context of a <Router> component.");let{basename:l,navigator:p}=b.useContext(la),{hash:h,pathname:u,search:w}=Dr(s,{relative:c}),C=u;return l!=="/"&&(C=u==="/"?l:Ca([l,u])),p.createHref({pathname:C,search:w,hash:h})}function Gt(){return b.useContext(Br)!=null}function ea(){return be(Gt(),"useLocation() may be used only in the context of a <Router> component."),b.useContext(Br).location}var sh="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function oh(s){b.useContext(la).static||b.useLayoutEffect(s)}function ii(){let{isDataRoute:s}=b.useContext(Aa);return s?km():lm()}function lm(){be(Gt(),"useNavigate() may be used only in the context of a <Router> component.");let s=b.useContext(Ut),{basename:c,navigator:l}=b.useContext(la),{matches:p}=b.useContext(Aa),{pathname:h}=ea(),u=JSON.stringify(go(p)),w=b.useRef(!1);return oh(()=>{w.current=!0}),b.useCallback((y,M={})=>{if(fa(w.current,sh),!w.current)return;if(typeof y=="number"){l.go(y);return}let x=ri(y,JSON.parse(u),h,M.relative==="path");s==null&&c!=="/"&&(x.pathname=x.pathname==="/"?c:Ca([c,x.pathname])),vo(typeof y=="string"?y:gt(y),l.createHref(x),wo(l),"reject"),(M.replace?l.replace:l.push)(x,M.state,M)},[c,l,u,h,s])}b.createContext(null);function Dr(s,{relative:c}={}){let{matches:l}=b.useContext(Aa),{pathname:p}=ea(),h=JSON.stringify(go(l));return b.useMemo(()=>ri(s,JSON.parse(h),p,c==="path"),[s,h,p,c])}function cm(s,c){return lh(s,c)}function lh(s,c,l){be(Gt(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:p}=b.useContext(la),{matches:h}=b.useContext(Aa),u=h[h.length-1],w=u?u.params:{},C=u?u.pathname:"/",y=u?u.pathnameBase:"/",M=u&&u.route;{let A=M&&M.path||"";dh(C,!M||A.endsWith("*")||A.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${C}" (under <Route path="${A}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${A}"> to <Route path="${A==="/"?"*":`${A}/*`}">.`)}let x=ea(),k;if(c){let A=typeof c=="string"?Ft(c):c;be(y==="/"||A.pathname?.startsWith(y),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${y}" but pathname "${A.pathname}" was given in the \`location\` prop.`),k=A}else k=x;let E=k.pathname||"/",O=E;if(y!=="/"){let A=y.replace(/^\//,"").split("/");O="/"+E.replace(/^\//,"").split("/").slice(A.length).join("/")}let H=l&&l.state.matches.length?l.state.matches.map(A=>Object.assign(A,{route:l.manifest[A.route.id]||A.route})):$d(s,{pathname:O});fa(M||H!=null,`No routes matched location "${k.pathname}${k.search}${k.hash}" `),fa(H==null||H[H.length-1].route.element!==void 0||H[H.length-1].route.Component!==void 0||H[H.length-1].route.lazy!==void 0,`Matched leaf route at location "${k.pathname}${k.search}${k.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=mm(H&&H.map(A=>Object.assign({},A,{params:Object.assign({},w,A.params),pathname:Ca([y,p.encodeLocation?p.encodeLocation(A.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:A.pathname]),pathnameBase:A.pathnameBase==="/"?y:Ca([y,p.encodeLocation?p.encodeLocation(A.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:A.pathnameBase])})),h,l);return c&&_?b.createElement(Br.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...k},navigationType:"POP"}},_):_}function dm(){let s=ym(),c=Qu(s)?`${s.status} ${s.statusText}`:s instanceof Error?s.message:JSON.stringify(s),l=s instanceof Error?s.stack:null,p="rgba(200,200,200, 0.5)",h={padding:"0.5rem",backgroundColor:p},u={padding:"2px 4px",backgroundColor:p},w=null;return console.error("Error handled by React Router default ErrorBoundary:",s),w=b.createElement(b.Fragment,null,b.createElement("p",null,"💿 Hey developer 👋"),b.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",b.createElement("code",{style:u},"ErrorBoundary")," or"," ",b.createElement("code",{style:u},"errorElement")," prop on your route.")),b.createElement(b.Fragment,null,b.createElement("h2",null,"Unexpected Application Error!"),b.createElement("h3",{style:{fontStyle:"italic"}},c),l?b.createElement("pre",{style:h},l):null,w)}var hm=b.createElement(dm,null),ch=class extends b.Component{constructor(s){super(s),this.state={location:s.location,revalidation:s.revalidation,error:s.error}}static getDerivedStateFromError(s){return{error:s}}static getDerivedStateFromProps(s,c){return c.location!==s.location||c.revalidation!=="idle"&&s.revalidation==="idle"?{error:s.error,location:s.location,revalidation:s.revalidation}:{error:s.error!==void 0?s.error:c.error,location:c.location,revalidation:s.revalidation||c.revalidation}}componentDidCatch(s,c){this.props.onError?this.props.onError(s,c):console.error("React Router caught the following error during render",s)}render(){let s=this.state.error;if(this.context&&typeof s=="object"&&s&&"digest"in s&&typeof s.digest=="string"){const l=sm(s.digest);l&&(s=l)}let c=s!==void 0?b.createElement(Aa.Provider,{value:this.props.routeContext},b.createElement(yo.Provider,{value:s,children:this.props.component})):this.props.children;return this.context?b.createElement(pm,{error:s},c):c}};ch.contextType=rh;var lo=new WeakMap;function pm({children:s,error:c}){let{basename:l,navigator:p}=b.useContext(la);if(typeof c=="object"&&c&&"digest"in c&&typeof c.digest=="string"){let h=im(c.digest);if(h){let u=lo.get(c);if(u)throw u;let w=ah(h.location,l),C=w.absoluteURL||w.to;if(vo(h.location,C,wo(p),"allow-explicit"),Xu(C))throw new Error("Invalid redirect location");if(eh&&!lo.get(c))if(w.isExternal||h.reloadDocument)window.location.href=C;else{const y=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(w.to,{replace:h.replace}));throw lo.set(c,y),y}return b.createElement("meta",{httpEquiv:"refresh",content:`0;url=${C}`})}}return s}function um({routeContext:s,match:c,children:l}){let p=b.useContext(Ut);return p&&p.static&&p.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(p.staticContext._deepestRenderedBoundaryId=c.route.id),b.createElement(Aa.Provider,{value:s},l)}function mm(s,c=[],l){let p=l?.state;if(s==null){if(!p)return null;if(p.errors)s=p.matches;else if(c.length===0&&!p.initialized&&p.matches.length>0)s=p.matches;else return null}let h=s,u=p?.errors;if(u!=null){let x=h.findIndex(k=>k.route.id&&u?.[k.route.id]!==void 0);be(x>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(u).join(",")}`),h=h.slice(0,Math.min(h.length,x+1))}let w=!1,C=-1;if(l&&p){w=p.renderFallback;for(let x=0;x<h.length;x++){let k=h[x];if((k.route.HydrateFallback||k.route.hydrateFallbackElement)&&(C=x),k.route.id){let{loaderData:E,errors:O}=p,H=k.route.loader&&!E.hasOwnProperty(k.route.id)&&(!O||O[k.route.id]===void 0);if(k.route.lazy||H){l.isStatic&&(w=!0),C>=0?h=h.slice(0,C+1):h=[h[0]];break}}}}let y=l?.onError,M=p&&y?(x,k)=>{y(x,{location:p.location,params:p.matches?.[0]?.params??{},pattern:Zu(p.matches),errorInfo:k})}:void 0;return h.reduceRight((x,k,E)=>{let O,H=!1,_=null,A=null;p&&(O=u&&k.route.id?u[k.route.id]:void 0,_=k.route.errorElement||hm,w&&(C<0&&E===0?(dh("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),H=!0,A=null):C===E&&(H=!0,A=k.route.hydrateFallbackElement||null)));let U=c.concat(h.slice(0,E+1)),Z=()=>{let X;return O?X=_:H?X=A:k.route.Component?X=b.createElement(k.route.Component,null):k.route.element?X=k.route.element:X=x,b.createElement(um,{match:k,routeContext:{outlet:x,matches:U,isDataRoute:p!=null},children:X})};return p&&(k.route.ErrorBoundary||k.route.errorElement||E===0)?b.createElement(ch,{location:p.location,revalidation:p.revalidation,component:_,error:O,children:Z(),routeContext:{outlet:null,matches:U,isDataRoute:!0},onError:M}):Z()},null)}function ko(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function fm(s){let c=b.useContext(Ut);return be(c,ko(s)),c}function wm(s){let c=b.useContext(ni);return be(c,ko(s)),c}function vm(s){let c=b.useContext(Aa);return be(c,ko(s)),c}function bo(s){let c=vm(s),l=c.matches[c.matches.length-1];return be(l.route.id,`${s} can only be used on routes that contain a unique "id"`),l.route.id}function gm(){return bo("useRouteId")}function ym(){let s=b.useContext(yo),c=wm("useRouteError"),l=bo("useRouteError");return s!==void 0?s:c.errors?.[l]}function km(){let{router:s}=fm("useNavigate"),c=bo("useNavigate"),l=b.useRef(!1);return oh(()=>{l.current=!0}),b.useCallback(async(h,u={})=>{fa(l.current,sh),l.current&&(typeof h=="number"?await s.navigate(h):await s.navigate(h,{fromRouteId:c,...u}))},[s,c])}var Wd={};function dh(s,c,l){!c&&!Wd[s]&&(Wd[s]=!0,fa(!1,l))}b.memo(bm);function bm({routes:s,manifest:c,future:l,state:p,isStatic:h,onError:u}){return lh(s,void 0,{manifest:c,state:p,isStatic:h,onError:u})}function xm({to:s,replace:c,state:l,relative:p}){be(Gt(),"<Navigate> may be used only in the context of a <Router> component.");let{static:h,navigator:u}=b.useContext(la);fa(!h,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:w}=b.useContext(Aa),{pathname:C}=ea(),y=ii(),M=ri(s,go(w),C,p==="path");vo(typeof s=="string"?s:gt(s),u.createHref(M),wo(u),"reject");let x=JSON.stringify(M);return b.useEffect(()=>{y(JSON.parse(x),{replace:c,state:l,relative:p})},[y,x,p,c,l]),null}function Me(s){be(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Sm({basename:s="/",children:c=null,location:l,navigationType:p="POP",navigator:h,static:u=!1,useTransitions:w}){be(!Gt(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let C=s.replace(/^\/*/,"/"),y=b.useMemo(()=>({basename:C,navigator:h,static:u,useTransitions:w,future:{}}),[C,h,u,w]);typeof l=="string"&&(l=Ft(l));let{pathname:M="/",search:x="",hash:k="",state:E=null,key:O="default",mask:H}=l,_=b.useMemo(()=>{let A=Ia(M,C);return A==null?null:{location:{pathname:A,search:x,hash:k,state:E,key:O,mask:H},navigationType:p}},[C,M,x,k,E,O,p,H]);return fa(_!=null,`<Router basename="${C}"> is not able to match the URL "${M}${x}${k}" because it does not start with the basename, so the <Router> won't render anything.`),_==null?null:b.createElement(la.Provider,{value:y},b.createElement(Br.Provider,{children:c,value:_}))}function Cm({children:s,location:c}){return cm(uo(s),c)}function uo(s,c=[]){let l=[];return b.Children.forEach(s,(p,h)=>{if(!b.isValidElement(p))return;let u=[...c,h];if(p.type===b.Fragment){l.push.apply(l,uo(p.props.children,u));return}be(p.type===Me,`[${typeof p.type=="string"?p.type:p.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),be(!p.props.index||!p.props.children,"An index route cannot have child routes.");let w={id:p.props.id||u.join("-"),caseSensitive:p.props.caseSensitive,element:p.props.element,Component:p.props.Component,index:p.props.index,path:p.props.path,middleware:p.props.middleware,loader:p.props.loader,action:p.props.action,hydrateFallbackElement:p.props.hydrateFallbackElement,HydrateFallback:p.props.HydrateFallback,errorElement:p.props.errorElement,ErrorBoundary:p.props.ErrorBoundary,hasErrorBoundary:p.props.hasErrorBoundary===!0||p.props.ErrorBoundary!=null||p.props.errorElement!=null,shouldRevalidate:p.props.shouldRevalidate,handle:p.props.handle,lazy:p.props.lazy};p.props.children&&(w.children=uo(p.props.children,u)),l.push(w)}),l}var Xn="get",ei="application/x-www-form-urlencoded";function si(s){return typeof HTMLElement<"u"&&s instanceof HTMLElement}function jm(s){return si(s)&&s.tagName.toLowerCase()==="button"}function Pm(s){return si(s)&&s.tagName.toLowerCase()==="form"}function Km(s){return si(s)&&s.tagName.toLowerCase()==="input"}function Mm(s){return!!(s.metaKey||s.altKey||s.ctrlKey||s.shiftKey)}function Nm(s,c){return s.button===0&&(!c||c==="_self")&&!Mm(s)}function mo(s=""){return new URLSearchParams(typeof s=="string"||Array.isArray(s)||s instanceof URLSearchParams?s:Object.keys(s).reduce((c,l)=>{let p=s[l];return c.concat(Array.isArray(p)?p.map(h=>[l,h]):[[l,p]])},[]))}function Am(s,c){let l=mo(s);return c&&c.forEach((p,h)=>{l.has(h)||c.getAll(h).forEach(u=>{l.append(h,u)})}),l}var Yn=null;function Em(){if(Yn===null)try{new FormData(document.createElement("form"),0),Yn=!1}catch{Yn=!0}return Yn}var zm=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function co(s){return s!=null&&!zm.has(s)?(fa(!1,`"${s}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ei}"`),null):s}function Tm(s,c){let l,p,h,u,w;if(Pm(s)){let C=s.getAttribute("action");p=C?Ia(C,c):null,l=s.getAttribute("method")||Xn,h=co(s.getAttribute("enctype"))||ei,u=new FormData(s)}else if(jm(s)||Km(s)&&(s.type==="submit"||s.type==="image")){let C=s.form;if(C==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let y=s.getAttribute("formaction")||C.getAttribute("action");if(p=y?Ia(y,c):null,l=s.getAttribute("formmethod")||C.getAttribute("method")||Xn,h=co(s.getAttribute("formenctype"))||co(C.getAttribute("enctype"))||ei,u=new FormData(C,s),!Em()){let{name:M,type:x,value:k}=s;if(x==="image"){let E=M?`${M}.`:"";u.append(`${E}x`,"0"),u.append(`${E}y`,"0")}else M&&u.append(M,k)}}else{if(si(s))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');l=Xn,p=null,h=ei,w=s}return u&&h==="text/plain"&&(w=u,u=void 0),{action:p,method:l.toLowerCase(),encType:h,formData:u,body:w}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function xo(s,c){if(s===!1||s===null||typeof s>"u")throw new Error(c)}function hh(s,c,l,p){let h=typeof s=="string"?new URL(s,typeof window>"u"?"server://singlefetch/":window.location.origin):s;return l?h.pathname.endsWith("/")?h.pathname=`${h.pathname}_.${p}`:h.pathname=`${h.pathname}.${p}`:h.pathname==="/"?h.pathname=`_root.${p}`:c&&Ia(h.pathname,c)==="/"?h.pathname=`${Vt(c)}/_root.${p}`:h.pathname=`${Vt(h.pathname)}.${p}`,h}async function Wm(s,c){if(s.id in c)return c[s.id];try{let l=await import(s.module);return c[s.id]=l,l}catch(l){return console.error(`Error loading route module \`${s.module}\`, reloading page...`),console.error(l),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Lm(s){return s==null?!1:s.href==null?s.rel==="preload"&&typeof s.imageSrcSet=="string"&&typeof s.imageSizes=="string":typeof s.rel=="string"&&typeof s.href=="string"}async function _m(s,c,l){let p=await Promise.all(s.map(async h=>{let u=c.routes[h.route.id];if(u){let w=await Wm(u,l);return w.links?w.links():[]}return[]}));return Om(p.flat(1).filter(Lm).filter(h=>h.rel==="stylesheet"||h.rel==="preload").map(h=>h.rel==="stylesheet"?{...h,rel:"prefetch",as:"style"}:{...h,rel:"prefetch"}))}function Ld(s,c,l,p,h,u){let w=(y,M)=>l[M]?y.route.id!==l[M].route.id:!0,C=(y,M)=>l[M].pathname!==y.pathname||l[M].route.path?.endsWith("*")&&l[M].params["*"]!==y.params["*"];return u==="assets"?c.filter((y,M)=>w(y,M)||C(y,M)):u==="data"?c.filter((y,M)=>{let x=p.routes[y.route.id];if(!x||!x.hasLoader)return!1;if(w(y,M)||C(y,M))return!0;if(y.route.shouldRevalidate){let k=y.route.shouldRevalidate({currentUrl:new URL(h.pathname+h.search+h.hash,window.origin),currentParams:l[0]?.params||{},nextUrl:new URL(s,window.origin),nextParams:y.params,defaultShouldRevalidate:!0});if(typeof k=="boolean")return k}return!0}):[]}function Bm(s,c,{includeHydrateFallback:l}={}){return Dm(s.map(p=>{let h=c.routes[p.route.id];if(!h)return[];let u=[h.module];return h.clientActionModule&&(u=u.concat(h.clientActionModule)),h.clientLoaderModule&&(u=u.concat(h.clientLoaderModule)),l&&h.hydrateFallbackModule&&(u=u.concat(h.hydrateFallbackModule)),h.imports&&(u=u.concat(h.imports)),u}).flat(1))}function Dm(s){return[...new Set(s)]}function Im(s){let c={},l=Object.keys(s).sort();for(let p of l)c[p]=s[p];return c}function Om(s,c){let l=new Set;return new Set(c),s.reduce((p,h)=>{let u=JSON.stringify(Im(h));return l.has(u)||(l.add(u),p.push({key:u,link:h})),p},[])}function So(){let s=b.useContext(Ut);return xo(s,"You must render this element inside a <DataRouterContext.Provider> element"),s}function Rm(){let s=b.useContext(ni);return xo(s,"You must render this element inside a <DataRouterStateContext.Provider> element"),s}var Co=b.createContext(void 0);Co.displayName="FrameworkContext";function oi(){let s=b.useContext(Co);return xo(s,"You must render this element inside a <HydratedRouter> element"),s}function Hm(s,c){let l=b.useContext(Co),[p,h]=b.useState(!1),[u,w]=b.useState(!1),{onFocus:C,onBlur:y,onMouseEnter:M,onMouseLeave:x,onTouchStart:k}=c,E=b.useRef(null);b.useEffect(()=>{if(s==="render"&&w(!0),s==="viewport"){let _=U=>{U.forEach(Z=>{w(Z.isIntersecting)})},A=new IntersectionObserver(_,{threshold:.5});return E.current&&A.observe(E.current),()=>{A.disconnect()}}},[s]),b.useEffect(()=>{if(p){let _=setTimeout(()=>{w(!0)},100);return()=>{clearTimeout(_)}}},[p]);let O=()=>{h(!0)},H=()=>{h(!1),w(!1)};return l?s!=="intent"?[u,E,{}]:[u,E,{onFocus:Lr(C,O),onBlur:Lr(y,H),onMouseEnter:Lr(M,O),onMouseLeave:Lr(x,H),onTouchStart:Lr(k,O)}]:[!1,E,{}]}function Lr(s,c){return l=>{s&&s(l),l.defaultPrevented||c(l)}}function qm({page:s,...c}){let l=em(),{nonce:p}=oi(),{router:h}=So(),u=b.useMemo(()=>$d(h.routes,s,h.basename),[h.routes,s,h.basename]);return u?(c.nonce==null&&p&&(c={...c,nonce:p}),l?b.createElement(Fm,{page:s,matches:u,...c}):b.createElement(Um,{page:s,matches:u,...c})):null}function Vm(s){let{manifest:c,routeModules:l}=oi(),[p,h]=b.useState([]);return b.useEffect(()=>{let u=!1;return _m(s,c,l).then(w=>{u||h(w)}),()=>{u=!0}},[s,c,l]),p}function Fm({page:s,matches:c,...l}){let p=ea(),{future:h}=oi(),{basename:u}=So(),w=b.useMemo(()=>{if(s===p.pathname+p.search+p.hash)return[];let C=hh(s,u,h.v8_trailingSlashAwareDataRequests,"rsc"),y=!1,M=[];for(let x of c)typeof x.route.shouldRevalidate=="function"?y=!0:M.push(x.route.id);return y&&M.length>0&&C.searchParams.set("_routes",M.join(",")),[C.pathname+C.search]},[u,h.v8_trailingSlashAwareDataRequests,s,p,c]);return b.createElement(b.Fragment,null,w.map(C=>b.createElement("link",{key:C,rel:"prefetch",as:"fetch",href:C,...l})))}function Um({page:s,matches:c,...l}){let p=ea(),{future:h,manifest:u,routeModules:w}=oi(),{basename:C}=So(),{loaderData:y,matches:M}=Rm(),x=b.useMemo(()=>Ld(s,c,M,u,p,"data"),[s,c,M,u,p]),k=b.useMemo(()=>Ld(s,c,M,u,p,"assets"),[s,c,M,u,p]),E=b.useMemo(()=>{if(s===p.pathname+p.search+p.hash)return[];let _=new Set,A=!1;if(c.forEach(Z=>{let X=u.routes[Z.route.id];!X||!X.hasLoader||(!x.some(re=>re.route.id===Z.route.id)&&Z.route.id in y&&w[Z.route.id]?.shouldRevalidate||X.hasClientLoader?A=!0:_.add(Z.route.id))}),_.size===0)return[];let U=hh(s,C,h.v8_trailingSlashAwareDataRequests,"data");return A&&_.size>0&&U.searchParams.set("_routes",c.filter(Z=>_.has(Z.route.id)).map(Z=>Z.route.id).join(",")),[U.pathname+U.search]},[C,h.v8_trailingSlashAwareDataRequests,y,p,u,x,c,s,w]),O=b.useMemo(()=>Bm(k,u),[k,u]),H=Vm(k);return b.createElement(b.Fragment,null,E.map(_=>b.createElement("link",{key:_,rel:"prefetch",as:"fetch",href:_,...l})),O.map(_=>b.createElement("link",{key:_,rel:"modulepreload",href:_,...l})),H.map(({key:_,link:A})=>b.createElement("link",{key:_,nonce:l.nonce,...A,crossOrigin:A.crossOrigin??l.crossOrigin})))}function Gm(...s){return c=>{s.forEach(l=>{typeof l=="function"?l(c):l!=null&&(l.current=c)})}}var $m=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{$m&&(window.__reactRouterVersion="7.18.7")}catch{}function Qm({basename:s,children:c,useTransitions:l,window:p}){let h=b.useRef();h.current==null&&(h.current=Pu({window:p,v5Compat:!0}));let u=h.current,[w,C]=b.useState({action:u.action,location:u.location}),y=b.useCallback(M=>{l===!1?C(M):b.startTransition(()=>C(M))},[l]);return b.useLayoutEffect(()=>u.listen(y),[u,y]),b.createElement(Sm,{basename:s,children:c,location:w.location,navigationType:w.action,navigator:u,useTransitions:l})}var T=b.forwardRef(function({onClick:c,discover:l="render",prefetch:p="none",relative:h,reloadDocument:u,replace:w,mask:C,state:y,target:M,to:x,preventScrollReset:k,viewTransition:E,defaultShouldRevalidate:O,...H},_){let{basename:A,navigator:U,useTransitions:Z}=b.useContext(la),X=typeof x=="string"&&ti.test(x),re=ah(x,A);x=re.to;let R=om(x,{relative:h}),I=ea(),ae=null;if(C){let fe=ri(C,[],I.mask?I.mask.pathname:"/",!0);A!=="/"&&(fe.pathname=fe.pathname==="/"?A:Ca([A,fe.pathname])),ae=U.createHref(fe)}let[Ce,de,Ve]=Hm(p,H),wa=Xm(x,{replace:w,mask:C,state:y,target:M,preventScrollReset:k,relative:h,viewTransition:E,defaultShouldRevalidate:O,useTransitions:Z});function Fe(fe){c&&c(fe),fe.defaultPrevented||wa(fe)}let ze=!(re.isExternal||u),_e=(ze?ae:void 0)||re.absoluteURL||R;Gd(_e);let Ie=b.createElement("a",{...H,...Ve,href:_e,onClick:ze?Fe:c,ref:Gm(_,de),target:M,"data-discover":!X&&l==="render"?"true":void 0});return Ce&&!X?b.createElement(b.Fragment,null,Ie,b.createElement(qm,{page:R})):Ie});T.displayName="Link";var Zm=b.forwardRef(function({"aria-current":c="page",caseSensitive:l=!1,className:p="",end:h=!1,style:u,to:w,viewTransition:C,children:y,...M},x){let k=Dr(w,{relative:M.relative}),E=ea(),O=b.useContext(ni),{navigator:H,basename:_}=b.useContext(la),A=O!=null&&nf(k)&&C===!0,U=H.encodeLocation?H.encodeLocation(k).pathname:k.pathname,Z=E.pathname,X=O&&O.navigation&&O.navigation.location?O.navigation.location.pathname:null;l||(Z=Z.toLowerCase(),X=X?X.toLowerCase():null,U=U.toLowerCase()),X&&_&&(X=Ia(X,_)||X);const re=U!=="/"&&U.endsWith("/")?U.length-1:U.length;let R=Z===U||!h&&Z.startsWith(U)&&Z.charAt(re)==="/",I=X!=null&&(X===U||!h&&X.startsWith(U)&&X.charAt(U.length)==="/"),ae={isActive:R,isPending:I,isTransitioning:A},Ce=R?c:void 0,de;typeof p=="function"?de=p(ae):de=[p,R?"active":null,I?"pending":null,A?"transitioning":null].filter(Boolean).join(" ");let Ve=typeof u=="function"?u(ae):u;return b.createElement(T,{...M,"aria-current":Ce,className:de,ref:x,style:Ve,to:w,viewTransition:C},typeof y=="function"?y(ae):y)});Zm.displayName="NavLink";var Jm=b.forwardRef(({discover:s="render",fetcherKey:c,navigate:l,reloadDocument:p,replace:h,state:u,method:w=Xn,action:C,onSubmit:y,relative:M,preventScrollReset:x,viewTransition:k,defaultShouldRevalidate:E,...O},H)=>{let{useTransitions:_}=b.useContext(la),A=tf(),U=rf(C,{relative:M}),Z=w.toLowerCase()==="get"?"get":"post",X=typeof C=="string"&&ti.test(C),re=R=>{if(y&&y(R),R.defaultPrevented)return;R.preventDefault();let I=R.nativeEvent.submitter,ae=I?.getAttribute("formmethod")||w,Ce=()=>A(I||R.currentTarget,{fetcherKey:c,method:ae,navigate:l,replace:h,state:u,relative:M,preventScrollReset:x,viewTransition:k,defaultShouldRevalidate:E});_&&l!==!1?b.startTransition(()=>Ce()):Ce()};return b.createElement("form",{ref:H,method:Z,action:U,onSubmit:p?y:re,...O,"data-discover":!X&&s==="render"?"true":void 0})});Jm.displayName="Form";function Ym(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function ph(s){let c=b.useContext(Ut);return be(c,Ym(s)),c}function Xm(s,{target:c,replace:l,mask:p,state:h,preventScrollReset:u,relative:w,viewTransition:C,defaultShouldRevalidate:y,useTransitions:M}={}){let x=ii(),k=ea(),E=Dr(s,{relative:w});return b.useCallback(O=>{if(Nm(O,c)){O.preventDefault();let H=l!==void 0?l:gt(k)===gt(E),_=()=>x(s,{replace:H,mask:p,state:h,preventScrollReset:u,relative:w,viewTransition:C,defaultShouldRevalidate:y});M?b.startTransition(()=>_()):_()}},[k,x,E,l,p,h,c,s,u,w,C,y,M])}function uh(s){fa(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let c=b.useRef(mo(s)),l=b.useRef(!1),p=ea(),h=b.useMemo(()=>Am(p.search,l.current?null:c.current),[p.search]),u=ii(),w=b.useCallback((C,y)=>{const M=mo(typeof C=="function"?C(new URLSearchParams(h)):C);l.current=!0,u("?"+M,y)},[u,h]);return[h,w]}var ef=0,af=()=>`__${String(++ef)}__`;function tf(){let{router:s}=ph("useSubmit"),{basename:c}=b.useContext(la),l=gm(),p=s.fetch,h=s.navigate;return b.useCallback(async(u,w={})=>{let{action:C,method:y,encType:M,formData:x,body:k}=Tm(u,c);if(w.navigate===!1){let E=w.fetcherKey||af();await p(E,l,w.action||C,{defaultShouldRevalidate:w.defaultShouldRevalidate,preventScrollReset:w.preventScrollReset,formData:x,body:k,formMethod:w.method||y,formEncType:w.encType||M,flushSync:w.flushSync})}else await h(w.action||C,{defaultShouldRevalidate:w.defaultShouldRevalidate,preventScrollReset:w.preventScrollReset,formData:x,body:k,formMethod:w.method||y,formEncType:w.encType||M,replace:w.replace,state:w.state,fromRouteId:l,flushSync:w.flushSync,viewTransition:w.viewTransition})},[p,h,c,l])}function rf(s,{relative:c}={}){let{basename:l}=b.useContext(la),p=b.useContext(Aa);be(p,"useFormAction must be used inside a RouteContext");let[h]=p.matches.slice(-1),u={...Dr(s||".",{relative:c})},w=ea();if(s==null){u.search=w.search;let y=new URLSearchParams(u.search),M=y.getAll("index");if(M.some(k=>k==="")){y.delete("index"),M.filter(E=>E).forEach(E=>y.append("index",E));let k=y.toString();u.search=k?`?${k}`:""}}(!s||s===".")&&h.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),l!=="/"&&(u.pathname=u.pathname==="/"?l:Ca([l,u.pathname]));let C=gt(u);return Gd(C),C}function nf(s,{relative:c}={}){let l=b.useContext(nh);be(l!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:p}=ph("useViewTransitionState"),h=Dr(s,{relative:c});if(!l.isTransitioning)return!1;let u=Ia(l.currentLocation.pathname,p)||l.currentLocation.pathname,w=Ia(l.nextLocation.pathname,p)||l.nextLocation.pathname;return ai(h.pathname,w)!=null||ai(h.pathname,u)!=null}const sf=JSON.parse(`[{"id":"kani-indigo","name":"Kani Pashmina Shawl, Indigo Boteh","shortName":"Kani Pashmina Shawl","category":"pashmina","craft":"Kani","price":55000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-011.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, Kani weave","badge":"Kani","featured":true,"description":"A Kani shawl is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth.","details":[["Origin","Kashmir Valley"],["Technique","Kani twill weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Indigo","Crimson","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"sozni-black","name":"Sozni Pashmina Shawl, Black Garden","shortName":"Sozni Pashmina Shawl","category":"pashmina","craft":"Sozni","price":46000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-boteh.webp","alt":"Dense floral embroidery in green, pink and gold on a black pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-boteh.webp","alt":"Dense floral embroidery in green, pink and gold on a black pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, Sozni embroidery","badge":"Sozni","description":"Fine needlework covers the ground in a garden of leaves and flowers. The reverse is almost as neat as the front, which is one way to tell hand embroidery from a printed pattern.","details":[["Origin","Kashmir Valley"],["Technique","Sozni hand embroidery"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Black","Ivory","Lapis"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"embroidered-ivory","name":"Embroidered Pashmina Shawl, Ivory Vine","shortName":"Embroidered Pashmina Shawl","category":"pashmina","craft":"Sozni","price":28500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp","alt":"An embroidered pashmina shawl in pale ivory with fine floral borders."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp","alt":"An embroidered pashmina shawl in pale ivory with fine floral borders."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, Sozni embroidery","badge":"Sozni","description":"A light shawl with a narrow embroidered border. It works over a plain kurta in the afternoon and over a dark jacket in the evening.","details":[["Origin","Kashmir Valley"],["Technique","Sozni hand embroidery"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 90 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Natural","Lapis"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"handwoven-natural","name":"Handwoven Pashmina Wrap, Natural","shortName":"Handwoven Pashmina Wrap","category":"pashmina","craft":"Handloom","price":18900,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/handwoven-pashmina.webp","alt":"Close-up of a natural undyed handwoven pashmina shawl and its fringe."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/handwoven-pashmina.webp","alt":"Close-up of a natural undyed handwoven pashmina shawl and its fringe."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom weave","badge":"Handloom","description":"Undyed pashmina, finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 70 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Natural","Bone","Walnut"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"carpet-millefleur","name":"Hand-Knotted Silk Carpet, Millefleur","shortName":"Millefleur Silk Carpet","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-061.webp","alt":"Durbar carpet medallion detail."}],"meta":"Kashmir, hand-knotted","badge":"Silk","featured":true,"description":"A dark field of small flowers, framed by a deep red border. The pattern is worked knot by knot, so the surface changes as you walk around it.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Crimson","Ivory"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"carpet-durbar","name":"Kashmir Durbar Carpet, Indigo","shortName":"Kashmir Durbar Carpet","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp","alt":"A long Kashmir Durbar carpet in indigo and gold with repeating floral medallions."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp","alt":"A long Kashmir Durbar carpet in indigo and gold with repeating floral medallions."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, hand-knotted","badge":"Silk","description":"A long carpet in indigo and gold, with repeating floral medallions. It is the kind of piece that sets the room rather than fills it.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool and silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Gold","Crimson"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"carpet-woolen","name":"Woolen Carpet, Crimson Field","shortName":"Crimson Woolen Carpet","category":"carpets","craft":"Wool","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/woolen-carpet.webp","alt":"A woolen carpet with a deep crimson field covered in small flowers."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/woolen-carpet.webp","alt":"A woolen carpet with a deep crimson field covered in small flowers."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, hand-knotted","badge":"Wool","description":"A warm red ground covered in small flowers. Wool gives it a softer surface and a quieter colour than silk.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Indigo","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"box-crimson","name":"Papier-MÃÂ¢chÃÂ© Keepsake Box, Crimson Bloom","shortName":"Papier-MÃÂ¢chÃÂ© Keepsake Box","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":3800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-081.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."}],"meta":"Kashmir, hand-painted","badge":"Papier-mÃÂ¢chÃÂ©","featured":true,"description":"A small lidded box, painted with a dense garden of flowers. Useful for jewellery, cards or the things that collect on a desk.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Crimson","Gold","Ivory"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"box-gold","name":"Papier-MÃÂ¢chÃÂ© Dome Box, Gold Leaf","shortName":"Papier-MÃÂ¢chÃÂ© Dome Box","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":4200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-081.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."}],"meta":"Kashmir, hand-painted","badge":"Papier-mÃÂ¢chÃÂ©","description":"A rounded box with gold leaf and a fine black outline. The painting is done by hand, so no two lids sit exactly alike.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 12 ÃÂ 12 ÃÂ 8 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Gold","Crimson","Ivory"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"walnut-chinar","name":"Walnut Wood Carving, Chinar Leaf","shortName":"Walnut Wood Carving","category":"objects","craft":"Walnut","price":5600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/woodcarving.webp","alt":"Kashmiri walnut wood carving and papier-mÃÂ¢chÃÂ© objects on display."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/woodcarving.webp","alt":"Kashmiri walnut wood carving and papier-mÃÂ¢chÃÂ© objects on display."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, hand-carved","badge":"Walnut","description":"A carved walnut panel with a chinar leaf pattern. The wood is left unpainted so the grain does the second half of the work.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut wood"],["Dimensions","Approx. 30 ÃÂ 12 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Natural","Walnut"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"pash-kani-loom-crimson","name":"Kani Pashmina Shawl (Loom Study), Crimson","shortName":"Kani Pashmina Shawl (Loom Study)","category":"pashmina","craft":"Kani","price":55000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-011.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Crimson","Saffron","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-loom-saffron","name":"Kani Pashmina Shawl (Loom Study), Saffron","shortName":"Kani Pashmina Shawl (Loom Study)","category":"pashmina","craft":"Kani","price":55000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-011.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-011.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This saffron example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Saffron","Crimson","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-night-black","name":"Sozni Pashmina Shawl (Night Garden), Black","shortName":"Sozni Pashmina Shawl (Night Garden)","category":"pashmina","craft":"Sozni","price":46000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-021.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-021.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Black","Ivory","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-night-ivory","name":"Sozni Pashmina Shawl (Night Garden), Ivory","shortName":"Sozni Pashmina Shawl (Night Garden)","category":"pashmina","craft":"Sozni","price":46000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-031.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-031.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Black","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-handloom-plain-natural","name":"Handwoven Pashmina Wrap (Plain Weave), Natural","shortName":"Handwoven Pashmina Wrap (Plain Weave)","category":"pashmina","craft":"Handloom","price":18900,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/shawl-hero.webp","alt":"A Kashmir shawl with an intricate multicolour paisley border, photographed flat."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/shawl-hero.webp","alt":"A Kashmir shawl with an intricate multicolour paisley border, photographed flat."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Natural","Bone"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-handloom-plain-bone","name":"Handwoven Pashmina Wrap (Plain Weave), Bone","shortName":"Handwoven Pashmina Wrap (Plain Weave)","category":"pashmina","craft":"Handloom","price":18900,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-002.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-002.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This bone example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Bone","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-lapis-lapis","name":"Sozni Pashmina Stole (Lapis Border), Lapis","shortName":"Sozni Pashmina Stole (Lapis Border)","category":"pashmina","craft":"Sozni","price":22500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-012.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-012.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This lapis example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Lapis","Almond","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-lapis-almond","name":"Sozni Pashmina Stole (Lapis Border), Almond","shortName":"Sozni Pashmina Stole (Lapis Border)","category":"pashmina","craft":"Sozni","price":22500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-022.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-022.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This almond example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Almond","Lapis","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-saffron-saffron","name":"Kani Pashmina Stole (Saffron Paisley), Saffron","shortName":"Kani Pashmina Stole (Saffron Paisley)","category":"pashmina","craft":"Kani","price":32000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-032.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-032.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This saffron example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Saffron","Walnut","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-saffron-walnut","name":"Kani Pashmina Stole (Saffron Paisley), Walnut","shortName":"Kani Pashmina Stole (Saffron Paisley)","category":"pashmina","craft":"Kani","price":32000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-003.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-003.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Walnut","Saffron","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-reversible-sand-sand","name":"Reversible Pashmina Shawl (Sand), Sand","shortName":"Reversible Pashmina Shawl (Sand)","category":"pashmina","craft":"Handloom","price":26500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-013.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-013.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This sand example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Sand","Rose Ash","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-reversible-sand-rose-ash","name":"Reversible Pashmina Shawl (Sand), Rose Ash","shortName":"Reversible Pashmina Shawl (Sand)","category":"pashmina","craft":"Handloom","price":26500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-023.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-023.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This rose ash example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Rose Ash","Sand","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-chinar-midnight","name":"Sozni Pashmina Shawl (Midnight Chinar), Midnight","shortName":"Sozni Pashmina Shawl (Midnight Chinar)","category":"pashmina","craft":"Sozni","price":52000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-033.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-033.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This midnight example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Midnight","Ivory","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-chinar-ivory","name":"Sozni Pashmina Shawl (Midnight Chinar), Ivory","shortName":"Sozni Pashmina Shawl (Midnight Chinar)","category":"pashmina","craft":"Sozni","price":52000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-004.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-004.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Midnight","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-scarf-undyed-undyed","name":"Handwoven Pashmina Scarf (Undyed), Undyed","shortName":"Handwoven Pashmina Scarf (Undyed)","category":"pashmina","craft":"Handloom","price":9800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-014.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-014.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This undyed example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Undyed","Madder","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-scarf-undyed-madder","name":"Handwoven Pashmina Scarf (Undyed), Madder","shortName":"Handwoven Pashmina Scarf (Undyed)","category":"pashmina","craft":"Handloom","price":9800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-024.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-024.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This madder example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Madder","Undyed","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-emerald-emerald","name":"Kani Pashmina Wrap (Emerald Boteh), Emerald","shortName":"Kani Pashmina Wrap (Emerald Boteh)","category":"pashmina","craft":"Kani","price":62000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-034.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-034.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This emerald example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Emerald","Cobalt","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-emerald-cobalt","name":"Kani Pashmina Wrap (Emerald Boteh), Cobalt","shortName":"Kani Pashmina Wrap (Emerald Boteh)","category":"pashmina","craft":"Kani","price":62000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-005.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-005.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This cobalt example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Cobalt","Emerald","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-gulab-gulab","name":"Sozni Pashmina Wrap (Gulab Garden), Gulab","shortName":"Sozni Pashmina Wrap (Gulab Garden)","category":"pashmina","craft":"Sozni","price":48000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-015.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-015.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This gulab example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Gulab","Neel","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-gulab-neel","name":"Sozni Pashmina Wrap (Gulab Garden), Neel","shortName":"Sozni Pashmina Wrap (Gulab Garden)","category":"pashmina","craft":"Sozni","price":48000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-025.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-025.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This neel example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Neel","Gulab","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-moonlight-ivory","name":"Pashmina Shawl (Moonlight), Ivory","shortName":"Pashmina Shawl (Moonlight)","category":"pashmina","craft":"Sozni","price":24000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-035.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-035.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Silver Grey","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-moonlight-silver-grey","name":"Pashmina Shawl (Moonlight), Silver Grey","shortName":"Pashmina Shawl (Moonlight)","category":"pashmina","craft":"Sozni","price":24000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-006.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-006.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This silver grey example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Silver Grey","Ivory","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-chinar-border-cedar","name":"Pashmina Shawl (Chinar Border), Cedar","shortName":"Pashmina Shawl (Chinar Border)","category":"pashmina","craft":"Sozni","price":27500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-016.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-016.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This cedar example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Cedar","Crimson","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-chinar-border-crimson","name":"Pashmina Shawl (Chinar Border), Crimson","shortName":"Pashmina Shawl (Chinar Border)","category":"pashmina","craft":"Sozni","price":27500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-026.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-026.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Crimson","Cedar","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-needlepoint-black","name":"Pashmina Stole (Needlepoint), Black","shortName":"Pashmina Stole (Needlepoint)","category":"pashmina","craft":"Sozni","price":16500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-036.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-036.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Black","Lapis","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-needlepoint-lapis","name":"Pashmina Stole (Needlepoint), Lapis","shortName":"Pashmina Stole (Needlepoint)","category":"pashmina","craft":"Sozni","price":16500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-007.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-007.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This lapis example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Lapis","Black","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-loom-study-natural","name":"Pashmina Wrap (Loom Study), Natural","shortName":"Pashmina Wrap (Loom Study)","category":"pashmina","craft":"Handloom","price":21000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-017.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-017.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Natural","Ochre"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-loom-study-ochre","name":"Pashmina Wrap (Loom Study), Ochre","shortName":"Pashmina Wrap (Loom Study)","category":"pashmina","craft":"Handloom","price":21000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-027.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-027.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This ochre example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ochre","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-cypress-indigo","name":"Kani Pashmina Shawl (Cypress), Indigo","shortName":"Kani Pashmina Shawl (Cypress)","category":"pashmina","craft":"Kani","price":58000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-037.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-037.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This indigo example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Indigo","Gold","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-cypress-gold","name":"Kani Pashmina Shawl (Cypress), Gold","shortName":"Kani Pashmina Shawl (Cypress)","category":"pashmina","craft":"Kani","price":58000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-008.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-008.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, kani","badge":"Kani","description":"A Kani piece is woven, not printed. Small wooden sticks carry the pattern across the loom, row by row, so the design is built into the cloth. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Kani handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Gold","Indigo","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-border-ivory","name":"Sozni Pashmina Stole (Border), Ivory","shortName":"Sozni Pashmina Stole (Border)","category":"pashmina","craft":"Sozni","price":19500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-018.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-018.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Rose","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-sozni-border-rose","name":"Sozni Pashmina Stole (Border), Rose","shortName":"Sozni Pashmina Stole (Border)","category":"pashmina","craft":"Sozni","price":19500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-028.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-028.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This rose example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Rose","Ivory","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-fringe-bone","name":"Handwoven Pashmina Shawl (Fringe), Bone","shortName":"Handwoven Pashmina Shawl (Fringe)","category":"pashmina","craft":"Handloom","price":23500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-038.webp","alt":"Woven border detail from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-038.webp","alt":"Woven border detail from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This bone example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Bone","Walnut","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-fringe-walnut","name":"Handwoven Pashmina Shawl (Fringe), Walnut","shortName":"Handwoven Pashmina Shawl (Fringe)","category":"pashmina","craft":"Handloom","price":23500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-009.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-009.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, handloom","badge":"Handloom","description":"Woven on a handloom and finished with a hand-twisted fringe. The colour shifts with the light, from grey to warm sand. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Handloom weave"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Walnut","Bone","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-winter-garden-black","name":"Pashmina Shawl (Winter Garden), Black","shortName":"Pashmina Shawl (Winter Garden)","category":"pashmina","craft":"Sozni","price":42000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-019.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-019.webp","alt":"Sozni embroidery detail from a Kashmir pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Black","Ivory","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-winter-garden-ivory","name":"Pashmina Shawl (Winter Garden), Ivory","shortName":"Pashmina Shawl (Winter Garden)","category":"pashmina","craft":"Sozni","price":42000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-029.webp","alt":"Handloom pashmina weave and fringe detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-029.webp","alt":"Handloom pashmina weave and fringe detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/shawl.webp","alt":"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-001.webp","alt":"Kani weave detail from a Kashmir pashmina shawl."}],"meta":"Kashmir, sozni","badge":"Sozni","description":"Fine needlework covers the ground in leaves and flowers. The reverse is almost as neat as the front, one way to tell hand embroidery from a printed pattern. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Sozni handwork"],["Material","Pashmina wool"],["Dimensions","Approx. 200 ÃÂ 100 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory","Black","Natural"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"rug-millefleur-indigo","name":"Hand-Knotted Silk Carpet (Millefleur), Indigo","shortName":"Hand-Knotted Silk Carpet (Millefleur)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-061.webp","alt":"Durbar carpet medallion detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This indigo example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Crimson","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-millefleur-crimson","name":"Hand-Knotted Silk Carpet (Millefleur), Crimson","shortName":"Hand-Knotted Silk Carpet (Millefleur)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-061.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-061.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Indigo","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-durbar-medallion-indigo","name":"Kashmir Durbar Carpet (Medallion), Indigo","shortName":"Kashmir Durbar Carpet (Medallion)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-071.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-071.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This indigo example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Gold","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-durbar-medallion-gold","name":"Kashmir Durbar Carpet (Medallion), Gold","shortName":"Kashmir Durbar Carpet (Medallion)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-052.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-052.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Gold","Indigo","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-field-crimson","name":"Woolen Carpet (Crimson Field), Crimson","shortName":"Woolen Carpet (Crimson Field)","category":"carpets","craft":"Wool","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-062.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-062.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Walnut","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-field-walnut","name":"Woolen Carpet (Crimson Field), Walnut","shortName":"Woolen Carpet (Crimson Field)","category":"carpets","craft":"Wool","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-072.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-072.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Walnut","Crimson","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-prayer-mihrab-lapis","name":"Silk Prayer Rug (Mihrab), Lapis","shortName":"Silk Prayer Rug (Mihrab)","category":"carpets","craft":"Silk","price":48000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-053.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-053.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This lapis example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Lapis","Ivory","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-prayer-mihrab-ivory","name":"Silk Prayer Rug (Mihrab), Ivory","shortName":"Silk Prayer Rug (Mihrab)","category":"carpets","craft":"Silk","price":48000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-063.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-063.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Ivory","Lapis","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-runner-chinar-sand","name":"Wool Runner (Chinar), Sand","shortName":"Wool Runner (Chinar)","category":"carpets","craft":"Wool","price":32000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-073.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-073.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This sand example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Sand","Crimson","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-runner-chinar-crimson","name":"Wool Runner (Chinar), Crimson","shortName":"Wool Runner (Chinar)","category":"carpets","craft":"Wool","price":32000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-054.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-054.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Sand","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-gulab-rose","name":"Silk Carpet (Gulab Garden), Rose","shortName":"Silk Carpet (Gulab Garden)","category":"carpets","craft":"Silk","price":95000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-064.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-064.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This rose example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Rose","Ivory","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-gulab-ivory","name":"Silk Carpet (Gulab Garden), Ivory","shortName":"Silk Carpet (Gulab Garden)","category":"carpets","craft":"Silk","price":95000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-074.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-074.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Ivory","Rose","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-paisley-indigo","name":"Wool Carpet (Paisley), Indigo","shortName":"Wool Carpet (Paisley)","category":"carpets","craft":"Wool","price":55000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-055.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-055.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This indigo example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Ochre","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-paisley-ochre","name":"Wool Carpet (Paisley), Ochre","shortName":"Wool Carpet (Paisley)","category":"carpets","craft":"Wool","price":55000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-065.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-065.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This ochre example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Ochre","Indigo","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-night-black","name":"Silk Carpet (Night Garden), Black","shortName":"Silk Carpet (Night Garden)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-075.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-075.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Black","Gold","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-night-gold","name":"Silk Carpet (Night Garden), Gold","shortName":"Silk Carpet (Night Garden)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-056.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-056.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Gold","Black","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-chinar-walnut","name":"Wool Carpet (Chinar Field), Walnut","shortName":"Wool Carpet (Chinar Field)","category":"carpets","craft":"Wool","price":42000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-066.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-066.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Walnut","Bone","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-chinar-bone","name":"Wool Carpet (Chinar Field), Bone","shortName":"Wool Carpet (Chinar Field)","category":"carpets","craft":"Wool","price":42000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-076.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-076.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This bone example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Bone","Walnut","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-lattice-lapis","name":"Silk Carpet (Lattice), Lapis","shortName":"Silk Carpet (Lattice)","category":"carpets","craft":"Silk","price":72000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-057.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-057.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This lapis example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Lapis","Sand","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-lattice-sand","name":"Silk Carpet (Lattice), Sand","shortName":"Silk Carpet (Lattice)","category":"carpets","craft":"Silk","price":72000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-067.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-067.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This sand example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Sand","Lapis","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-border-crimson","name":"Wool Carpet (Border Garden), Crimson","shortName":"Wool Carpet (Border Garden)","category":"carpets","craft":"Wool","price":38000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-077.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-077.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Indigo","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-border-indigo","name":"Wool Carpet (Border Garden), Indigo","shortName":"Wool Carpet (Border Garden)","category":"carpets","craft":"Wool","price":38000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-058.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-058.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This indigo example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Indigo","Crimson","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-cypress-emerald","name":"Silk Carpet (Cypress), Emerald","shortName":"Silk Carpet (Cypress)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-068.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-068.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This emerald example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Emerald","Gold","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-cypress-gold","name":"Silk Carpet (Cypress), Gold","shortName":"Silk Carpet (Cypress)","category":"carpets","craft":"Silk","price":null,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-078.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-078.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Gold","Emerald","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-almond-ivory","name":"Wool Carpet (Almond), Ivory","shortName":"Wool Carpet (Almond)","category":"carpets","craft":"Wool","price":36000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-059.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-059.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Ivory","Rose","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-almond-rose","name":"Wool Carpet (Almond), Rose","shortName":"Wool Carpet (Almond)","category":"carpets","craft":"Wool","price":36000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-069.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-069.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This rose example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Rose","Ivory","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-boteh-cobalt","name":"Silk Carpet (Boteh), Cobalt","shortName":"Silk Carpet (Boteh)","category":"carpets","craft":"Silk","price":88000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-079.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-079.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This cobalt example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Cobalt","Crimson","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-silk-boteh-crimson","name":"Silk Carpet (Boteh), Crimson","shortName":"Silk Carpet (Boteh)","category":"carpets","craft":"Silk","price":88000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-060.webp","alt":"Millefleur carpet knot detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-060.webp","alt":"Millefleur carpet knot detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, silk","badge":"Silk","description":"Hand-knotted in silk, knot by knot. The surface changes as you walk around it, and the colour deepens in low light. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Silk"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Crimson","Cobalt","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-loom-natural","name":"Wool Carpet (Loom Study), Natural","shortName":"Wool Carpet (Loom Study)","category":"carpets","craft":"Wool","price":45000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-070.webp","alt":"Durbar carpet medallion detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-070.webp","alt":"Durbar carpet medallion detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Natural","Walnut"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"rug-wool-loom-walnut","name":"Wool Carpet (Loom Study), Walnut","shortName":"Wool Carpet (Loom Study)","category":"carpets","craft":"Wool","price":45000,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-080.webp","alt":"Woolen carpet pile detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-080.webp","alt":"Woolen carpet pile detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp","alt":"A hand-knotted carpet with a dark field and a dense millefleur floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-051.webp","alt":"Millefleur carpet knot detail."}],"meta":"Kashmir, wool","badge":"Wool","description":"Hand-knotted in wool, with a softer surface and a quieter colour than silk. The pile takes light differently through the day. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-knotted"],["Material","Wool"],["Dimensions","Please enquire for exact size"],["Care","Professional carpet clean only."]],"variants":["Walnut","Natural"],"lead":"Made to order. Lead time confirmed at enquiry."},{"id":"obj-keepsake-garden-crimson","name":"Papier-MÃÂ¢chÃÂ© Keepsake Box (Garden), Crimson","shortName":"Papier-MÃÂ¢chÃÂ© Keepsake Box (Garden)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":3800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-081.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-081.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Crimson","Gold","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-keepsake-garden-gold","name":"Papier-MÃÂ¢chÃÂ© Keepsake Box (Garden), Gold","shortName":"Papier-MÃÂ¢chÃÂ© Keepsake Box (Garden)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":3800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-091.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-091.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Gold","Crimson","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-dome-lattice-gold","name":"Papier-MÃÂ¢chÃÂ© Dome Box (Lattice), Gold","shortName":"Papier-MÃÂ¢chÃÂ© Dome Box (Lattice)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":4200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-042.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-042.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Gold","Ivory","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-dome-lattice-ivory","name":"Papier-MÃÂ¢chÃÂ© Dome Box (Lattice), Ivory","shortName":"Papier-MÃÂ¢chÃÂ© Dome Box (Lattice)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":4200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-082.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-082.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Ivory","Gold","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-walnut-panel-natural","name":"Walnut Wood Carving (Chinar Panel), Natural","shortName":"Walnut Wood Carving (Chinar Panel)","category":"objects","craft":"Walnut","price":5600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-092.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-092.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Natural","Walnut"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-walnut-panel-walnut","name":"Walnut Wood Carving (Chinar Panel), Walnut","shortName":"Walnut Wood Carving (Chinar Panel)","category":"objects","craft":"Walnut","price":5600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/motif.webp","alt":"A study of a turquoise paisley motif from a Kashmir shawl."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/motif.webp","alt":"A study of a turquoise paisley motif from a Kashmir shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Walnut","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-jewel-gulab-rose","name":"Papier-MÃÂ¢chÃÂ© Jewel Box (Gulab), Rose","shortName":"Papier-MÃÂ¢chÃÂ© Jewel Box (Gulab)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":3200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-043.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-043.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This rose example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Rose","Ivory","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-jewel-gulab-ivory","name":"Papier-MÃÂ¢chÃÂ© Jewel Box (Gulab), Ivory","shortName":"Papier-MÃÂ¢chÃÂ© Jewel Box (Gulab)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":3200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-083.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-083.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This ivory example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Ivory","Rose","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-tray-lattice-lapis","name":"Papier-MÃÂ¢chÃÂ© Desk Tray (Lattice), Lapis","shortName":"Papier-MÃÂ¢chÃÂ© Desk Tray (Lattice)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-093.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-093.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This lapis example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Lapis","Gold","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-tray-lattice-gold","name":"Papier-MÃÂ¢chÃÂ© Desk Tray (Lattice), Gold","shortName":"Papier-MÃÂ¢chÃÂ© Desk Tray (Lattice)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-044.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-044.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Gold","Lapis","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-bookmark-cypress-natural","name":"Walnut Bookmark (Cypress), Natural","shortName":"Walnut Bookmark (Cypress)","category":"objects","craft":"Walnut","price":1200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-084.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-084.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Natural","Walnut"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-bookmark-cypress-walnut","name":"Walnut Bookmark (Cypress), Walnut","shortName":"Walnut Bookmark (Cypress)","category":"objects","craft":"Walnut","price":1200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-094.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-094.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Walnut","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-pen-chinar-crimson","name":"Papier-MÃÂ¢chÃÂ© Pen Box (Chinar), Crimson","shortName":"Papier-MÃÂ¢chÃÂ© Pen Box (Chinar)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-045.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-045.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This crimson example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Crimson","Black","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-pen-chinar-black","name":"Papier-MÃÂ¢chÃÂ© Pen Box (Chinar), Black","shortName":"Papier-MÃÂ¢chÃÂ© Pen Box (Chinar)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-085.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-085.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Black","Crimson","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-frame-boteh-natural","name":"Walnut Photo Frame (Boteh), Natural","shortName":"Walnut Photo Frame (Boteh)","category":"objects","craft":"Walnut","price":3400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-095.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-095.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Natural","Walnut"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-frame-boteh-walnut","name":"Walnut Photo Frame (Boteh), Walnut","shortName":"Walnut Photo Frame (Boteh)","category":"objects","craft":"Walnut","price":3400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-046.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-046.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Walnut","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-trinket-night-black","name":"Papier-MÃÂ¢chÃÂ© Trinket Box (Night Garden), Black","shortName":"Papier-MÃÂ¢chÃÂ© Trinket Box (Night Garden)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-086.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-086.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This black example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Black","Gold","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-trinket-night-gold","name":"Papier-MÃÂ¢chÃÂ© Trinket Box (Night Garden), Gold","shortName":"Papier-MÃÂ¢chÃÂ© Trinket Box (Night Garden)","category":"objects","craft":"Papier-mÃÂ¢chÃÂ©","price":2200,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-096.webp","alt":"Walnut wood carving detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-096.webp","alt":"Walnut wood carving detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, papier-mÃÂ¢chÃÂ©","badge":"Papier-mÃÂ¢chÃÂ©","description":"Hand-painted papier-mÃÂ¢chÃÂ©, built up in layers and finished with a fine outline. No two lids sit exactly alike. This gold example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Papier-mÃÂ¢chÃÂ©, hand-painted"],["Material","Papier-mÃÂ¢chÃÂ©"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Keep away from water."]],"variants":["Gold","Black","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-board-paisley-natural","name":"Walnut Serving Board (Paisley), Natural","shortName":"Walnut Serving Board (Paisley)","category":"objects","craft":"Walnut","price":4800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-047.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-047.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This natural example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Natural","Walnut"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"obj-board-paisley-walnut","name":"Walnut Serving Board (Paisley), Walnut","shortName":"Walnut Serving Board (Paisley)","category":"objects","craft":"Walnut","price":4800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-087.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-087.webp","alt":"Hand-painted papier-mÃÂ¢chÃÂ© detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp","alt":"Three hand-painted papier-mÃÂ¢chÃÂ© boxes with floral and bird motifs."},{"src":"/theexstudio001-yra.github.io/assets/opt/details/detail-041.webp","alt":"Paisley motif detail, painted on papier-mÃÂ¢chÃÂ©."}],"meta":"Kashmir, walnut","badge":"Walnut","description":"Carved from walnut and left unpainted so the grain does the second half of the work. The pattern is cut by hand, not pressed. This walnut example is chosen at the counter in Spencer Plaza.","details":[["Origin","Kashmir Valley"],["Technique","Hand-carved walnut"],["Material","Walnut"],["Dimensions","Approx. 15 ÃÂ 10 ÃÂ 6 cm"],["Care","Dust with a dry cloth. Wax occasionally."]],"variants":["Walnut","Natural"],"lead":"Ships from Chennai in 2Ã¢ÂÂ4 working days."},{"id":"pash-embroidered-black-gold","name":"Pure Pashmina Embroidered Shawl, Black & Gold","shortName":"Embroidered Pashmina Shawl","category":"pashmina","craft":"Embroidery","price":2350,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pash-embroidered-black-1.jpeg","alt":"A black pure pashmina shawl with dense gold and silver floral embroidery, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pash-embroidered-black-1.jpeg","alt":"A black pure pashmina shawl with dense gold and silver floral embroidery, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pash-embroidered-black-2.jpeg","alt":"Side view of the black pashmina shawl with gold and silver embroidery on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pash-embroidered-black-3.jpeg","alt":"Close-up of the gold and silver floral embroidery on the black pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/pash-embroidered-black-4.jpeg","alt":"The embroidered black pashmina shawl displayed at the Kashmir Emporium counter."}],"meta":"Kashmir, hand embroidered","badge":"Embroidered","description":"Pure pashmina, hand embroidered all over in gold and silver thread. A dense floral jaal covers the black ground and catches the light as the cloth moves.","details":[["Origin","Kashmir Valley"],["Material","Pure pashmina embroidery"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pashmina-jali-red","name":"Pashmina Jali Work Shawl","shortName":"Pashmina Jali Work","category":"pashmina","craft":"Embroidery","price":34500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-red-1.jpeg","alt":"A red pashmina shawl with white jali work embroidery and a black geometric border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-red-1.jpeg","alt":"A red pashmina shawl with white jali work embroidery and a black geometric border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-red-2.jpeg","alt":"Side view of the red jali work pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-red-3.jpeg","alt":"Close-up of the white floral jali work embroidery on the red pashmina."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-red-4.jpeg","alt":"Close-up of the black geometric border with white jali work on the red pashmina."}],"meta":"Kashmir, jali work embroidery","badge":"Jali Work","description":"A shawl in 100% pashmina worked in jali embroidery Ã¢ÂÂ a red ground covered in fine white flowering vines, edged with a black geometric border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","100% pashmina jali work"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Red"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pashmina-jali-green","name":"Pashmina Jali Work Shawl, Green","shortName":"Pashmina Jali Green","category":"pashmina","craft":"Embroidery","price":3660,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-green-1.jpeg","alt":"A pistachio green pashmina shawl with fine jali work embroidery, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-green-1.jpeg","alt":"A pistachio green pashmina shawl with fine jali work embroidery, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-green-2.jpeg","alt":"Side view of the green jali work pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-green-3.jpeg","alt":"Close-up of the jali work embroidery in pink and orange threads on the green pashmina."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jali-green-4.jpeg","alt":"Close-up of the embroidered border on the green pashmina jali work shawl."}],"meta":"Kashmir, jali work embroidery","badge":"Jali Work","description":"A shawl in pashmina jali work Ã¢ÂÂ a pistachio green ground scattered with fine flowering vines in pink, orange and grey thread, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina jali work"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Green"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ikkat-fine-kashmir","name":"Ikkat Fine Kashmir Shawl","shortName":"Ikkat Fine Kashmir","category":"pashmina","craft":"Handloom","price":3660,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-fine-kashmir-1.jpeg","alt":"An ikkat fine Kashmir shawl with multicoloured blurred stripes, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-fine-kashmir-1.jpeg","alt":"An ikkat fine Kashmir shawl with multicoloured blurred stripes, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-fine-kashmir-2.jpeg","alt":"Side view of the ikkat shawl hanging long on a mannequin, showing the striped weave."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-fine-kashmir-3.jpeg","alt":"Close-up of the ikkat weave edge where the stripes meet the cream ground."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-fine-kashmir-4.jpeg","alt":"Close-up of the blurred ikkat stripes in red, green, black and pink."}],"meta":"Kashmir, ikkat handloom weave","badge":"Ikkat","description":"A fine Kashmir shawl woven in ikkat Ã¢ÂÂ soft blurred stripes of red, green, blue, black and pink across an ivory ground, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Multicolour"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ikkat-blue-stripe","name":"Ikkat Fine Kashmir Shawl, Blue Stripe","shortName":"Ikkat Blue Stripe","category":"pashmina","craft":"Handloom","price":3660,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-blue-stripe-1.jpeg","alt":"An ikkat fine Kashmir shawl with blue, orange and green stripes, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-blue-stripe-1.jpeg","alt":"An ikkat fine Kashmir shawl with blue, orange and green stripes, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-blue-stripe-2.jpeg","alt":"Side view of the blue striped ikkat shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-blue-stripe-3.jpeg","alt":"Close-up of the ikkat weave edge where the stripes meet the cream ground."},{"src":"/theexstudio001-yra.github.io/assets/opt/ikkat-blue-stripe-4.jpeg","alt":"Close-up of the blue, orange, green and cream stripes of the ikkat weave."}],"meta":"Kashmir, ikkat handloom weave","badge":"Ikkat","description":"A fine Kashmir shawl woven in ikkat Ã¢ÂÂ crisp stripes of blue, orange, green and cream running the length of an ivory ground, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Blue Stripe"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-check-kashmir","name":"Check Kashmir Shawl","shortName":"Check Kashmir","category":"pashmina","craft":"Handloom","price":3660,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-1.jpeg","alt":"A red and ivory check Kashmir shawl draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-1.jpeg","alt":"A red and ivory check Kashmir shawl draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-2.jpeg","alt":"Side view of the red check Kashmir shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-3.jpeg","alt":"Close-up of the fine diamond weave inside the red and ivory checks."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-4.jpeg","alt":"Close-up of the red and ivory check pattern of the Kashmir shawl."}],"meta":"Kashmir, handloom weave","badge":"Check","description":"A Kashmir shawl woven in a bold red and ivory check Ã¢ÂÂ each square carrying a fine diamond weave, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Red Check"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-check-kashmir-blue","name":"Check Kashmir Shawl, Blue","shortName":"Check Kashmir Blue","category":"pashmina","craft":"Handloom","price":3660,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-blue-1.jpeg","alt":"A blue, black and silver check Kashmir shawl draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-blue-1.jpeg","alt":"A blue, black and silver check Kashmir shawl draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-blue-2.jpeg","alt":"Side view of the blue check Kashmir shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-blue-3.jpeg","alt":"Close-up of the twill weave in the blue and silver checks."},{"src":"/theexstudio001-yra.github.io/assets/opt/check-kashmir-blue-4.jpeg","alt":"Close-up of the blue, black and silver check pattern of the Kashmir shawl."}],"meta":"Kashmir, handloom weave","badge":"Check","description":"A Kashmir shawl woven in a deep blue, black and silver check Ã¢ÂÂ bold windowpane bands over a twill ground, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Blue Check"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-zari-kashmir","name":"Zari Kashmir Shawl","shortName":"Zari Kashmir","category":"pashmina","craft":"Handloom","price":4850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/zari-kashmir-1.jpeg","alt":"An ivory Kashmir shawl with a gold zari border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/zari-kashmir-1.jpeg","alt":"An ivory Kashmir shawl with a gold zari border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/zari-kashmir-2.jpeg","alt":"Side view of the ivory zari border shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/zari-kashmir-3.jpeg","alt":"Close-up of the fine ivory weave meeting the glittering gold zari border."}],"meta":"Kashmir, zari handloom weave","badge":"Zari","description":"An ivory Kashmir shawl finished with a glittering gold zari border Ã¢ÂÂ a fine self-patterned weave across the ground, hand-cut fringe at the ends.","details":[["Origin","Kashmir Valley"],["Material","Pashmina zari"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Gold"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-stole-peach","name":"Jamawar Stole, Peach Stripe","shortName":"Jamawar Peach Stripe","category":"pashmina","craft":"Jamawar","price":3600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-1.jpeg","alt":"A beige and peach striped jamawar stole with a yellow panel, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-1.jpeg","alt":"A beige and peach striped jamawar stole with a yellow panel, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-2.jpeg","alt":"Side view of the peach striped jamawar stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-3.jpeg","alt":"Close-up of the peach, yellow and grey stripes in the jamawar weave."}],"meta":"Kashmir, jamawar handloom weave","badge":"Jamawar","description":"A jamawar stole in soft beige woven with peach and grey stripes and a bright yellow panel, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina jamawar"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Peach Stripe"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"scarf-mens-neck","name":"Men's Neck Scarf","shortName":"Men's Neck Scarf","category":"neckscarf","craft":"Wool","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-1.jpeg","alt":"An ivory men's neck scarf with a gold chevron weave and long fringe, looped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-1.jpeg","alt":"An ivory men's neck scarf with a gold chevron weave and long fringe, looped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-2.jpeg","alt":"A grey men's neck scarf with a black geometric leaf pattern and long fringe."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-3.jpeg","alt":"A blue to cream ombre men's neck scarf with chevron weave and fringe."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-4.jpeg","alt":"A blue ombre men's neck scarf with a cream panel and short fringe."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-5.jpeg","alt":"A grey men's neck scarf with an ivory ikat arrow pattern and fringe."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-6.jpeg","alt":"A cream and brown check men's neck scarf with a diamond border weave."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-neck-scarf-7.jpeg","alt":"An ivory men's neck scarf with a black geometric diamond border."}],"meta":"Kashmir, pure wool","badge":"Men's Scarf","description":"A men's neck scarf in soft wool, woven in Kashmir Ã¢ÂÂ seven looks on the counter, from ivory and gold chevron to blue ombre and brown check, each finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure wool"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Gold","Grey Black","Blue Ombre","Blue Cream","Grey Ikat","Brown Check","Ivory Black"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-mens-shawl","name":"Men's Shawl, Different Colours","shortName":"Men's Shawl","category":"pashmina","craft":"Embroidery","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/mens-shawl-1.jpeg","alt":"An ivory men's shawl with a gold and brown embroidered border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/mens-shawl-1.jpeg","alt":"An ivory men's shawl with a gold and brown embroidered border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-shawl-2.jpeg","alt":"An ivory men's shawl with a dark brown embroidered border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/mens-shawl-3.jpeg","alt":"A beige men's shawl with a red and copper embroidered border, draped on a mannequin."}],"meta":"Kashmir, hand embroidery","badge":"Men's Shawl","description":"A men's shawl in fine pashmina, edged with a hand-embroidered border Ã¢ÂÂ ivory with gold, ivory with dark brown, and beige with red on the counter.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Gold","Ivory Brown","Beige Red"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-fine-kashmiri-wool","name":"Fine Kashmiri Wool Shawl","shortName":"Fine Kashmiri Wool","category":"pashmina","craft":"Handloom","price":3250,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-1.jpeg","alt":"A fine Kashmiri wool shawl with a pastel hexagon lattice pattern, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-1.jpeg","alt":"A fine Kashmiri wool shawl with a pastel hexagon lattice pattern, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-2.jpeg","alt":"Side view of the fine Kashmiri wool shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-3.jpeg","alt":"Close-up of the woven hexagon motifs in red, yellow and teal on the wool shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-4.jpeg","alt":"Close-up of the pastel hexagon lattice weave across the fine wool shawl."}],"meta":"Kashmir, handloom weave","badge":"Fine Wool","description":"A fine Kashmiri wool shawl woven with an all-over hexagon lattice Ã¢ÂÂ each cell filled with small floral motifs in pastel pink, blue, yellow and teal, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Fine wool"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Multicolour"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-stole-red","name":"Jamawar Stole, Red Paisley","shortName":"Jamawar Stole","category":"pashmina","craft":"Jamawar","price":1800,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-red-1.jpeg","alt":"A red Jamawar stole with dense paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-red-1.jpeg","alt":"A red Jamawar stole with dense paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-red-2.jpeg","alt":"Side view of the red Jamawar stole with paisley borders on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stole-red-3.jpeg","alt":"Close-up of the red Jamawar weave showing fine paisley and floral detail."}],"meta":"Kashmir, Jamawar weave","badge":"Jamawar","description":"A Jamawar stole woven with an all-over paisley field. The red ground carries fine buti and a layered border, built into the cloth on the loom.","details":[["Origin","Kashmir Valley"],["Style","Jamawar stole"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Red Paisley"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-semi-ivory-paisley","name":"Semi Pashmina Shawl, Ivory Paisley","shortName":"Semi Pashmina Shawl","category":"pashmina","craft":"Handloom","price":3850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/semi-pashmina-ivory-3.jpeg","alt":"An ivory semi pashmina shawl with all-over multicolour paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/semi-pashmina-ivory-3.jpeg","alt":"An ivory semi pashmina shawl with all-over multicolour paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/semi-pashmina-ivory-4.jpeg","alt":"Reverse view of the ivory semi pashmina shawl draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/semi-pashmina-ivory-2.jpeg","alt":"Close-up of paisley and floral motifs on the ivory semi pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/semi-pashmina-ivory-1.jpeg","alt":"Close-up of the ivory semi pashmina shawl showing fine paisley weave in teal, ochre and pink."}],"meta":"Kashmir, handloom weave","badge":"Semi Pashmina","description":"A semi pashmina shawl woven with an all-over paisley field in soft ivory. Fine teal, ochre and pink threads carry the buti across the cloth, light enough for Chennai days.","details":[["Origin","Kashmir Valley"],["Material","Semi pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-ivory-paisley","name":"Kani Pashmina Shawl, Ivory Paisley","shortName":"Kani Pashmina Shawl","category":"pashmina","craft":"Kani","price":6850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kani-ivory-paisley-1.jpeg","alt":"An ivory Kani pashmina shawl with all-over multicolour paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kani-ivory-paisley-1.jpeg","alt":"An ivory Kani pashmina shawl with all-over multicolour paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-ivory-paisley-2.jpeg","alt":"Close-up of paisley and floral motifs on the ivory Kani pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-ivory-paisley-3.jpeg","alt":"Folded stack of the ivory Kani pashmina shawl showing fine weave detail."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-ivory-paisley-4.jpeg","alt":"Draped folds of the ivory Kani pashmina shawl showing the multicolour Kani weave."}],"meta":"Kashmir, Kani weave","badge":"Kani","description":"A Kani pashmina shawl woven with an all-over paisley field on a soft ivory ground. Teal, ochre, rose and violet threads carry the buti across the cloth, each colour laid in with a small wooden kani on the loom.","details":[["Origin","Kashmir Valley"],["Material","Kani pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kani-navy-floral","name":"Kani Pashmina Shawl, Navy Floral","shortName":"Kani Pashmina Shawl","category":"pashmina","craft":"Kani","price":5850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kani-navy-floral-1.jpeg","alt":"A navy Kani pashmina shawl with all-over multicolour floral weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kani-navy-floral-1.jpeg","alt":"A navy Kani pashmina shawl with all-over multicolour floral weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-navy-floral-2.jpeg","alt":"Side view of the navy Kani pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-navy-floral-3.jpeg","alt":"Close-up of the multicolour floral Kani weave on the navy pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/kani-navy-floral-4.jpeg","alt":"Close-up of the red and blue woven border on the navy Kani pashmina shawl."}],"meta":"Kashmir, Kani weave","badge":"Kani","description":"A Kani pashmina shawl woven with an all-over floral field on a deep navy ground. Rose, ochre, teal and green threads build the bloom by bloom across the cloth, each colour laid in with a small wooden kani on the loom.","details":[["Origin","Kashmir Valley"],["Material","Kani pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Navy Floral"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kalamkari-ivory","name":"Kalamkari Pashmina Shawl, Ivory Floral","shortName":"Kalamkari Pashmina Shawl","category":"pashmina","craft":"Kalamkari","price":5350,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kalamkari-ivory-1.jpeg","alt":"An ivory Kalamkari pashmina shawl with hand-painted multicolour floral design, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kalamkari-ivory-1.jpeg","alt":"An ivory Kalamkari pashmina shawl with hand-painted multicolour floral design, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kalamkari-ivory-2.jpeg","alt":"Side view of the ivory Kalamkari pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kalamkari-ivory-3.jpeg","alt":"Close-up of the painted floral border on the ivory Kalamkari pashmina shawl."}],"meta":"Kashmir, Kalamkari paint","badge":"Kalamkari","description":"A special pashmina shawl finished in Kalamkari style, with a hand-painted floral field flowing across the ivory ground. Pink, teal and ochre blooms are outlined fine and closed with a deep purple border.","details":[["Origin","Kashmir Valley"],["Material","Kalamkari pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Floral"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kashmiri-wool-orange","name":"Pure Kashmiri Wool Shawl, Orange","shortName":"Kashmiri Wool Shawl","category":"pashmina","craft":"Handloom","price":5350,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-1.jpeg","alt":"A plain bright orange Pure Kashmiri wool shawl, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-1.jpeg","alt":"A plain bright orange Pure Kashmiri wool shawl, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-4.jpeg","alt":"The orange Kashmiri wool shawl knotted at the neck of a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-3.jpeg","alt":"Close-up of the fine plain weave on the orange Kashmiri wool shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-2.jpeg","alt":"Side view of the orange Kashmiri wool shawl hanging long on a mannequin."}],"meta":"Kashmir, pure wool","badge":"Pure Wool","description":"A plain shawl woven from pure Kashmiri wool in a deep bright orange. Soft, warm and light, with a fine even weave and a hand-finished fringe, made for Chennai evenings and hill mornings alike.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri wool"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Orange"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"scarf-neck-different-colours","name":"Neck Scarf, Different Colours","shortName":"Neck Scarf","category":"neckscarf","craft":"Wool","price":2400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/neck-scarf-pink-1.jpeg","alt":"A bright pink wool neck scarf knotted at the neck of a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/neck-scarf-pink-1.jpeg","alt":"A bright pink wool neck scarf knotted at the neck of a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/neck-scarf-gray-1.jpeg","alt":"A light gray wool neck scarf looped at the neck of a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-wool-orange-4.jpeg","alt":"A bright orange wool neck scarf knotted at the neck of a mannequin."}],"meta":"Kashmir, pure wool","badge":"Neck Scarf","description":"A soft wool neck scarf in different colours, light enough to knot at the neck and warm enough for an air-conditioned office. Pink, gray and orange on the counter, with more colours coming.","details":[["Origin","Kashmir Valley"],["Material","Pure wool"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Pink","Gray","Orange"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-silk-copper","name":"Silk Jamawar Shawl, Copper","shortName":"Silk Jamawar Shawl","category":"pashmina","craft":"Jamawar","price":2400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-silk-copper-1.jpeg","alt":"A copper silk Jamawar shawl with all-over paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-silk-copper-1.jpeg","alt":"A copper silk Jamawar shawl with all-over paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-silk-copper-2.jpeg","alt":"Side view of the copper silk Jamawar shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-silk-copper-3.jpeg","alt":"Close-up of the copper, teal and rose Jamawar weave."}],"meta":"Kashmir, silk Jamawar","badge":"Silk Jamawar","description":"A silk Jamawar shawl woven with an all-over paisley field in copper, teal and rose. The silk gives the cloth its sheen, catching the light across the buti and the layered border.","details":[["Origin","Kashmir Valley"],["Material","Silk jamawar"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Copper"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kashmiri-designed","name":"Pure Kashmiri Designed Shawl","shortName":"Pure Kashmiri Shawl","category":"pashmina","craft":"Handloom","price":2400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-designed-1.jpeg","alt":"A pure Kashmiri shawl with a fine stripe design, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-designed-1.jpeg","alt":"A pure Kashmiri shawl with a fine stripe design, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-designed-2.jpeg","alt":"Side view of the pure Kashmiri designed shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-designed-3.jpeg","alt":"The striped end of the Kashmiri shawl worn knotted at the neck."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-designed-4.jpeg","alt":"Close-up of the fine stripe weave on the pure Kashmiri shawl."}],"meta":"Kashmir, handloom weave","badge":"Designed","description":"A pure Kashmiri shawl with a design woven into the cloth Ã¢ÂÂ an ivory ground carrying fine gray stripes that gather into a dark border at the end, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri designed"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Stripe"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kashmiri-gents-stole","name":"Pure Kashmiri Gents Stole","shortName":"Gents Stole","category":"pashmina","craft":"Handloom","price":2500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-gents-stole-1.jpeg","alt":"A pure Kashmiri gents stole in ivory and bronze with a brown border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-gents-stole-1.jpeg","alt":"A pure Kashmiri gents stole in ivory and bronze with a brown border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-gents-stole-2.jpeg","alt":"Side view of the pure Kashmiri gents stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-gents-stole-3.jpeg","alt":"Close-up of the ivory and bronze weave with the brown border on the gents stole."}],"meta":"Kashmir, handloom weave","badge":"Gents Stole","description":"A pure Kashmiri gents stole woven on the handloom Ã¢ÂÂ an ivory ground carrying fine bronze stripes that gather into a warm brown border at the ends, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri gents stole"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Bronze"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-self-designed-kashmiri","name":"Self Designed Kashmiri Shawl","shortName":"Self Designed Shawl","category":"pashmina","craft":"Handloom","price":2400,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/self-designed-kashmiri-1.jpeg","alt":"A self designed Kashmiri shawl in rose pink with ivory blocks, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/self-designed-kashmiri-1.jpeg","alt":"A self designed Kashmiri shawl in rose pink with ivory blocks, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/self-designed-kashmiri-2.jpeg","alt":"Side view of the rose pink Kashmiri shawl hanging on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/self-designed-kashmiri-3.jpeg","alt":"Close-up of the fine rose and ivory weave on the self designed shawl."}],"meta":"Kashmir, handloom weave","badge":"Self Designed","description":"A self designed Kashmiri shawl woven on the handloom Ã¢ÂÂ a rose pink ground crossed with ivory blocks, in a fine textured weave that catches the light, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Self designed Kashmiri"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Rose Pink"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-kashmiri-design","name":"Pure Kashmiri Design Shawl","shortName":"Pure Kashmiri Design","category":"pashmina","craft":"Handloom","price":1850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-design-1.jpeg","alt":"A pure Kashmiri design shawl in taupe and ivory blocks, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-design-1.jpeg","alt":"A pure Kashmiri design shawl in taupe and ivory blocks, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-design-2.jpeg","alt":"Side view of the taupe and ivory Kashmiri shawl hanging on a wheeled mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-design-3.jpeg","alt":"Close-up of the herringbone weave where the taupe and ivory blocks meet."}],"meta":"Kashmir, handloom weave","badge":"Pure Design","description":"A pure Kashmiri design shawl woven on the handloom Ã¢ÂÂ large taupe and ivory blocks with fine stripe borders, in a herringbone weave that gives the cloth its quiet texture, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri design"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Taupe Ivory"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-stoel","name":"Jamawar Stole","shortName":"Jamawar Stole (Champagne)","category":"pashmina","craft":"Jamawar","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stoel-1.jpeg","alt":"A champagne Jamawar stole with a chevron weave and bronze border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stoel-1.jpeg","alt":"A champagne Jamawar stole with a chevron weave and bronze border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stoel-2.jpeg","alt":"Side view of the champagne Jamawar stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-stoel-3.jpeg","alt":"Close-up of the chevron weave where the champagne and bronze panels meet."}],"meta":"Kashmir, jamawar weave","badge":"Jamawar","description":"A Jamawar stole woven on the handloom Ã¢ÂÂ a champagne ground carrying an all-over chevron weave, edged with a warm bronze border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Jamawar stole"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Champagne"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-kashmiri-teal","name":"Pure Kashmiri Shawl, Teal Border","shortName":"Pure Kashmiri Teal","category":"pashmina","craft":"Handloom","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-1.jpeg","alt":"A pure Kashmiri ivory shawl with a teal paisley border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-1.jpeg","alt":"A pure Kashmiri ivory shawl with a teal paisley border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-2.jpeg","alt":"Side view of the ivory Kashmiri shawl hanging long on a wheeled mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-3.jpeg","alt":"Close-up of the teal and copper paisley border woven into the ivory shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-4.jpeg","alt":"Close-up of the paisley border motifs in teal, copper and charcoal on ivory."}],"meta":"Kashmir, handloom weave","badge":"Teal Border","description":"A pure Kashmiri shawl woven on the handloom Ã¢ÂÂ a soft ivory ground carrying a wide paisley border in teal, copper and charcoal, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Teal"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-kashmiri-paisley","name":"Embroidery Shawl","shortName":"Embroidery Shawl","category":"pashmina","craft":"Handloom","price":24500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-paisley-1.jpeg","alt":"A pure Kashmiri design ivory shawl with a teal paisley border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-paisley-1.jpeg","alt":"A pure Kashmiri design ivory shawl with a teal paisley border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-paisley-2.jpeg","alt":"Side view of the ivory Kashmiri shawl with the paisley border, on a wheeled mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-kashmiri-paisley-3.jpeg","alt":"Close-up of the teal and copper paisley border woven into the ivory shawl."}],"meta":"Kashmir, handloom weave","badge":"Paisley Border","description":"A pure Kashmiri design shawl woven on the handloom Ã¢ÂÂ a soft ivory ground carrying a wide paisley border in teal and copper, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Embroidery Kashmir design"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Teal"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kashmiri-check","name":"Pure Kashmiri Design Shawl, Beige Check","shortName":"Kashmiri Check Shawl","category":"pashmina","craft":"Handloom","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-check-1.jpeg","alt":"A pure Kashmiri design shawl in a beige and ivory check pattern, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-check-1.jpeg","alt":"A pure Kashmiri design shawl in a beige and ivory check pattern, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-check-2.jpeg","alt":"Side view of the beige check Kashmiri shawl hanging long on a wheeled mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-check-3.jpeg","alt":"Close-up of the herringbone weave in beige and ivory on the check shawl."}],"meta":"Kashmir, handloom weave","badge":"Beige Check","description":"A pure Kashmiri design shawl woven on the handloom Ã¢ÂÂ a beige and ivory ground worked into a soft check with a fine herringbone weave, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri design"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Beige Check"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ari-work-stole","name":"Ari Work Woollen Stole","shortName":"Ari Work Stole","category":"pashmina","craft":"Embroidery","price":3250,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-stole-1.jpeg","alt":"A crimson woollen stole with colourful Ari work floral embroidery, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-stole-1.jpeg","alt":"A crimson woollen stole with colourful Ari work floral embroidery, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-stole-2.jpeg","alt":"Side view of the crimson Ari work woollen stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-stole-3.jpeg","alt":"Close-up of the Ari work embroidery with blue and pink flowers on crimson wool."}],"meta":"Kashmir, ari embroidery","badge":"Ari Work","description":"A woollen stole worked entirely in Ari hook embroidery Ã¢ÂÂ a crimson ground covered with winding gold vines and flowers in blue, pink and lilac, edged with a fine embroidered border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Ari work woollen stole"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Crimson Floral"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ari-work-silver","name":"Ari Work Woollen Stole, Silver","shortName":"Ari Work Silver","category":"pashmina","craft":"Embroidery","price":4850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-silver-1.jpeg","alt":"A silver woollen stole with yellow and orange Ari work floral embroidery, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-silver-1.jpeg","alt":"A silver woollen stole with yellow and orange Ari work floral embroidery, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-silver-2.jpeg","alt":"Side view of the silver Ari work woollen stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ari-work-silver-3.jpeg","alt":"Close-up of the Ari work embroidery with golden flowers on silver wool."}],"meta":"Kashmir, ari embroidery","badge":"Ari Work","description":"A woollen stole worked in Ari hook embroidery Ã¢ÂÂ a silver ground scattered with golden chrysanthemums and orange vines along an embroidered border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Ari work woollen stole"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Silver Gold"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-pure-pashmina","name":"Jamawar Stole, 100% Pure Pashmina","shortName":"Jamawar Pure Pashmina","category":"pashmina","craft":"Jamawar","price":4350,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-pure-pashmina-1.jpeg","alt":"A 100% pure pashmina Jamawar stole in ivory with a colourful floral border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-pure-pashmina-1.jpeg","alt":"A 100% pure pashmina Jamawar stole in ivory with a colourful floral border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-pure-pashmina-2.jpeg","alt":"Side view of the ivory pure pashmina Jamawar stole hanging long on a wheeled mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-pure-pashmina-3.jpeg","alt":"Close-up of the colourful floral and butterfly border on the ivory pashmina stole."}],"meta":"Kashmir, jamawar weave","badge":"Jamawar","description":"A Jamawar stole in 100% pure pashmina, hand made in Kashmir Ã¢ÂÂ an ivory ground carrying a flowering border of pink roses, blue blooms and butterflies in fine thread, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","100% pure pashmina hand made"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Floral"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-pashmina-floral","name":"Pure Pashmina Shawl, Floral Border","shortName":"Pure Pashmina Floral","category":"pashmina","craft":"Handloom","price":3600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-floral-1.jpeg","alt":"A 100% pure pashmina shawl in ivory with a colourful floral border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-floral-1.jpeg","alt":"A 100% pure pashmina shawl in ivory with a colourful floral border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-floral-2.jpeg","alt":"Full-length view of the ivory pure pashmina shawl with the floral border."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-floral-3.jpeg","alt":"Full-length hanging view of the ivory pure pashmina shawl showing the floral border."}],"meta":"Kashmir, handloom weave","badge":"Pure Pashmina","description":"A shawl in 100% pure pashmina, hand made in Kashmir Ã¢ÂÂ an ivory ground carrying a flowering border of pink roses, blue blooms and butterflies in fine thread, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","100% pure pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Floral"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pashmina-jail-work","name":"Pashmina Shawl, Jail Work","shortName":"Pashmina Jail Work","category":"pashmina","craft":"Embroidery","price":3600,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jail-work-1.jpeg","alt":"A lilac pashmina shawl with a colourful jail work embroidered border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jail-work-1.jpeg","alt":"A lilac pashmina shawl with a colourful jail work embroidered border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jail-work-2.jpeg","alt":"Side view of the lilac jail work pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jail-work-3.jpeg","alt":"Close-up of the jail work border with green and orange flowers on lilac pashmina."},{"src":"/theexstudio001-yra.github.io/assets/opt/pashmina-jail-work-4.jpeg","alt":"Close-up of the fine lilac weave and the embroidered jail work edge."}],"meta":"Kashmir, jail work embroidery","badge":"Jail Work","description":"A shawl in 100% pashmina worked in jail embroidery Ã¢ÂÂ a lilac ground edged with a lattice border of green, orange and lilac flowers, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","100% pashmina jail work"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Lilac"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-pashmina-lux","name":"Pure Pashmina Shawl","shortName":"Pure Pashmina","category":"pashmina","craft":"Handloom","price":5650,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-lux-1.jpeg","alt":"A pink pure pashmina shawl with an embroidered border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-lux-1.jpeg","alt":"A pink pure pashmina shawl with an embroidered border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-lux-2.jpeg","alt":"Side view of the pink pure pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-lux-3.jpeg","alt":"Close-up of the embroidered border on the pink pure pashmina."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-lux-4.jpeg","alt":"Close-up of the fine pink pashmina weave and the embroidered edge."}],"meta":"Kashmir, handloom weave","badge":"Pure Pashmina","description":"A shawl in 100% pure pashmina, hand made in Kashmir Ã¢ÂÂ a soft pink ground edged with a fine embroidered border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","100% pure pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Pink"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-moon-light-stole","name":"Moon Light Stole","shortName":"Moon Light Stole","category":"pashmina","craft":"Embroidery","price":34500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/moon-light-stole-1.jpeg","alt":"An ivory moon light stole with fine dark floral embroidery, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/moon-light-stole-1.jpeg","alt":"An ivory moon light stole with fine dark floral embroidery, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/moon-light-stole-2.jpeg","alt":"Side view of the ivory moon light stole hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/moon-light-stole-3.jpeg","alt":"Close-up of the fine dark floral embroidery on the ivory moon light stole."}],"meta":"Kashmir, hand embroidery","badge":"Moon Light","description":"An ivory pashmina stole worked in fine dark floral embroidery across the ground and along the scalloped border, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","70 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-fine-kashmiri-wool-paisley","name":"Fine Kashmiri Wool Shawl, Paisley","shortName":"Fine Kashmiri Wool (Paisley)","category":"pashmina","craft":"Handloom","price":3850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-paisley-1.jpeg","alt":"A fine Kashmiri wool shawl with an all-over paisley print, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-paisley-1.jpeg","alt":"A fine Kashmiri wool shawl with an all-over paisley print, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-paisley-2.jpeg","alt":"Side view of the paisley print Kashmiri wool shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-paisley-3.jpeg","alt":"Close-up of the paisley motifs printed across the fine wool shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/fine-kashmiri-wool-paisley-4.jpeg","alt":"Close-up of the paisley print detail and woven edge of the fine wool shawl."}],"meta":"Kashmir, handloom weave","badge":"Fine Wool","description":"A fine Kashmiri wool shawl printed with an all-over paisley design in soft muted tones, woven in Kashmir and finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Fine wool"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Paisley"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-shawl","name":"Jamawar Shawl","shortName":"Jamawar Shawl","category":"pashmina","craft":"Jamawar","price":3850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-1.jpeg","alt":"A pink Jamawar shawl with an all-over paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-1.jpeg","alt":"A pink Jamawar shawl with an all-over paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-2.jpeg","alt":"Side view of the pink Jamawar shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-3.jpeg","alt":"Close-up of the pink, gold and teal paisley weave across the Jamawar shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-4.jpeg","alt":"Close-up of the layered paisley and floral border of the pink Jamawar shawl."}],"meta":"Kashmir, jamawar handloom weave","badge":"Jamawar","description":"A Jamawar shawl woven with an all-over paisley field in soft pink, gold and teal, edged with a pink border and finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Jamawar weave"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Pink Paisley"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-jamawar-shawl-ivory-blue","name":"Jamawar Shawl, Ivory Blue","shortName":"Jamawar Shawl (Ivory Blue)","category":"pashmina","craft":"Jamawar","price":3850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-ivory-blue-1.jpeg","alt":"An ivory Jamawar shawl with blue and peach paisley weave, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-ivory-blue-1.jpeg","alt":"An ivory Jamawar shawl with blue and peach paisley weave, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-ivory-blue-2.jpeg","alt":"Side view of the ivory blue Jamawar shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/jamawar-shawl-ivory-blue-3.jpeg","alt":"Close-up of the ivory, blue and peach paisley weave of the Jamawar shawl."}],"meta":"Kashmir, jamawar handloom weave","badge":"Jamawar","description":"A Jamawar shawl woven on an ivory ground with an all-over paisley field in soft blue, peach and grey, edged with a cream border and finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Jamawar weave"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Blue"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ladies-kashmiri-shawl","name":"Ladies Kashmiri Shawl","shortName":"Ladies Kashmiri Shawl","category":"pashmina","craft":"Handloom","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ladies-kashmiri-shawl-1.jpeg","alt":"A ladies Kashmiri shawl in ivory with a fine windowpane check, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ladies-kashmiri-shawl-1.jpeg","alt":"A ladies Kashmiri shawl in ivory with a fine windowpane check, draped on a mannequin."}],"meta":"Kashmir, handloom weave","badge":"Ladies Shawl","description":"A ladies Kashmiri shawl woven in soft ivory with a fine windowpane check in black over a micro houndstooth ground, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Fine wool"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Check"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-ladies-pure-kashmiri-shawl","name":"Ladies Pure Kashmiri Shawl","shortName":"Ladies Pure Kashmiri","category":"pashmina","craft":"Handloom","price":2850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/ladies-pure-kashmiri-shawl-1.jpeg","alt":"A ladies pure Kashmiri shawl in a soft white-to-pink ombre, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/ladies-pure-kashmiri-shawl-1.jpeg","alt":"A ladies pure Kashmiri shawl in a soft white-to-pink ombre, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/ladies-pure-kashmiri-shawl-2.jpeg","alt":"Close-up of the fine sheer weave of the white and pink ombre Kashmiri shawl."}],"meta":"Kashmir, handloom weave","badge":"Pure Kashmiri","description":"A ladies pure Kashmiri shawl in a soft ombrÃÂ© weave that fades from white to blush pink, light as air and finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure Kashmiri"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Pink OmbrÃÂ©"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-embroidery-pashmina","name":"Embroidery Pashmina","shortName":"Embroidery Pashmina","category":"pashmina","craft":"Embroidery","price":5650,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/embroidery-pashmina-1.jpeg","alt":"A royal blue pashmina shawl with gold aari embroidery along the border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/embroidery-pashmina-1.jpeg","alt":"A royal blue pashmina shawl with gold aari embroidery along the border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/embroidery-pashmina-2.jpeg","alt":"Side view of the royal blue embroidered pashmina hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/embroidery-pashmina-3.jpeg","alt":"Close-up of the gold paisley and vine embroidery on the royal blue pashmina."}],"meta":"Kashmir, hand embroidery","badge":"Embroidery","description":"A royal blue pashmina edged with fine gold aari embroidery Ã¢ÂÂ paisley and vine motifs worked along the border and hem, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Royal Blue"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-kashmiri-embroidery-pashmina","name":"Kashmiri Embroidery Pashmina","shortName":"Kashmiri Embroidery Pashmina","category":"pashmina","craft":"Embroidery","price":5650,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-embroidery-pashmina-1.jpeg","alt":"A taupe Kashmiri pashmina with a colourful fern embroidery border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-embroidery-pashmina-1.jpeg","alt":"A taupe Kashmiri pashmina with a colourful fern embroidery border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-embroidery-pashmina-2.jpeg","alt":"Side view of the taupe embroidered Kashmiri pashmina hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-embroidery-pashmina-3.jpeg","alt":"Close-up of the multicolour fern and vine embroidery along the taupe pashmina border."},{"src":"/theexstudio001-yra.github.io/assets/opt/kashmiri-embroidery-pashmina-4.jpeg","alt":"Close-up of the hand embroidery in orange, blue and gold on the taupe pashmina."}],"meta":"Kashmir, hand embroidery","badge":"Kashmiri Embroidery","description":"A taupe Kashmiri pashmina worked with a colourful fern and vine embroidery along the border Ã¢ÂÂ orange, blue and gold threads over the plain ground, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Taupe"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-soozni-work-pure-pashmina","name":"Soozni Work Pure Pashmina","shortName":"Soozni Work Pure Pashmina","category":"pashmina","craft":"Sozni","price":24500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/soozni-work-pure-pashmina-1.jpeg","alt":"A mustard pure pashmina with a fine sozni embroidered paisley border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/soozni-work-pure-pashmina-1.jpeg","alt":"A mustard pure pashmina with a fine sozni embroidered paisley border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/soozni-work-pure-pashmina-2.jpeg","alt":"Side view of the mustard sozni work pure pashmina hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/soozni-work-pure-pashmina-3.jpeg","alt":"Close-up of the fine sozni paisley embroidery along the mustard pashmina border."},{"src":"/theexstudio001-yra.github.io/assets/opt/soozni-work-pure-pashmina-4.jpeg","alt":"Close-up of the sozni embroidered border in pink, blue and gold on the mustard pashmina."}],"meta":"Kashmir, sozni hand embroidery","badge":"Sozni","description":"A pure pashmina in deep mustard worked with fine sozni embroidery Ã¢ÂÂ a paisley border in pink, blue and gold stitched along the edge, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Mustard"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-pashmina-soozni-shawl","name":"Pure Pashmina Soozni Shawl","shortName":"Pure Pashmina Soozni Shawl","category":"pashmina","craft":"Sozni","price":6850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-soozni-shawl-1.jpeg","alt":"An ivory striped pure pashmina shawl with a colourful sozni floral border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-soozni-shawl-1.jpeg","alt":"An ivory striped pure pashmina shawl with a colourful sozni floral border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-soozni-shawl-2.jpeg","alt":"Side view of the ivory striped soozni pure pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-soozni-shawl-3.jpeg","alt":"Close-up of the striped weave and multicolour sozni embroidery on the pure pashmina shawl."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-soozni-shawl-4.jpeg","alt":"Close-up of the colourful sozni floral border in pink, blue and green on the ivory shawl."}],"meta":"Kashmir, sozni hand embroidery","badge":"Sozni","description":"A pure pashmina shawl in ivory woven with fine grey stripes and worked along one edge with a colourful sozni floral border in pink, blue and green, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Stripe"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-pashmina-kani-border-shawl","name":"Pure Pashmina Kani Border Shawl","shortName":"Pure Pashmina Kani Border","category":"pashmina","craft":"Kani","price":6850,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-kani-border-shawl-1.jpeg","alt":"An ivory pure pashmina shawl with a Kani woven paisley border in grey, pink and green, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-kani-border-shawl-1.jpeg","alt":"An ivory pure pashmina shawl with a Kani woven paisley border in grey, pink and green, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-kani-border-shawl-2.jpeg","alt":"Side view of the ivory Kani border pure pashmina shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-kani-border-shawl-3.jpeg","alt":"Close-up of the Kani woven paisley pattern in grey, pink and olive on the ivory pashmina."}],"meta":"Kashmir, Kani weave","badge":"Kani","description":"A pure pashmina shawl in ivory covered with an all-over Kani woven paisley pattern in grey, pink and olive, finished with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Ivory Paisley"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."},{"id":"pash-pure-pashmina-border-shawl","name":"Pure Pashmina Border Shawl","shortName":"Pure Pashmina Border","category":"pashmina","craft":"Embroidery","price":24500,"image":{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-border-shawl-1.jpeg","alt":"A mustard pure pashmina shawl with a white paisley buti print and an embroidered floral border, draped on a mannequin."},"gallery":[{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-border-shawl-1.jpeg","alt":"A mustard pure pashmina shawl with a white paisley buti print and an embroidered floral border, draped on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-border-shawl-2.jpeg","alt":"Side view of the mustard pure pashmina border shawl hanging long on a mannequin."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-border-shawl-3.jpeg","alt":"Close-up of the embroidered floral border in pink, blue and green along the mustard pashmina edge."},{"src":"/theexstudio001-yra.github.io/assets/opt/pure-pashmina-border-shawl-4.jpeg","alt":"Close-up of the white paisley buti print on the mustard pure pashmina ground."}],"meta":"Kashmir, hand embroidery","badge":"Embroidery","description":"A mustard pure pashmina shawl covered with a white paisley buti print and finished along the edge with a hand-embroidered floral border in pink, blue and green, with a hand-cut fringe.","details":[["Origin","Kashmir Valley"],["Material","Pure pashmina"],["Width","150 cm"],["Length","210 cm"],["Care","Dry clean only. Store folded with cedar or neem."]],"variants":["Mustard Border"],"lead":"Ships from Chennai in 3Ã¢ÂÂ5 working days."}]`);window.KE_IMAGES={shawl:{src:"assets/opt/shawl.webp",alt:"A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."},shawlHero:{src:"assets/opt/shawl-hero.webp",alt:"A Kashmir shawl with an intricate multicolour paisley border, photographed flat."},motif:{src:"assets/opt/motif.webp",alt:"A study of a turquoise paisley motif from a Kashmir shawl."},pashminaBoteh:{src:"assets/opt/pashmina-boteh.webp",alt:"Dense floral embroidery in green, pink and gold on a black pashmina shawl."},embroidered:{src:"assets/opt/embroidered-pashmina.webp",alt:"An embroidered pashmina shawl in pale ivory with fine floral borders."},handwoven:{src:"assets/opt/handwoven-pashmina.webp",alt:"Close-up of a natural undyed handwoven pashmina shawl and its fringe."},millefleur:{src:"assets/opt/millefleur-carpet.webp",alt:"A hand-knotted carpet with a dark field and a dense millefleur floral border."},durbar:{src:"assets/opt/durbar-carpet.webp",alt:"A long Kashmir Durbar carpet in indigo and gold with repeating floral medallions."},woolen:{src:"assets/opt/woolen-carpet.webp",alt:"A woolen carpet with a deep crimson field covered in small flowers."},boxes:{src:"assets/opt/papier-mache-boxes.webp",alt:"Three hand-painted papier-mâché boxes with floral and bird motifs."},woodcarving:{src:"assets/opt/woodcarving.webp",alt:"Kashmiri walnut wood carving and papier-mâché objects on display."},weaver:{src:"assets/opt/weaver-painting.webp",alt:"A 19th-century painting of a shawl weaver's workshop with men at looms."},colonnade:{src:"assets/opt/spencer-colonnade.webp",alt:"The Gothic colonnade inside Spencer Plaza, Chennai."},exterior:{src:"assets/opt/spencer-exterior.webp",alt:"The exterior of Spencer Plaza on Anna Salai, Chennai."}};window.KE_CATEGORIES={all:{label:"All pieces",title:"The collection",lede:"Pashmina, carpets and small objects, chosen at the counter in Spencer Plaza.",filters:[]},pashmina:{label:"Pashmina",title:"The pashmina counter",lede:"Shawls and wraps woven in the Valley, chosen for the light in Chennai.",filters:["Kani","Sozni","Handloom","Embroidery","Jamawar","Kalamkari"]},carpets:{label:"Carpets",title:"The carpet room",lede:"Hand-knotted carpets in silk and wool, one knot at a time.",filters:["Silk","Wool"]},objects:{label:"Objects",title:"Small objects, fine detail",lede:"Papier-mâché and carved walnut for the shelf and the desk.",filters:["Papier-mâché","Walnut"]},neckscarf:{label:"Neck Scarves",title:"The neck scarf counter",lede:"Soft wool scarves in different colours, knotted at the neck.",filters:["Wool"]}};window.KE_PIECES=sf;window.KE_formatPrice=function(s){return s==null?"Price on request":new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(s)};window.KE_getPiece=function(s){return window.KE_PIECES.find(function(c){return c.id===s})};(function(){function s(l){return typeof l=="string"&&l.charAt(0)!=="/"?"/"+l:l}(window.KE_PIECES||[]).forEach(function(l){l.image&&(l.image.src=s(l.image.src)),(l.gallery||[]).forEach(function(p){p.src=s(p.src)})});var c=window.KE_IMAGES||{};Object.keys(c).forEach(function(l){var p=c[l];typeof p=="string"?c[l]=s(p):p&&typeof p.src=="string"&&(p.src=s(p.src))})})();const mh=b.createContext(null),fh=b.createContext(null);function _d(s){try{const c=JSON.parse(localStorage.getItem(s)||"[]");return Array.isArray(c)?c:[]}catch{return[]}}function Bd(s){return(window.KE_PIECES||[]).find(function(c){return c.id===s})}function of({children:s}){const[c,l]=b.useState(function(){return _d("ke_cart").map(function(k){return{id:k.id,variant:k.variant,qty:k.qty,piece:Bd(k.id)}}).filter(function(k){return k.piece})}),[p,h]=b.useState(!1),[u,w]=b.useState(""),[C,y]=b.useState(function(){return _d("ke_wishlist")});b.useEffect(function(){localStorage.setItem("ke_cart",JSON.stringify(c.map(function(k){return{id:k.id,variant:k.variant,qty:k.qty}})))},[c]),b.useEffect(function(){localStorage.setItem("ke_wishlist",JSON.stringify(C))},[C]),b.useEffect(function(){if(!u)return;const k=setTimeout(function(){w("")},2400);return function(){clearTimeout(k)}},[u]);const M=b.useMemo(function(){return{items:c,open:p,setOpen:h,count:c.reduce(function(k,E){return k+E.qty},0),subtotal:c.reduce(function(k,E){return k+(E.piece.price||0)*E.qty},0),add:function(k,E,O){const H=Bd(k);H&&(l(function(_){const A=_.find(function(U){return U.id===k&&U.variant===E});return A?_.map(function(U){return U===A?Object.assign({},U,{qty:Math.min(99,U.qty+O)}):U}):_.concat([{id:k,variant:E,qty:O,piece:H}])}),w(H.shortName+" added to your bag"),h(!0))},remove:function(k,E){l(function(O){return O.filter(function(H){return!(H.id===k&&H.variant===E)})})},setQty:function(k,E,O){l(function(H){return H.map(function(_){return _.id===k&&_.variant===E?Object.assign({},_,{qty:Math.max(1,Math.min(99,O))}):_})})},clear:function(){l([])},toast:u}},[c,p,u]),x=b.useMemo(function(){return{ids:C,count:C.length,has:function(k){return C.indexOf(k)!==-1},toggle:function(k){y(function(E){return E.indexOf(k)===-1?E.concat([k]):E.filter(function(O){return O!==k})})}}},[C]);return n.jsx(mh.Provider,{value:M,children:n.jsx(fh.Provider,{value:x,children:s})})}function Ir(){return b.useContext(mh)}function $t(){return b.useContext(fh)}function Dd(){return n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n.jsx("path",{d:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"})})}function lf(){return n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function cf({children:s}){const[c,l]=b.useState(!1),p=ea(),h=ii(),u=Ir(),w=$t();b.useEffect(function(){l(!1)},[p.pathname,p.search]),b.useEffect(function(){function x(k){k.key==="Escape"&&(l(!1),u.setOpen(!1))}return document.addEventListener("keydown",x),function(){document.removeEventListener("keydown",x)}},[u]);function C(x){x.preventDefault();const k=x.currentTarget.q.value.trim();h(k?"/collection?q="+encodeURIComponent(k):"/collection")}const y=new Date().getFullYear(),M=u.count;return n.jsxs(n.Fragment,{children:[n.jsx("a",{className:"skip-link",href:"#main",children:"Skip to content"}),n.jsx("div",{className:"announcement",children:n.jsxs("div",{className:"wrap announcement-inner",children:[n.jsxs("p",{className:"announcement-note",children:[n.jsx("span",{className:"announcement-dot"})," Handpicked at Spencer Plaza, Chennai"]}),n.jsxs("div",{className:"announcement-links",children:[n.jsx("a",{href:"tel:+919840168196",children:"+91 98401 68196"}),n.jsx("span",{children:"Worldwide shipping"}),n.jsx("span",{children:"UPI accepted"})]})]})}),n.jsxs("header",{className:"site-header",children:[n.jsxs("div",{className:"wrap header-main",children:[n.jsxs("button",{className:"menu-toggle",type:"button",onClick:function(){l(!0)},"aria-label":"Open menu","aria-controls":"menu-drawer","aria-expanded":c?"true":"false",children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:n.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})}),n.jsx("span",{className:"menu-toggle-text",children:"Menu"})]}),n.jsx(T,{className:"brand",to:"/","aria-label":"Kashmir Emporium, home",children:n.jsx("img",{className:"brand-logo",src:"/theexstudio001-yra.github.io/assets/opt/ke-logo.png",alt:"Kashmir Emporium"})}),n.jsxs("form",{className:"search",role:"search",onSubmit:C,children:[n.jsx("label",{className:"visually-hidden",htmlFor:"site-search",children:"Search the collection"}),n.jsx("input",{className:"search-input",id:"site-search",type:"search",name:"q",placeholder:"Search pashmina, carpets, papier-mÃ¢chÃ©, walnut",autoComplete:"off"}),n.jsx("button",{className:"search-button",type:"submit","aria-label":"Search",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:[n.jsx("circle",{cx:"11",cy:"11",r:"7"}),n.jsx("path",{d:"m20 20-3.5-3.5"})]})})]}),n.jsxs("div",{className:"header-actions",children:[n.jsxs(T,{className:"header-action",to:"/#visit",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.6"})]}),n.jsx("span",{className:"header-action-label",children:"Visit us"})]}),n.jsxs(T,{className:"header-action",to:"/wishlist",children:[n.jsx(Dd,{}),n.jsx("span",{className:"header-action-label",children:"Wishlist"}),n.jsx("span",{className:"header-action-count",children:w.count})]}),n.jsxs("button",{className:"header-action header-cart",type:"button",onClick:function(){u.setOpen(!0)},"aria-label":"Open bag, "+M+" items",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M6 8h12l1 12H5L6 8Z"}),n.jsx("path",{d:"M9 8V6a3 3 0 0 1 6 0v2"})]}),n.jsx("span",{className:"header-action-label",children:"Bag"}),n.jsxs("span",{className:"header-action-count",children:["(",M,")"]})]})]})]}),n.jsx("nav",{className:"category-nav","aria-label":"Shop categories",children:n.jsxs("div",{className:"wrap category-nav-inner",children:[n.jsx(T,{to:"/collection",children:"All pieces"}),n.jsx(T,{to:"/collection?craft=pashmina",children:"Pashmina & Kani"}),n.jsx(T,{to:"/collection?craft=pashmina&filter=Jamawar",children:"Jamawar"}),n.jsx(T,{to:"/collection?craft=carpets",children:"Silk carpets"}),n.jsx(T,{to:"/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9",children:"Papier-mÃ¢chÃ©"}),n.jsx(T,{to:"/collection?craft=objects&filter=Walnut",children:"Walnut wood"}),n.jsx(T,{to:"/collection?craft=neckscarf",children:"Neck scarves"}),n.jsx(T,{to:"/collection?price=under-25000",children:"Under â‚¹25,000"}),n.jsx(T,{to:"/journal",children:"Stories"}),n.jsx(T,{to:"/about",children:"About"}),n.jsx(T,{to:"/process",children:"How we work"}),n.jsx(T,{to:"/#visit",children:"Visit the shop"})]})})]}),s,n.jsx("footer",{className:"site-footer",children:n.jsxs("div",{className:"footer-shell",children:[n.jsxs("div",{className:"footer-top",children:[n.jsxs("div",{className:"footer-brand",children:[n.jsx(T,{className:"footer-logo",to:"/","aria-label":"Kashmir Emporium, home",children:n.jsx("img",{className:"footer-logo-img",src:"/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png",alt:"",width:"220",height:"102"})}),n.jsx("p",{className:"footer-statement",children:"Objects from the Valley, chosen at the counter in Spencer Plaza."}),n.jsxs("div",{className:"footer-contact",children:[n.jsx("a",{href:"tel:+919840168196",children:"+91 98401 68196"}),n.jsx("a",{href:"mailto:shibiramarts@hotmail.com",children:"shibiramarts@hotmail.com"}),n.jsx("span",{children:"First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002"}),n.jsx("span",{children:"Daily, 9:30amâ€“9:00pm"})]})]}),n.jsxs("div",{className:"footer-col",children:[n.jsx("h3",{children:"Shop"}),n.jsx(T,{to:"/collection",children:"All pieces"}),n.jsx(T,{to:"/collection?craft=pashmina",children:"Pashmina & Kani"}),n.jsx(T,{to:"/collection?craft=pashmina&filter=Jamawar",children:"Jamawar"}),n.jsx(T,{to:"/collection?craft=carpets",children:"Silk carpets"}),n.jsx(T,{to:"/collection?craft=objects",children:"Papier-mÃ¢chÃ© & walnut"}),n.jsx(T,{to:"/collection?craft=neckscarf",children:"Neck scarves"}),n.jsx(T,{to:"/collection?price=under-25000",children:"Under â‚¹25,000"}),n.jsx(T,{to:"/wishlist",children:"Wishlist"})]}),n.jsxs("div",{className:"footer-col",children:[n.jsx("h3",{children:"Help"}),n.jsx(T,{to:"/shipping",children:"Shipping & returns"}),n.jsx(T,{to:"/care",children:"Care & repair"}),n.jsx(T,{to:"/faq",children:"FAQ"}),n.jsx(T,{to:"/order",children:"Track an order"}),n.jsx(T,{to:"/terms",children:"Terms"}),n.jsx(T,{to:"/privacy",children:"Privacy"}),n.jsx(T,{to:"/credits",children:"Image credits"}),n.jsx("a",{href:"tel:+919840168196",children:"Call the counter"})]}),n.jsxs("div",{className:"footer-col",children:[n.jsx("h3",{children:"Visit"}),n.jsx(T,{to:"/#visit",children:"Showroom"}),n.jsx(T,{to:"/contact",children:"Contact"}),n.jsx(T,{to:"/about",children:"About us"}),n.jsx(T,{to:"/process",children:"How we work"}),n.jsx(T,{to:"/journal",children:"Stories"}),n.jsx("a",{href:"https://www.instagram.com/kashmir_emporium_chennai/",target:"_blank",rel:"noopener noreferrer",children:"Instagram"})]}),n.jsxs("div",{className:"footer-cta",children:[n.jsx("p",{children:"Talk to the counter"}),n.jsxs("a",{className:"footer-cta-link",href:"https://wa.me/919840168196",target:"_blank",rel:"noopener noreferrer",children:[n.jsx("span",{children:"WhatsApp"}),n.jsx("span",{className:"footer-cta-arrow",children:n.jsx(lf,{})})]}),n.jsxs("a",{className:"footer-cta-link",href:"tel:+919840168196",children:[n.jsx("span",{children:"Call us"}),n.jsx("span",{className:"footer-cta-arrow footer-cta-arrow--dark",children:n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n.jsx("path",{d:"M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"})})})]}),n.jsxs("a",{className:"footer-cta-link",href:"https://www.instagram.com/kashmir_emporium_chennai/",target:"_blank",rel:"noopener noreferrer",children:[n.jsx("span",{children:"Instagram"}),n.jsx("span",{className:"footer-cta-arrow",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5"}),n.jsx("circle",{cx:"12",cy:"12",r:"4"}),n.jsx("path",{d:"M17.5 6.5h.01"})]})})]})]})]}),n.jsxs("div",{className:"footer-service",children:[n.jsxs("span",{className:"footer-service-item",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M3 6h11v11H3z"}),n.jsx("path",{d:"M14 10h4l3 3v4h-7z"}),n.jsx("circle",{cx:"7",cy:"18",r:"1.8"}),n.jsx("circle",{cx:"18",cy:"18",r:"1.8"})]}),"Ships worldwide from Chennai"]}),n.jsxs("span",{className:"footer-service-item",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:["              ",n.jsx("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2"}),n.jsx("path",{d:"M7 10h4M7 14h6"}),n.jsx("circle",{cx:"17",cy:"12",r:"2"})]}),"UPI payments, cash on delivery unavailable"]}),n.jsxs("span",{className:"footer-service-item",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M4 8a8 8 0 1 1-1 8"}),n.jsx("path",{d:"M4 3v5h5"})]}),"7-day returns on ready pieces"]}),n.jsxs("span",{className:"footer-service-item",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M6 3h12v18H6z"}),n.jsx("path",{d:"M9 7h6M9 11h6M9 15h4"})]}),"Craft passport with every piece"]})]}),n.jsx(T,{className:"footer-mega",to:"/","aria-label":"Kashmir Emporium, home",children:"Kashmir"}),n.jsxs("div",{className:"footer-bottom",children:[n.jsxs("p",{children:["Â© ",n.jsx("span",{children:y})," Kashmir Emporium, Chennai. Design prototype for client review."]}),n.jsxs("p",{className:"footer-legal",children:[n.jsx(T,{to:"/privacy",children:"Privacy"}),n.jsx("span",{children:"Â·"}),n.jsx(T,{to:"/credits",children:"Image credits"}),n.jsx("span",{children:"Â·"}),n.jsx("span",{children:"Daily, 9:30amâ€“9:00pm"})]})]})]})}),n.jsx("div",{className:"scrim"+(c||u.open?" is-visible":""),onClick:function(){l(!1),u.setOpen(!1)},"aria-hidden":"true"}),n.jsxs("aside",{className:"menu-drawer"+(c?" is-open":""),id:"menu-drawer","aria-label":"Browse menu","aria-hidden":c?"false":"true",children:[n.jsxs("div",{className:"drawer-head",children:[n.jsx("h2",{children:"Browse"}),n.jsx("button",{className:"icon-button",type:"button",onClick:function(){l(!1)},"aria-label":"Close menu",children:n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:n.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})})]}),n.jsxs("nav",{className:"menu-links","aria-label":"Mobile",children:[n.jsx(T,{to:"/collection",children:"All pieces"}),n.jsx(T,{to:"/collection?craft=pashmina",children:"Pashmina & Kani"}),n.jsx(T,{to:"/collection?craft=pashmina&filter=Jamawar",children:"Jamawar"}),n.jsx(T,{to:"/collection?craft=carpets",children:"Silk carpets"}),n.jsx(T,{to:"/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9",children:"Papier-mÃ¢chÃ©"}),n.jsx(T,{to:"/collection?craft=objects&filter=Walnut",children:"Walnut wood"}),n.jsx(T,{to:"/collection?craft=neckscarf",children:"Neck scarves"}),n.jsx(T,{to:"/collection?price=under-25000",children:"Under â‚¹25,000"}),n.jsx(T,{to:"/wishlist",children:"Wishlist"}),n.jsx(T,{to:"/journal",children:"Stories"}),n.jsx(T,{to:"/about",children:"About us"}),n.jsx(T,{to:"/process",children:"How we work"}),n.jsx(T,{to:"/faq",children:"FAQ"}),n.jsx(T,{to:"/order",children:"Track an order"}),n.jsx(T,{to:"/contact",children:"Contact"}),n.jsx(T,{to:"/terms",children:"Terms & privacy"}),n.jsx(T,{to:"/#visit",children:"Visit the shop"})]}),n.jsxs("div",{className:"menu-promo",children:[n.jsx("h3",{children:"Need help choosing?"}),n.jsx("p",{children:"Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you."}),n.jsx("a",{className:"btn btn--sm",href:"tel:+919840168196",children:"Call +91 98401 68196"})]}),n.jsxs("div",{className:"menu-foot",children:[n.jsx("p",{children:"First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002."}),n.jsx("p",{children:n.jsx("a",{href:"https://www.instagram.com/kashmir_emporium_chennai/",target:"_blank",rel:"noopener noreferrer",children:"Instagram"})})]})]}),n.jsxs("aside",{className:"cart-drawer"+(u.open?" is-open":""),id:"cart-drawer","aria-label":"Shopping bag","aria-hidden":u.open?"false":"true",children:[n.jsxs("div",{className:"drawer-head",children:[n.jsx("h2",{children:"Your bag"}),n.jsx("button",{className:"icon-button",type:"button",onClick:function(){u.setOpen(!1)},"aria-label":"Close bag",children:n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:n.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})})]}),n.jsx("div",{className:"cart-body",children:u.items.length===0?n.jsxs("div",{className:"cart-empty",children:[n.jsx("p",{children:"Your bag is empty."}),n.jsx(T,{className:"text-link",to:"/collection",onClick:function(){u.setOpen(!1)},children:"Browse the collection"})]}):u.items.map(function(x){return n.jsxs("div",{className:"cart-line",children:[n.jsx("img",{src:x.piece.image.src,alt:x.piece.image.alt,loading:"lazy"}),n.jsxs("div",{className:"cart-line-info",children:[n.jsx("p",{className:"cart-line-name",children:x.piece.name}),n.jsxs("p",{className:"cart-line-meta",children:[x.variant," Â· ",window.KE_formatPrice(x.piece.price)]}),n.jsxs("div",{className:"cart-line-actions",children:[n.jsxs("div",{className:"qty-mini",children:[n.jsx("button",{type:"button","aria-label":"Decrease quantity",onClick:function(){u.setQty(x.id,x.variant,x.qty-1)},children:"âˆ’"}),n.jsx("span",{children:x.qty}),n.jsx("button",{type:"button","aria-label":"Increase quantity",onClick:function(){u.setQty(x.id,x.variant,x.qty+1)},children:"+"})]}),n.jsx("button",{className:"cart-line-remove",type:"button",onClick:function(){u.remove(x.id,x.variant)},children:"Remove"})]})]})]},x.id+"|"+x.variant)})}),n.jsxs("div",{className:"cart-foot",children:[n.jsxs("div",{className:"cart-total",children:[n.jsx("span",{children:"Subtotal"}),n.jsx("span",{children:window.KE_formatPrice(u.subtotal)})]}),n.jsx("p",{className:"cart-note",children:"Shipping and duties calculated at checkout. Cash on delivery is currently unavailable."}),n.jsx(T,{className:"btn btn--full",to:"/checkout",onClick:function(){u.setOpen(!1)},children:"Go to checkout"}),n.jsx("button",{className:"text-link",type:"button",onClick:function(){u.setOpen(!1)},children:"Continue shopping"})]})]}),n.jsxs("nav",{className:"mobile-nav","aria-label":"Quick links",children:[n.jsxs(T,{className:"mobile-nav-item"+(p.pathname==="/"?" is-active":""),to:"/",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"m3 11 9-8 9 8"}),n.jsx("path",{d:"M5 10v10h14V10"}),n.jsx("path",{d:"M9 20v-6h6v6"})]}),n.jsx("span",{children:"Home"})]}),n.jsxs(T,{className:"mobile-nav-item"+(p.pathname==="/collection"||p.pathname==="/product"?" is-active":""),to:"/collection",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M4 9h16l-1 11H5L4 9Z"}),n.jsx("path",{d:"M8 9V7a4 4 0 0 1 8 0v2"})]}),n.jsx("span",{children:"Shop"})]}),n.jsxs(T,{className:"mobile-nav-item",to:"/collection",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:[n.jsx("circle",{cx:"11",cy:"11",r:"7"}),n.jsx("path",{d:"m20 20-3.5-3.5"})]}),n.jsx("span",{children:"Search"})]}),n.jsxs(T,{className:"mobile-nav-item"+(p.pathname==="/wishlist"?" is-active":""),to:"/wishlist",children:[n.jsx(Dd,{}),n.jsx("span",{children:"Wishlist"}),w.count>0&&n.jsx("span",{className:"mobile-nav-count",children:w.count})]}),n.jsxs("button",{className:"mobile-nav-item",type:"button",onClick:function(){u.setOpen(!0)},"aria-label":"Open bag",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M6 8h12l1 12H5L6 8Z"}),n.jsx("path",{d:"M9 8V6a3 3 0 0 1 6 0v2"})]}),n.jsx("span",{children:"Bag"}),n.jsxs("span",{className:"mobile-nav-count",children:["(",M,")"]})]})]}),n.jsx("div",{className:"toast",role:"status","aria-live":"polite",children:u.toast})]})}function wh({className:s}){return n.jsxs("div",{className:"visit-map-box"+(s?" "+s:""),children:[n.jsxs("div",{className:"visit-map-box-head",children:[n.jsxs("span",{className:"visit-map-live",children:[n.jsx("span",{className:"visit-map-live-dot"}),"Live shop map"]}),n.jsx("h3",{children:"Kashmir Emporium · Spencer Plaza, Chennai"})]}),n.jsx("div",{className:"visit-map-box-frame",children:n.jsx("iframe",{src:"https://www.google.com/maps?q=Kashmir+Emporium+Spencer+Plaza+Chennai&z=16&output=embed",title:"Live map showing Kashmir Emporium at Spencer Plaza, Chennai",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"})}),n.jsxs("div",{className:"visit-map-box-info",children:[n.jsxs("p",{children:[n.jsx("strong",{children:"Kashmir Emporium"})," — F 110 & F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002",n.jsx("br",{}),"Daily, 9:30am–9:00pm · ",n.jsx("a",{href:"tel:+919840168196",children:"+91 98401 68196"})]}),n.jsxs("span",{className:"visit-map-box-pin",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.6"})]}),"Kashmir counter, First Floor"]})]})]})}function _r({piece:s}){const c=Ir(),l=$t(),p="/product?piece="+encodeURIComponent(s.id),h=s.variants&&s.variants[0]||"Standard",u=l.has(s.id);return n.jsxs("article",{className:"product-card reveal",children:[n.jsxs("div",{className:"product-media-wrap",children:[n.jsxs(T,{className:"product-media",to:p,"aria-label":"View "+s.name,children:[n.jsx("img",{src:s.image.src,alt:s.image.alt,loading:"lazy"}),n.jsx("span",{className:"product-badge",children:s.badge})]}),n.jsx("button",{className:"wishlist-button",type:"button",onClick:function(){l.toggle(s.id)},"aria-label":"Save "+s.name+" to wishlist","aria-pressed":u?"true":"false",children:n.jsx("svg",{viewBox:"0 0 24 24",fill:u?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n.jsx("path",{d:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"})})})]}),n.jsxs("div",{className:"product-info",children:[n.jsx("p",{className:"product-meta",children:s.meta}),n.jsx("h3",{className:"product-name",children:n.jsx(T,{to:p,children:s.name})}),n.jsx("p",{className:"product-price",children:window.KE_formatPrice(s.price)}),n.jsx("p",{className:"product-ship",children:"Ships from Chennai"}),s.price===null?n.jsx(T,{className:"card-add card-add--ghost",to:p,children:"Enquire"}):n.jsx("button",{className:"card-add",type:"button",onClick:function(){c.add(s.id,h,1)},children:"Add to bag"})]})]})}function Id(s){return window.KE_getPiece(s)}const df=["handwoven-natural","obj-keepsake-garden-crimson","box-gold","obj-walnut-panel-natural"],hf=["kani-indigo","rug-millefleur-indigo","pash-sozni-lapis-lapis","pash-moonlight-ivory"],pf=[{to:"/collection?craft=pashmina",img:"/theexstudio001-yra.github.io/assets/opt/pashmina-boteh.webp",alt:"Dense floral embroidery in green, pink and gold on a black pashmina shawl.",kicker:"Kani · Sozni · handloom",name:"Pashmina",desc:"Shawls and wraps woven and embroidered by hand."},{to:"/collection?craft=carpets",img:"/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp",alt:"A hand-knotted carpet with a dark field and a dense millefleur floral border.",kicker:"Silk · wool",name:"Silk carpets",desc:"Hand-knotted in the Kashmir tradition, one knot at a time."},{to:"/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9",img:"/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp",alt:"Three hand-painted papier-mâché boxes with floral and bird motifs.",kicker:"Lacquered · hand-painted",name:"Papier-mâché",desc:"Boxes and small objects, painted in fine detail."},{to:"/collection?craft=objects&filter=Walnut",img:"/theexstudio001-yra.github.io/assets/opt/woodcarving.webp",alt:"Kashmiri walnut wood carving and papier-mâché objects on display.",kicker:"Carved · unpainted",name:"Walnut wood",desc:"Carved objects from the Valley, finished with wax."}];function uf(){return Ir(),$t(),n.jsxs("main",{id:"main",children:[n.jsx("section",{className:"hero hero--editorial",children:n.jsxs("div",{className:"wrap",children:[n.jsxs("div",{className:"hero-topline",children:[n.jsx("p",{children:"Kashmir Emporium · Spencer Plaza, Chennai"}),n.jsx("p",{className:"hero-topline-meta",children:"Pashmina · silk · walnut · papier-mâché"})]}),n.jsxs("h1",{className:"hero-display",children:["Objects from the Valley, ",n.jsx("em",{children:"at home"})," in Chennai."]}),n.jsxs("div",{className:"hero-lower",children:[n.jsxs("div",{className:"hero-intro",children:[n.jsx("p",{className:"hero-lede",children:"A working counter at Spencer Plaza, now with a shop window online. Browse the pieces, check delivery, and call us when you want to see something in person."}),n.jsxs("div",{className:"hero-actions",children:[n.jsx(T,{className:"btn",to:"/collection",children:"Shop the collection"}),n.jsx("a",{className:"text-link",href:"#visit",children:"Plan a visit"})]}),n.jsxs("div",{className:"hero-meta",children:[n.jsx("span",{children:"Worldwide shipping"}),n.jsx("span",{children:"COD in India"}),n.jsx("span",{children:"7-day returns on ready pieces"})]})]}),n.jsxs("figure",{className:"hero-plate",children:[n.jsx("img",{src:"/theexstudio001-yra.github.io/assets/opt/hero-floral-shawl.jpg",alt:"A deep red shawl with colourful floral embroidery in blue, pink and gold, draped on a mannequin.",width:"1200",height:"1600"}),n.jsxs("div",{className:"hero-plate-meta",children:[n.jsx("span",{children:"Counter pick"}),n.jsx(T,{to:"/collection?craft=pashmina",children:"Floral Embroidered Shawl, Maroon — At the counter"})]}),n.jsx("figcaption",{children:"Hand embroidered floral shawl in deep red, with blue, pink and gold vines. Photographed at the counter, Spencer Plaza."})]}),n.jsxs("nav",{className:"hero-index","aria-label":"Shop by craft",children:[n.jsx("p",{className:"hero-index-label",children:"Start with a craft"}),n.jsxs(T,{to:"/collection?craft=pashmina",children:[n.jsx("span",{children:"01"}),n.jsxs("span",{className:"hero-index-copy",children:[n.jsx("strong",{children:"Pashmina & Kani"}),n.jsx("em",{children:"Shawls, stoles, wraps"})]})]}),n.jsxs(T,{to:"/collection?craft=carpets",children:[n.jsx("span",{children:"02"}),n.jsxs("span",{className:"hero-index-copy",children:[n.jsx("strong",{children:"Silk carpets"}),n.jsx("em",{children:"Hand-knotted, made to order"})]})]}),n.jsxs(T,{to:"/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9",children:[n.jsx("span",{children:"03"}),n.jsxs("span",{className:"hero-index-copy",children:[n.jsx("strong",{children:"Papier-mâché"}),n.jsx("em",{children:"Boxes and small objects"})]})]}),n.jsxs(T,{to:"/collection?craft=objects&filter=Walnut",children:[n.jsx("span",{children:"04"}),n.jsxs("span",{className:"hero-index-copy",children:[n.jsx("strong",{children:"Walnut wood"}),n.jsx("em",{children:"Carved, unpainted"})]})]})]})]}),n.jsxs("div",{className:"hero-ticker",children:[n.jsx("span",{children:"100+ pieces at the counter"}),n.jsx("span",{children:"Handpicked at Spencer Plaza"}),n.jsx("span",{children:"Worldwide shipping"}),n.jsx("span",{children:"Cash on delivery in India"}),n.jsx("span",{children:"7-day returns on ready pieces"})]})]})}),n.jsx("section",{className:"section section--white",id:"craft",children:n.jsxs("div",{className:"wrap",children:[n.jsxs("div",{className:"section-head",children:[n.jsxs("div",{children:[n.jsx("h2",{children:"Shop by craft"}),n.jsx("p",{children:"Four materials, one counter. Start with the craft, then narrow by price or colour."})]}),n.jsx(T,{className:"section-link",to:"/collection",children:"View all pieces"})]}),n.jsx("div",{className:"category-grid",children:pf.map(function(s){return n.jsxs(T,{className:"category-card reveal",to:s.to,children:[n.jsx("div",{className:"category-media",children:n.jsx("img",{src:s.img,alt:s.alt,loading:"lazy"})}),n.jsxs("div",{className:"category-info",children:[n.jsx("p",{className:"category-kicker",children:s.kicker}),n.jsx("h3",{className:"category-name",children:s.name}),n.jsx("p",{className:"category-desc",children:s.desc})]})]},s.name)})})]})}),n.jsx("section",{className:"quote-band",children:n.jsxs("div",{className:"wrap",children:[n.jsx("blockquote",{children:"“A good piece should survive the journey home and still look like itself in your room.”"}),n.jsxs("div",{className:"quote-band-foot",children:[n.jsx("span",{children:"Kashmir Emporium, Spencer Plaza"}),n.jsx(T,{className:"text-link text-link--light",to:"/about",children:"Read our story"})]})]})}),n.jsx("section",{className:"section",children:n.jsxs("div",{className:"wrap",children:[n.jsxs("div",{className:"section-head",children:[n.jsxs("div",{children:[n.jsx("h2",{children:"Under ₹25,000"}),n.jsx("p",{children:"Small objects and handwoven wraps that make an easy first piece."})]}),n.jsx(T,{className:"section-link",to:"/collection?price=under-25000",children:"Shop the edit"})]}),n.jsx("div",{className:"product-grid",children:df.map(function(s){const c=Id(s);return c?n.jsx(_r,{piece:c},s):null})})]})}),n.jsx("section",{className:"edit-band",children:n.jsxs("div",{className:"wrap edit-band-inner",children:[n.jsxs("div",{children:[n.jsx("h2",{children:"The counter edit"}),n.jsx("p",{children:"One Kani shawl, one silk carpet, one painted box. The pieces we would put on the table first."})]}),n.jsx(T,{className:"btn btn--light",to:"/collection",children:"Shop the collection"})]})}),n.jsx("section",{className:"section section--white",children:n.jsxs("div",{className:"wrap",children:[n.jsxs("div",{className:"section-head",children:[n.jsxs("div",{children:[n.jsx("h2",{children:"At the top of the counter"}),n.jsx("p",{children:"What visitors ask to see first, from the loom to the shelf."})]}),n.jsx(T,{className:"section-link",to:"/collection",children:"View all pieces"})]}),n.jsx("div",{className:"product-grid",children:hf.map(function(s){const c=Id(s);return c?n.jsx(_r,{piece:c},s):null})})]})}),n.jsx("section",{className:"trust-band",children:n.jsxs("div",{className:"wrap trust-grid",children:[n.jsxs("div",{className:"trust-card",children:[n.jsx("div",{className:"trust-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M3 6h11v11H3z"}),n.jsx("path",{d:"M14 10h4l3 3v4h-7z"}),n.jsx("circle",{cx:"7",cy:"18",r:"1.8"}),n.jsx("circle",{cx:"18",cy:"18",r:"1.8"})]})}),n.jsxs("div",{children:[n.jsx("h3",{children:"Ships worldwide"}),n.jsx("p",{children:"Packed in Chennai and sent with tracking."})]})]}),n.jsxs("div",{className:"trust-card",children:[n.jsx("div",{className:"trust-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2"}),n.jsx("path",{d:"M7 10h4M7 14h6"}),n.jsx("circle",{cx:"17",cy:"12",r:"2"})]})}),n.jsxs("div",{children:[n.jsx("h3",{children:"COD in India"}),n.jsx("p",{children:"Pay in cash when the piece arrives."})]})]}),n.jsxs("div",{className:"trust-card",children:[n.jsx("div",{className:"trust-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M4 8a8 8 0 1 1-1 8"}),n.jsx("path",{d:"M4 3v5h5"})]})}),n.jsxs("div",{children:[n.jsx("h3",{children:"7-day returns"}),n.jsx("p",{children:"On ready pieces, in original condition."})]})]}),n.jsxs("div",{className:"trust-card",children:[n.jsx("div",{className:"trust-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M6 3h12v18H6z"}),n.jsx("path",{d:"M9 7h6M9 11h6M9 15h4"})]})}),n.jsxs("div",{children:[n.jsx("h3",{children:"Craft passport"}),n.jsx("p",{children:"Origin, material and care notes with the piece."})]})]})]})}),n.jsx("section",{className:"section",children:n.jsxs("div",{className:"wrap passport-grid",children:[n.jsxs("figure",{className:"passport-media reveal",children:[n.jsx("img",{src:"/theexstudio001-yra.github.io/assets/opt/weaver-painting.webp",alt:"A 19th-century painting of a shawl weaver's workshop with men at looms.",loading:"lazy"}),n.jsx("figcaption",{children:"A shawl weaver's shop, 19th century. Reference image: Wikimedia Commons."})]}),n.jsxs("div",{className:"passport-copy reveal",children:[n.jsx("h2",{children:"The Craft Passport"}),n.jsx("p",{children:"A record of origin, material and care, kept with the piece."}),n.jsx("p",{children:"Every object can leave with a small document: the craft, the region, the materials, the care it needs. It is a record for you, and a way for us to keep the story with the object."}),n.jsxs("dl",{className:"passport-list",children:[n.jsxs("div",{className:"passport-row",children:[n.jsx("dt",{children:"Origin"}),n.jsx("dd",{children:"Kashmir Valley"})]}),n.jsxs("div",{className:"passport-row",children:[n.jsx("dt",{children:"Material"}),n.jsx("dd",{children:"Pashmina, silk, wool, walnut"})]}),n.jsxs("div",{className:"passport-row",children:[n.jsx("dt",{children:"Technique"}),n.jsx("dd",{children:"Handwoven, embroidered, hand-knotted"})]}),n.jsxs("div",{className:"passport-row",children:[n.jsx("dt",{children:"Care"}),n.jsx("dd",{children:"Dry clean, professional clean, dry wipe"})]})]}),n.jsx(T,{className:"text-link",to:"/product?piece=kani-indigo",children:"See a sample passport"})]})]})}),n.jsx("section",{className:"section section--white",children:n.jsxs("div",{className:"wrap",children:[n.jsxs("div",{className:"section-head",children:[n.jsxs("div",{children:[n.jsx("h2",{children:"Stories from the counter"}),n.jsx("p",{children:"Notes on the crafts, the cloth and the people behind them."})]}),n.jsx(T,{className:"section-link",to:"/journal",children:"Read the journal"})]}),n.jsxs("div",{className:"journal-grid",children:[n.jsxs(T,{className:"journal-card reveal",to:"/journal/pashmina",children:[n.jsx("div",{className:"journal-media",children:n.jsx("img",{src:"/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp",alt:"An embroidered pashmina shawl in pale ivory with fine floral borders.",loading:"lazy"})}),n.jsx("h3",{children:"How to read a pashmina"}),n.jsx("p",{className:"journal-meta",children:"Guide"}),n.jsx("p",{children:"Fibre, weave and the difference between a shawl and a stole."})]}),n.jsxs(T,{className:"journal-card reveal",to:"/journal/carpets",children:[n.jsx("div",{className:"journal-media",children:n.jsx("img",{src:"/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp",alt:"A dark-ground Kashmir carpet with a dense floral border.",loading:"lazy"})}),n.jsx("h3",{children:"A carpet's grammar"}),n.jsx("p",{className:"journal-meta",children:"Craft"}),n.jsx("p",{children:"Knots per inch, warp, weft, and why a carpet changes with the light."})]})]})]})}),n.jsx("section",{className:"visit",id:"visit",children:n.jsxs("div",{className:"wrap visit-grid",children:[n.jsxs("div",{className:"visit-copy reveal",children:[n.jsx("h2",{children:"Come touch the weave."}),n.jsx("p",{children:"The shop is on the first floor of Spencer Plaza. Ask for the Kashmir counter; we will clear a table and show you the pieces."}),n.jsxs("dl",{className:"visit-details",children:[n.jsxs("div",{children:[n.jsx("dt",{children:"Address"}),n.jsx("dd",{children:"F 110 & F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002"})]}),n.jsxs("div",{children:[n.jsx("dt",{children:"Open"}),n.jsx("dd",{children:"Daily, 9:30am–9:00pm"})]}),n.jsxs("div",{children:[n.jsx("dt",{children:"Call"}),n.jsx("dd",{children:n.jsx("a",{href:"tel:+919840168196",children:"+91 98401 68196"})})]}),n.jsxs("div",{children:[n.jsx("dt",{children:"Instagram"}),n.jsx("dd",{children:n.jsx("a",{href:"https://www.instagram.com/kashmir_emporium_chennai/",target:"_blank",rel:"noopener noreferrer",children:"@kashmir_emporium_chennai"})})]})]}),n.jsx("div",{className:"visit-actions",children:n.jsx("a",{className:"text-link text-link--light",href:"tel:+919840168196",children:"Call the counter"})})]}),n.jsx("div",{className:"visit-map-col reveal",children:n.jsx(wh,{})})]})})]})}const Od=["all","under-25000","25000-50000","above-50000","request"],mf={all:"All","under-25000":"Under ₹25,000","25000-50000":"₹25,000–₹50,000","above-50000":"Above ₹50,000",request:"On request"};function ff(s,c){return c==="under-25000"?s.price!==null&&s.price<25e3:c==="25000-50000"?s.price!==null&&s.price>=25e3&&s.price<=5e4:c==="above-50000"?s.price!==null&&s.price>5e4:c==="request"?s.price===null:!0}function wf(s,c){if(!c)return!0;const l=[s.name,s.shortName,s.meta,s.craft,s.category,s.badge,s.description,(s.details||[]).map(function(p){return p.join(" ")}).join(" ")].join(" ").toLowerCase();return c.toLowerCase().split(/\s+/).filter(Boolean).every(function(p){return l.indexOf(p)!==-1})}function vf(){const[s,c]=uh(),l=$t(),p=s.get("craft")||"all",h=window.KE_CATEGORIES[p]?p:"all",u=window.KE_CATEGORIES[h],w=s.get("filter")||"all",C=s.get("price")||"all",y=s.get("wishlist")==="1",M=(s.get("q")||"").trim(),x=u.filters.length?u.filters:Array.from(new Set((window.KE_PIECES||[]).map(function(R){return R.craft}))),k=x.indexOf(w)!==-1?w:"all",E=Od.indexOf(C)!==-1?C:"all",[O,H]=b.useState("featured"),_=b.useMemo(function(){let R=(window.KE_PIECES||[]).filter(function(I){return h==="all"||I.category===h});return k!=="all"&&(R=R.filter(function(I){return I.craft===k})),R=R.filter(function(I){return ff(I,E)}).filter(function(I){return wf(I,M)}),y&&(R=R.filter(function(I){return l.ids.indexOf(I.id)!==-1})),O==="price-asc"?R=R.slice().sort(function(I,ae){return I.price===null&&ae.price===null?0:I.price===null?1:ae.price===null?-1:I.price-ae.price}):O==="price-desc"&&(R=R.slice().sort(function(I,ae){return I.price===null&&ae.price===null?0:I.price===null?1:ae.price===null?-1:ae.price-I.price})),R},[h,k,E,M,y,O,l.ids]);function A(R,I){const ae=new URLSearchParams(s);I===null||I==="all"?ae.delete(R):ae.set(R,I),c(ae,{replace:!0})}function U(R){return(window.KE_PIECES||[]).filter(function(I){return I.category===R}).length}const Z=y?"Your wishlist":u.title,X=y?"Pieces you have saved for later. Save more with the heart on any product.":u.lede;let re;return y?re=_.length+" saved "+(_.length===1?"piece":"pieces"):M?re=_.length+" "+(_.length===1?"piece":"pieces")+" for “"+M+"”":re=_.length+" "+(_.length===1?"piece":"pieces"),n.jsxs("main",{id:"main","data-collection-page":!0,className:y?"is-wishlist":"",children:[n.jsxs("div",{className:"wrap breadcrumb",children:[n.jsx(T,{to:"/",children:"Home"}),n.jsx("span",{children:"/"}),n.jsx("span",{children:"Collection"})]}),n.jsx("section",{className:"page-hero wrap",children:n.jsxs("div",{className:"page-hero-grid",children:[n.jsxs("div",{children:[n.jsx("h1",{children:Z}),n.jsx("p",{children:X})]}),n.jsx(T,{className:"text-link",to:"/wishlist",children:"View wishlist"})]})}),n.jsxs("section",{className:"collection wrap",children:[y&&n.jsxs("div",{className:"wishlist-mode-banner",children:[n.jsxs("div",{children:[n.jsx("h2",{children:"Saved for later"}),n.jsx("p",{children:"Keep the pieces you want to compare, then call us or check out when you are ready."})]}),n.jsx(T,{className:"btn btn--light btn--sm",to:"/collection",children:"Keep shopping"})]}),M&&n.jsxs("div",{className:"search-banner",children:[n.jsxs("p",{children:["Showing results for ",n.jsx("strong",{children:M})]}),n.jsx(T,{to:"/collection",children:"Clear search"})]}),n.jsxs("div",{className:"collection-layout",children:[n.jsxs("aside",{className:"filters-panel","aria-label":"Filters",children:[n.jsxs("div",{className:"filter-group",children:[n.jsx("h2",{children:"Category"}),n.jsxs(T,{className:"filter-link",to:"/collection",children:["All pieces ",n.jsx("span",{children:(window.KE_PIECES||[]).length})]}),n.jsxs(T,{className:"filter-link",to:"/collection?craft=pashmina",children:["Pashmina ",n.jsx("span",{children:U("pashmina")})]}),n.jsxs(T,{className:"filter-link",to:"/collection?craft=carpets",children:["Carpets ",n.jsx("span",{children:U("carpets")})]}),n.jsxs(T,{className:"filter-link",to:"/collection?craft=objects",children:["Objects ",n.jsx("span",{children:U("objects")})]}),n.jsxs(T,{className:"filter-link",to:"/collection?craft=neckscarf",children:["Neck scarves ",n.jsx("span",{children:U("neckscarf")})]})]}),n.jsxs("div",{className:"filter-group",children:[n.jsx("h2",{children:"Craft"}),n.jsx("div",{className:"filter-list",children:["all"].concat(x).map(function(R){const I=k===R;return n.jsx("button",{className:"filter"+(I?" is-active":""),type:"button","aria-pressed":I?"true":"false",onClick:function(){A("filter",R)},children:R==="all"?"All":R},R)})})]}),n.jsxs("div",{className:"filter-group",children:[n.jsx("h2",{children:"Price"}),n.jsx("div",{className:"filter-list",children:Od.map(function(R){const I=E===R;return n.jsx("button",{className:"filter"+(I?" is-active":""),type:"button","aria-pressed":I?"true":"false",onClick:function(){A("price",R)},children:mf[R]},R)})})]}),n.jsxs("div",{className:"filter-group",children:[n.jsx("h2",{children:"Saved"}),n.jsxs(T,{className:"filter-link",to:"/wishlist",children:["Wishlist ",n.jsx("span",{children:l.count})]})]}),n.jsx(T,{className:"filter-clear",to:"/collection",children:"Clear all filters"})]}),n.jsxs("div",{className:"collection-main",children:[n.jsxs("div",{className:"collection-bar",children:[n.jsx("nav",{className:"tabs","aria-label":"Craft categories",children:[["all","All"],["pashmina","Pashmina"],["carpets","Carpets"],["objects","Objects"]].map(function(R){const I=h===R[0];return n.jsx(T,{className:"tab"+(I?" is-active":""),to:R[0]==="all"?"/collection":"/collection?craft="+R[0],"aria-current":I?"page":void 0,children:R[1]},R[0])})}),n.jsx("div",{className:"collection-tools",children:n.jsxs("label",{className:"sort",children:[n.jsx("span",{children:"Sort"}),n.jsxs("select",{value:O,onChange:function(R){H(R.target.value)},children:[n.jsx("option",{value:"featured",children:"Featured"}),n.jsx("option",{value:"price-asc",children:"Price, low to high"}),n.jsx("option",{value:"price-desc",children:"Price, high to low"})]})]})})]}),n.jsx("p",{className:"collection-count","aria-live":"polite",children:re}),_.length>0?n.jsx("div",{className:"collection-grid",children:_.map(function(R){return n.jsx(_r,{piece:R},R.id)})}):n.jsxs("div",{className:"collection-empty",style:{display:"block"},children:[n.jsx("p",{children:y&&l.count===0?"Your wishlist is empty. Save a piece with the heart on any product.":M?"No pieces match that search. Try a craft, a colour or a material.":"No pieces match these filters. Clear one and try again."}),n.jsx(T,{className:"text-link",to:y||h==="all"?"/collection":"/collection?craft="+h,children:y?"Browse the collection":"Clear filters"})]})]})]})]})]})}function gf(){const[s]=uh(),c=Ir(),l=$t(),p=s.get("piece"),h=p&&window.KE_getPiece(p)||(window.KE_PIECES||[])[0],u=window.KE_CATEGORIES[h.category],[w,C]=b.useState(0),[y,M]=b.useState(h.variants&&h.variants[0]||"Standard"),[x,k]=b.useState(1),[E,O]=b.useState(""),[H,_]=b.useState("Enter a 6-digit pincode to check COD and delivery."),[A,U]=b.useState(!1),Z=h.gallery[w]||h.image,X=(window.KE_PIECES||[]).filter(function(I){return I.id!==h.id&&I.category===h.category}).concat((window.KE_PIECES||[]).filter(function(I){return I.id!==h.id&&I.category!==h.category})).slice(0,3);function re(I){if(I.preventDefault(),!/^\d{6}$/.test(E.trim())){_("Enter a 6-digit pincode to check COD and delivery."),U(!0);return}_("Pincode noted. We will confirm COD and delivery at checkout."),U(!1)}const R=l.has(h.id);return n.jsxs("main",{id:"main","data-product-page":!0,children:[n.jsxs("div",{className:"wrap breadcrumb",children:[n.jsx(T,{to:"/",children:"Home"}),n.jsx("span",{children:"/"}),n.jsx(T,{to:"/collection?craft="+h.category,children:u?u.label:h.category}),n.jsx("span",{children:"/"}),n.jsx("span",{children:h.name})]}),n.jsx("section",{className:"product-page wrap",children:n.jsxs("div",{className:"product-layout",children:[n.jsxs("div",{className:"product-gallery",children:[n.jsx("div",{className:"product-main",children:n.jsx("img",{src:Z.src,alt:Z.alt})}),h.gallery.length>1&&n.jsx("div",{className:"product-thumbs",children:h.gallery.map(function(I,ae){return n.jsx("button",{className:"product-thumb"+(ae===w?" is-active":""),type:"button","aria-label":"View image "+(ae+1),"aria-pressed":ae===w?"true":"false",onClick:function(){C(ae)},children:n.jsx("img",{src:I.src,alt:"",loading:"lazy"})},I.src)})})]}),n.jsxs("div",{className:"product-info",children:[n.jsxs("div",{className:"product-badge-row",children:[n.jsx("span",{className:"product-pill",children:h.badge}),n.jsx("span",{className:"product-pill",children:"Handpicked at Spencer Plaza"})]}),n.jsx("h1",{className:"product-title",children:h.name}),n.jsxs("p",{className:"product-craft",children:[h.craft,", Kashmir"]}),n.jsxs("div",{className:"product-price-row",children:[n.jsx("p",{className:"product-price",children:window.KE_formatPrice(h.price)}),n.jsx("p",{className:"product-price-note",children:h.price===null?"Made to order":"Inclusive of taxes"})]}),n.jsx("p",{className:"product-desc",children:h.description}),n.jsxs("button",{className:"product-wishlist",type:"button",onClick:function(){l.toggle(h.id)},"aria-pressed":R?"true":"false",children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:R?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n.jsx("path",{d:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"})}),R?" Saved to wishlist":" Save to wishlist"]}),h.variants&&h.variants.length>0&&n.jsxs("div",{className:"variant-group",children:[n.jsx("p",{className:"variant-label",children:"Colour"}),n.jsx("div",{className:"variants",children:h.variants.map(function(I){const ae=y===I;return n.jsx("button",{className:"variant"+(ae?" is-active":""),type:"button","aria-pressed":ae?"true":"false",onClick:function(){M(I)},children:I},I)})})]}),n.jsxs("div",{className:"buy-row",children:[n.jsxs("div",{className:"qty","aria-label":"Quantity",children:[n.jsx("button",{type:"button","aria-label":"Decrease quantity",onClick:function(){k(Math.max(1,x-1))},children:"−"}),n.jsx("input",{type:"number",value:x,readOnly:!0,min:"1",max:"99","aria-label":"Quantity"}),n.jsx("button",{type:"button","aria-label":"Increase quantity",onClick:function(){k(Math.min(99,x+1))},children:"+"})]}),n.jsx("button",{className:"btn",type:"button",onClick:function(){h.price===null?window.location.href="tel:+919840168196":c.add(h.id,y,x)},children:h.price===null?"Call the counter":"Add to bag"})]}),h.price!==null&&n.jsx("button",{className:"btn btn--outline buy-now",type:"button",onClick:function(){c.add(h.id,y,x),c.setOpen(!0)},children:"Buy now"}),n.jsx("p",{className:"product-note",children:h.lead}),n.jsxs("div",{className:"product-trust",children:[n.jsxs("div",{className:"product-trust-item",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M3 6h11v11H3z"}),n.jsx("path",{d:"M14 10h4l3 3v4h-7z"}),n.jsx("circle",{cx:"7",cy:"18",r:"1.8"}),n.jsx("circle",{cx:"18",cy:"18",r:"1.8"})]}),n.jsx("span",{children:"Ships worldwide from Chennai with tracking."})]}),n.jsxs("div",{className:"product-trust-item",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2"}),n.jsx("path",{d:"M7 10h4M7 14h6"}),n.jsx("circle",{cx:"17",cy:"12",r:"2"})]}),n.jsx("span",{children:"Cash on delivery available in India."})]}),n.jsxs("div",{className:"product-trust-item",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M4 8a8 8 0 1 1-1 8"}),n.jsx("path",{d:"M4 3v5h5"})]}),n.jsx("span",{children:"7-day returns on ready pieces, in original condition."})]}),n.jsxs("div",{className:"product-trust-item",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[n.jsx("path",{d:"M6 3h12v18H6z"}),n.jsx("path",{d:"M9 7h6M9 11h6M9 15h4"})]}),n.jsx("span",{children:"Craft passport with origin, material and care notes."})]})]}),n.jsxs("div",{className:"product-seller",children:[n.jsxs("div",{children:[n.jsx("strong",{children:"Sold by Kashmir Emporium"}),n.jsx("span",{children:"First floor, Spencer Plaza, Chennai"})]}),n.jsx("a",{className:"text-link",href:"tel:+919840168196",children:"Call"})]}),n.jsxs("div",{className:"product-links",children:[n.jsx("a",{className:"text-link",href:"tel:+919840168196",children:"Call the counter"}),n.jsx("a",{className:"text-link",href:"https://www.instagram.com/kashmir_emporium_chennai/",target:"_blank",rel:"noopener noreferrer",children:"Message on Instagram"})]}),n.jsxs("form",{className:"pincode",onSubmit:re,children:[n.jsx("label",{htmlFor:"pincode",children:"Check delivery"}),n.jsxs("div",{className:"pincode-row",children:[n.jsx("input",{id:"pincode",type:"text",inputMode:"numeric",autoComplete:"postal-code",placeholder:"Pincode",maxLength:"6",value:E,onChange:function(I){O(I.target.value)}}),n.jsx("button",{type:"submit",children:"Check"})]}),n.jsx("p",{className:"pincode-msg"+(A?" is-error":""),role:"status",children:H})]}),n.jsxs("div",{className:"accordions",children:[n.jsxs("details",{className:"accordion",open:!0,children:[n.jsx("summary",{children:"Craft passport"}),n.jsx("div",{className:"accordion-body",children:n.jsx("dl",{children:h.details.map(function(I){return n.jsxs("div",{className:"passport-row",children:[n.jsx("dt",{children:I[0]}),n.jsx("dd",{children:I[1]})]},I[0])})})})]}),n.jsxs("details",{className:"accordion",id:"shipping",children:[n.jsx("summary",{children:"Shipping & returns"}),n.jsxs("div",{className:"accordion-body",children:[n.jsx("p",{children:h.lead}),n.jsx("p",{children:"Ships worldwide from Chennai. Import duties, where they apply, are paid by the recipient."}),n.jsx("p",{children:"Returns accepted within 7 days of delivery, in original condition. Made-to-order carpets are final sale once the loom work begins."})]})]}),n.jsxs("details",{className:"accordion",id:"care",children:[n.jsx("summary",{children:"Care"}),n.jsx("div",{className:"accordion-body",children:n.jsx("p",{children:"Dry clean pashmina. Professional clean carpets. Dust papier-mâché and walnut with a dry cloth."})})]})]})]})]})}),n.jsxs("section",{className:"related wrap",children:[n.jsxs("div",{className:"section-head",children:[n.jsxs("div",{children:[n.jsx("h2",{children:"More from the counter"}),n.jsx("p",{children:"Pieces that sit well beside this one."})]}),n.jsx(T,{className:"section-link",to:"/collection",children:"View all pieces"})]}),n.jsx("div",{className:"product-grid",children:X.map(function(I){return n.jsx(_r,{piece:I},I.id)})})]})]})}function yf(){const s=$t(),c=(window.KE_PIECES||[]).filter(function(l){return s.ids.indexOf(l.id)!==-1});return n.jsxs("main",{id:"main","data-collection-page":!0,className:"is-wishlist",children:[n.jsxs("div",{className:"wrap breadcrumb",children:[n.jsx(T,{to:"/",children:"Home"}),n.jsx("span",{children:"/"}),n.jsx("span",{children:"Wishlist"})]}),n.jsx("section",{className:"page-hero wrap",children:n.jsxs("div",{className:"page-hero-grid",children:[n.jsxs("div",{children:[n.jsx("h1",{children:"Your wishlist"}),n.jsx("p",{children:"Pieces you have saved for later. Save more with the heart on any product."})]}),n.jsx(T,{className:"text-link",to:"/collection",children:"View all pieces"})]})}),n.jsx("section",{className:"collection wrap",children:n.jsx("div",{className:"collection-layout",children:n.jsxs("div",{className:"collection-main",children:[n.jsxs("p",{className:"collection-count",children:[c.length," saved ",c.length===1?"piece":"pieces"]}),c.length>0?n.jsx("div",{className:"collection-grid",children:c.map(function(l){return n.jsx(_r,{piece:l},l.id)})}):n.jsxs("div",{className:"collection-empty",style:{display:"block"},children:[n.jsx("p",{children:"Your wishlist is empty. Save a piece with the heart on any product."}),n.jsx(T,{className:"text-link",to:"/collection",children:"Browse the collection"})]})]})})})]})}function kf(){const s=Ir(),[c,l]=b.useState(""),[p,h]=b.useState(!1);function u(w){w.preventDefault();const C=w.currentTarget;if(!C.checkValidity()){C.reportValidity();return}if(s.items.length===0){l("Your bag is empty. Add a piece before placing an order.");return}l("Order noted. The counter will call you to confirm payment and shipping."),h(!0),s.clear()}return n.jsxs("main",{id:"main",className:"checkout-page",children:[n.jsxs("div",{className:"wrap breadcrumb",children:[n.jsx(T,{to:"/",children:"Home"}),n.jsx("span",{children:"/"}),n.jsx("span",{children:"Checkout"})]}),n.jsx("section",{className:"page-hero wrap",children:n.jsxs("div",{className:"page-hero-grid",children:[n.jsxs("div",{children:[n.jsx("h1",{children:"Checkout"}),n.jsx("p",{children:"Shipping and duties calculated at checkout. Cash on delivery is currently unavailable."})]}),n.jsx(T,{className:"text-link",to:"/collection",children:"Continue shopping"})]})}),n.jsx("section",{className:"collection wrap",children:n.jsx("div",{className:"collection-layout",children:n.jsx("div",{className:"collection-main",children:n.jsxs("div",{className:"checkout-grid",style:{display:"grid",gap:"32px",gridTemplateColumns:"minmax(0,1fr) minmax(0,1fr)"},children:[n.jsxs("div",{children:[n.jsx("h2",{style:{fontSize:"20px",marginBottom:"16px"},children:"Order summary"}),s.items.length===0&&!p&&n.jsxs("div",{className:"collection-empty",style:{display:"block"},children:[n.jsx("p",{children:"Your bag is empty."}),n.jsx(T,{className:"text-link",to:"/collection",children:"Browse the collection"})]}),s.items.map(function(w){return n.jsxs("div",{className:"cart-line",style:{display:"flex",gap:"14px",padding:"14px 0",borderBottom:"1px solid rgba(110,43,38,.14)"},children:[n.jsx("img",{src:w.piece.image.src,alt:w.piece.image.alt,width:"72",height:"90",style:{objectFit:"cover",borderRadius:"8px"},loading:"lazy"}),n.jsxs("div",{className:"cart-line-info",children:[n.jsx("p",{className:"cart-line-name",style:{fontWeight:600},children:w.piece.name}),n.jsxs("p",{className:"cart-line-meta",children:[w.variant," · Qty ",w.qty," · ",window.KE_formatPrice(w.piece.price)]}),n.jsx("button",{className:"cart-line-remove",type:"button",onClick:function(){s.remove(w.id,w.variant)},children:"Remove"})]})]},w.id+"|"+w.variant)}),s.items.length>0&&n.jsxs("div",{className:"cart-total",style:{display:"flex",justifyContent:"space-between",padding:"18px 0",fontWeight:700,fontSize:"17px"},children:[n.jsx("span",{children:"Subtotal"}),n.jsx("span",{children:window.KE_formatPrice(s.subtotal)})]}),n.jsx("p",{className:"cart-note",children:"Shipping and duties calculated at checkout. Cash on delivery is currently unavailable."})]}),n.jsxs("form",{onSubmit:u,noValidate:!1,children:[n.jsx("h2",{style:{fontSize:"20px",marginBottom:"16px"},children:"Delivery details"}),n.jsxs("div",{style:{display:"grid",gap:"12px"},children:[n.jsx("input",{className:"search-input",required:!0,name:"name",placeholder:"Full name","aria-label":"Full name"}),n.jsx("input",{className:"search-input",required:!0,type:"email",name:"email",placeholder:"Email","aria-label":"Email"}),n.jsx("input",{className:"search-input",required:!0,type:"tel",name:"phone",placeholder:"Phone","aria-label":"Phone"}),n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"},children:[n.jsx("input",{className:"search-input",required:!0,name:"door",placeholder:"Door no. / Flat","aria-label":"Door number"}),n.jsx("input",{className:"search-input",required:!0,name:"city",placeholder:"City","aria-label":"City"})]}),n.jsx("input",{className:"search-input",required:!0,name:"address",placeholder:"Address (street, area)","aria-label":"Address"}),n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"},children:[n.jsx("input",{className:"search-input",required:!0,name:"pincode",pattern:"[0-9]{6}",placeholder:"Pincode","aria-label":"Pincode"}),n.jsx("input",{className:"search-input",required:!0,name:"state",placeholder:"State","aria-label":"State"})]}),n.jsx("textarea",{className:"search-input",name:"notes",placeholder:"More information — landmark, floor, delivery instructions (optional)","aria-label":"More information",rows:"3"}),n.jsx("div",{role:"status",style:{fontSize:"14px",padding:"10px 12px",background:"#f6efe6",border:"1px solid rgba(110,43,38,.2)",borderRadius:"6px",color:"#6e2b26",fontWeight:600},children:"Cash on delivery is currently unavailable. Pay by UPI / bank transfer."}),n.jsxs("label",{style:{fontSize:"13px",display:"flex",gap:"8px",alignItems:"center"},children:[n.jsx("input",{type:"radio",name:"payment",value:"upi",defaultChecked:!0})," UPI / bank transfer"]}),n.jsx("button",{className:"btn btn--full",type:"submit",children:"Place order"}),c&&n.jsx("p",{role:"status",style:{fontSize:"14px",color:"#6e2b26",fontWeight:600},children:c})]})]})]})})})})]})}function bf(s){const c=s.indexOf("</header>"),l=s.indexOf("<footer");return c===-1||l===-1||l<c?s:s.slice(c+9,l)}function sa({html:s,showMap:c}){const l=bf(s);return n.jsxs(n.Fragment,{children:[n.jsx("main",{id:"main",dangerouslySetInnerHTML:{__html:l}}),c&&n.jsx("section",{className:"visit-map-band",children:n.jsx("div",{className:"wrap",children:n.jsx(wh,{})})})]})}const xf=["Kani","Sozni","Handloom","Embroidery","Jamawar","Kalamkari","Silk","Wool","Papier-maché","Walnut"],Rd=["pashmina","carpets","objects","neckscarf"],Hd=".jpeg,.jpg,.png,.webp,.gif,.avif";function vh(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)}function qd(){return{id:"",name:"",shortName:"",category:"pashmina",craft:"",price:"",badge:"",meta:"",featured:!1,description:"",details:"",variants:"",lead:"Ships from Chennai in 3–5 working days.",image:{src:"",alt:""},gallery:[]}}function Sf(s){return{id:s.id,name:s.name,shortName:s.shortName||"",category:s.category||"pashmina",craft:s.craft||"",price:s.price===null||s.price===void 0?"":String(s.price),badge:s.badge||"",meta:s.meta||"",featured:!!s.featured,description:s.description||"",details:(s.details||[]).map(c=>c.join(": ")).join(`
`),variants:(s.variants||[]).join(", "),lead:s.lead||"",image:{src:s.image&&s.image.src||"",alt:s.image&&s.image.alt||""},gallery:(s.gallery||[]).map(c=>({src:c.src,alt:c.alt||""}))}}function Cf(s,c){const l=s.price.trim();let p=null;if(l!==""&&(p=Number(l),!Number.isFinite(p)||p<0))throw new Error("Price must be a number");const h=s.details.split(`
`).map(k=>k.trim()).filter(Boolean).map(k=>{const E=k.indexOf(":");return E<0?[k,""]:[k.slice(0,E).trim(),k.slice(E+1).trim()]}),u=s.variants.split(",").map(k=>k.trim()).filter(Boolean),w=s.name.trim();if(!w)throw new Error("Name is required");const C=(c||s.id||vh(w)).trim();if(!/^[a-z0-9-]+$/.test(C))throw new Error("ID: only lowercase letters, numbers and dashes");const y={src:s.image.src,alt:s.image.alt.trim()||w};if(!y.src)throw new Error("Main image is required — upload one");const M=[y,...s.gallery.filter(k=>k.src!==y.src)],x={id:C,name:w,shortName:s.shortName.trim()||w,category:s.category,craft:s.craft.trim(),price:p,image:y,gallery:M,meta:s.meta.trim(),badge:s.badge.trim(),description:s.description.trim(),details:h,variants:u,lead:s.lead.trim()};return s.featured&&(x.featured=!0),x}function jf(s){return new Promise((c,l)=>{const p=new FileReader;p.onerror=()=>l(new Error("could not read file")),p.onload=async()=>{try{const h=await fetch("/api/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:s.name,data:p.result})}),u=await h.json();if(!h.ok||u.error)throw new Error(u.error||"upload failed");c(u.src)}catch(h){l(h)}},p.readAsDataURL(s)})}const Pf=`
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
`;function Kf(){const[s,c]=b.useState([]),[l,p]=b.useState(!1),[h,u]=b.useState(""),[w,C]=b.useState("list"),[y,M]=b.useState(null),[x,k]=b.useState(qd),[E,O]=b.useState(""),[H,_]=b.useState(!1),[A,U]=b.useState(!1),[Z,X]=b.useState(""),[re,R]=b.useState("all"),[I,ae]=b.useState("");b.useEffect(()=>{const P=sessionStorage.getItem("ke_admin_msg");if(P){ae(P),sessionStorage.removeItem("ke_admin_msg");const z=setTimeout(()=>ae(""),4e3);return()=>clearTimeout(z)}},[]),b.useEffect(()=>{let P=!1;return fetch("/api/products").then(z=>{if(!z.ok)throw new Error("HTTP "+z.status);return z.json()}).then(z=>{if(!P){if(!Array.isArray(z))throw new Error("bad payload");c(z),p(!0)}}).catch(z=>{P||(u(String(z.message||z)),p(!0))}),()=>{P=!0}},[]);const Ce=b.useMemo(()=>{const P=Z.trim().toLowerCase();return s.filter(z=>re!=="all"&&z.category!==re?!1:P?(z.name||"").toLowerCase().includes(P)||(z.id||"").toLowerCase().includes(P)||(z.craft||"").toLowerCase().includes(P):!0)},[s,Z,re]);function de(P,z){k(g=>({...g,[P]:z}))}function Ve(){k(qd()),M(null),O(""),C("edit"),window.scrollTo(0,0)}function wa(P){k(Sf(P)),M(P.id),O(""),C("edit"),window.scrollTo(0,0)}function Fe(){C("list"),O("")}function ze(){!y&&x.name&&!x.id&&de("id",vh(x.name))}async function _e(P,z){if(P){U(!0),O("");try{const g=await jf(P);k(z==="main"?N=>({...N,image:{...N.image,src:g}}):N=>({...N,gallery:[...N.gallery,{src:g,alt:N.image.alt||N.name}]}))}catch(g){O(String(g.message||g))}finally{U(!1)}}}async function Ie(P,z){sessionStorage.setItem("ke_admin_msg",z);const g=await fetch("/api/products",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(P)}),N=await g.json().catch(()=>({}));if(!g.ok||N.error)throw sessionStorage.removeItem("ke_admin_msg"),new Error(N.error||"save failed (HTTP "+g.status+")");c(P)}async function fe(P){P.preventDefault(),O(""),_(!0);try{const z=Cf(x,y);if(!y&&s.some(N=>N.id===z.id))throw new Error('A product with ID "'+z.id+'" already exists');const g=y?s.map(N=>N.id===y?z:N):[...s,z];await Ie(g,y?"Updated "+z.name:"Added "+z.name)}catch(z){O(String(z.message||z)),_(!1)}}async function ge(P){if(window.confirm('Delete "'+P.name+'"?')){O("");try{const z=s.filter(g=>g.id!==P.id);await Ie(z,"Deleted "+P.name)}catch(z){O(String(z.message||z))}}}function q(P){return P.price===null||P.price===void 0?"On request":window.KE_formatPrice?window.KE_formatPrice(P.price):"₹"+P.price}return n.jsxs("div",{className:"adm",children:[n.jsx("style",{children:Pf}),n.jsx("h1",{children:"Admin — Products"}),n.jsxs("div",{className:"sub",children:[l&&!h?s.length+" products in the catalogue":"Loading…"," · edits are saved to the catalogue file"]}),I?n.jsx("div",{className:"toast",children:I}):null,E?n.jsx("div",{className:"err",children:E}):null,h?n.jsxs("div",{className:"err",children:["Could not load products: ",h]}):null,w==="list"?n.jsxs(n.Fragment,{children:[n.jsxs("div",{className:"bar",children:[n.jsx("button",{type:"button",onClick:Ve,children:"+ New product"}),n.jsx("input",{style:{width:240},placeholder:"Search name, ID, craft…",value:Z,onChange:P=>X(P.target.value)}),n.jsxs("select",{value:re,onChange:P=>R(P.target.value),style:{width:170},children:[n.jsx("option",{value:"all",children:"All categories"}),Rd.map(P=>n.jsx("option",{value:P,children:window.KE_CATEGORIES&&window.KE_CATEGORIES[P]&&window.KE_CATEGORIES[P].label||P},P))]}),n.jsx(T,{className:"btn ghost",to:"/",style:{textDecoration:"none",display:"inline-block"},children:"View site ↗"})]}),n.jsx("div",{className:"card",style:{padding:0},children:n.jsxs("table",{children:[n.jsx("thead",{children:n.jsxs("tr",{children:[n.jsx("th",{}),n.jsx("th",{children:"Name"}),n.jsx("th",{children:"Category"}),n.jsx("th",{children:"Craft"}),n.jsx("th",{children:"Price"}),n.jsx("th",{})]})}),n.jsxs("tbody",{children:[Ce.map(P=>n.jsxs("tr",{children:[n.jsx("td",{children:P.image&&P.image.src?n.jsx("img",{className:"thumb",src:P.image.src,alt:"",loading:"lazy"}):n.jsx("span",{className:"thumb"})}),n.jsxs("td",{children:[n.jsx("div",{className:"name",children:P.name}),n.jsx("div",{className:"id",children:P.id})]}),n.jsx("td",{children:P.category}),n.jsx("td",{children:P.craft}),n.jsx("td",{className:"price",children:q(P)}),n.jsxs("td",{className:"acts",children:[n.jsx("button",{className:"mini",type:"button",onClick:()=>wa(P),children:"Edit"}),n.jsx("button",{className:"mini del",type:"button",onClick:()=>ge(P),children:"Delete"})]})]},P.id)),Ce.length===0&&n.jsx("tr",{children:n.jsx("td",{colSpan:"6",style:{color:"#999",padding:24},children:"No products match."})})]})]})})]}):n.jsxs("form",{className:"card",onSubmit:fe,children:[n.jsxs("div",{className:"bar",style:{justifyContent:"space-between"},children:[n.jsx("strong",{style:{fontSize:17},children:y?"Edit — "+y:"New product"}),n.jsxs("span",{className:"row",children:[n.jsx("button",{className:"ghost",type:"button",onClick:Fe,disabled:H,children:"Cancel"}),n.jsx("button",{type:"submit",disabled:H||A,children:H?"Saving…":"Save product"})]})]}),n.jsxs("div",{className:"grid",children:[n.jsxs("div",{children:[n.jsx("label",{children:"Name"}),n.jsx("input",{value:x.name,onChange:P=>de("name",P.target.value),onBlur:ze,placeholder:"Pure Pashmina Border Shawl",required:!0})]}),n.jsxs("div",{children:[n.jsxs("label",{children:["ID ",y?"(locked)":"(auto from name)"]}),n.jsx("input",{value:y||x.id,onChange:P=>de("id",P.target.value),disabled:!!y,placeholder:"pash-pure-pashmina-border-shawl"})]}),n.jsxs("div",{children:[n.jsx("label",{children:"Short name"}),n.jsx("input",{value:x.shortName,onChange:P=>de("shortName",P.target.value),placeholder:"shown on cards"})]}),n.jsxs("div",{children:[n.jsx("label",{children:"Badge"}),n.jsx("input",{value:x.badge,onChange:P=>de("badge",P.target.value),placeholder:"Kani, Sozni…"})]}),n.jsxs("div",{children:[n.jsx("label",{children:"Category"}),n.jsx("select",{value:x.category,onChange:P=>de("category",P.target.value),children:Rd.map(P=>n.jsx("option",{value:P,children:window.KE_CATEGORIES&&window.KE_CATEGORIES[P]&&window.KE_CATEGORIES[P].label||P},P))})]}),n.jsxs("div",{children:[n.jsx("label",{children:"Craft"}),n.jsx("input",{list:"ke-crafts",value:x.craft,onChange:P=>de("craft",P.target.value),placeholder:"Kani, Sozni, Handloom…"}),n.jsx("datalist",{id:"ke-crafts",children:xf.map(P=>n.jsx("option",{value:P},P))})]}),n.jsxs("div",{children:[n.jsx("label",{children:"Price (₹, blank = on request)"}),n.jsx("input",{type:"number",min:"0",value:x.price,onChange:P=>de("price",P.target.value),placeholder:"24500"})]}),n.jsxs("div",{children:[n.jsx("label",{children:"Meta line"}),n.jsx("input",{value:x.meta,onChange:P=>de("meta",P.target.value),placeholder:"Kashmir, Kani weave"})]}),n.jsxs("div",{className:"full",children:[n.jsx("label",{children:"Description"}),n.jsx("textarea",{value:x.description,onChange:P=>de("description",P.target.value)})]}),n.jsxs("div",{children:[n.jsx("label",{children:"Details — one per line, “Key: Value”"}),n.jsx("textarea",{value:x.details,onChange:P=>de("details",P.target.value),placeholder:`Origin: Kashmir Valley
Width: 150 cm
Length: 210 cm`})]}),n.jsxs("div",{children:[n.jsx("label",{children:"Variants (comma separated)"}),n.jsx("textarea",{value:x.variants,onChange:P=>de("variants",P.target.value),placeholder:"Ivory Paisley, Mustard",style:{minHeight:60}}),n.jsx("label",{style:{marginTop:10},children:"Lead time"}),n.jsx("input",{value:x.lead,onChange:P=>de("lead",P.target.value)})]}),n.jsx("div",{className:"full row",style:{gap:18},children:n.jsxs("label",{style:{margin:0,display:"flex",gap:8,alignItems:"center",textTransform:"none",letterSpacing:0,fontSize:14,color:"#333"},children:[n.jsx("input",{type:"checkbox",style:{width:"auto"},checked:x.featured,onChange:P=>de("featured",P.target.checked)}),"Featured on home page"]})}),n.jsxs("div",{className:"full",children:[n.jsx("label",{children:"Main image"}),n.jsxs("div",{className:"mainimg",children:[x.image.src?n.jsx("img",{src:x.image.src,alt:""}):n.jsx("div",{className:"thumb",style:{width:120,height:150}}),n.jsxs("div",{style:{flex:1},children:[n.jsxs("div",{className:"row",children:[n.jsxs("label",{style:{margin:0},children:[n.jsx("span",{className:"btn ghost",style:{display:"inline-block",cursor:"pointer"},children:A?"Uploading…":"Upload image"}),n.jsx("input",{type:"file",accept:Hd,style:{display:"none"},disabled:A,onChange:P=>{_e(P.target.files[0],"main"),P.target.value=""}})]}),n.jsx("span",{className:"id",children:x.image.src||"no image yet"})]}),n.jsxs("div",{style:{marginTop:8},children:[n.jsx("label",{children:"Alt text"}),n.jsx("input",{value:x.image.alt,onChange:P=>de("image",{...x.image,alt:P.target.value})})]})]})]})]}),n.jsxs("div",{className:"full",children:[n.jsxs("label",{children:["Gallery (",x.gallery.length," extra images — first image above is the main shot)"]}),n.jsxs("div",{className:"gal",children:[x.gallery.map((P,z)=>n.jsxs("div",{className:"galitem",children:[n.jsx("button",{className:"rm",type:"button",onClick:()=>k(g=>({...g,gallery:g.gallery.filter((N,te)=>te!==z)})),children:"✕"}),n.jsx("img",{src:P.src,alt:""}),n.jsx("input",{value:P.alt,placeholder:"alt text",onChange:g=>{const N=g.target.value;k(te=>({...te,gallery:te.gallery.map((ne,se)=>se===z?{...ne,alt:N}:ne)}))}})]},P.src+z)),n.jsx("div",{className:"galitem",children:n.jsxs("label",{style:{margin:0},children:[n.jsx("div",{style:{width:96,height:120,border:"1px dashed #bbb",display:"flex",alignItems:"center",justifyContent:"center",color:"#999",cursor:"pointer",background:"#fafafa",fontSize:24},children:"+"}),n.jsx("input",{type:"file",accept:Hd,style:{display:"none"},disabled:A,onChange:P=>{_e(P.target.files[0],"gallery"),P.target.value=""}})]})})]})]})]}),n.jsxs("div",{className:"bar",style:{marginTop:20,justifyContent:"flex-end"},children:[n.jsx("button",{className:"ghost",type:"button",onClick:Fe,disabled:H,children:"Cancel"}),n.jsx("button",{type:"submit",disabled:H||A,children:H?"Saving…":"Save product"})]})]})]})}const oa={about:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About | Kashmir Emporium, Chennai</title>
  <meta name="description" content="A family counter at Spencer Plaza, Chennai, buying pashmina, carpets, papier-mÃ¢chÃ© and walnut from Kashmir and explaining what it sells.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="About | Kashmir Emporium, Chennai">
  <meta property="og:description" content="A family counter at Spencer Plaza, Chennai, buying pashmina, carpets, papier-mÃ¢chÃ© and walnut from Kashmir and explaining what it sells.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>About</span>
    </div>
    <section class="about-hero wrap">
      <p class="kicker">Est. in Srinagar Â· Kept in Chennai</p>
      <h1>Objects with a<br><em>life before</em> the shop.</h1>
      <div class="about-hero-foot">
        <p class="about-hero-lede">A family counter in Spencer Plaza, and a long line of looms, needles and brushes behind it.</p>
        <p class="about-hero-note">First floor, Second Phase<br>Spencer Plaza, Chennai</p>
      </div>
    </section>
    <figure class="about-wide wrap reveal">
      <img src="/theexstudio001-yra.github.io/assets/opt/woodcarving.webp" alt="Kashmiri walnut carving and papier-mÃ¢chÃ© objects on a dark shelf." width="1400" height="900">
      <figcaption>Walnut, papier-mÃ¢chÃ© and wool, photographed at the counter. Reference image: Wikimedia Commons.</figcaption>
    </figure>
    <section class="section section--white">
      <div class="wrap about-counter">
        <figure class="about-counter-media reveal">
          <img src="/theexstudio001-yra.github.io/assets/opt/showkat-wani.png" alt="Mr. Rlan A. Rlan of Kashmir Emporium, at the counter in Chennai." loading="lazy">
          <figcaption>Mr. Rlan A. Rlan, at the counter in Chennai.</figcaption>
        </figure>
        <div class="about-counter-copy reveal">
          <p class="kicker">About us</p>
          <h2>The man behind the counter.</h2>
          <p>Mr. Rlan A. Rlan, an enterprising businessman, inherited his forefather business from fathers in the field of arts and crafts. He later started his firm arts and crafts store under Shibiram Arts in India at Chennai Spencer Plaza. Kashmir Emporium is the Brand Name of Shibiram Arts which is also housed in Spencer Plaza. The Store is established in 1985 in Chennai India. His firm has catered and provided the quality products to various attractions around the world.</p>
          <p>A sustainable luxury brand with a focus on enhancing commercial and residential spaces with exquisitely authentic rugs, throws and pashmina shawl jewellery handcrafted with finesse, finesse &amp; purpose.</p>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div><h2>Our Pride, Passion &amp; Purpose</h2><p>Three promises, as written in our brochure.</p></div>
        </div>
        <div class="about-values">
          <div class="about-value"><span class="about-value-label">Pride</span><h3>Our Pride</h3><p>A galore of rugs, carpets, throws and shawls and jewellery â€” Kashmir art pieces enhance spaces in your homes, office and shops with its exquisitely authentic rugs. With a 10 year legacy behind us, we showcase a wealthy and unique collection of rugs from around the world some of which are from Persia, Turkey, Central Asia, Kashmir, Caucasian and Spain making it most valuable as they grow by. We also house modern rugs that are hand knotted.</p></div>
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
          <a class="text-link" href="/process">See how we choose a piece</a>
        </div>
      </div>
    </section>
    <section class="about-pull">
      <div class="wrap">
        <blockquote>â€œWe are not selling the idea of Kashmir. We are selling the thing itself, and the thing has to be good.â€</blockquote>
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
            
            <a class="text-link" href="/contact">Contact the shop</a>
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
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>Contact</span>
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
          <p>This prototype does not send yet. For a reply today, call the counter.</p>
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
            <p>Daily, 9:30amâ€“9:00pm</p>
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
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
  <meta name="description" content="Notes on pashmina, Kani weaving, silk carpets and the crafts behind the Kashmir Emporium counter in Chennai.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Stories from the counter | Kashmir Emporium">
  <meta property="og:description" content="Notes on pashmina, Kani weaving, silk carpets and the crafts behind the Kashmir Emporium counter in Chennai.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>Stories</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">The journal</p>
          <h1>Stories from the counter.</h1>
          <p>Notes on the crafts, the cloth and the people behind them. Written slowly, between customers.</p>
        </div>
        <a class="text-link" href="/collection">Shop the collection</a>
      </div>
    </section>

    <section class="journal-index wrap">
      <a class="journal-feature reveal" href="/journal/pashmina">
        <figure class="journal-feature-media">
          <img src="/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp" alt="An embroidered pashmina shawl in pale ivory with fine floral borders." width="1200" height="800">
        </figure>
        <div class="journal-feature-copy">
          <p class="journal-feature-meta">Guide Â· Pashmina</p>
          <h2>How to read a pashmina</h2>
          <p>Fibre, weave and the small details that separate a shawl from a souvenir. A counter guide to looking closely.</p>
          <span class="text-link">Read the story <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        </div>
      </a>

      <div class="story-grid">
        <a class="story-card reveal" href="/journal/carpets">
          <div class="story-card-media"><img src="/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp" alt="A dark-ground Kashmir carpet with a dense floral border." loading="lazy"></div>
          <p class="story-meta">Craft Â· 7 min read</p>
          <h3>A carpet's grammar</h3>
          <p>Knots per inch, warp, weft, and why a carpet changes with the light.</p>
        </a>
        <a class="story-card reveal" href="/journal/pashmina#boteh">
          <div class="story-card-media"><img src="/theexstudio001-yra.github.io/assets/opt/motif.webp" alt="A study of a turquoise paisley motif from a Kashmir shawl." loading="lazy"></div>
          <p class="story-meta">History Â· 4 min read</p>
          <h3>The boteh, explained</h3>
          <p>How a curved Kashmir motif travelled to Paisley and back.</p>
        </a>
        <a class="story-card reveal" href="/journal/carpets#light">
          <div class="story-card-media"><img src="/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp" alt="A hand-knotted carpet with a dark field and a dense millefleur floral border." loading="lazy"></div>
          <p class="story-meta">Material Â· 5 min read</p>
          <h3>Why silk changes colour</h3>
          <p>The same carpet can look blue at noon and green by lamplight. Here is why.</p>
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
        <p class="letter-note" data-letter-note>Prototype form. No email will be sent.</p>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
  <title>How to read a pashmina | Kashmir Emporium</title>
  <meta name="description" content="A counter guide to pashmina: fibre, weave, the boteh motif and what to look for before you buy.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="How to read a pashmina | Kashmir Emporium">
  <meta property="og:description" content="A counter guide to pashmina: fibre, weave, the boteh motif and what to look for before you buy.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="reading-progress" data-reading-progress></div>
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><a href="/journal">Stories</a><span>/</span><span>How to read a pashmina</span>
    </div>
    <section class="article-header wrap">
      <h1>How to read a pashmina</h1>
      <p class="article-dek">Fibre, weave and the small details that separate a shawl from a souvenir.</p>
      <div class="article-meta"><span>Guide Â· Pashmina</span><span>6 min read</span><span>Chennai</span></div>
    </section>
    <figure class="article-hero wrap">
      <img src="/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp" alt="An embroidered pashmina shawl in pale ivory with fine floral borders." width="1600" height="1000">
      <figcaption>An ivory pashmina with a fine embroidered border. Reference image: Wikimedia Commons.</figcaption>
    </figure>

    <section class="journal-page wrap">
      <div class="journal-layout">
        <article class="article">
          <p class="article-lede">Most people meet a pashmina in a shop, folded on a shelf. It is worth knowing what happened before it got there.</p>

          <h2 id="pashmina">The fibre</h2>
          <p>Pashmina comes from the undercoat of the Himalayan goat, combed out in spring rather than shorn. The fibre is fine and warm for its weight. It is also fragile before it is spun, which is why the best shawls feel light rather than heavy.</p>
          <p>A plain pashmina is woven on a handloom. A Kani shawl is a different animal: the pattern is built into the cloth with small wooden sticks, so a single shawl can take months. Sozni is embroidery added after the weave, worked so finely that the reverse is nearly as neat as the front.</p>

          <figure>
            <img src="/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp" alt="An embroidered pashmina shawl in pale ivory with fine floral borders." loading="lazy">
            <figcaption>An ivory pashmina with a fine embroidered border. Reference image: Wikimedia Commons.</figcaption>
          </figure>

          <h3>What to look for</h3>
          <p>Hold the shawl up to the light. A good weave is even, with no thick lines running through it. Look at the back of the embroidery: if the motif is printed, the reverse will be blank or faint. Run the fringe through your fingers. Hand-twisted fringe has a little irregularity; machine-cut fringe is uniform to the millimetre.</p>
          <p>None of this replaces handling the piece. At the counter, we will unfold a few and let you compare the weight, the drape and the finish.</p>

          <figure>
            <img src="/theexstudio001-yra.github.io/assets/opt/handwoven-pashmina.webp" alt="A handwoven pashmina wrap in undyed natural fibre, folded on a pale surface." loading="lazy">
            <figcaption>A handwoven pashmina wrap in natural fibre. Reference image: Wikimedia Commons.</figcaption>
          </figure>

          <blockquote>A shawl is not a souvenir. It is a piece of cloth with a place and a season in it.</blockquote>

          <h2 id="boteh">The boteh, explained</h2>
          <p>The curved motif on many Kashmir shawls is a boteh, a shape that travelled from the Valley to Europe and came back with the name paisley. Its outline is simple: a teardrop with the tip bent to one side. Inside, the pattern can be a garden, a cypress, a row of small flowers.</p>
          <p>Weavers use the boteh as a frame, not a fixed stamp. Two shawls with the same outline can carry completely different interiors. That is one reason a shop counter is still useful: you can put them side by side.</p>

          <figure>
            <img src="/theexstudio001-yra.github.io/assets/opt/weaver-painting.webp" alt="A historical painting of a shawl weaver's shop with bolts of cloth and seated weavers." loading="lazy">
            <figcaption>A shawl weaver's shop, likely Amritsar, ca. 1874. Reference image: Wikimedia Commons.</figcaption>
          </figure>

          <figure>
            <img src="/theexstudio001-yra.github.io/assets/opt/motif.webp" alt="A study of a turquoise paisley motif from a Kashmir shawl." loading="lazy">
            <figcaption>A turquoise boteh motif, studied flat. Reference image: Wikimedia Commons.</figcaption>
          </figure>

          <p>If you are choosing a first piece, start with the colour you will actually wear. The craft is worth learning, but the shawl should leave the house.</p>
          <a class="text-link" href="/collection?craft=pashmina">See the pashmina in the collection</a>

          <div class="article-shop">
            <h2>Shop the story</h2>
            <div class="product-grid">
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/product?piece=kani-indigo" aria-label="View Kani Pashmina Shawl, Indigo Boteh">
              <img src="/theexstudio001-yra.github.io/assets/opt/shawl.webp" alt="A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border." loading="lazy">
              <span class="product-badge">Kani</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="kani-indigo" aria-label="Save Kani Pashmina Shawl, Indigo Boteh to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, Kani weave</p>
            <h3 class="product-name"><a href="/product?piece=kani-indigo">Kani Pashmina Shawl, Indigo Boteh</a></h3>
            <p class="product-price">â‚¹55,000</p>
            <p class="product-ship">Ships from Chennai</p>
            <button class="card-add" type="button" data-card-add="kani-indigo" data-variant="Indigo">Add to bag</button>
          </div>
        </article>
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/product?piece=handwoven-natural" aria-label="View Handwoven Pashmina Wrap, Natural">
              <img src="/theexstudio001-yra.github.io/assets/opt/handwoven-pashmina.webp" alt="Close-up of a natural undyed handwoven pashmina shawl and its fringe." loading="lazy">
              <span class="product-badge">Handloom</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="handwoven-natural" aria-label="Save Handwoven Pashmina Wrap, Natural to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, handloom weave</p>
            <h3 class="product-name"><a href="/product?piece=handwoven-natural">Handwoven Pashmina Wrap, Natural</a></h3>
            <p class="product-price">â‚¹18,900</p>
            <p class="product-ship">Ships from Chennai</p>
            <button class="card-add" type="button" data-card-add="handwoven-natural" data-variant="Natural">Add to bag</button>
          </div>
        </article>
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/product?piece=embroidered-ivory" aria-label="View Embroidered Pashmina Shawl, Ivory Vine">
              <img src="/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp" alt="An embroidered pashmina shawl in pale ivory with fine floral borders." loading="lazy">
              <span class="product-badge">Sozni</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="embroidered-ivory" aria-label="Save Embroidered Pashmina Shawl, Ivory Vine to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, Sozni embroidery</p>
            <h3 class="product-name"><a href="/product?piece=embroidered-ivory">Embroidered Pashmina Shawl, Ivory Vine</a></h3>
            <p class="product-price">â‚¹28,500</p>
            <p class="product-ship">Ships from Chennai</p>
            <button class="card-add" type="button" data-card-add="embroidered-ivory" data-variant="Ivory">Add to bag</button>
          </div>
        </article>
            </div>
          </div>

          <div class="article-next">
            <p>Next story</p>
            <a href="/journal/carpets">A carpet's grammar <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
          </div>
        </article>

        <aside class="journal-aside">
          <div class="journal-toc">
            <h2>In this story</h2>
            <a href="#pashmina">The fibre</a>
            <a href="#boteh">The boteh, explained</a>
            <a href="/collection?craft=pashmina">Shop pashmina</a>
          </div>
          <div class="journal-shop">
            <h2>From the counter</h2>
            <p>More than 100 sample pieces, chosen at Spencer Plaza. Prices and availability are confirmed by phone.</p>
            <a class="btn btn--sm" href="/collection">Shop all pieces</a>
          </div>
        </aside>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
  <title>A carpet's grammar | Kashmir Emporium</title>
  <meta name="description" content="Knots, warp, weft and the way a hand-knotted Kashmir carpet changes with the light.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="A carpet's grammar | Kashmir Emporium">
  <meta property="og:description" content="Knots, warp, weft and the way a hand-knotted Kashmir carpet changes with the light.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="reading-progress" data-reading-progress></div>
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><a href="/journal">Stories</a><span>/</span><span>A carpet's grammar</span>
    </div>
    <section class="article-header wrap">
      <h1>A carpet's grammar.</h1>
      <p class="article-dek">Knots, warp, weft and the way a carpet changes with the light. A short guide to reading the floor.</p>
      <div class="article-meta"><span>Craft Â· Silk carpets</span><span>7 min read</span><span>Chennai</span></div>
    </section>
    <figure class="article-hero wrap">
      <img src="/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp" alt="A hand-knotted carpet with a dark field and a dense millefleur floral border." width="1600" height="1000">
      <figcaption>A millefleur carpet, Kashmir. Reference image: The Metropolitan Museum of Art.</figcaption>
    </figure>

    <section class="journal-page wrap">
      <div class="journal-layout">
        <article class="article">
          <p class="article-lede">A carpet is a small architecture. It has a foundation, a surface and a way of holding light. Once you see the grammar, the price stops looking arbitrary.</p>

          <h2 id="knots">Knots, warp and weft</h2>
          <p>The warp is the vertical frame, the weft is the horizontal pass, and the knot is the tuft that makes the pile. A carpet's fineness is usually described in knots per inch. More knots can mean a finer drawing, but only if the wool or silk is good and the weaver has the skill to use them.</p>
          <p>Knot count is not a score. A coarse tribal carpet can be more beautiful than a fine commercial one. What matters is whether the design, the material and the knot count belong together.</p>

          <figure>
            <img src="/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp" alt="A dark-ground Kashmir carpet with a dense floral border." loading="lazy">
            <figcaption>A Kashmir Durbar carpet, late 19th century. Reference image: Wikimedia Commons.</figcaption>
          </figure>

          <h3>What to look for</h3>
          <p>Fold a corner and look at the back. The knots should be tight and even, with no white weft grinning through. Run a hand across the pile: it should feel dense, not spongy. Look along the edge for a clean selvedge and a fringe that is part of the carpet, not sewn on afterwards.</p>

          <h2 id="light">Why silk changes colour</h2>
          <p>Silk takes dye differently from wool, and its fibre reflects light like a small mirror. The same field can read indigo in the morning, teal at noon and near-black by lamplight. That is not a fault. It is the material doing what silk does.</p>
          <p>Wool is steadier. It holds a matte colour and wears longer underfoot. A silk carpet is for a room where the floor is looked at as much as walked on; a wool carpet is for a room that is lived in.</p>

          <blockquote>A carpet is not a picture. It is a surface that has to survive feet, light and time.</blockquote>

          <h2 id="care">What to ask before you buy</h2>
          <p>Ask what the pile is: silk, wool, or a blend. Ask where it was made and who knotted it. Ask whether the fringe is original and whether any area has been repaired. Ask how it should be cleaned. A seller who cannot answer these questions is selling you a mood, not a carpet.</p>
          <p>At the counter we will unfold a carpet, turn it over and let you see the back. If you are buying for a particular room, bring the measurements and a photo of the light. It is easier than guessing.</p>

          <figure>
            <img src="/theexstudio001-yra.github.io/assets/opt/woolen-carpet.webp" alt="A woolen carpet with a millefleurs decoration." loading="lazy">
            <figcaption>A wool carpet with millefleurs decoration, Kashmir, 17th century. Reference image: Cleveland Museum of Art.</figcaption>
          </figure>

          <a class="text-link" href="/collection?craft=carpets">See the carpets in the collection</a>

          <div class="article-shop">
            <h2>Shop the story</h2>
            <div class="product-grid">
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/product?piece=carpet-millefleur" aria-label="View Hand-Knotted Silk Carpet, Millefleur">
              <img src="/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp" alt="A hand-knotted carpet with a dark field and a dense millefleur floral border." loading="lazy">
              <span class="product-badge">Silk</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="carpet-millefleur" aria-label="Save Hand-Knotted Silk Carpet, Millefleur to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, hand-knotted</p>
            <h3 class="product-name"><a href="/product?piece=carpet-millefleur">Hand-Knotted Silk Carpet, Millefleur</a></h3>
            <p class="product-price">Price on request</p>
            <p class="product-ship">Ships from Chennai</p>
            <a class="card-add card-add--ghost" href="/product?piece=carpet-millefleur">Enquire</a>
          </div>
        </article>
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/product?piece=kani-indigo" aria-label="View Kani Pashmina Shawl, Indigo Boteh">
              <img src="/theexstudio001-yra.github.io/assets/opt/shawl.webp" alt="A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border." loading="lazy">
              <span class="product-badge">Kani</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="kani-indigo" aria-label="Save Kani Pashmina Shawl, Indigo Boteh to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, Kani weave</p>
            <h3 class="product-name"><a href="/product?piece=kani-indigo">Kani Pashmina Shawl, Indigo Boteh</a></h3>
            <p class="product-price">â‚¹55,000</p>
            <p class="product-ship">Ships from Chennai</p>
            <button class="card-add" type="button" data-card-add="kani-indigo" data-variant="Indigo">Add to bag</button>
          </div>
        </article>
        <article class="product-card reveal">
          <div class="product-media-wrap">
            <a class="product-media" href="/product?piece=walnut-chinar" aria-label="View Walnut Wood Carving, Chinar Leaf">
              <img src="/theexstudio001-yra.github.io/assets/opt/woodcarving.webp" alt="Kashmiri walnut wood carving and papier-mÃ¢chÃ© objects on display." loading="lazy">
              <span class="product-badge">Walnut</span>
            </a>
            <button class="wishlist-button" type="button" data-wishlist-toggle="walnut-chinar" aria-label="Save Walnut Wood Carving, Chinar Leaf to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
          </div>
          <div class="product-info">
            <p class="product-meta">Kashmir, hand-carved</p>
            <h3 class="product-name"><a href="/product?piece=walnut-chinar">Walnut Wood Carving, Chinar Leaf</a></h3>
            <p class="product-price">â‚¹5,600</p>
            <p class="product-ship">Ships from Chennai</p>
            <button class="card-add" type="button" data-card-add="walnut-chinar" data-variant="Natural">Add to bag</button>
          </div>
        </article>
            </div>
          </div>

          <div class="article-next">
            <p>Next story</p>
            <a href="/journal/pashmina">How to read a pashmina <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
          </div>
        </article>

        <aside class="journal-aside">
          <div class="journal-toc">
            <h2>In this story</h2>
            <a href="#knots">Knots, warp and weft</a>
            <a href="#light">Why silk changes colour</a>
            <a href="#care">What to ask before you buy</a>
            <a href="/collection?craft=carpets">Shop carpets</a>
          </div>
          <div class="journal-shop">
            <h2>From the counter</h2>
            <p>More than 100 sample pieces, chosen at Spencer Plaza. Prices and availability are confirmed by phone.</p>
            <a class="btn btn--sm" href="/collection">Shop all pieces</a>
          </div>
        </aside>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
  <title>FAQ | Kashmir Emporium</title>
  <meta name="description" content="Answers on stock, shipping, returns, care and visiting the Kashmir Emporium counter at Spencer Plaza, Chennai.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="FAQ | Kashmir Emporium">
  <meta property="og:description" content="Answers on stock, shipping, returns, care and visiting the Kashmir Emporium counter at Spencer Plaza, Chennai.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>FAQ</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">Questions</p>
          <h1>The things people ask at the counter.</h1>
          <p>Short answers first. If yours is not here, call the shop or send a message.</p>
        </div>
        <a class="text-link" href="/contact">Ask the shop</a>
      </div>
    </section>

    <section class="section">
      <div class="wrap legal-layout">
        <aside class="legal-toc">
          <h2>On this page</h2>
          <a href="#shop">Shop</a>
          <a href="#shipping">Shipping</a>
          <a href="#returns">Returns</a>
          <a href="#care">Care</a>
          <a href="#visit">Visit</a>
        </aside>
        <div class="panel-card faq-panel">
          <section class="faq-group" id="shop">
            <h2>Shop</h2>
            <details class="faq-item" open>
              <summary>Are the pieces in stock?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>The collection is a sample of what the counter carries. Many pieces are one-off, so the best answer is a call or a message. We will tell you what is on the shelf today and send a photo if you are comparing.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Can I see more photos before I buy?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Yes. Call or message the shop with the piece you are looking at. We will send additional views, including the back, the fringe and any repair. The 100-detail archive on each product page is a reference set, not a substitute for the actual piece.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Do you make custom pieces?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>For carpets, yes, with a lead time that depends on size and knot count. For pashmina, custom colour and border work is sometimes possible. Custom work is quoted individually and is final sale once the loom or needle work begins.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>How do I know a pashmina is real?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>You handle it. A good pashmina is warm for its weight, has an even weave and a hand-twisted fringe. The back of an embroidery is as neat as the front. At the counter we will show you the difference between a plain weave, a Kani weave and a Sozni embroidery, and we will tell you which is which.</p></div></div>
            </details>
          </section>

          <section class="faq-group" id="shipping">
            <h2>Shipping</h2>
            <details class="faq-item">
              <summary>Where do you ship?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Across India and worldwide from Chennai. Ready pieces leave in 3â€“5 working days. Carpets and custom work take longer; we confirm the date before you pay.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Are duties included?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>No. Import duties and local taxes, where they apply, are paid by the recipient. We declare the parcel honestly and will not mark a shipment as a gift.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Is cash on delivery available?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Yes, in India, on eligible pincodes. Use the pincode check on a product page, or call the shop and we will confirm.</p></div></div>
            </details>
          </section>

          <section class="faq-group" id="returns">
            <h2>Returns</h2>
            <details class="faq-item">
              <summary>What is the return window?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Seven days from delivery on ready pieces, in original condition, with the craft passport and packaging. Tell us before you send it back so we know what is coming.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Can I return a custom piece?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>No. Made-to-order carpets and custom needlework are final sale once work begins. We will show you the design, the colours and the expected finish before we start.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>What if it arrives damaged?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Photograph the parcel and the piece before you unpack it fully, then call the shop the same day. We will sort out a replacement, a repair or a refund depending on what the piece is.</p></div></div>
            </details>
          </section>

          <section class="faq-group" id="care">
            <h2>Care</h2>
            <details class="faq-item">
              <summary>How do I clean a pashmina?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Dry clean it. Do not machine wash, wring or tumble dry. Air it after wearing, fold it loosely and keep it away from direct sun. Cedar or neem keeps insects out without perfume.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>How do I clean a carpet?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Vacuum without a beater bar, blot spills immediately and have it professionally cleaned every few years. Rotate it occasionally so the light falls evenly.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Can you repair a piece later?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Often, yes. Send a photo and we will tell you what is possible. Pashmina repair, carpet re-fringing and walnut touch-ups are the usual requests.</p></div></div>
            </details>
          </section>

          <section class="faq-group" id="visit">
            <h2>Visit</h2>
            <details class="faq-item">
              <summary>Where exactly is the shop?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>F 110 &amp; F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002. Take the stairs or lift to the first floor and ask for the Kashmir counter.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Do I need an appointment?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>No, but a call ahead helps if you want to see carpets or compare several pashmina shawls. We can clear a table and have the pieces ready.</p></div></div>
            </details>
            <details class="faq-item">
              <summary>Is there parking?</summary>
              <div class="faq-answer"><div class="faq-answer-inner"><p>Spencer Plaza has paid parking. The Anna Salai entrance is the easiest for the first floor. Call if you are close and we will guide you in.</p></div></div>
            </details>
          </section>
        </div>
      </div>
    </section>

    <section class="about-cta wrap">
      <div class="about-cta-inner">
        <div><p class="eyebrow">Still unsure</p><h2>Ask a person, not a form.</h2><p>Call the counter during shop hours. If we do not know the answer, we will say so and find out.</p></div>
        <div class="cta-actions"><a class="btn" href="tel:+919840168196">Call +91 98401 68196</a><a class="text-link" href="/contact">Send a message</a></div>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
  <title>Care & repair | Kashmir Emporium</title>
  <meta name="description" content="How to care for pashmina, hand-knotted carpets, papier-mÃ¢chÃ© and walnut, and how to ask for a repair.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Care & repair | Kashmir Emporium">
  <meta property="og:description" content="How to care for pashmina, hand-knotted carpets, papier-mÃ¢chÃ© and walnut, and how to ask for a repair.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>Care</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">Care &amp; repair</p>
          <h1>Keep it well, and it will outlast you.</h1>
          <p>Pashmina, carpets, papier-mÃ¢chÃ© and walnut need different hands. Here is what we tell people at the counter.</p>
        </div>
        <a class="text-link" href="/contact">Ask about a repair</a>
      </div>
    </section>

    <section class="section">
      <div class="wrap care-grid">
        <article class="care-card"><span class="care-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 4C12 4 5 8 5 15c0 3 2 5 5 5 7 0 10-7 10-16Z"/><path d="M4 21c2-6 6-9 11-11"/></svg></span><h2>Pashmina</h2><p>Dry clean only. Air after wearing, fold loosely and keep away from direct sun. Store with cedar or neem, not perfume. Never machine wash, wring or tumble dry.</p></article>
        <article class="care-card"><span class="care-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 15 11-11 5 5L9 20H4v-5Z"/><path d="m8 11 2 2M11 8l2 2M14 5l2 2"/></svg></span><h2>Carpets</h2><p>Vacuum without a beater bar. Blot spills immediately, work from the edge inward. Rotate the carpet now and then so the light falls evenly. Professional clean every few years.</p></article>
        <article class="care-card"><span class="care-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg></span><h2>Papier-mÃ¢chÃ©</h2><p>Dust with a soft dry cloth. Keep away from water, direct heat and prolonged sun. Do not use polish or solvent on the painted surface.</p></article>
        <article class="care-card"><span class="care-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-5"/></svg></span><h2>Walnut</h2><p>Dust with a dry cloth. Feed the wood sparingly with a clear furniture wax, not oil. Keep it out of direct sun and away from radiators, which can open a crack.</p></article>
      </div>
    </section>

    <section class="section section--white">
      <div class="wrap care-note">
        <div>
          <p class="eyebrow">Repair</p>
          <h2>If it is damaged, do not improvise.</h2>
          <p>Send a photo before you try a home remedy. Pashmina can be re-woven, carpets re-fringed, walnut touched up and papier-mÃ¢chÃ© consolidated. The earlier we see it, the more can be saved.</p>
        </div>
        <div class="care-note-actions">
          <a class="btn" href="/contact">Send a photo</a>
          <a class="text-link" href="tel:+919840168196">Call the counter</a>
        </div>
      </div>
    </section>

    <section class="about-cta wrap">
      <div class="about-cta-inner">
        <div><p class="eyebrow">Before you buy</p><h2>Ask for the care notes.</h2><p>Every piece leaves with a craft passport: origin, material and the care it needs. If you lose it, ask us for a copy.</p></div>
        <div class="cta-actions"><a class="btn" href="/collection">Shop the collection</a><a class="text-link" href="/faq">Read the FAQ</a></div>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
  <title>Shipping & returns | Kashmir Emporium</title>
  <meta name="description" content="Delivery windows, international shipping, cash on delivery and the return process for Kashmir Emporium pieces.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Shipping & returns | Kashmir Emporium">
  <meta property="og:description" content="Delivery windows, international shipping, cash on delivery and the return process for Kashmir Emporium pieces.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>Shipping &amp; returns</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">Delivery</p>
          <h1>Packed in Chennai, sent with care.</h1>
          <p>What leaves the counter, how long it takes, and what to do if the piece is not right.</p>
        </div>
        <a class="text-link" href="/order">Track an order</a>
      </div>
    </section>

    <section class="section section--white">
      <div class="wrap">
        <div class="about-values">
          <div class="about-value"><span class="about-value-label">01</span><h3>Ready pieces</h3><p>Pashmina, small objects and ready carpets leave in 3â€“5 working days. Each parcel is packed by hand and sent with tracking.</p></div>
          <div class="about-value"><span class="about-value-label">02</span><h3>Custom work</h3><p>Carpets and needlework are made to order. We confirm the size, colours and expected date before work begins, then keep you updated at the main stages.</p></div>
          <div class="about-value"><span class="about-value-label">03</span><h3>International</h3><p>We ship worldwide from Chennai. Import duties and local taxes are paid by the recipient. We declare parcels honestly and will not mark them as gifts.</p></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head"><div><h2>At a glance</h2><p>Delivery windows are working days, after dispatch.</p></div></div>
        <div class="rate-table-wrap">
          <table class="rate-table">
            <thead><tr><th>Destination</th><th>Window</th><th>Cost</th><th>COD</th></tr></thead>
            <tbody>
              <tr><td>Chennai pickup</td><td>By arrangement</td><td>Free</td><td>Pay at the counter</td></tr>
              <tr><td>India</td><td>3â€“7 days</td><td>Calculated at checkout</td><td>Available on eligible pincodes</td></tr>
              <tr><td>International</td><td>7â€“12 days</td><td>Calculated at checkout</td><td>Not available</td></tr>
            </tbody>
          </table>
        </div>
        <p class="detail-note">These windows are guides, not promises. Customs, weather and remote addresses can add time. If a date is critical, call the shop before ordering.</p>
      </div>
    </section>

    <section class="section section--white">
      <div class="wrap">
        <div class="section-head"><div><h2>If a piece is not right</h2><p>Seven days on ready pieces. Tell us before you send it back.</p></div></div>
        <ol class="process-timeline" data-process-timeline>
          <li class="process-step reveal"><span class="process-step-num">01</span><div><h3>Message the shop</h3><p>Call or use the contact form within seven days of delivery. Tell us the order number and what is wrong.</p></div></li>
          <li class="process-step reveal"><span class="process-step-num">02</span><div><h3>Keep the packaging</h3><p>Return the piece in its original condition, with the craft passport and the packaging it arrived in.</p></div></li>
          <li class="process-step reveal"><span class="process-step-num">03</span><div><h3>Send it back</h3><p>We will confirm the return address and whether the courier can collect. Return shipping is paid by the buyer unless the piece was damaged or misdescribed.</p></div></li>
          <li class="process-step reveal"><span class="process-step-num">04</span><div><h3>Refund or exchange</h3><p>Once the piece is checked, we refund the amount or arrange an exchange. Custom and made-to-order pieces are final sale once work begins.</p></div></li>
        </ol>
      </div>
    </section>

    <section class="about-cta wrap">
      <div class="about-cta-inner">
        <div><p class="eyebrow">Need help</p><h2>Ask before you order.</h2><p>If you are unsure about size, colour or delivery, call the counter. It is easier than a return.</p></div>
        <div class="cta-actions"><a class="btn" href="/contact">Contact the shop</a><a class="text-link" href="/faq">Read the FAQ</a></div>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
  <title>Terms of sale | Kashmir Emporium</title>
  <meta name="description" content="Terms of sale for Kashmir Emporium, Chennai: orders, pricing, shipping, returns, custom work and care.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Terms of sale | Kashmir Emporium">
  <meta property="og:description" content="Terms of sale for Kashmir Emporium, Chennai: orders, pricing, shipping, returns, custom work and care.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>Terms</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">The small print</p>
          <h1>Terms of sale.</h1>
          <p>The rules we intend to trade by. Written plainly, because a shop should be able to explain itself.</p>
        </div>
        <a class="text-link" href="/contact">Ask a question</a>
      </div>
    </section>

    <section class="legal-stage wrap">
      <div class="legal-layout">
        <aside class="legal-toc">
        <h2>Contents</h2>
        <a href="#prototype">Prototype note</a>
        <a href="#orders">Orders</a>
        <a href="#pricing">Pricing</a>
        <a href="#shipping">Shipping</a>
        <a href="#returns">Returns</a>
        <a href="#custom">Custom work</a>
        <a href="#care">Care</a>
        <a href="#ip">Images &amp; text</a>
        <a href="#contact">Contact</a>
      </aside>
      <article class="legal-body">
        <p class="legal-note">Prototype draft Â· Last updated 5 December 2026</p>
        <p>This site is a design prototype for Kashmir Emporium, Chennai. No order is processed and no payment is taken here. The text below describes the terms the live shop intends to use. It should be reviewed by the shop before launch.</p>

        <h2 id="prototype">Prototype note</h2>
        <p>The bag, wishlist and checkout are demonstrations. They store data in your browser only. The order lookup and contact form do not send anything to the shop yet. For a real enquiry, call +91 98401 68196.</p>

        <h2 id="orders">Orders</h2>
        <p>An order is confirmed when the shop accepts it and payment is received, or when a cash-on-delivery order is confirmed by phone. A confirmation message will list the piece, the price, the delivery address and the expected dispatch date.</p>
        <p>We may decline an order if a piece has sold, if the price was listed in error, or if we cannot verify the delivery address. If we decline after payment, we refund the amount in full.</p>

        <h2 id="pricing">Pricing</h2>
        <p>Prices are in Indian rupees and include the piece only. Shipping, duties and local taxes are shown separately where they apply. A price on request is exactly that: call or message and we will quote the piece.</p>
        <p>One-off pieces are priced individually. Two objects that look similar may not cost the same, because the knot count, the age or the hours of work can differ.</p>

        <h2 id="shipping">Shipping</h2>
        <p>Ready pieces are packed in Chennai and sent with tracking, usually within 3â€“5 working days. Carpets and custom work take longer; the expected date is confirmed before payment. Risk passes to the recipient on delivery. Import duties are paid by the recipient.</p>

        <h2 id="returns">Returns</h2>
        <p>Ready pieces can be returned within seven days of delivery, in original condition, with the craft passport and packaging. Tell the shop before sending anything back. Made-to-order and custom pieces are final sale once work begins. Damaged parcels must be photographed and reported the same day.</p>

        <h2 id="custom">Custom work</h2>
        <p>Custom carpets and needlework are quoted individually. A deposit may be required before work begins. The deposit is non-refundable once the loom or needle work has started, because the hours cannot be recovered. We will confirm the design, colours, size and expected finish in writing before starting.</p>

        <h2 id="care">Care</h2>
        <p>Care notes travel with every piece. Dry clean pashmina, professionally clean carpets, and dust papier-mÃ¢chÃ© and walnut with a dry cloth. Damage caused by ignoring the care notes is not a defect. Repairs are quoted separately.</p>

        <h2 id="ip">Images and text</h2>
        <p>The reference images on this prototype are credited on the <a href="/credits">image credits</a> page and remain the property of their owners. The shop's own photography, text and marks may not be reused without permission.</p>

        <h2 id="contact">Contact</h2>
        <p>Kashmir Emporium, F 110 &amp; F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002. Call <a href="tel:+919840168196">+91 98401 68196</a>. Open daily, 9:30amâ€“9:00pm.</p>
        </article>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
  <title>Privacy | Kashmir Emporium</title>
  <meta name="description" content="How Kashmir Emporium handles customer information, orders, the letter list and local browser storage.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Privacy | Kashmir Emporium">
  <meta property="og:description" content="How Kashmir Emporium handles customer information, orders, the letter list and local browser storage.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>Privacy</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">Privacy</p>
          <h1>What we keep, and why.</h1>
          <p>A short policy for a small shop. No data sold, no list rented, no dark patterns.</p>
        </div>
        <a class="text-link" href="/contact">Ask the shop</a>
      </div>
    </section>

    <section class="legal-stage wrap">
      <div class="legal-layout">
        <aside class="legal-toc">
        <h2>Contents</h2>
        <a href="#collect">What we collect</a>
        <a href="#use">How we use it</a>
        <a href="#storage">Storage</a>
        <a href="#sharing">Sharing</a>
        <a href="#choices">Your choices</a>
        <a href="#contact">Contact</a>
      </aside>
      <article class="legal-body">
        <p class="legal-note">Prototype draft Â· Last updated 5 December 2026</p>
        <p>This is a design prototype. The bag and wishlist are stored in your browser's local storage. The contact form and order lookup do not send data to a server yet.</p>

        <h2 id="collect">What we collect</h2>
        <p>In the live shop, we would collect the details needed to fulfil an order: name, delivery address, phone number, email address, the pieces ordered and the payment reference. We would also keep correspondence about an order or a repair.</p>
        <p>We do not need your date of birth, your social profiles or your browsing history to sell you a shawl.</p>

        <h2 id="use">How we use it</h2>
        <p>To confirm an order, arrange delivery, answer a question, handle a return or repair, and keep the accounts a shop is required to keep. If you ask to join the letter, we use your email for that and nothing else.</p>

        <h2 id="storage">Storage</h2>
        <p>Order records are kept for as long as the law requires and for as long as we may need to handle a repair or a return. The letter list is kept until you ask to leave it. This prototype's local storage stays on your device and can be cleared from your browser settings.</p>

        <h2 id="sharing">Sharing</h2>
        <p>We share only what a delivery, payment or repair requires: the courier gets the address and phone number, the payment provider gets the amount and reference. We do not sell data or rent a mailing list.</p>

        <h2 id="choices">Your choices</h2>
        <p>You can ask to see, correct or delete the information we hold about you, and you can leave the letter at any time. Call the shop or use the contact form. If you are in a jurisdiction with a statutory privacy right, tell us and we will follow it.</p>

        <h2 id="contact">Contact</h2>
        <p>Kashmir Emporium, F 110 &amp; F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002. Call <a href="tel:+919840168196">+91 98401 68196</a>.</p>
        </article>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
  <title>Track an order | Kashmir Emporium</title>
  <meta name="description" content="Find the status of a Kashmir Emporium order. Prototype preview; call the shop for a live update.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="Track an order | Kashmir Emporium">
  <meta property="og:description" content="Find the status of a Kashmir Emporium order. Prototype preview; call the shop for a live update.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>Track an order</span>
    </div>
    <section class="order-hero wrap">
      <p class="kicker kicker--light">Orders</p>
      <h1>Where is my piece?</h1>
      <p>Enter the order number from your confirmation and the email or phone you used. This is a prototype, so no live order data is connected yet.</p>
    </section>

    <section class="order-stage wrap">
      <div class="panel-card order-panel">
        <div class="order-panel-head">
          <div>
            <h2>Find your order</h2>
            <p>The number begins with KE and appears in your confirmation message. If you cannot find it, call the shop with the date and the name it was placed under.</p>
          </div>
          <span class="order-sample">KE-000000</span>
        </div>
        <form class="order-form" data-order-form>
          <div class="field">
            <label for="order-number">Order number</label>
            <input id="order-number" data-order-input type="text" autocomplete="off" placeholder="KE-000000" required>
          </div>
          <div class="field">
            <label for="order-email">Email or phone</label>
            <input id="order-email" data-order-email type="text" autocomplete="email" placeholder="The contact used for the order" required>
          </div>
          <button class="btn" type="submit">Find order</button>
        </form>
        <p class="order-hint" data-order-note>Prototype preview. No live order lookup is connected.</p>

        <div class="order-result" data-order-result hidden>
          <div class="order-summary">
            <div class="order-summary-card"><span>Order</span><strong data-order-number>KE-000000</strong></div>
            <div class="order-summary-card"><span>Status</span><strong>Prototype preview</strong></div>
            <div class="order-summary-card"><span>Dispatch</span><strong>Not connected</strong></div>
          </div>
          <ol class="order-timeline">
            <li class="order-step is-done"><span class="order-dot"></span><div><strong>Order received</strong><span>The shop has your request.</span></div></li>
            <li class="order-step is-current"><span class="order-dot"></span><div><strong>Being checked</strong><span>In the live shop, this would show packing and dispatch.</span></div></li>
            <li class="order-step"><span class="order-dot"></span><div><strong>On its way</strong><span>A tracking link would appear here.</span></div></li>
          </ol>
          <div class="order-status">This is a prototype result. In the live shop, this panel would show the dispatch date, courier and tracking link. Need a real update? Call <a href="tel:+919840168196">+91 98401 68196</a>.</div>
        </div>
      </div>

      <div class="order-help">
        <div class="order-help-card"><h3>Ready pieces</h3><p>3â€“5 working days to dispatch. Packed by hand in Chennai.</p></div>
        <div class="order-help-card"><h3>Carpets</h3><p>Dispatch is confirmed individually after the piece is checked and packed.</p></div>
        <div class="order-help-card"><h3>Custom work</h3><p>The timeline is agreed before payment and updated at the main stages.</p></div>
      </div>
    </section>

    <section class="about-cta wrap">
      <div class="about-cta-inner">
        <div><p class="eyebrow">Still waiting</p><h2>Call the counter.</h2><p>If a parcel is late, call during shop hours. We will check the dispatch book and the courier slip with you.</p></div>
        <div class="cta-actions"><a class="btn" href="tel:+919840168196">Call +91 98401 68196</a><a class="text-link" href="/shipping">Shipping &amp; returns</a></div>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
  <title>How we work | Kashmir Emporium</title>
  <meta name="description" content="How Kashmir Emporium chooses, checks, prices and sends pashmina, carpets and crafts from Srinagar to Chennai.">
  <meta name="theme-color" content="#6e2b26">
  <meta property="og:title" content="How we work | Kashmir Emporium">
  <meta property="og:description" content="How Kashmir Emporium chooses, checks, prices and sends pashmina, carpets and crafts from Srinagar to Chennai.">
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>How we work</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <p class="eyebrow">How we work</p>
          <h1>A short chain, kept visible.</h1>
          <p>From a family workshop in the Valley to the table in Spencer Plaza, the piece passes through few hands. We try to know all of them.</p>
        </div>
        <aside class="page-hero-aside">
          <dl>
            <div><dt>Source</dt><dd>Srinagar and the Valley</dd></div>
            <div><dt>Selection</dt><dd>By hand, at the workshop</dd></div>
            <div><dt>Check</dt><dd>Weave, back, finish, price</dd></div>
            <div><dt>Delivery</dt><dd>Chennai, then worldwide</dd></div>
          </dl>
        </aside>
      </div>
    </section>

    <section class="section section--white">
      <div class="wrap">
        <div class="section-head">
          <div><h2>Four steps, no shortcuts</h2><p>The order matters. A beautiful object bought badly is still a bad buy.</p></div>
        </div>
        <ol class="process-timeline" data-process-timeline>
          <li class="process-step reveal"><span class="process-step-num">01</span><div><h3>Choose at the source</h3><p>We buy from families and workshops we have dealt with for years. The first look happens in Srinagar, not in a catalogue.</p><span class="process-step-meta">Srinagar Â· family contacts</span></div></li>
          <li class="process-step reveal"><span class="process-step-num">02</span><div><h3>Read the object</h3><p>Edge, back, fringe, knot count, dye, repair. A piece is turned over before it is admired. The reverse of an embroidery tells you more than the front.</p><span class="process-step-meta">Counter Â· daylight</span></div></li>
          <li class="process-step reveal"><span class="process-step-num">03</span><div><h3>Price it honestly</h3><p>We price the piece, not the fantasy. If a carpet is silk, we say silk. If it is wool, we say wool. The difference is in the hand and the light.</p><span class="process-step-meta">Chennai Â· margin kept modest</span></div></li>
          <li class="process-step reveal"><span class="process-step-num">04</span><div><h3>Send it with its notes</h3><p>Origin, material, care and the name of the craft travel with the piece. If it needs repair later, the notes tell the next pair of hands what they are looking at.</p><span class="process-step-meta">Packed in Chennai</span></div></li>
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div><h2>What we check</h2><p>Four things we will not skip, whatever the price.</p></div>
        </div>
        <div class="check-grid">
          <div class="check-card"><span class="check-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 4C12 4 5 8 5 15c0 3 2 5 5 5 7 0 10-7 10-16Z"/><path d="M4 21c2-6 6-9 11-11"/></svg></span><h3>Fibre</h3><p>Pashmina should feel warm for its weight. Silk should have a dry hand, not a slippery sheen. Wool should smell of wool, not of a factory.</p></div>
          <div class="check-card"><span class="check-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 15 11-11 5 5L9 20H4v-5Z"/><path d="m8 11 2 2M11 8l2 2M14 5l2 2"/></svg></span><h3>Construction</h3><p>Even weave, clean selvedge, hand-twisted fringe, knots that hold. A carpet is read from the back as well as the front.</p></div>
          <div class="check-card"><span class="check-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-5"/></svg></span><h3>Condition</h3><p>Old pieces are allowed to be old. They are not allowed to be misdescribed. Repairs, fading and losses are pointed out before you fall for the surface.</p></div>
          <div class="check-card"><span class="check-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg></span><h3>Price</h3><p>The number should make sense for the material, the hours and the condition. If it does not, the piece stays in the shop.</p></div>
        </div>
      </div>
    </section>

    <section class="section section--white">
      <div class="wrap principles-grid">
        <div>
          <p class="eyebrow">The limits</p>
          <h2>What we will not do.</h2>
          <p>We would rather lose a sale than mislead one.</p>
        </div>
        <ul class="principles-list">
          <li>We will not call a machine-made piece handwoven.</li>
          <li>We will not call wool silk, or a print an embroidery.</li>
          <li>We will not invent a provenance for a piece we cannot trace.</li>
          <li>We will not hide a repair, a stain or a replacement fringe.</li>
          <li>We will not pressure you to buy on the first visit.</li>
        </ul>
      </div>
    </section>

    <section class="about-cta wrap">
      <div class="about-cta-inner">
        <div><p class="eyebrow">Start here</p><h2>See the pieces, then decide.</h2><p>The collection is edited, not endless. If you want to compare a few things in person, call ahead and we will set them aside.</p></div>
        <div class="cta-actions"><a class="btn" href="/collection">Shop the collection</a><a class="text-link" href="/contact">Contact the shop</a></div>
      </div>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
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
      <a class="brand" href="/" aria-label="Kashmir Emporium, home">
        <span class="brand-name">Kashmir Emporium</span>
        <span class="brand-place">Spencer Plaza Â· Chennai</span>
      </a>
      <form class="search" role="search">
        <label class="visually-hidden" for="site-search">Search the collection</label>
        <input class="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autocomplete="off">
        <button class="search-button" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </form>
      <div class="header-actions">
        <a class="header-action" href="/#visit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          <span class="header-action-label">Visit us</span>
        </a>
        <a class="header-action" href="/wishlist">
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
        <a href="/collection">All pieces</a>
        <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
        <a href="/collection?craft=carpets">Silk carpets</a>
        <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
        <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
        <a href="/collection?price=under-25000">Under â‚¹25,000</a>
        <a href="/journal">Stories</a>
        <a href="/about">About</a>
        <a href="/process">How we work</a>
        <a href="/#visit">Visit the shop</a>
      </div>
    </nav>
  </header>

  
    <div class="wrap breadcrumb">
      <a href="/">Home</a><span>/</span><span>Image credits</span>
    </div>
    <section class="page-hero wrap">
      <div class="page-hero-grid">
        <div>
          <h1>Image credits</h1>
          <p>Reference images for the design prototype. They will be replaced with photography of the shop's own stock.</p>
        </div>
        <a class="text-link" href="/collection">Shop the collection</a>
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
            <p><a href="https://www.metmuseum.org/art/collection/search/444836" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/motif.webp" alt="" loading="lazy">
          <div>
            <h2>Motif from Kashmir Shawl: Pheerozee (Turquoise Color), No. 23</h2>
            <p>Anonymous, Indian, 19th century, ca. 1822â€“23. Public domain (CC0), via The Metropolitan Museum of Art.</p>
            <p><a href="https://www.metmuseum.org/art/collection/search/359318" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/millefleur-carpet.webp" alt="" loading="lazy">
          <div>
            <h2>Millefleur Carpet with a Flower-and-Trellis Pattern</h2>
            <p>Late 18thâ€“early 19th century. Public domain (CC0), via The Metropolitan Museum of Art.</p>
            <p><a href="https://www.metmuseum.org/art/collection/search/451982" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/handwoven-pashmina.webp" alt="" loading="lazy">
          <div>
            <h2>Handwoven-kashmir-pashmina</h2>
            <p>AG, 2022. CC BY-SA 4.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Handwoven-kashmir-pashmina.jpg" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/embroidered-pashmina.webp" alt="" loading="lazy">
          <div>
            <h2>Embroidered-pashmina-shawl</h2>
            <p>AG, 2022. CC BY-SA 4.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Embroidered-pashmina-shawl.jpg" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/pashmina-boteh.webp" alt="" loading="lazy">
          <div>
            <h2>Pashmina-boteh</h2>
            <p>AG, 2022. CC BY-SA 4.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Pashmina-boteh.jpg" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/papier-mache-boxes.webp" alt="" loading="lazy">
          <div>
            <h2>Kashmir papier-mÃ¢chÃ© trinket boxes</h2>
            <p>Catlemur, 2023. CC BY-SA 4.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Kashmir_papier-m%C3%A2ch%C3%A9_trinket_boxes.jpg" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/woodcarving.webp" alt="" loading="lazy">
          <div>
            <h2>Kashmiri Woodcarving And Paper machÃ©</h2>
            <p>Sheen2024, 2024. CC BY-SA 4.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Kashmiri_Woodcarving_And_Paper_mach%C3%A9.jpg" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/weaver-painting.webp" alt="" loading="lazy">
          <div>
            <h2>A shawl weaver's shop, by Bishan Singh</h2>
            <p>Likely Amritsar, ca. 1874â€“75. Public domain, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:A_shawl_weaver%27s_shop,_by_Bishan_Singh,_likely_Amritsar,_ca.1874%E2%80%9375.jpg" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/publicdomain/mark/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/spencer-colonnade.webp" alt="" loading="lazy">
          <div>
            <h2>Spencer Plaza colonnade</h2>
            <p>Rajeev Nair, 2007. CC BY 2.0, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Spencer_Plaza_colonnade.jpg" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp" alt="" loading="lazy">
          <div>
            <h2>Kashmir Durbar Carpet, North India, late 19th century</h2>
            <p>Unknown Kashmiri weavers. Public domain, via Wikimedia Commons.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:Kashmir_Durbar_Carpet,_North_India,_late_19th_century.jpeg" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/publicdomain/mark/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
        <li class="credit reveal">
          <img class="credit-thumb" src="/theexstudio001-yra.github.io/assets/opt/woolen-carpet.webp" alt="" loading="lazy">
          <div>
            <h2>Woolen carpet with millefleurs decoration</h2>
            <p>Kashmir, 17th century. CC0, via Wikimedia Commons and the Cleveland Museum of Art.</p>
            <p><a href="https://commons.wikimedia.org/wiki/File:India,_Mughal,_Kashmir,_17th_century_-_Woolen_carpet_with_millefleurs_decoration_-_1936.17_-_Cleveland_Museum_of_Art.tif" target="_blank" rel="noopener">Source</a> Â· <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">Licence</a></p>
          </div>
        </li>
      </ul>
    </section>
  

  <footer class="site-footer">
    <div class="footer-shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo" href="/" aria-label="Kashmir Emporium, home"><img class="footer-logo-img" src="/theexstudio001-yra.github.io/assets/opt/ke-logo-mark.png" alt="" width="220" height="102"></a>
          <p class="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
          <div class="footer-contact">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
            <span>Daily, 9:30amâ€“9:00pm</span>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="/collection">All pieces</a>
          <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
          <a href="/collection?craft=carpets">Silk carpets</a>
          <a href="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</a>
          <a href="/collection?price=under-25000">Under â‚¹25,000</a>
          <a href="/wishlist">Wishlist</a>
        </div>
        <div class="footer-col">
          <h3>Help</h3>
          <a href="/shipping">Shipping &amp; returns</a>
          <a href="/care">Care &amp; repair</a>
          <a href="/faq">FAQ</a>
          <a href="/order">Track an order</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/credits">Image credits</a>
          <a href="tel:+919840168196">Call the counter</a>
        </div>
        <div class="footer-col">
          <h3>Visit</h3>
          <a href="/#visit">Showroom</a>
          <a href="/contact">Contact</a>
          <a href="/about">About us</a>
          <a href="/process">How we work</a>
          <a href="/journal">Stories</a>
          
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
      <a class="footer-mega" href="/" aria-label="Kashmir Emporium, home">Kashmir</a>
      <div class="footer-bottom">
        <p>Â© <span>2026</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
        <p class="footer-legal"><a href="/privacy">Privacy</a><span>Â·</span><a href="/credits">Image credits</a><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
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
      <a href="/collection">All pieces</a>
      <a href="/collection?craft=pashmina">Pashmina &amp; Kani</a>
      <a href="/collection?craft=carpets">Silk carpets</a>
      <a href="/collection?craft=objects&amp;filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</a>
      <a href="/collection?craft=objects&amp;filter=Walnut">Walnut wood</a>
      <a href="/collection?price=under-25000">Under â‚¹25,000</a>
      <a href="/wishlist">Wishlist</a>
      <a href="/journal">Stories</a>
      <a href="/about">About us</a>
      <a href="/process">How we work</a>
      <a href="/faq">FAQ</a>
      <a href="/order">Track an order</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms &amp; privacy</a>
      <a href="/#visit">Visit the shop</a>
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
      <div class="cart-total"><span>Subtotal</span><span data-cart-subtotal>â‚¹0</span></div>
      <p class="cart-note">Shipping and duties calculated at checkout. COD available in India.</p>
      <a class="btn btn--full" href="/checkout">Go to checkout</a>
      <button class="text-link" type="button" data-cart-close>Continue shopping</button>
    </div>
  </aside>

  <nav class="mobile-nav" aria-label="Quick links">
    <a class="mobile-nav-item" href="/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg><span>Home</span></a>
    <a class="mobile-nav-item" href="/collection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg><span>Shop</span></a>
    <button class="mobile-nav-item" type="button" data-search-focus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button>
    <a class="mobile-nav-item" href="/wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span><span class="mobile-nav-count">0</span></a>
    <button class="mobile-nav-item" type="button" data-cart-open aria-label="Open bag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>Bag</span><span class="mobile-nav-count">(0)</span></button>
  </nav>

  <div class="toast" role="status" aria-live="polite" data-toast></div>

  <script src="js/data.js"><\/script>
  <script src="js/main.js"><\/script>
  <script src="js/market.js"><\/script>
  <script src="js/pages.js"><\/script>
  
</body>
</html>`};function Mf(){const s=ea(),c=s.pathname+s.search,l=b.useRef(c);return b.useEffect(function(){if(c!==l.current){l.current=c;return}if(s.hash){const p=document.querySelector(s.hash);p&&p.scrollIntoView({behavior:"smooth"})}},[s,c]),null}function Nf(){const s=ea(),c=s.pathname+s.search,[l,p]=b.useState(function(){return{route:c,location:s,phase:"in"}});return b.useEffect(function(){if(c===l.route)return;p(function(u){return{route:u.route,location:u.location,phase:"out"}});const h=setTimeout(function(){if(window.scrollTo(0,0),s.hash){const u=document.querySelector(s.hash);u&&u.scrollIntoView()}p({route:c,location:s,phase:"in"})},200);return function(){clearTimeout(h)}},[c,s,l.route]),n.jsx("div",{className:"page-transition page-transition--"+l.phase,children:n.jsxs(Cm,{location:l.location,children:[n.jsx(Me,{path:"/",element:n.jsx(uf,{})}),n.jsx(Me,{path:"/collection",element:n.jsx(vf,{})}),n.jsx(Me,{path:"/product",element:n.jsx(gf,{})}),n.jsx(Me,{path:"/wishlist",element:n.jsx(yf,{})}),n.jsx(Me,{path:"/checkout",element:n.jsx(kf,{})}),n.jsx(Me,{path:"/about",element:n.jsx(sa,{html:oa.about,showMap:!0})}),n.jsx(Me,{path:"/contact",element:n.jsx(sa,{html:oa.contact,showMap:!0})}),n.jsx(Me,{path:"/journal",element:n.jsx(sa,{html:oa.journal})}),n.jsx(Me,{path:"/journal/pashmina",element:n.jsx(sa,{html:oa.journalPashmina})}),n.jsx(Me,{path:"/journal/carpets",element:n.jsx(sa,{html:oa.journalCarpets})}),n.jsx(Me,{path:"/faq",element:n.jsx(sa,{html:oa.faq})}),n.jsx(Me,{path:"/care",element:n.jsx(sa,{html:oa.care})}),n.jsx(Me,{path:"/shipping",element:n.jsx(sa,{html:oa.shipping})}),n.jsx(Me,{path:"/terms",element:n.jsx(sa,{html:oa.terms})}),n.jsx(Me,{path:"/privacy",element:n.jsx(sa,{html:oa.privacy})}),n.jsx(Me,{path:"/order",element:n.jsx(sa,{html:oa.order})}),n.jsx(Me,{path:"/process",element:n.jsx(sa,{html:oa.process})}),n.jsx(Me,{path:"/credits",element:n.jsx(sa,{html:oa.credits})}),n.jsx(Me,{path:"/admin",element:n.jsx(Kf,{})}),n.jsx(Me,{path:"*",element:n.jsx(xm,{to:"/",replace:!0})})]})},l.route)}function Af(){return n.jsxs(cf,{children:[n.jsx(Mf,{}),n.jsx(Nf,{})]})}Cu.createRoot(document.getElementById("root")).render(n.jsx(vu.StrictMode,{children:n.jsx(Qm,{basename:"/theexstudio001-yra.github.io/",children:n.jsx(of,{children:n.jsx(Af,{})})})}));
