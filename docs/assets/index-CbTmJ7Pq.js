var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&ce(ee,t.startTime-e)}}}var te=!1,ne=-1,re=5,x=-1;function ie(){return g?!0:!(e.unstable_now()-x<re)}function S(){if(g=!1,te){var t=e.unstable_now();x=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ie());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(S)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=S,ae=function(){se.postMessage(null)}}else ae=function(){_(S,0)};function ce(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):re=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,ce(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var ne=Array.isArray;function re(){}var x={H:null,A:null,T:null,S:null},ie=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ae(e,t){return S(e.type,t,e.props)}function oe(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function se(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ce=/\/+/g;function le(e,t){return typeof e==`object`&&e&&e.key!=null?se(``+e.key):t.toString(36)}function ue(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(re,re):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function de(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,de(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+le(e,0):a,ne(o)?(i=``,c!=null&&(i=c.replace(ce,`$&/`)+`/`),de(o,r,i,``,function(e){return e})):o!=null&&(oe(o)&&(o=ae(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ce,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ne(e))for(var u=0;u<e.length;u++)a=e[u],s=l+le(a,u),c+=de(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+le(a,u++),c+=de(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return de(ue(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function fe(e,t,n){if(e==null)return e;var r=[],i=0;return de(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function pe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var me=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function he(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(re,me)}catch(e){me(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function ge(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else he(ge.bind(null,e))}var _e={map:fe,forEach:function(e,t,n){fe(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return fe(e,function(){t++}),t},toArray:function(e){return fe(e,function(e){return e})||[]},only:function(e){if(!oe(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=_e,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=ge,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ie.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ie.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=oe,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:pe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=he,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=i();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var a={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=n(),r=i(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var ee=null,te=null;function ne(e,t,n){return e===n||e===t&&(ee=e,!0)}function re(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ie(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,ae=Symbol.for(`react.element`),oe=Symbol.for(`react.transitional.element`),se=Symbol.for(`react.portal`),ce=Symbol.for(`react.fragment`),le=Symbol.for(`react.strict_mode`),ue=Symbol.for(`react.profiler`),de=Symbol.for(`react.consumer`),fe=Symbol.for(`react.context`),pe=Symbol.for(`react.forward_ref`),me=Symbol.for(`react.suspense`),he=Symbol.for(`react.suspense_list`),ge=Symbol.for(`react.memo`),_e=Symbol.for(`react.lazy`),ve=Symbol.for(`react.activity`),ye=Symbol.for(`react.legacy_hidden`),be=Symbol.for(`react.memo_cache_sentinel`),xe=Symbol.for(`react.view_transition`),Se=Symbol.for(`react.recoverable`),Ce=Symbol.iterator;function we(e){return typeof e!=`object`||!e?null:(e=Ce&&e[Ce]||e[`@@iterator`],typeof e==`function`?e:null)}var Te=Symbol.for(`react.client.reference`);function Ee(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Te?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ce:return`Fragment`;case ue:return`Profiler`;case le:return`StrictMode`;case me:return`Suspense`;case he:return`SuspenseList`;case ve:return`Activity`;case xe:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case se:return`Portal`;case fe:return e.displayName||`Context`;case de:return(e._context.displayName||`Context`)+`.Consumer`;case pe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ge:return t=e.displayName||null,t===null?Ee(e.type)||`Memo`:t;case _e:t=e._payload,e=e._init;try{return Ee(e(t))}catch{}}return null}var De=Array.isArray,C=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Oe={pending:!1,data:null,method:null,action:null},ke=[],Ae=-1;function je(e){return{current:e}}function T(e){0>Ae||(e.current=ke[Ae],ke[Ae]=null,Ae--)}function E(e,t){Ae++,ke[Ae]=e.current,e.current=t}var Me=je(null),Ne=je(null),Pe=je(null),D=je(null);function Fe(e,t){switch(E(Pe,t),E(Ne,e),E(Me,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}T(Me),E(Me,e)}function Ie(){T(Me),T(Ne),T(Pe)}function Le(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,E(D,e)),t=Me.current;var n=dp(t,e.type);t!==n&&(E(Ne,e),E(Me,n))}function Re(e){Ne.current===e&&(T(Me),T(Ne)),D.current===e&&(T(D),sh._currentValue=Oe)}var ze,Be;function Ve(e){if(ze===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ze=t&&t[1]||``,Be=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ze+e+Be}var He=!1;function Ue(e,t){if(!e||He)return``;He=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{He=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ve(n):``}function We(e,t){switch(e.tag){case 26:case 27:case 5:return Ve(e.type);case 16:return Ve(`Lazy`);case 13:return e.child!==t&&t!==null?Ve(`Suspense Fallback`):Ve(`Suspense`);case 19:return Ve(`SuspenseList`);case 0:case 15:return Ue(e.type,!1);case 11:return Ue(e.type.render,!1);case 1:return Ue(e.type,!0);case 31:return Ve(`Activity`);case 30:return Ve(`ViewTransition`);default:return``}}function Ge(e){try{var t=``,n=null;do t+=We(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ke=Object.prototype.hasOwnProperty,qe=t.unstable_scheduleCallback,Je=t.unstable_cancelCallback,Ye=t.unstable_shouldYield,Xe=t.unstable_requestPaint,Ze=t.unstable_now,Qe=t.unstable_getCurrentPriorityLevel,$e=t.unstable_ImmediatePriority,et=t.unstable_UserBlockingPriority,tt=t.unstable_NormalPriority,nt=t.unstable_LowPriority,rt=t.unstable_IdlePriority,it=t.log,at=t.unstable_setDisableYieldValue,ot=null,st=null;function ct(e){if(typeof it==`function`&&at(e),st&&typeof st.setStrictMode==`function`)try{st.setStrictMode(ot,e)}catch{}}var lt=Math.clz32?Math.clz32:ft,ut=Math.log,dt=Math.LN2;function ft(e){return e>>>=0,e===0?32:31-(ut(e)/dt|0)|0}var pt=256,mt=262144,ht=4194304;function gt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function _t(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=gt(n))):i=gt(o):i=gt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=gt(n))):i=gt(o)):i=gt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function vt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-lt(n),i=1<<r;t|=e[r],n&=~i}return t}function bt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function xt(){var e=ht;return ht<<=1,!(ht&62914560)&&(ht=4194304),e}function St(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ct(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-lt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Tt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Tt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-lt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Et(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-lt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Dt(e,t){var n=t&-t;return n=n&42?1:Ot(n),(n&(e.suspendedLanes|t))===0?n:0}function Ot(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function kt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function At(){var e=w.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function jt(e,t){var n=w.p;try{return w.p=e,t()}finally{w.p=n}}var Mt=Math.random().toString(36).slice(2),Nt=`__reactFiber$`+Mt,Pt=`__reactProps$`+Mt,Ft=`__reactContainer$`+Mt,It=`__reactEvents$`+Mt,Lt=`__reactListeners$`+Mt,Rt=`__reactHandles$`+Mt,zt=`__reactResources$`+Mt,Bt=`__reactMarker$`+Mt,Vt=`__reactLoad$`+Mt;function Ht(e){delete e[Nt],delete e[Pt],delete e[Lt],delete e[Rt]}function Ut(e){var t;if(t=e[Nt])return t;for(var n=e.parentNode;n;){if(t=n[Ft]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Nt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Wt(e){if(e=e[Nt]||e[Ft]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Gt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Kt(e){var t=e[zt];return t||=e[zt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function O(e){e[Bt]=!0}function qt(e){e[Vt]=void 0}var Jt=new Set,Yt={};function Xt(e,t){Zt(e,t),Zt(e+`Capture`,t)}function Zt(e,t){for(Yt[e]=t,e=0;e<t.length;e++)Jt.add(t[e])}var Qt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),$t={},en={};function tn(e){return Ke.call(en,e)?!0:Ke.call($t,e)?!1:Qt.test(e)?en[e]=!0:($t[e]=!0,!1)}var k=!1;function nn(){var e=k;return k=!1,e}function rn(e,t,n){if(tn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function an(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function on(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function sn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function cn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ln(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function un(e){if(!e._valueTracker){var t=cn(e)?`checked`:`value`;e._valueTracker=ln(e,t,``+e[t])}}function dn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=cn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var fn=/[\n"\\]/g;function pn(e){return e.replace(fn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function mn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+sn(t)):e.value!==``+sn(t)&&(e.value=``+sn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):gn(e,sn(n)):o===`number`&&e.value==t?gn(e,sn(e.value)):gn(e,sn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+sn(s):e.removeAttribute(`name`)}function hn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){un(e);return}n=n==null?``:``+sn(n),t=t==null?n:``+sn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),un(e)}function gn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function _n(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+sn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function vn(e,t,n){t!=null&&(t=``+sn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+sn(n)}function yn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(De(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=sn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),un(e)}function bn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var xn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Sn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||xn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Cn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,k=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(Sn(e,i,r),k=!0)}else for(var a in t)t.hasOwnProperty(a)&&Sn(e,a,t[a])}function wn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Tn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),En=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dn(e){return En.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function On(){}var kn=null;function An(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var jn=null,Mn=null;function Nn(e){var t=Wt(e);if(t&&(e=t.stateNode)){var n=e[Pt]||null;switch(e=t.stateNode,t.type){case`input`:if(mn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+pn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Pt]||null;if(!i)throw Error(s(90));mn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&dn(r)}break;case`textarea`:vn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&_n(e,!!n.multiple,t,!1)}}}var Pn=!1;function Fn(e,t,n){if(Pn)return e(t,n);Pn=!0;try{return e(t)}finally{if(Pn=!1,(jn!==null||Mn!==null)&&(zd(),jn&&(t=jn,e=Mn,Mn=jn=null,Nn(t),e)))for(t=0;t<e.length;t++)Nn(e[t])}}function In(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Pt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var Ln=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Rn=!1;if(Ln)try{var zn={};Object.defineProperty(zn,"passive",{get:function(){Rn=!0}}),window.addEventListener(`test`,zn,zn),window.removeEventListener(`test`,zn,zn)}catch{Rn=!1}var Bn=null,Vn=null,Hn=null;function Un(){if(Hn)return Hn;var e,t=Vn,n=t.length,r,i=`value`in Bn?Bn.value:Bn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Hn=i.slice(e,1<r?1-r:void 0)}function Wn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Gn(){return!0}function Kn(){return!1}function qn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Gn:Kn,this.isPropagationStopped=Kn,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Gn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Gn)},persist:function(){},isPersistent:Gn}),t}var Jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yn=qn(Jn),Xn=S({},Jn,{view:0,detail:0}),Zn=qn(Xn),Qn,$n,er,tr=S({},Xn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==er&&(er&&e.type===`mousemove`?(Qn=e.screenX-er.screenX,$n=e.screenY-er.screenY):$n=Qn=0,er=e),Qn)},movementY:function(e){return`movementY`in e?e.movementY:$n}}),nr=qn(tr),rr=qn(S({},tr,{dataTransfer:0})),ir=qn(S({},Xn,{relatedTarget:0})),ar=qn(S({},Jn,{animationName:0,elapsedTime:0,pseudoElement:0})),or=qn(S({},Jn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),sr=qn(S({},Jn,{data:0})),cr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},lr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ur={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function dr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ur[e])?!!t[e]:!1}function fr(){return dr}var pr=qn(S({},Xn,{key:function(e){if(e.key){var t=cr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Wn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?lr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fr,charCode:function(e){return e.type===`keypress`?Wn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Wn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),mr=qn(S({},tr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),hr=qn(S({},Jn,{submitter:0})),gr=qn(S({},Xn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fr})),_r=qn(S({},Jn,{propertyName:0,elapsedTime:0,pseudoElement:0})),vr=qn(S({},tr,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),yr=qn(S({},Jn,{newState:0,oldState:0,source:0})),br=[9,13,27,32],xr=Ln&&`CompositionEvent`in window,Sr=null;Ln&&`documentMode`in document&&(Sr=document.documentMode);var Cr=Ln&&`TextEvent`in window&&!Sr,wr=Ln&&(!xr||Sr&&8<Sr&&11>=Sr),Tr=` `,Er=!1;function Dr(e,t){switch(e){case`keyup`:return br.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Or(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var kr=!1;function Ar(e,t){switch(e){case`compositionend`:return Or(t);case`keypress`:return t.which===32?(Er=!0,Tr):null;case`textInput`:return e=t.data,e===Tr&&Er?null:e;default:return null}}function jr(e,t){if(kr)return e===`compositionend`||!xr&&Dr(e,t)?(e=Un(),Hn=Vn=Bn=null,kr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return wr&&t.locale!==`ko`?null:t.data;default:return null}}var Mr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Mr[e.type]:t===`textarea`}function Pr(e,t,n,r){jn?Mn?Mn.push(r):Mn=[r]:jn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Yn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Fr=null,Ir=null;function Lr(e){Vf(e,0)}function Rr(e){if(dn(Gt(e)))return e}function zr(e,t){if(e===`change`)return t}var Br=!1;if(Ln){var Vr;if(Ln){var Hr=`oninput`in document;if(!Hr){var Ur=document.createElement(`div`);Ur.setAttribute(`oninput`,`return;`),Hr=typeof Ur.oninput==`function`}Vr=Hr}else Vr=!1;Br=Vr&&(!document.documentMode||9<document.documentMode)}function Wr(){Fr&&(Fr.detachEvent(`onpropertychange`,Gr),Ir=Fr=null)}function Gr(e){if(e.propertyName===`value`&&Rr(Ir)){var t=[];Pr(t,Ir,e,An(e)),Fn(Lr,t)}}function Kr(e,t,n){e===`focusin`?(Wr(),Fr=t,Ir=n,Fr.attachEvent(`onpropertychange`,Gr)):e===`focusout`&&Wr()}function qr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Rr(Ir)}function Jr(e,t){if(e===`click`)return Rr(t)}function Yr(e,t){if(e===`input`||e===`change`)return Rr(t)}function Xr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Zr=typeof Object.is==`function`?Object.is:Xr;function Qr(e,t){if(Zr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ke.call(t,i)||!Zr(e[i],t[i]))return!1}return!0}function $r(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ei(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ti(e,t){var n=ei(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ei(n)}}function ni(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ni(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ri(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=$r(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=$r(e.document)}return t}function ii(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ai=Ln&&`documentMode`in document&&11>=document.documentMode,oi=null,si=null,ci=null,li=!1;function ui(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;li||oi==null||oi!==$r(r)||(r=oi,`selectionStart`in r&&ii(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ci&&Qr(ci,r)||(ci=r,r=Jf(si,`onSelect`),0<r.length&&(t=new Yn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=oi)))}function di(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var fi={animationend:di(`Animation`,`AnimationEnd`),animationiteration:di(`Animation`,`AnimationIteration`),animationstart:di(`Animation`,`AnimationStart`),transitionrun:di(`Transition`,`TransitionRun`),transitionstart:di(`Transition`,`TransitionStart`),transitioncancel:di(`Transition`,`TransitionCancel`),transitionend:di(`Transition`,`TransitionEnd`)},pi={},mi={};Ln&&(mi=document.createElement(`div`).style,`AnimationEvent`in window||(delete fi.animationend.animation,delete fi.animationiteration.animation,delete fi.animationstart.animation),`TransitionEvent`in window||delete fi.transitionend.transition);function hi(e){if(pi[e])return pi[e];if(!fi[e])return e;var t=fi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in mi)return pi[e]=t[n];return e}var gi=hi(`animationend`),_i=hi(`animationiteration`),vi=hi(`animationstart`),yi=hi(`transitionrun`),bi=hi(`transitionstart`),xi=hi(`transitioncancel`),Si=hi(`transitionend`),Ci=new Map,wi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);wi.push(`scrollEnd`);function Ti(e,t){Ci.set(e,t),Xt(t,[e])}var Ei=0;function Di(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Ei++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Oi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function ki(e,t){return e=Oi(e),t=Oi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Ai=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ji=[],Mi=0,Ni=0;function Pi(){for(var e=Mi,t=Ni=Mi=0;t<e;){var n=ji[t];ji[t++]=null;var r=ji[t];ji[t++]=null;var i=ji[t];ji[t++]=null;var a=ji[t];if(ji[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ri(n,i,a)}}function Fi(e,t,n,r){ji[Mi++]=e,ji[Mi++]=t,ji[Mi++]=n,ji[Mi++]=r,Ni|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ii(e,t,n,r){return Fi(e,t,n,r),zi(e)}function Li(e,t){return Fi(e,null,null,t),zi(e)}function Ri(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-lt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function zi(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Bi={};function Vi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hi(e,t,n,r){return new Vi(e,t,n,r)}function Ui(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Wi(e,t){var n=e.alternate;return n===null?(n=Hi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Gi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ki(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Ui(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,Me.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ve:return e=Hi(31,n,t,i),e.elementType=ve,e.lanes=a,e;case ce:return qi(n.children,i,a,t);case le:o=8,i|=24;break;case ue:return e=Hi(12,n,t,i|2),e.elementType=ue,e.lanes=a,e;case me:return e=Hi(13,n,t,i),e.elementType=me,e.lanes=a,e;case he:return e=Hi(19,n,t,i),e.elementType=he,e.lanes=a,e;case ye:case xe:return e=i|32,e=Hi(30,n,t,e),e.elementType=xe,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case fe:o=10;break e;case de:o=9;break e;case pe:o=11;break e;case ge:o=14;break e;case _e:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Hi(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function qi(e,t,n,r){return e=Hi(7,e,r,t),e.lanes=n,e}function Ji(e,t,n){return e=Hi(6,e,null,t),e.lanes=n,e}function Yi(e){var t=Hi(18,null,null,0);return t.stateNode=e,t}function Xi(e,t,n){return t=Hi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Zi=new WeakMap;function Qi(e,t){if(typeof e==`object`&&e){var n=Zi.get(e);return n===void 0?(t={value:e,source:t,stack:Ge(t)},Zi.set(e,t),t):n}return{value:e,source:t,stack:Ge(t)}}var $i=[],ea=0,ta=null,na=0,ra=[],ia=0,aa=null,oa=1,sa=``;function ca(e,t){$i[ea++]=na,$i[ea++]=ta,ta=e,na=t}function la(e,t,n){ra[ia++]=oa,ra[ia++]=sa,ra[ia++]=aa,aa=e;var r=oa;e=sa;var i=32-lt(r)-1;r&=~(1<<i),n+=1;var a=32-lt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,oa=1<<32-lt(t)+i|n<<i|r,sa=a+e}else oa=1<<a|n<<i|r,sa=e}function ua(e){e.return!==null&&(ca(e,1),la(e,1,0))}function da(e){for(;e===ta;)ta=$i[--ea],$i[ea]=null,na=$i[--ea],$i[ea]=null;for(;e===aa;)aa=ra[--ia],ra[ia]=null,sa=ra[--ia],ra[ia]=null,oa=ra[--ia],ra[ia]=null}function fa(e,t){ra[ia++]=oa,ra[ia++]=sa,ra[ia++]=aa,oa=t.id,sa=t.overflow,aa=e}var pa=null,A=null,j=!1,ma=null,ha=!1,ga=Error(s(519));function _a(e){throw Ca(Qi(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ga}function va(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Nt]=e,t[Pt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),hn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),yn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=On),t=!0):t=!1,t||_a(e,!0)}function ya(e){for(pa=e.return;pa;)switch(pa.tag){case 5:case 31:case 13:ha=!1;return;case 27:case 3:ha=!0;return;default:pa=pa.return}}function ba(e){if(e!==pa)return!1;if(!j)return ya(e),j=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&A&&_a(e),ya(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));A=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));A=dm(e)}else t===27?(t=A,Sp(e.type)?(e=um,um=null,A=e):A=t):A=pa?lm(e.stateNode.nextSibling):null;return!0}function xa(){A=pa=null,j=!1}function Sa(){var e=ma;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ma=null),e}function Ca(e){ma===null?ma=[e]:ma.push(e)}var wa=je(null),Ta=null,Ea=null;function Da(e,t,n){E(wa,t._currentValue),t._currentValue=n}function Oa(e){e._currentValue=wa.current,T(wa)}function ka(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Aa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),ka(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),ka(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),ka(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function ja(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Zr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===D.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&Aa(t,e,n,r),t.flags|=262144,e!==null}function Ma(e){for(e=e.firstContext;e!==null;){if(!Zr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Na(e){Ta=e,Ea=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pa(e){return Ia(Ta,e)}function Fa(e,t){return Ta===null&&Na(e),Ia(e,t)}function Ia(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ea===null){if(e===null)throw Error(s(308));Ea=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ea=Ea.next=t;return n}var La=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ra=t.unstable_scheduleCallback,za=t.unstable_NormalPriority,M={$$typeof:fe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ba(){return{controller:new La,data:new Map,refCount:0}}function Va(e){e.refCount--,e.refCount===0&&Ra(za,function(){e.controller.abort()})}function Ha(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ua=null;function Wa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ga=null,Ka=0,qa=0,Ja=null;function Ya(e,t){if(Ga===null){var n=Ga=[];Ka=0,qa=Pf(),Ja={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ka++,t.then(Xa,Xa),t}function Xa(){if(--Ka===0&&(Ua=null,Ga!==null)){Ja!==null&&(Ja.status=`fulfilled`);var e=Ga;Ga=null,qa=0,Ja=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Za(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Qa=C.S;C.S=function(e,t){if(gd=Ze(),typeof t==`object`&&t&&typeof t.then==`function`&&Ya(e,t),Ua!==null)for(var n=bf;n!==null;)Ha(n,Ua),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ha(r,n),r=r.next;if(qa!==0){r=Ua,r===null&&(r=Ua=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Qa!==null&&Qa(e,t)};var $a=je(null);function eo(){var e=$a.current;return e===null?G.pooledCache:e}function to(e,t){t===null?E($a,$a.current):E($a,t.pool)}function no(){var e=eo();return e===null?null:{parent:M._currentValue,pool:e}}var ro=Error(s(460)),io=Error(s(474)),ao=Error(s(542)),oo={then:function(){}};function so(e){return e=e.status,e===`fulfilled`||e===`rejected`}function co(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(On,On),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,po(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(On,On);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,po(e),e}throw uo=t,ro}}function lo(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(uo=e,ro):e}}var uo=null;function fo(){if(uo===null)throw Error(s(459));var e=uo;return uo=null,e}function po(e){if(e===ro||e===ao)throw Error(s(483))}var mo=null,ho=0;function go(e){var t=ho;return ho+=1,mo===null&&(mo=[]),co(mo,e,t)}function _o(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function vo(e,t){throw t.$$typeof===ae?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function yo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Wi(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ji(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===ce?(e=d(e,t,n.props.children,r,n.key),_o(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===_e&&lo(a)===t.type)?(t=i(t,n.props),_o(t,n),t.return=e,t):(t=Ki(n.type,n.key,n.props,null,e.mode,r),_o(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Xi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=qi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ji(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case oe:return n=Ki(t.type,t.key,t.props,null,e.mode,n),_o(n,t),n.return=e,n;case se:return t=Xi(t,e.mode,n),t.return=e,t;case _e:return t=lo(t),f(e,t,n)}if(De(t)||we(t))return t=qi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,go(t),n);if(t.$$typeof===fe)return f(e,Fa(e,t),n);vo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case oe:return n.key===i?l(e,t,n,r):null;case se:return n.key===i?u(e,t,n,r):null;case _e:return n=lo(n),p(e,t,n,r)}if(De(n)||we(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,go(n),r);if(n.$$typeof===fe)return p(e,t,Fa(e,n),r);vo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case oe:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case se:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case _e:return r=lo(r),m(e,t,n,r,i)}if(De(r)||we(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,go(r),i);if(r.$$typeof===fe)return m(e,t,n,Fa(t,r),i);vo(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),j&&ca(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return j&&ca(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),j&&ca(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),j&&ca(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return j&&ca(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),j&&ca(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===ce&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case oe:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===ce){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),_o(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===_e&&lo(l)===r.type){n(e,r.sibling),c=i(r,a.props),_o(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===ce?(c=qi(a.props.children,e.mode,c,a.key),_o(c,a),c.return=e,e=c):(c=Ki(a.type,a.key,a.props,null,e.mode,c),_o(c,a),c.return=e,e=c)}return o(e);case se:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Xi(a,e.mode,c),c.return=e,e=c}return o(e);case _e:return a=lo(a),_(e,r,a,c)}if(De(a))return h(e,r,a,c);if(we(a)){if(l=we(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,go(a),c);if(a.$$typeof===fe)return _(e,r,Fa(e,a),c);vo(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Ji(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{ho=0;var i=_(e,t,n,r);return mo=null,i}catch(t){if(t===ro||t===ao)throw t;var a=Hi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var bo=yo(!0),xo=yo(!1),So=!1;function Co(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function To(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Eo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=zi(e),Ri(e,null,n),t}return Fi(e,r,t,n),zi(e)}function Do(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Et(e,n)}}function Oo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ko=!1;function Ao(){if(ko){var e=Ja;if(e!==null)throw e}}function jo(e,t,n,r){ko=!1;var i=e.updateQueue;So=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===qa&&(ko=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=S({},d,f);break e;case 2:So=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Mo(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function No(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Mo(n[e],t)}var Po=je(null),Fo=je(0);function Io(e,t){e=od,E(Fo,e),E(Po,t),od=e|t.baseLanes}function Lo(){E(Fo,od),E(Po,Po.current)}function Ro(){od=Fo.current,T(Po),T(Fo)}var zo=je(null),Bo=null;function Vo(e){var t=e.alternate;E(Ko,Ko.current&1),E(zo,e),Bo===null&&(t===null||Po.current!==null||t.memoizedState!==null)&&(Bo=e)}function Ho(e){E(Ko,Ko.current),E(zo,e),Bo===null&&(Bo=e)}function Uo(e){e.tag===22?(E(Ko,Ko.current),E(zo,e),Bo===null&&(Bo=e)):Wo()}function Wo(){E(Ko,Ko.current),E(zo,zo.current)}function Go(e){T(zo),Bo===e&&(Bo=null),T(Ko)}var Ko=je(0);function qo(e,t){E(zo,zo.current),E(Ko,t)}function Jo(e){T(Ko),T(zo),Bo===e&&(Bo=null)}function Yo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Xo=0,N=null,P=null,F=null,Zo=!1,Qo=!1,$o=!1,es=0,ts=0,ns=null,rs=0;function I(){throw Error(s(321))}function is(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Zr(e[n],t[n]))return!1;return!0}function as(e,t,n,r,i,a){return Xo=a,N=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,C.H=e===null||e.memoizedState===null?xc:Sc,$o=!1,a=n(r,i),$o=!1,Qo&&(a=ss(t,n,r,i)),os(e),a}function os(e){C.H=bc;var t=P!==null&&P.next!==null;if(Xo=0,F=P=N=null,Zo=!1,ts=0,ns=null,t)throw Error(s(300));e===null||R||(e=e.dependencies,e!==null&&Ma(e)&&(R=!0))}function ss(e,t,n,r){N=e;var i=0;do{if(Qo&&(ns=null),ts=0,Qo=!1,25<=i)throw Error(s(301));if(i+=1,F=P=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}C.H=Cc,a=t(n,r)}while(Qo);return a}function cs(){var e=C.H,t=e.useState()[0];return t=typeof t.then==`function`?ms(t):t,e=e.useState()[0],(P===null?null:P.memoizedState)!==e&&(N.flags|=1024),t}function ls(){var e=es!==0;return es=0,e}function us(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ds(e){if(Zo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Zo=!1}Xo=0,F=P=N=null,Qo=!1,ts=es=0,ns=null}function fs(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return F===null?N.memoizedState=F=e:F=F.next=e,F}function L(){if(P===null){var e=N.alternate;e=e===null?null:e.memoizedState}else e=P.next;var t=F===null?N.memoizedState:F.next;if(t!==null)F=t,P=e;else{if(e===null)throw N.alternate===null?Error(s(467)):Error(s(310));P=e,e={memoizedState:P.memoizedState,baseState:P.baseState,baseQueue:P.baseQueue,queue:P.queue,next:null},F===null?N.memoizedState=F=e:F=F.next=e}return F}function ps(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ms(e){var t=ts;return ts+=1,ns===null&&(ns=[]),e=co(ns,e,t),t=N,(F===null?t.memoizedState:F.next)===null&&(t=t.alternate,C.H=t===null||t.memoizedState===null?xc:Sc),e}function hs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ms(e);if(e.$$typeof===Se)return;if(e.$$typeof===fe)return Pa(e)}throw Error(s(438,String(e)))}function gs(e){var t=null,n=N.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=N.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ps(),N.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=be;return t.index++,n}function _s(e,t){return typeof t==`function`?t(e):t}function vs(e){return ys(L(),P,e)}function ys(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Xo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===qa&&(d=!0);else if((Xo&p)===p){u=u.next,p===qa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,N.lanes|=p,sd|=p;f=u.action,$o&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,N.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Zr(a,e.memoizedState)&&(R=!0,d&&(n=Ja,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function bs(e){var t=L(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Zr(a,t.memoizedState)||(R=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function xs(e,t,n){var r=N,i=L(),a=j;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Zr((P||i).memoizedState,n);if(o&&(i.memoizedState=n,R=!0),i=i.queue,Ks(ws.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||F!==null&&!!(F.memoizedState.tag&1),Vs(e?9:8,{destroy:void 0},Cs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(s(349));a||Xo&127||Ss(r,t,n)}return n}function Ss(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=N.updateQueue,t===null?(t=ps(),N.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Cs(e,t,n,r){t.value=n,t.getSnapshot=r,Ts(t)&&Es(e)}function ws(e,t,n){return n(function(){Ts(t)&&Es(e)})}function Ts(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zr(e,n)}catch{return!0}}function Es(e){var t=Li(e,2);t!==null&&Pd(t,e,2)}function Ds(e){var t=fs();if(typeof e==`function`){var n=e;if(e=n(),$o){ct(!0);try{n()}finally{ct(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:e},t}function Os(e,t,n,r){return e.baseState=n,ys(e,P,typeof r==`function`?r:_s)}function ks(e,t,n,r,i){if(_c(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};C.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,As(t,a)):(a.next=n.next,t.pending=n.next=a)}}function As(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=C.T,o={};o.types=a===null?null:a.types,C.T=o;try{var s=n(i,r),c=C.S;c!==null&&c(o,s),js(e,t,s)}catch(n){Ns(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),C.T=a}}else try{a=n(i,r),js(e,t,a)}catch(n){Ns(e,t,n)}}function js(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ms(e,t,n)},function(n){return Ns(e,t,n)}):Ms(e,t,n)}function Ms(e,t,n){t.status=`fulfilled`,t.value=n,Ps(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,As(e,n)))}function Ns(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ps(t),t=t.next;while(t!==r)}e.action=null}function Ps(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Fs(e,t){return t}function Is(e,t){if(j){var n=G.formState;if(n!==null){e:{var r=N;if(j){if(A){t:{for(var i=A,a=ha;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){A=lm(i.nextSibling),r=i.data===`F!`;break e}}_a(r)}r=!1}r&&(t=n[0])}}return n=fs(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:t},n.queue=r,n=mc.bind(null,N,r),r.dispatch=n,r=Ds(!1),a=gc.bind(null,N,!1,r.queue),r=fs(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ks.bind(null,N,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ls(e){return Rs(L(),P,e)}function Rs(e,t,n){if(t=ys(e,t,Fs)[0],e=vs(_s)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ms(t)}catch(e){throw e===ro?ao:e}else r=t;t=L();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(N.flags|=2048,Vs(9,{destroy:void 0},zs.bind(null,i,n),null)),[r,a,e]}function zs(e,t){e.action=t}function Bs(e){var t=L(),n=P;if(n!==null)return Rs(t,n,e);L(),t=t.memoizedState,n=L();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Vs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=N.updateQueue,t===null&&(t=ps(),N.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Hs(){return L().memoizedState}function Us(e,t,n,r){var i=fs();N.flags|=e,i.memoizedState=Vs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Ws(e,t,n,r){var i=L();r=r===void 0?null:r;var a=i.memoizedState.inst;P!==null&&r!==null&&is(r,P.memoizedState.deps)?i.memoizedState=Vs(t,a,n,r):(N.flags|=e,i.memoizedState=Vs(1|t,a,n,r))}function Gs(e,t){Us(8390656,8,e,t)}function Ks(e,t){Ws(2048,8,e,t)}function qs(e){N.flags|=4;var t=N.updateQueue;if(t===null)t=ps(),N.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Js(e){var t=L().memoizedState;return qs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Ys(e,t){return Ws(4,2,e,t)}function Xs(e,t){return Ws(4,4,e,t)}function Zs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qs(e,t,n){n=n==null?null:n.concat([e]),Ws(4,4,Zs.bind(null,t,e),n)}function $s(){}function ec(e,t){var n=L();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&is(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function tc(e,t){var n=L();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&is(t,r[1]))return r[0];if(r=e(),$o){ct(!0);try{e()}finally{ct(!1)}}return n.memoizedState=[r,t],r}function nc(e,t,n){return n===void 0||Xo&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),N.lanes|=e,sd|=e,n)}function rc(e,t,n,r){return Zr(n,t)?n:Po.current===null?!(Xo&106)||Xo&0x40000000&&!(q&261930)?(R=!0,e.memoizedState=n):(e=Md(),N.lanes|=e,sd|=e,t):(e=nc(e,n,r),Zr(e,t)||(R=!0),e)}function ic(e,t,n,r,i){var a=w.p;w.p=a!==0&&8>a?a:8;var o=C.T,s={};s.types=o===null?null:o.types,C.T=s,gc(e,!1,t,n);try{var c=i(),l=C.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?hc(e,t,Za(c,r),jd(e)):hc(e,t,r,jd(e))}catch(n){hc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{w.p=a,o!==null&&s.types!==null&&(o.types=s.types),C.T=o}}function ac(){}function oc(e,t,n,r){if(e.tag!==5)throw Error(s(476));ic(e,sc(e).queue,t,Oe,n===null?ac:function(){return cc(e),n(r)})}function sc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Oe,baseState:Oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:Oe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function cc(e){var t=sc(e);t.next===null&&(t=e.alternate.memoizedState),hc(e,t.next.queue,{},jd())}function lc(){return Pa(sh)}function uc(){return L().memoizedState}function dc(){return L().memoizedState}function fc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=To(n);var r=Eo(t,e,n);r!==null&&(Pd(r,t,n),Do(r,t,n)),t={cache:Ba()},e.payload=t;return}t=t.return}}function pc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},_c(e)?vc(t,n):(n=Ii(e,t,n,r),n!==null&&(Pd(n,e,r),yc(n,t,r)))}function mc(e,t,n){hc(e,t,n,jd())}function hc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(_c(e))vc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Zr(s,o))return Fi(e,t,i,0),G===null&&Pi(),!1}catch{}if(n=Ii(e,t,i,r),n!==null)return Pd(n,e,r),yc(n,t,r),!0}return!1}function gc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},_c(e)){if(t)throw Error(s(479))}else t=Ii(e,n,r,2),t!==null&&Pd(t,e,2)}function _c(e){var t=e.alternate;return e===N||t!==null&&t===N}function vc(e,t){Qo=Zo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function yc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Et(e,n)}}var bc={readContext:Pa,use:hs,useCallback:I,useContext:I,useEffect:I,useImperativeHandle:I,useLayoutEffect:I,useInsertionEffect:I,useMemo:I,useReducer:I,useRef:I,useState:I,useDebugValue:I,useDeferredValue:I,useTransition:I,useSyncExternalStore:I,useId:I,useHostTransitionStatus:I,useFormState:I,useActionState:I,useOptimistic:I,useMemoCache:I,useCacheRefresh:I,useEffectEvent:I},xc={readContext:Pa,use:hs,useCallback:function(e,t){return fs().memoizedState=[e,t===void 0?null:t],e},useContext:Pa,useEffect:Gs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Us(4194308,4,Zs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Us(4194308,4,e,t)},useInsertionEffect:function(e,t){Us(4,2,e,t)},useMemo:function(e,t){var n=fs();t=t===void 0?null:t;var r=e();if($o){ct(!0);try{e()}finally{ct(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=fs();if(n!==void 0){var i=n(t);if($o){ct(!0);try{n(t)}finally{ct(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=pc.bind(null,N,e),[r.memoizedState,e]},useRef:function(e){var t=fs();return e={current:e},t.memoizedState=e},useState:function(e){e=Ds(e);var t=e.queue,n=mc.bind(null,N,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:$s,useDeferredValue:function(e,t){return nc(fs(),e,t)},useTransition:function(){var e=Ds(!1);return e=ic.bind(null,N,e.queue,!0,!1),fs().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=N,i=fs();if(j){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),G===null)throw Error(s(349));q&127||Ss(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Gs(ws.bind(null,r,a,e),[e]),r.flags|=2048,Vs(9,{destroy:void 0},Cs.bind(null,r,a,n,t),null),n},useId:function(){var e=fs(),t=G.identifierPrefix;if(j){var n=sa,r=oa;n=(r&~(1<<32-lt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=es++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=rs++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:lc,useFormState:Is,useActionState:Is,useOptimistic:function(e){var t=fs();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=gc.bind(null,N,!0,n),n.dispatch=t,[e,t]},useMemoCache:gs,useCacheRefresh:function(){return fs().memoizedState=fc.bind(null,N)},useEffectEvent:function(e){var t=fs(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},Sc={readContext:Pa,use:hs,useCallback:ec,useContext:Pa,useEffect:Ks,useImperativeHandle:Qs,useInsertionEffect:Ys,useLayoutEffect:Xs,useMemo:tc,useReducer:vs,useRef:Hs,useState:function(){return vs(_s)},useDebugValue:$s,useDeferredValue:function(e,t){return rc(L(),P.memoizedState,e,t)},useTransition:function(){var e=vs(_s)[0],t=L().memoizedState;return[typeof e==`boolean`?e:ms(e),t]},useSyncExternalStore:xs,useId:uc,useHostTransitionStatus:lc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){return Os(L(),P,e,t)},useMemoCache:gs,useCacheRefresh:dc,useEffectEvent:Js},Cc={readContext:Pa,use:hs,useCallback:ec,useContext:Pa,useEffect:Ks,useImperativeHandle:Qs,useInsertionEffect:Ys,useLayoutEffect:Xs,useMemo:tc,useReducer:bs,useRef:Hs,useState:function(){return bs(_s)},useDebugValue:$s,useDeferredValue:function(e,t){var n=L();return P===null?nc(n,e,t):rc(n,P.memoizedState,e,t)},useTransition:function(){var e=bs(_s)[0],t=L().memoizedState;return[typeof e==`boolean`?e:ms(e),t]},useSyncExternalStore:xs,useId:uc,useHostTransitionStatus:lc,useFormState:Bs,useActionState:Bs,useOptimistic:function(e,t){var n=L();return P===null?(n.baseState=e,[e,n.queue.dispatch]):Os(n,P,e,t)},useMemoCache:gs,useCacheRefresh:dc,useEffectEvent:Js};function wc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Tc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=To(r);i.payload=t,n!=null&&(i.callback=n),t=Eo(e,i,r),t!==null&&(Pd(t,e,r),Do(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=To(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Eo(e,i,r),t!==null&&(Pd(t,e,r),Do(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=To(n);r.tag=2,t!=null&&(r.callback=t),t=Eo(e,r,n),t!==null&&(Pd(t,e,n),Do(t,e,n))}};function Ec(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Qr(n,r)||!Qr(i,a):!0}function Dc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Tc.enqueueReplaceState(t,t.state,null)}function Oc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function kc(e){Ai(e)}function Ac(e){console.error(e)}function jc(e){Ai(e)}function Mc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Nc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Pc(e,t,n){return n=To(n),n.tag=3,n.payload={element:null},n.callback=function(){Mc(e,t)},n}function Fc(e){return e=To(e),e.tag=3,e}function Ic(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Nc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Nc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Lc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ja(t,n,i,!0),n=zo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Bo===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===oo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===oo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(j)return t=zo.current,t===null?(r!==ga&&(t=Error(s(423),{cause:r}),Ca(Qi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Qi(r,n),i=Pc(e.stateNode,r,i),Oo(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==ga&&(e=Error(s(422),{cause:r}),Ca(Qi(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Qi(a,n),fd===null?fd=[a]:fd.push(a),Y!==4&&(Y=2),t===null)return!0;r=Qi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Pc(n.stateNode,r,e),Oo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(yd===null||!yd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Fc(i),Ic(i,e,n,r),Oo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Rc=Error(s(461)),R=!1;function zc(e,t,n,r){t.child=e===null?xo(t,null,n,r):bo(t,e.child,n,r)}function Bc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Na(t),r=as(e,t,n,o,a,i),s=ls(),e!==null&&!R?(us(e,t,i),ml(e,t,i)):(j&&s&&ua(t),t.flags|=1,zc(e,t,r,i),t.child)}function Vc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ui(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Hc(e,t,a,r,i)):(e=Ki(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!hl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Qr:n,n(o,r)&&e.ref===t.ref)return ml(e,t,i)}return t.flags|=1,e=Wi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Hc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Qr(a,r)&&e.ref===t.ref){if(R=!1,t.pendingProps=r=a,hl(e,i))e.flags&131072&&(R=!0);else return t.lanes=e.lanes,ml(e,t,i)}}return Xc(e,t,n,r,i)}function Uc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Gc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&to(t,a===null?null:a.cachePool),a===null?Lo():Io(t,a),Uo(t);else return r=t.lanes=536870912,Gc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&to(t,null),Lo(),Wo()):(to(t,a.cachePool),Io(t,a),Wo(),t.memoizedState=null);return zc(e,t,i,n),t.child}function Wc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Gc(e,t,n,r,i){var a=eo();return a=a===null?null:{parent:M._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&to(t,null),Lo(),Uo(t),e!==null&&ja(e,t,r,!0),t.childLanes=i,null}function Kc(e,t){return t=al({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function qc(e,t,n){return bo(t,e.child,null,n),e=Kc(t,t.pendingProps),e.flags|=2,Go(t),t.memoizedState=null,e}function Jc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(j){if(r.mode===`hidden`)return e=Kc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Wc(null,e);if(Ho(t),(e=A)?(e=am(e,ha),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:aa===null?null:{id:oa,overflow:sa},retryLane:536870912,hydrationErrors:null},n=Yi(e),n.return=t,t.child=n,pa=t,A=null)):e=null,e===null)throw _a(t);return t.lanes=536870912,null}return Kc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Ho(t),i){if(t.flags&256)t.flags&=-257,t=qc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(R||ja(e,t,n,!1),i=(n&e.childLanes)!==0,R||i){if(Po.current===null){if(r=G,r!==null&&(o=Dt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,Li(e,o),Pd(r,e,o),Rc;Kd()}t=qc(e,t,n)}else e=a.treeContext,A=lm(o.nextSibling),pa=t,j=!0,ma=null,ha=!1,e!==null&&fa(t,e),t=Kc(t,r),t.flags|=0x8001000;return t}return e=Wi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Yc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Xc(e,t,n,r,i){return Na(t),n=as(e,t,n,r,void 0,i),r=ls(),e!==null&&!R?(us(e,t,i),ml(e,t,i)):(j&&r&&ua(t),t.flags|=1,zc(e,t,n,i),t.child)}function Zc(e,t,n,r,i,a){return Na(t),t.updateQueue=null,n=ss(t,r,n,i),os(e),r=ls(),e!==null&&!R?(us(e,t,a),ml(e,t,a)):(j&&r&&ua(t),t.flags|=1,zc(e,t,n,a),t.child)}function Qc(e,t,n,r,i){if(Na(t),t.stateNode===null){var a=Bi,o=n.contextType;typeof o==`object`&&o&&(a=Pa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Tc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Co(t),o=n.contextType,a.context=typeof o==`object`&&o?Pa(o):Bi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(wc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Tc.enqueueReplaceState(a,a.state,null),jo(t,r,a,i),Ao(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Oc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Bi,typeof u==`object`&&u&&(o=Pa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Dc(t,a,r,o),So=!1;var f=t.memoizedState;a.state=f,jo(t,r,a,i),Ao(),l=t.memoizedState,s||f!==l||So?(typeof d==`function`&&(wc(t,n,d,r),l=t.memoizedState),(c=So||Ec(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,wo(e,t),o=t.memoizedProps,u=Oc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Bi,typeof l==`object`&&l&&(c=Pa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Dc(t,a,r,c),So=!1,f=t.memoizedState,a.state=f,jo(t,r,a,i),Ao();var p=t.memoizedState;o!==d||f!==p||So||e!==null&&e.dependencies!==null&&Ma(e.dependencies)?(typeof s==`function`&&(wc(t,n,s,r),p=t.memoizedState),(u=So||Ec(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ma(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Yc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=bo(t,e.child,null,i),t.child=bo(t,null,n,i)):zc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=ml(e,t,i),e}function $c(e,t,n,r){return xa(),t.flags|=256,zc(e,t,n,r),t.child}var el={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function tl(e){return{baseLanes:e,cachePool:no()}}function nl(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function rl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Ko.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(j){if(i?Vo(t):Wo(),(e=A)?(e=am(e,ha),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:aa===null?null:{id:oa,overflow:sa},retryLane:536870912,hydrationErrors:null},n=Yi(e),n.return=t,t.child=n,pa=t,A=null)):e=null,e===null)throw _a(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Wo(),i=t.mode,a=al({mode:`hidden`,children:a},i),r=qi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=tl(n),r.childLanes=nl(e,o,n),t.memoizedState=el,Wc(null,r)):(Vo(t),il(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return sl(e,t,a,o,r,c,s,n)}return i?(Wo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Wi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=qi(i,a,n,null),i.flags|=2):i=Wi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Wc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=tl(n):(a=i.cachePool,a===null?a=no():(s=M._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=nl(e,o,n),t.memoizedState=el,Wc(e.child,r)):(Vo(t),n=e.child,e=n.sibling,n=Wi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function il(e,t){return t=al({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function al(e,t){return e=Hi(22,e,null,t),e.lanes=0,e}function ol(e,t,n){return bo(t,e.child,null,n),e=il(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function sl(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(Vo(t),t.flags&=-257,ol(e,t,c)):t.memoizedState===null?(Wo(),a=i.fallback,o=t.mode,i=al({mode:`visible`,children:i.children},o),a=qi(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,bo(t,e.child,null,c),i=t.child,i.memoizedState=tl(c),i.childLanes=nl(e,r,c),t.memoizedState=el,Wc(null,i)):(Wo(),t.child=e.child,t.flags|=128,null);if(Vo(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,Ca({value:i,source:null,stack:null})),ol(e,t,c)}if(R||ja(e,t,c,!1),r=(c&e.childLanes)!==0,R||r){if(Po.current!==null)return ol(e,t,c);if(r=G,r!==null&&(i=Dt(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,Li(e,i),Pd(r,e,i),Rc;return om(a)||Kd(),ol(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,A=lm(a.nextSibling),pa=t,j=!0,ma=null,ha=!1,e!==null&&fa(t,e),t=il(t,i.children),t.flags|=0x8001000,t)}function cl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ka(e.return,t,n)}function ll(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Yo(n)===null&&(t=e),e=e.sibling}return t}function ul(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function dl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function fl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ko.current;if(t.flags&128)return qo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,qo(t,o),i===`backwards`&&e!==null?(dl(e),zc(e,t,r,n),dl(e)):zc(e,t,r,n),r=j?na:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&cl(e,n,t);else if(e.tag===19)cl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ll(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,dl(t)),ul(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Yo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}ul(t,!0,n,null,a,r);break;case`together`:ul(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ll(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),ul(t,!1,i,n,a,r)}return t.child}function pl(e,t,n){var r=t.pendingProps;return Da(t,t.type,r.value),zc(e,t,r.children,n),t.child}function ml(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ja(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Wi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Wi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function hl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ma(e)))}function gl(e,t,n){switch(t.tag){case 3:Fe(t,t.stateNode.containerInfo),Da(t,M,e.memoizedState.cache),xa();break;case 27:case 5:Le(t);break;case 4:Fe(t,t.stateNode.containerInfo);break;case 10:Da(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ho(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Vo(t),t.flags|=128,null;r=ja(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?rl(e,t,n):(Vo(t),e=ml(e,t,n),e===null?null:e.sibling)}Vo(t);break;case 19:if(t.flags&128)return fl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ja(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return fl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),qo(t,Ko.current),r)break;return null;case 22:return t.lanes=0,Uc(e,t,n,t.pendingProps);case 24:Da(t,M,e.memoizedState.cache)}return ml(e,t,n)}function _l(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)R=!0;else{if(!hl(e,n)&&!(t.flags&128))return R=!1,gl(e,t,n);R=!!(e.flags&131072)}}else R=!1,j&&t.flags&1048576&&la(t,na,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=lo(t.elementType),t.type=e,typeof e==`function`)Ui(e)?(r=Oc(e,r),t.tag=1,t=Qc(null,t,e,r,n)):(t.tag=0,t=Xc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===pe){t.tag=11,t=Bc(null,t,e,r,n);break e}if(i===ge){t.tag=14,t=Vc(null,t,e,r,n);break e}if(i===fe){t.tag=10,t.type=e,t=pl(null,t,n);break e}}throw t=Ee(e)||e,Error(s(306,t,``))}}return t;case 0:return Xc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Oc(r,t.pendingProps),Qc(e,t,r,i,n);case 3:e:{if(Fe(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,wo(e,t),jo(t,r,null,n);var o=t.memoizedState;if(r=o.cache,Da(t,M,r),r!==a.cache&&Aa(t,[M],n,!0),Ao(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=$c(e,t,r,n);break e}if(r!==i){i=Qi(Error(s(424)),t),Ca(i),t=$c(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,A=lm(e.firstChild),pa=t,j=!0,ma=null,ha=!0,n=xo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(xa(),r===i){t=ml(e,t,n);break e}zc(e,t,r,n)}t=t.child}return t;case 26:return Yc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:j||(t.stateNode=fp(t.type,t.pendingProps,Pe.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Le(t),e===null&&j&&(r=t.stateNode=hm(t.type,t.pendingProps,Pe.current),pa=t,ha=!0,i=A,Sp(t.type)?(um=i,A=lm(r.firstChild)):A=i),zc(e,t,t.pendingProps.children,n),Yc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&j&&((i=r=A)&&(r=rm(r,t.type,t.pendingProps,ha),r===null?i=!1:(t.stateNode=r,pa=t,A=lm(r.firstChild),ha=!1,i=!0)),i||_a(t)),Le(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=as(e,t,cs,null,null,n),sh._currentValue=i),Yc(e,t),zc(e,t,r,n),t.child;case 6:return e===null&&j&&((e=n=A)&&(n=im(n,t.pendingProps,ha),n===null?e=!1:(t.stateNode=n,pa=t,A=null,e=!0)),e||_a(t)),null;case 13:return rl(e,t,n);case 4:return Fe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=bo(t,null,r,n):zc(e,t,r,n),t.child;case 11:return Bc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Yc(e,t),zc(e,t,r,n),t.child;case 8:case 12:return zc(e,t,t.pendingProps.children,n),t.child;case 10:return pl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Na(t),i=Pa(i),r=r(i),t.flags|=1,zc(e,t,r,n),t.child;case 14:return Vc(e,t,t.type,t.pendingProps,n);case 15:return Hc(e,t,t.type,t.pendingProps,n);case 19:return fl(e,t,n);case 31:return Jc(e,t,n);case 22:return Uc(e,t,n,t.pendingProps);case 24:return Na(t),r=Pa(M),e===null?(i=eo(),i===null&&(i=G,a=Ba(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},Co(t),Da(t,M,i)):((e.lanes&n)!==0&&(wo(e,t),jo(t,null,null,n),Ao()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,Da(t,M,r),r!==i.cache&&Aa(t,[M],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Da(t,M,r))),zc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:j&&ua(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Yc(e,t),zc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function vl(e){e.flags|=4}function yl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw uo=oo,io}}else e.flags&=-16777217}function bl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw uo=oo,io}}function xl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:xt(),e.lanes|=t,dd|=t)}function Sl(e,t){if(!j)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function z(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Cl(e,t,n){var r=t.pendingProps;switch(da(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return z(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Oa(M),Ie(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ba(t)?vl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Sa())),z(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(vl(t),a===null?(z(t),yl(t,i,null,r,n)):(z(t),bl(t,a))):a?a===e.memoizedState?(z(t),t.flags&=-16777217):(vl(t),z(t),bl(t,a)):(e=e.memoizedProps,e!==r&&vl(t),z(t),yl(t,i,e,r,n)),null;case 27:if(Re(t),n=Pe.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&vl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return z(t),t.subtreeFlags&=-33554433,null}e=Me.current,ba(t)?va(t,e):(e=hm(i,r,n),t.stateNode=e,vl(t))}return z(t),t.subtreeFlags&=-33554433,null;case 5:if(Re(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&vl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return z(t),t.subtreeFlags&=-33554433,null}if(a=Me.current,ba(t))va(t,a);else{var o=lp(Pe.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[Nt]=t,a[Pt]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&vl(t)}}return z(t),t.subtreeFlags&=-33554433,yl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&vl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=Pe.current,ba(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=pa,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[Nt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||_a(t,!0)}else e=lp(e).createTextNode(r),e[Nt]=t,t.stateNode=e}return z(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ba(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[Nt]=t}else xa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;z(t),e=!1}else n=Sa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Go(t),t):(Go(t),null);if(t.flags&128)throw Error(s(558))}return z(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ba(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[Nt]=t}else xa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;z(t),i=!1}else i=Sa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Go(t),t):(Go(t),null)}return Go(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),xl(t,t.updateQueue),z(t),null);case 4:return Ie(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,z(t),null;case 10:return Oa(t.type),z(t),null;case 19:if(Jo(t),r=t.memoizedState,r===null)return z(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)Sl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Yo(e),a!==null){for(t.flags|=128,Sl(r,!1),e=a.updateQueue,t.updateQueue=e,xl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Gi(n,e),n=n.sibling;return qo(t,Ko.current&1|2),j&&ca(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ze()>_d&&(t.flags|=128,i=!0,Sl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Yo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,xl(t,e),Sl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!j)return z(t),null}else 2*Ze()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,Sl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ze(),e.sibling=null,a=Ko.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||j?qo(t,a):(n=a,E(zo,t),E(Ko,n),Bo===null&&(Bo=t)),j&&ca(t,r.treeForkCount),e}return z(t),null;case 22:case 23:return Go(t),Ro(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(z(t),t.subtreeFlags&6&&(t.flags|=8192)):z(t),n=t.updateQueue,n!==null&&xl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&T($a),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Oa(M),z(t),null;case 25:return null;case 30:return t.flags|=33554432,z(t),null}throw Error(s(156,t.tag))}function wl(e,t){switch(da(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Oa(M),Ie(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Re(t),null;case 31:if(t.memoizedState!==null){if(Go(t),t.alternate===null)throw Error(s(340));xa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Go(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));xa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Jo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ie(),null;case 10:return Oa(t.type),null;case 22:case 23:return Go(t),Ro(),e!==null&&T($a),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Oa(M),null;default:return null}}function Tl(e,t){switch(da(t),t.tag){case 3:Oa(M),Ie();break;case 26:case 27:case 5:Re(t);break;case 4:Ie();break;case 31:t.memoizedState!==null&&Go(t);break;case 13:Go(t);break;case 19:Jo(t);break;case 10:Oa(t.type);break;case 22:case 23:Go(t),Ro(),e!==null&&T($a);break;case 24:Oa(M)}}function El(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Dl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Ol(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{No(t,n)}catch(t){Z(e,e.return,t)}}}function kl(e,t,n){n.props=Oc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Al(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Di(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function jl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Ml(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Nl(e){for(var t=e.return;t!==null&&(Il(t)&&em(e.stateNode,t.stateNode),!Fl(t));)t=t.return}function Pl(e){for(var t=e.return;t!==null&&(Il(t)&&tm(e.stateNode,t.stateNode),!Fl(t));)t=t.return}function Fl(e){return e.tag===5||e.tag===3||e.tag===27}function Il(e){return e&&e.tag===7&&e.stateNode!==null}function Ll(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Rl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Pt]=t}catch(t){Z(e,e.return,t)}}function zl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Bl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Vl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=On)),Ml(e,r),k=!0;else if(i!==4&&(i===27&&(Ml(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Vl(e,t,n,r),e=e.sibling;e!==null;)Vl(e,t,n,r),e=e.sibling}function Hl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Ml(e,r),k=!0;else if(i!==4&&(i===27&&(Ml(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Hl(e,t,n,r),e=e.sibling;e!==null;)Hl(e,t,n,r),e=e.sibling}function Ul(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Nt]=e,t[Pt]=n}catch(t){Z(e,e.return,t)}}var Wl=!1,Gl=null;function Kl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Wl=!0)}var ql=null;function Jl(){var e=ql;return ql=null,e}var Yl=0;function Xl(e,t,n,r,i){return Yl=0,Zl(e.child,t,n,r,i)}function Zl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Wl=!0,Tp(o,Yl===0?t:t+`_`+Yl,n),Yl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Zl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Ql(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Ql(e.child,t),e=e.sibling}function $l(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&($l(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=ki(t.default,t.share),t!==`none`&&(Xl(e,n,t,null,!1)||Ql(e.child,!1))}e=e.sibling}}function eu(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Di(r,n),a=ki(r.default,n.paired?r.share:r.enter);a===`none`?$l(e):Xl(e,i,a,null,!1)?($l(e),n.paired||t||Nd(e,r.onEnter)):Ql(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e,t),e=e.sibling;else $l(e)}function tu(e){if(Gl!==null&&Gl.size!==0){var t=Gl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=ki(n.default,n.share);if(a!==`none`&&(Xl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Ql(e.child,!1)),t.delete(r),t.size===0)break}}}tu(e)}e=e.sibling}}}function nu(e){if(e.tag===30){var t=e.memoizedProps,n=Di(t,e.stateNode),r=Gl===null?void 0:Gl.get(n),i=ki(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Xl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Gl.delete(n),Nd(e,t.onShare)):Ql(e.child,!1)),Gl!==null&&tu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e),e=e.sibling;else Gl!==null&&tu(e)}function ru(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Di(t,e.stateNode);t=ki(t.default,t.update),e.flags&=-5,t!==`none`&&Xl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&ru(e);e=e.sibling}}function iu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ql(e.child,!1))}iu(e)}e=e.sibling}}function au(e){if(e.tag===30)e.stateNode.paired=null,Ql(e.child,!1),iu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)au(e),e=e.sibling;else iu(e)}function ou(e){for(e=e.child;e!==null;)e.tag===30?Ql(e.child,!1):e.subtreeFlags&33554432&&ou(e),e=e.sibling}function su(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Yl<a.length){var l=a[Yl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Yl===0?n:n+`_`+Yl,i),s&&e.flags&4||(ql===null&&(ql=[]),ql.push(c,Yl===0?r:r+`_`+Yl,t.memoizedProps)),Yl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:su(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function cu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Di(n,r),a=ki(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Yl=0,i=su(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&cu(e,t);e=e.sibling}}var B=!1,V=!1,lu=!1,uu=!1,du=typeof WeakSet==`function`?WeakSet:Set,H=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=ri(e),ii(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,H=t,t=n?9270:1024;H!==null;){if(e=H,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&nu(r[a]);if(e.alternate===null&&e.flags&2)n&&Kl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&nu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Kl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,H=r):(n&&ru(e),_u(n))}}Gl=null}function _u(e){for(;H!==null;){var t=H,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Oc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Di(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=ki(i.default,i.update),i!==`none`&&Xl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,H=r;break}H=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&El(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Oc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Ol(n),r&512&&Al(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{No(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Ul(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Ll(n),r&512&&Al(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||B,!r){var a=t!==null&&t.memoizedState!==null||V;t=B,i=V,B=r,(V=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),B=t,V=i}break;case 30:Lu(e,n),r&512&&Al(n,n.return);break;case 7:r&512&&Al(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,k=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ht(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(st&&typeof st.onCommitFiberUnmount==`function`)try{st.onCommitFiberUnmount(ot,n)}catch{}switch(n.tag){case 26:V||jl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!V&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:V||jl(n,t),Pl(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:V||jl(n,t),Pl(n);case 6:if(n.tag===6&&Pl(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),k=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),k=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Dl(2,n,t),V||Dl(4,n,t),wu(e,t,n);break;case 1:V||(jl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&kl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:V=(r=V)||n.memoizedState!==null,wu(e,t,n),V=r;break;case 30:jl(n,t),wu(e,t,n);break;case 7:V||jl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new du),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new du),t;default:throw Error(s(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(s(160));Tu(o,c,a),U=null,Cu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}Au(t,e,n),Nu(e),i&4&&(Dl(3,e,e.return),El(3,e),Dl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),i&512&&(V||r===null||jl(r,r.return)),i&64&&B&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ju,Au(t,e,n),Nu(e),i&512&&(V||r===null||jl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(B)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Bt]||r[Nt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[Nt]=e,O(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[Nt]=e,O(r),t=r}e.stateNode=t}}else B||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Rl(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||V||t.parentNode.removeChild(t)):i.count--,n===null?B||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),i&512&&(V||r===null||jl(r,r.return)),r!==null&&i&4&&Rl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=lu,lu=!1,Au(t,e,n),lu=a,Nu(e),i&512&&(V||r===null||jl(r,r.return)),e.flags&32){t=e.stateNode;try{bn(t,``),k=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Rl(e,t,r===null?t:r.memoizedProps)),i&1024&&(uu=!0);break;case 6:if(Au(t,e,n),Nu(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,k=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(k=!1,Wm=null,a=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=a,Nu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}uu&&(uu=!1,Pu(e)),k=!1;break;case 4:i=lu,lu=B,r=nn(),a=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=a,k&&pu&&(mu=!0),k=r,lu=i;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ze()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=B,l=V,u=lu;B=c||a,lu=u||a,V=l||o,Au(t,e,n),V=l,lu=u,B=c,Nu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||B||V||(t=o||V,n=B,r=V,B=a||B,V=t,Ru(e,2),B=n,V=r),!a&&lu||yu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:i&512&&(V||r===null||jl(r,r.return)),i=nn(),a=pu,o=(n&335544064)===n,c=e.memoizedProps,pu=o&&ki(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),o&&r!==null&&k&&(e.flags|=4),pu=a,k=i;break;case 21:break;case 7:i&512&&(V||r===null||jl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(zl(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Il(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Fl(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Hl(e,Bl(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(bn(l,``),n.flags&=-33),Hl(e,Bl(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;Vl(e,Bl(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else cu(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)eu(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Jl(),Fu(t,e),!fu&&!mu){if(e=ql,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}ql=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):eu(e,!1));break;case 30:r=fu,i=Jl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Di(a,o),o=Di(n.memoizedProps,o);var s=ki(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Yl=0,t=su(e,n,t,o,s,a,!0),Yl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),ql=i):i!==null&&(i.push.apply(i,ql),ql=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Dl(4,n,n.return),Ru(n,r);break;case 1:jl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&kl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:jl(n,n.return),n.tag!==5&&n.tag!==27||Pl(n),Ru(n,r);break;case 6:Pl(n);break;case 26:jl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||V||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:jl(n,n.return),Ru(n,r);break;case 7:jl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),El(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Mo(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Ol(a),Al(a,a.return);break;case 27:n&2&&Ul(a);case 5:a.tag!==5&&a.tag!==27||Nl(a),zu(i,a,n),s&&r===null&&o&4&&Ll(a),Al(a,a.return);break;case 6:Nl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||B||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Ll(a),Al(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Al(a,a.return);break;case 30:zu(i,a,n),Al(a,a.return);break;case 7:Al(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Va(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Va(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&ou(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&au(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&El(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Va(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&au(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&au(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Ql(a.child,!0),Ql(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),El(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Gl===null&&(Gl=new Map),Gl.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];H=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Dl(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];H=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Dl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;H!==null;){var n=H;switch(n.tag){case 0:case 11:case 15:Dl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Va(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,H=r;else for(n=e;H!==null;){r=H;var i=r.sibling,a=r.return;if(Su(r),r===n){H=null;break}if(i!==null){i.return=a,H=i;break}H=a}}}var ed={getCacheForType:function(e){var t=Pa(M),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Pa(M).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:C.T===null?At():Pf()}function Md(){if(ud===0){if(!(q&536870912)||j){var e=mt;mt<<=1,!(mt&3932160)&&(mt=262144),ud=e}else ud=536870912}return e=zo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Di(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),Ct(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||vt(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=a,cd|=a,i=4;break e}a=pd,pd=i,a!==null&&(pd===null?pd=a:pd.push.apply(pd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=hd+300-Ze(),10<i)){if(Rd(r,t,ud,!rd),_t(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,a,`Throttled`,-0,0),i);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:On},Gl=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ze():(a&4194048)===a?gd-Ze():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Zr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=yt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-lt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Tt(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,Ea=Ta=null,ds(e),mo=null,ho=0,e=K;for(;e!==null;)Tl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Wi(e.current,null),q=t,J=0,nd=null,rd=!1,id=vt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=yt(e,t),Pi(),n}function Hd(e,t){N=null,C.H=bc,t===ro||t===ao?(t=fo(),J=3):t===io?(t=fo(),J=4):J=t===Rc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,Mc(e,Qi(t,e.current)))}function Ud(){var e=zo.current;return e===null?!0:(q&4194048)===q?Bo===null:(q&62914560)===q||q&536870912?e===Bo:!1}function Wd(){var e=C.H;return C.H=bc,e===null?bc:e}function Gd(){var e=C.A;return C.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&zo.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:zo.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,Ea=Ta=null,W=r,C.H=i,C.A=a,K===null&&(G=null,q=0,Pi()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),i=Gd();G!==e||q!==t?(vd=null,_d=Ze()+500,Vd(e,t)):id=vt(e,t);e:do try{if(J!==0&&K!==null){t=K;var a=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,a,1);break;case 2:case 9:if(so(a)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},a.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:so(a)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,a,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var c=K;if(o?Ym(o):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,a,5);break;case 6:J=0,nd=null,$d(e,t,a,6);break;case 8:Bd(),Y=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return Ea=Ta=null,C.H=r,C.A=i,W=n,K===null?(G=null,q=0,Pi(),Y):0}function Xd(){for(;K!==null&&!Ye();)Zd(K)}function Zd(e){var t=_l(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Zc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Zc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ds(t);var r=t;r===pa&&(j?(ya(r),r.tag===5&&r.stateNode!=null&&(A=r.stateNode)):(ya(r),j=!0));default:Tl(n,t),t=K=Gi(t,od),t=_l(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){Ea=Ta=null,ds(t),mo=null,ho=0;var i=t.return;try{if(Lc(e,i,t,n,q)){Y=1,Mc(e,Qi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Mc(e,Qi(n,e.current)),K=null;return}t.flags&32768?(j||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=zo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=Cl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=wl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ni,wt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Wa(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(tt,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Wl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=C.T,C.T=null,i=w.p,w.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,w.p=i,C.T=r}}X=1,Wl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=C.T,C.T=null;var i=w.p;w.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=ri(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ni(s.ownerDocument.documentElement,s)){if(c!==null&&ii(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ti(s,h),v=ti(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,w.p=i,C.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=C.T,C.T=null;var r=w.p;w.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,w.p=r,C.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Xe();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),kt(r),n=n.stateNode,st&&typeof st.onCommitFiberRoot==`function`)try{st.onCommitFiberRoot(ot,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=C.T,a=w.p,w.p=2,C.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{C.T=n,w.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Va(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=kt(Sd),r=C.T,i=w.p;try{w.p=32>n?32:n,C.T=null,n=wd,wd=null;var a=bd,o=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(s(331));var c=W;if(W|=4,Zu(a.current),Uu(a,a.current,o,n),W=c,Df(0,!1),st&&typeof st.onPostCommitFiberRoot==`function`)try{st.onPostCommitFiberRoot(ot,a)}catch{}return!0}finally{w.p=i,C.T=r,uf(e,t)}}function pf(e,t,n){t=Qi(n,t),t=Pc(e.stateNode,t,2),e=Eo(e,t,2),e!==null&&(Ct(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Qi(n,e),n=Fc(2),r=Eo(t,n,2),r!==null&&(Ic(n,r,t,e),Ct(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Ze()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=xt()),e=Li(e,t),e!==null&&(Ct(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return qe(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-lt(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=_t(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||vt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ze(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-lt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=bt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=_t(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||vt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Je(r),kt(n)){case 2:case 8:n=et;break;case 32:n=tt;break;case 268435456:n=rt;break;default:n=tt}return r=jf.bind(null,e),n=qe(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Je(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=_t(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ze()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?qe($e,Of):kf()})}function Pf(){if(Tf===0){var e=qa;e===0&&(e=pt,pt<<=1,!(pt&261888)&&(pt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Dn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Pt]||null).action),o=r.submitter;o&&(t=(t=o[Pt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Yn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);oc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),oc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<wi.length;Lf++){var Rf=wi[Lf];Ti(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ti(gi,`onAnimationEnd`),Ti(_i,`onAnimationIteration`),Ti(vi,`onAnimationStart`),Ti(`dblclick`,`onDoubleClick`),Ti(`focusin`,`onFocus`),Ti(`focusout`,`onBlur`),Ti(yi,`onTransitionRun`),Ti(bi,`onTransitionStart`),Ti(xi,`onTransitionCancel`),Ti(Si,`onTransitionEnd`),Zt(`onMouseEnter`,[`mouseout`,`mouseover`]),Zt(`onMouseLeave`,[`mouseout`,`mouseover`]),Zt(`onPointerEnter`,[`pointerout`,`pointerover`]),Zt(`onPointerLeave`,[`pointerout`,`pointerover`]),Xt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Xt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Xt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Xt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Xt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Xt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ai(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ai(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[It];n===void 0&&(n=t[It]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Jt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Rn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Ut(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}Fn(function(){var r=a,i=An(n),o=[];e:{var s=Ci.get(e);if(s!==void 0){var c=Yn,u=e;switch(e){case`keypress`:if(Wn(n)===0)break e;case`keydown`:case`keyup`:c=pr;break;case`focusin`:u=`focus`,c=ir;break;case`focusout`:u=`blur`,c=ir;break;case`beforeblur`:case`afterblur`:c=ir;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=nr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=rr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=gr;break;case gi:case _i:case vi:c=ar;break;case Si:c=_r;break;case`scroll`:case`scrollend`:c=Zn;break;case`wheel`:c=vr;break;case`copy`:case`cut`:case`paste`:c=or;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=mr;break;case`submit`:c=hr;break;case`toggle`:case`beforetoggle`:c=yr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=In(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==kn&&(u=n.relatedTarget||n.fromElement)&&(Ut(u)||u[Ft]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Ut(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=nr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=mr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Gt(s),h=c==null?u:Gt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Ut(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?ie(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Gt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=zr;else if(Nr(s)){if(Br)_=Yr;else{_=qr;var v=Kr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&wn(r.elementType)&&(_=zr):_=Jr;if(_&&=_(e,r)){Pr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Gt(r):window,e){case`focusin`:(Nr(v)||v.contentEditable===`true`)&&(oi=v,si=r,ci=null);break;case`focusout`:ci=si=oi=null;break;case`mousedown`:li=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:li=!1,ui(o,n,i);break;case`selectionchange`:if(ai)break;case`keydown`:case`keyup`:ui(o,n,i)}var y;if(xr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else kr?Dr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(wr&&n.locale!==`ko`&&(kr||b!==`onCompositionStart`?b===`onCompositionEnd`&&kr&&(y=Un()):(Bn=i,Vn=`value`in Bn?Bn.value:Bn.textContent,kr=!0)),v=Jf(r,b),0<v.length&&(b=new sr(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=Or(n),y!==null&&(b.data=y)))),(y=Cr?Ar(e,n):jr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new sr(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=In(e,n),i!=null&&r.unshift(qf(e,i,a)),i=In(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=In(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=In(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||bn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&bn(e,``+r);else return;break;case`className`:an(e,`class`,r);break;case`tabIndex`:an(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:an(e,n,r);break;case`style`:Cn(e,r,a);return;case`data`:if(t!==`object`){an(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Dn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Dn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=On);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Dn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),rn(e,`popover`,r);break;case`xlinkActuate`:on(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:on(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:on(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:on(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:on(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:on(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:on(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:on(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:on(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:rn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Tn.get(n)||n,rn(e,n,r);else return}k=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:Cn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)bn(e,r);else if(typeof r==`number`||typeof r==`bigint`)bn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=On);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Yt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Pt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}k=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):rn(e,n,r)}return}k=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}hn(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&_n(e,!!r,n,!0):_n(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}yn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(wn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(k=!0),a=m;break;case`name`:m!==f&&(k=!0),i=m;break;case`checked`:m!==f&&(k=!0),u=m;break;case`defaultChecked`:m!==f&&(k=!0),d=m;break;case`value`:m!==f&&(k=!0),o=m;break;case`defaultValue`:m!==f&&(k=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}mn(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(k=!0),p=a;break;case`defaultValue`:a!==l&&(k=!0),c=a;break;case`multiple`:a!==l&&(k=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?_n(e,!!n,n?[]:``,!1):_n(e,!!n,t,!0)):_n(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(k=!0),p=i;break;case`defaultValue`:i!==a&&(k=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}vn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(k=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(wn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Nt]=r,n[Pt]=t,np(n,e,t),O(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Bt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ut(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ie(n,a,x),t===null?t=!1:(h(t,!0,ne,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ie(r,a,x),t===null?t=!1:(h(t,!0,re,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Ht(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Bt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===On&&(e.onclick=null),Ht(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ht(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=w.d;w.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Wt(e);t!==null&&t.tag===5&&t.type===`form`?cc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=pn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),O(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+pn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+pn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+pn(n.imageSizes)+`"]`)):i+=`[href="`+pn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Vt]=!0,o.onload=o.onerror=function(){qt(o)}),O(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+pn(r)+`"][href="`+pn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=S({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),O(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Kt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);O(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Kt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),O(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Kt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),O(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=Pe.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Kt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Kt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Kt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+pn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Vt]){r.loading=1;return}}else t=e.createElement(`link`),t[Vt]=!0,t.onload=t.onerror=qt.bind(null,t),np(t,`link`,n),O(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+pn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+pn(n.href)+`"]`);if(r)return t.instance=r,O(r),r;var i=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),O(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,O(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),O(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,O(i),i):(r=n,(i=vm.get(a))&&(r=S({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),O(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Bt]||a[Nt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,O(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),O(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:fe,Provider:null,Consumer:null,_currentValue:Oe,_currentValue2:Oe,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=St(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=St(0),this.hiddenUpdates=St(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Hi(3,null,null,t),e.current=a,a.stateNode=e,t=Ba(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Co(a),e}function uh(e){return e?(e=Bi,e):Bi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=To(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Eo(e,r,t),n!==null&&(Pd(n,e,t),Do(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Li(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Ot(t);var n=Li(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=2,yh(e,t,n,r)}finally{w.p=a,C.T=i}}function vh(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=8,yh(e,t,n,r)}finally{w.p=a,C.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Wt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=gt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-lt(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Ze()+500,Df(0,!1))}}break;case 31:case 13:s=Li(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=An(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ut(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Qe()){case $e:return 2;case et:return 8;case tt:case nt:return 32;case rt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Wt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ut(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,jt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,jt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);kn=r,n.target.dispatchEvent(r),kn=null}else return t=Wt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Wt(n);a!==null&&(e.splice(t,3),t-=3,oc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Pt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Pt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Ft]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=At();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));w.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:C,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{ot=Jh.inject(qh),st=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=kc,a=Ac,o=jc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[Ft]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),u=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),d=e=>{let t=u(e);return t.charAt(0).toUpperCase()+t.slice(1)},f=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),p=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0},m={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},h=i(),g=(0,h.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>(0,h.createElement)(`svg`,{ref:c,...m,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:f(`lucide`,i),...!a&&!p(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,h.createElement)(e,t)),...Array.isArray(a)?a:[a]])),_=(e,t)=>{let n=(0,h.forwardRef)(({className:n,...r},i)=>(0,h.createElement)(g,{ref:i,iconNode:t,className:f(`lucide-${l(d(e))}`,`lucide-${e}`,n),...r}));return n.displayName=d(e),n},v=_(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),y=_(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),b=_(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]),ee=_(`file-code-2`,[[`path`,{d:`M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4`,key:`1pf5j1`}],[`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`,key:`tnqrlb`}],[`path`,{d:`m5 12-3 3 3 3`,key:`oke12k`}],[`path`,{d:`m9 18 3-3-3-3`,key:`112psh`}]]),te=_(`folder-git-2`,[[`path`,{d:`M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5`,key:`1w6njk`}],[`circle`,{cx:`13`,cy:`12`,r:`2`,key:`1j92g6`}],[`path`,{d:`M18 19c-2.8 0-5-2.2-5-5v8`,key:`pkpw2h`}],[`circle`,{cx:`20`,cy:`19`,r:`2`,key:`1obnsp`}]]),ne=_(`grid-3x3`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M3 9h18`,key:`1pudct`}],[`path`,{d:`M3 15h18`,key:`5xshup`}],[`path`,{d:`M9 3v18`,key:`fh3hqa`}],[`path`,{d:`M15 3v18`,key:`14nvp0`}]]),re=_(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),x=_(`terminal`,[[`path`,{d:`M12 19h8`,key:`baeox8`}],[`path`,{d:`m4 17 6-6-6-6`,key:`1yngyt`}]]),ie=c(),S=new URL(`SHEN-Persian-Blocks-Dp3nZGk6.ttf`,import.meta.url).href,ae=new URL(`SHEN-Persian-Mono-qVsvfRha.ttf`,import.meta.url).href,oe=`#ifndef SHEN_BITMAP_FONT_8X16_H
#define SHEN_BITMAP_FONT_8X16_H

#include "persian_shaper.h"
#include <stdint.h>
#include <stdio.h>

/* Compact 8x12 (padded to 8x16) pixel glyphs for Typewriter Braille / Half-Block mode.
 * Each byte row encodes 8 horizontal pixels (MSB = leftmost pixel, LSB = rightmost pixel).
 * Edge-to-edge baseline connectors at row 8 ensure Persian letters weld cleanly across cells.
 */
typedef struct {
  uint32_t cp;
  uint8_t rows[12];
} ShenBitmapGlyph;

static const ShenBitmapGlyph SHEN_BITMAP_GLYPHS[] = {
    /* Space */
    {0x0020, {0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00}},
    /* Digits 0-9 */
    {'0', {0x00,0x3C,0x66,0x6E,0x76,0x66,0x66,0x3C,0x00,0x00,0x00,0x00}},
    {'1', {0x00,0x18,0x38,0x18,0x18,0x18,0x18,0x7E,0x00,0x00,0x00,0x00}},
    {'2', {0x00,0x3C,0x66,0x06,0x1C,0x30,0x60,0x7E,0x00,0x00,0x00,0x00}},
    {'3', {0x00,0x3C,0x66,0x06,0x1C,0x06,0x66,0x3C,0x00,0x00,0x00,0x00}},
    {'4', {0x00,0x0C,0x1C,0x3C,0x6C,0x7E,0x0C,0x0C,0x00,0x00,0x00,0x00}},
    {'5', {0x00,0x7E,0x60,0x7C,0x06,0x06,0x66,0x3C,0x00,0x00,0x00,0x00}},
    {'6', {0x00,0x3C,0x60,0x7C,0x66,0x66,0x66,0x3C,0x00,0x00,0x00,0x00}},
    {'7', {0x00,0x7E,0x06,0x0C,0x18,0x30,0x30,0x30,0x00,0x00,0x00,0x00}},
    {'8', {0x00,0x3C,0x66,0x66,0x3C,0x66,0x66,0x3C,0x00,0x00,0x00,0x00}},
    {'9', {0x00,0x3C,0x66,0x66,0x3E,0x06,0x66,0x3C,0x00,0x00,0x00,0x00}},
    /* Persian Digits ۰-۹ */
    {0x06F0, {0x00,0x00,0x00,0x18,0x3C,0x3C,0x18,0x00,0x00,0x00,0x00,0x00}},
    {0x06F1, {0x00,0x18,0x18,0x18,0x18,0x18,0x18,0x18,0x00,0x00,0x00,0x00}},
    {0x06F2, {0x00,0x3C,0x42,0x0C,0x18,0x18,0x18,0x18,0x00,0x00,0x00,0x00}},
    {0x06F3, {0x00,0x5A,0x7E,0x0C,0x18,0x18,0x18,0x18,0x00,0x00,0x00,0x00}},
    {0x06F4, {0x00,0x18,0x30,0x7C,0x0C,0x18,0x18,0x18,0x00,0x00,0x00,0x00}},
    {0x06F5, {0x00,0x18,0x3C,0x66,0x42,0x66,0x3C,0x00,0x00,0x00,0x00,0x00}},
    {0x06F6, {0x00,0x3C,0x60,0x38,0x0C,0x18,0x18,0x18,0x00,0x00,0x00,0x00}},
    {0x06F7, {0x00,0x66,0x66,0x3C,0x3C,0x18,0x18,0x18,0x00,0x00,0x00,0x00}},
    {0x06F8, {0x00,0x18,0x18,0x3C,0x3C,0x66,0x66,0x00,0x00,0x00,0x00,0x00}},
    {0x06F9, {0x00,0x3C,0x66,0x66,0x3E,0x06,0x06,0x06,0x00,0x00,0x00,0x00}},
    /* Basic ASCII A-Z (uppercase fallback for mixed output) */
    {'A', {0x00,0x18,0x3C,0x66,0x66,0x7E,0x66,0x66,0x00,0x00,0x00,0x00}},
    {'B', {0x00,0x7C,0x66,0x66,0x7C,0x66,0x66,0x7C,0x00,0x00,0x00,0x00}},
    {'C', {0x00,0x3C,0x66,0x60,0x60,0x60,0x66,0x3C,0x00,0x00,0x00,0x00}},
    {'D', {0x00,0x78,0x6C,0x66,0x66,0x66,0x6C,0x78,0x00,0x00,0x00,0x00}},
    {'E', {0x00,0x7E,0x60,0x60,0x7C,0x60,0x60,0x7E,0x00,0x00,0x00,0x00}},
    {'F', {0x00,0x7E,0x60,0x60,0x7C,0x60,0x60,0x60,0x00,0x00,0x00,0x00}},
    {'G', {0x00,0x3C,0x66,0x60,0x6E,0x66,0x66,0x3E,0x00,0x00,0x00,0x00}},
    {'H', {0x00,0x66,0x66,0x66,0x7E,0x66,0x66,0x66,0x00,0x00,0x00,0x00}},
    {'I', {0x00,0x3C,0x18,0x18,0x18,0x18,0x18,0x3C,0x00,0x00,0x00,0x00}},
    {'J', {0x00,0x1E,0x0C,0x0C,0x0C,0x6C,0x6C,0x38,0x00,0x00,0x00,0x00}},
    {'K', {0x00,0x66,0x6C,0x78,0x70,0x78,0x6C,0x66,0x00,0x00,0x00,0x00}},
    {'L', {0x00,0x60,0x60,0x60,0x60,0x60,0x60,0x7E,0x00,0x00,0x00,0x00}},
    {'M', {0x00,0x63,0x77,0x7F,0x6B,0x63,0x63,0x63,0x00,0x00,0x00,0x00}},
    {'N', {0x00,0x66,0x76,0x7E,0x7E,0x6E,0x66,0x66,0x00,0x00,0x00,0x00}},
    {'O', {0x00,0x3C,0x66,0x66,0x66,0x66,0x66,0x3C,0x00,0x00,0x00,0x00}},
    {'P', {0x00,0x7C,0x66,0x66,0x7C,0x60,0x60,0x60,0x00,0x00,0x00,0x00}},
    {'Q', {0x00,0x3C,0x66,0x66,0x66,0x6A,0x6C,0x36,0x00,0x00,0x00,0x00}},
    {'R', {0x00,0x7C,0x66,0x66,0x7C,0x6C,0x66,0x66,0x00,0x00,0x00,0x00}},
    {'S', {0x00,0x3C,0x66,0x60,0x3C,0x06,0x66,0x3C,0x00,0x00,0x00,0x00}},
    {'T', {0x00,0x7E,0x18,0x18,0x18,0x18,0x18,0x18,0x00,0x00,0x00,0x00}},
    {'U', {0x00,0x66,0x66,0x66,0x66,0x66,0x66,0x3C,0x00,0x00,0x00,0x00}},
    {'V', {0x00,0x66,0x66,0x66,0x66,0x66,0x3C,0x18,0x00,0x00,0x00,0x00}},
    {'W', {0x00,0x63,0x63,0x63,0x6B,0x7F,0x77,0x63,0x00,0x00,0x00,0x00}},
    {'X', {0x00,0x66,0x66,0x3C,0x18,0x3C,0x66,0x66,0x00,0x00,0x00,0x00}},
    {'Y', {0x00,0x66,0x66,0x66,0x3C,0x18,0x18,0x18,0x00,0x00,0x00,0x00}},
    {'Z', {0x00,0x7E,0x06,0x0C,0x18,0x30,0x60,0x7E,0x00,0x00,0x00,0x00}},
    {'!', {0x00,0x18,0x18,0x18,0x18,0x18,0x00,0x18,0x00,0x00,0x00,0x00}},
    {'.', {0x00,0x00,0x00,0x00,0x00,0x00,0x18,0x18,0x00,0x00,0x00,0x00}},
    {'-', {0x00,0x00,0x00,0x00,0x7E,0x00,0x00,0x00,0x00,0x00,0x00,0x00}},
    {'/', {0x00,0x06,0x0C,0x18,0x18,0x30,0x60,0x40,0x00,0x00,0x00,0x00}},
    {':', {0x00,0x00,0x18,0x18,0x00,0x18,0x18,0x00,0x00,0x00,0x00,0x00}},

    /* === Persian Presentation Forms (unified baseline = row 6) === */
    /* آ */
    {0xFE81, {0x3E,0x00,0x18,0x18,0x18,0x18,0x18,0x00,0x00,0x00,0x00,0x00}},
    {0xFE82, {0x3E,0x00,0x18,0x18,0x18,0x18,0x1F,0x00,0x00,0x00,0x00,0x00}},
    /* ا */
    {0xFE8D, {0x00,0x18,0x18,0x18,0x18,0x18,0x18,0x00,0x00,0x00,0x00,0x00}},
    {0xFE8E, {0x00,0x18,0x18,0x18,0x18,0x18,0x1F,0x00,0x00,0x00,0x00,0x00}},
    /* ب */
    {0xFE8F, {0x00,0x00,0x00,0x00,0x42,0x42,0x7E,0x00,0x18,0x00,0x00,0x00}},
    {0xFE90, {0x00,0x00,0x00,0x00,0x42,0x42,0x7F,0x00,0x18,0x00,0x00,0x00}},
    {0xFE91, {0x00,0x00,0x00,0x00,0x00,0x0C,0xFC,0x00,0x18,0x00,0x00,0x00}},
    {0xFE92, {0x00,0x00,0x00,0x00,0x00,0x18,0xFF,0x00,0x18,0x00,0x00,0x00}},
    /* پ */
    {0xFB56, {0x00,0x00,0x00,0x00,0x42,0x42,0x7E,0x00,0x24,0x18,0x00,0x00}},
    {0xFB57, {0x00,0x00,0x00,0x00,0x42,0x42,0x7F,0x00,0x24,0x18,0x00,0x00}},
    {0xFB58, {0x00,0x00,0x00,0x00,0x00,0x0C,0xFC,0x00,0x24,0x18,0x00,0x00}},
    {0xFB59, {0x00,0x00,0x00,0x00,0x00,0x18,0xFF,0x00,0x24,0x18,0x00,0x00}},
    /* ت */
    {0xFE95, {0x00,0x00,0x24,0x00,0x42,0x42,0x7E,0x00,0x00,0x00,0x00,0x00}},
    {0xFE96, {0x00,0x00,0x24,0x00,0x42,0x42,0x7F,0x00,0x00,0x00,0x00,0x00}},
    {0xFE97, {0x00,0x00,0x24,0x00,0x00,0x0C,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFE98, {0x00,0x00,0x24,0x00,0x00,0x18,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ث */
    {0xFE99, {0x00,0x18,0x24,0x00,0x42,0x42,0x7E,0x00,0x00,0x00,0x00,0x00}},
    {0xFE9A, {0x00,0x18,0x24,0x00,0x42,0x42,0x7F,0x00,0x00,0x00,0x00,0x00}},
    {0xFE9B, {0x00,0x18,0x24,0x00,0x00,0x0C,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFE9C, {0x00,0x18,0x24,0x00,0x00,0x18,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ج */
    {0xFE9D, {0x00,0x00,0x3C,0x06,0x1C,0x60,0x60,0x3E,0x18,0x00,0x00,0x00}},
    {0xFE9E, {0x00,0x00,0x3C,0x06,0x1C,0x60,0x7F,0x3E,0x18,0x00,0x00,0x00}},
    {0xFE9F, {0x00,0x00,0x00,0x38,0x0C,0x08,0xFC,0x00,0x18,0x00,0x00,0x00}},
    {0xFEA0, {0x00,0x00,0x00,0x38,0x0C,0x08,0xFF,0x00,0x18,0x00,0x00,0x00}},
    /* چ */
    {0xFB7A, {0x00,0x00,0x3C,0x06,0x1C,0x60,0x60,0x3E,0x24,0x18,0x00,0x00}},
    {0xFB7B, {0x00,0x00,0x3C,0x06,0x1C,0x60,0x7F,0x3E,0x24,0x18,0x00,0x00}},
    {0xFB7C, {0x00,0x00,0x00,0x38,0x0C,0x08,0xFC,0x00,0x24,0x18,0x00,0x00}},
    {0xFB7D, {0x00,0x00,0x00,0x38,0x0C,0x08,0xFF,0x00,0x24,0x18,0x00,0x00}},
    /* ح */
    {0xFEA1, {0x00,0x00,0x3C,0x06,0x1C,0x60,0x60,0x3E,0x00,0x00,0x00,0x00}},
    {0xFEA2, {0x00,0x00,0x3C,0x06,0x1C,0x60,0x7F,0x3E,0x00,0x00,0x00,0x00}},
    {0xFEA3, {0x00,0x00,0x00,0x38,0x0C,0x08,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEA4, {0x00,0x00,0x00,0x38,0x0C,0x08,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* خ */
    {0xFEA5, {0x18,0x00,0x3C,0x06,0x1C,0x60,0x60,0x3E,0x00,0x00,0x00,0x00}},
    {0xFEA6, {0x18,0x00,0x3C,0x06,0x1C,0x60,0x7F,0x3E,0x00,0x00,0x00,0x00}},
    {0xFEA7, {0x18,0x00,0x00,0x38,0x0C,0x08,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEA8, {0x18,0x00,0x00,0x38,0x0C,0x08,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* د */
    {0xFEA9, {0x00,0x00,0x00,0x30,0x0C,0x0C,0x7C,0x00,0x00,0x00,0x00,0x00}},
    {0xFEAA, {0x00,0x00,0x00,0x30,0x0C,0x0F,0x7F,0x00,0x00,0x00,0x00,0x00}},
    /* ذ */
    {0xFEAB, {0x00,0x18,0x00,0x30,0x0C,0x0C,0x7C,0x00,0x00,0x00,0x00,0x00}},
    {0xFEAC, {0x00,0x18,0x00,0x30,0x0C,0x0F,0x7F,0x00,0x00,0x00,0x00,0x00}},
    /* ر */
    {0xFEAD, {0x00,0x00,0x00,0x00,0x0C,0x0C,0x18,0x70,0x00,0x00,0x00,0x00}},
    {0xFEAE, {0x00,0x00,0x00,0x00,0x0C,0x0C,0x1F,0x70,0x00,0x00,0x00,0x00}},
    /* ز */
    {0xFEAF, {0x00,0x00,0x18,0x00,0x0C,0x0C,0x18,0x70,0x00,0x00,0x00,0x00}},
    {0xFEB0, {0x00,0x00,0x18,0x00,0x0C,0x0C,0x1F,0x70,0x00,0x00,0x00,0x00}},
    /* ژ */
    {0xFB8A, {0x00,0x18,0x24,0x00,0x0C,0x0C,0x18,0x70,0x00,0x00,0x00,0x00}},
    {0xFB8B, {0x00,0x18,0x24,0x00,0x0C,0x0C,0x1F,0x70,0x00,0x00,0x00,0x00}},
    /* س */
    {0xFEB1, {0x00,0x00,0x00,0x00,0x5A,0x5A,0x7E,0x42,0x3C,0x00,0x00,0x00}},
    {0xFEB2, {0x00,0x00,0x00,0x00,0x5A,0x5A,0x7F,0x42,0x3C,0x00,0x00,0x00}},
    {0xFEB3, {0x00,0x00,0x00,0x00,0x00,0x54,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEB4, {0x00,0x00,0x00,0x00,0x00,0x54,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ش */
    {0xFEB5, {0x00,0x18,0x24,0x00,0x5A,0x5A,0x7E,0x42,0x3C,0x00,0x00,0x00}},
    {0xFEB6, {0x00,0x18,0x24,0x00,0x5A,0x5A,0x7F,0x42,0x3C,0x00,0x00,0x00}},
    {0xFEB7, {0x00,0x18,0x24,0x00,0x00,0x54,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEB8, {0x00,0x18,0x24,0x00,0x00,0x54,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ص */
    {0xFEB9, {0x00,0x00,0x00,0x1C,0x2A,0x7E,0x42,0x42,0x3C,0x00,0x00,0x00}},
    {0xFEBA, {0x00,0x00,0x00,0x1C,0x2A,0x7E,0x43,0x42,0x3C,0x00,0x00,0x00}},
    {0xFEBB, {0x00,0x00,0x00,0x00,0x38,0x44,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEBC, {0x00,0x00,0x00,0x00,0x38,0x44,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ض */
    {0xFEBD, {0x00,0x18,0x00,0x1C,0x2A,0x7E,0x42,0x42,0x3C,0x00,0x00,0x00}},
    {0xFEBE, {0x00,0x18,0x00,0x1C,0x2A,0x7E,0x43,0x42,0x3C,0x00,0x00,0x00}},
    {0xFEBF, {0x00,0x18,0x00,0x00,0x38,0x44,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEC0, {0x00,0x18,0x00,0x00,0x38,0x44,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ط */
    {0xFEC1, {0x00,0x18,0x18,0x1C,0x2A,0x2A,0x7E,0x00,0x00,0x00,0x00,0x00}},
    {0xFEC2, {0x00,0x18,0x18,0x1C,0x2A,0x2A,0x7F,0x00,0x00,0x00,0x00,0x00}},
    {0xFEC3, {0x00,0x18,0x18,0x1C,0x2A,0x2A,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEC4, {0x00,0x18,0x18,0x1C,0x2A,0x2A,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ظ */
    {0xFEC5, {0x06,0x18,0x18,0x1C,0x2A,0x2A,0x7E,0x00,0x00,0x00,0x00,0x00}},
    {0xFEC6, {0x06,0x18,0x18,0x1C,0x2A,0x2A,0x7F,0x00,0x00,0x00,0x00,0x00}},
    {0xFEC7, {0x06,0x18,0x18,0x1C,0x2A,0x2A,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEC8, {0x06,0x18,0x18,0x1C,0x2A,0x2A,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ع */
    {0xFEC9, {0x00,0x00,0x3C,0x20,0x3E,0x60,0x60,0x3E,0x00,0x00,0x00,0x00}},
    {0xFECA, {0x00,0x00,0x3C,0x24,0x3E,0x60,0x7F,0x3E,0x00,0x00,0x00,0x00}},
    {0xFECB, {0x00,0x00,0x00,0x00,0x38,0x20,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFECC, {0x00,0x00,0x00,0x00,0x38,0x28,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* غ */
    {0xFECD, {0x18,0x00,0x3C,0x20,0x3E,0x60,0x60,0x3E,0x00,0x00,0x00,0x00}},
    {0xFECE, {0x18,0x00,0x3C,0x24,0x3E,0x60,0x7F,0x3E,0x00,0x00,0x00,0x00}},
    {0xFECF, {0x18,0x00,0x00,0x00,0x38,0x20,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFED0, {0x18,0x00,0x00,0x00,0x38,0x28,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ف */
    {0xFED1, {0x00,0x18,0x00,0x1C,0x24,0x42,0x7E,0x00,0x00,0x00,0x00,0x00}},
    {0xFED2, {0x00,0x18,0x00,0x1C,0x24,0x42,0x7F,0x00,0x00,0x00,0x00,0x00}},
    {0xFED3, {0x00,0x18,0x00,0x00,0x38,0x28,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFED4, {0x00,0x18,0x00,0x00,0x38,0x28,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ق */
    {0xFED5, {0x00,0x24,0x00,0x1C,0x24,0x42,0x42,0x3C,0x00,0x00,0x00,0x00}},
    {0xFED6, {0x00,0x24,0x00,0x1C,0x24,0x42,0x43,0x3C,0x00,0x00,0x00,0x00}},
    {0xFED7, {0x00,0x24,0x00,0x00,0x38,0x28,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFED8, {0x00,0x24,0x00,0x00,0x38,0x28,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ک */
    {0xFB8E, {0x00,0x06,0x0C,0x18,0x42,0x42,0x7E,0x00,0x00,0x00,0x00,0x00}},
    {0xFB8F, {0x00,0x06,0x0C,0x18,0x42,0x42,0x7F,0x00,0x00,0x00,0x00,0x00}},
    {0xFB90, {0x00,0x06,0x0C,0x18,0x08,0x08,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFB91, {0x00,0x06,0x0C,0x18,0x08,0x08,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* گ */
    {0xFB92, {0x0E,0x06,0x0C,0x18,0x42,0x42,0x7E,0x00,0x00,0x00,0x00,0x00}},
    {0xFB93, {0x0E,0x06,0x0C,0x18,0x42,0x42,0x7F,0x00,0x00,0x00,0x00,0x00}},
    {0xFB94, {0x0E,0x06,0x0C,0x18,0x08,0x08,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFB95, {0x0E,0x06,0x0C,0x18,0x08,0x08,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ل */
    {0xFEDD, {0x00,0x0C,0x0C,0x0C,0x4C,0x4C,0x38,0x00,0x00,0x00,0x00,0x00}},
    {0xFEDE, {0x00,0x0C,0x0C,0x0C,0x4C,0x4C,0x3F,0x00,0x00,0x00,0x00,0x00}},
    {0xFEDF, {0x00,0x0C,0x0C,0x0C,0x0C,0x0C,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEE0, {0x00,0x0C,0x0C,0x0C,0x0C,0x0C,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* لا */
    {0xFEFB, {0x00,0x44,0x64,0x34,0x1C,0x3C,0x6E,0x00,0x00,0x00,0x00,0x00}},
    {0xFEFC, {0x00,0x44,0x64,0x34,0x1C,0x3C,0x6F,0x00,0x00,0x00,0x00,0x00}},
    /* م */
    {0xFEE1, {0x00,0x00,0x00,0x00,0x38,0x48,0x7E,0x40,0x40,0x00,0x00,0x00}},
    {0xFEE2, {0x00,0x00,0x00,0x00,0x38,0x48,0x7F,0x40,0x40,0x00,0x00,0x00}},
    {0xFEE3, {0x00,0x00,0x00,0x00,0x38,0x28,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEE4, {0x00,0x00,0x00,0x00,0x38,0x28,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* ن */
    {0xFEE5, {0x00,0x00,0x18,0x00,0x42,0x42,0x3C,0x00,0x00,0x00,0x00,0x00}},
    {0xFEE6, {0x00,0x00,0x18,0x00,0x42,0x42,0x3F,0x00,0x00,0x00,0x00,0x00}},
    {0xFEE7, {0x00,0x00,0x18,0x00,0x00,0x0C,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEE8, {0x00,0x00,0x18,0x00,0x00,0x18,0xFF,0x00,0x00,0x00,0x00,0x00}},
    /* و */
    {0xFEED, {0x00,0x00,0x00,0x1C,0x24,0x1C,0x0C,0x38,0x00,0x00,0x00,0x00}},
    {0xFEEE, {0x00,0x00,0x00,0x1C,0x24,0x1C,0x0F,0x38,0x00,0x00,0x00,0x00}},
    /* ه */
    {0xFEE9, {0x00,0x00,0x00,0x18,0x24,0x24,0x18,0x00,0x00,0x00,0x00,0x00}},
    {0xFEEA, {0x00,0x00,0x00,0x18,0x28,0x38,0x0F,0x00,0x00,0x00,0x00,0x00}},
    {0xFEEB, {0x00,0x00,0x38,0x4C,0x34,0x04,0xFC,0x00,0x00,0x00,0x00,0x00}},
    {0xFEEC, {0x00,0x00,0x00,0x38,0x28,0x00,0xFF,0x28,0x38,0x00,0x00,0x00}},
    /* ی */
    {0xFBFC, {0x00,0x00,0x00,0x1C,0x20,0x1C,0x42,0x3C,0x00,0x00,0x00,0x00}},
    {0xFBFD, {0x00,0x00,0x00,0x1C,0x20,0x1C,0x43,0x3C,0x00,0x00,0x00,0x00}},
    {0xFBFE, {0x00,0x00,0x00,0x00,0x00,0x0C,0xFC,0x00,0x18,0x24,0x00,0x00}},
    {0xFBFF, {0x00,0x00,0x00,0x00,0x00,0x18,0xFF,0x00,0x18,0x24,0x00,0x00}}
};

static inline const uint8_t *shen_find_bitmap(uint32_t cp) {
  /* Fold Arabic yeh/kaf variants onto Farsi forms */
  if (cp == 0xFEF1) cp = 0xFBFC;
  else if (cp == 0xFEF2) cp = 0xFBFD;
  else if (cp == 0xFEF3) cp = 0xFBFE;
  else if (cp == 0xFEF4) cp = 0xFBFF;
  else if (cp == 0xFED9) cp = 0xFB8E;
  else if (cp == 0xFEDA) cp = 0xFB8F;
  else if (cp == 0xFEDB) cp = 0xFB90;
  else if (cp == 0xFEDC) cp = 0xFB91;
  else if (cp >= 'a' && cp <= 'z') cp = cp - 'a' + 'A';

  size_t count = sizeof(SHEN_BITMAP_GLYPHS) / sizeof(SHEN_BITMAP_GLYPHS[0]);
  for (size_t i = 0; i < count; i++) {
    if (SHEN_BITMAP_GLYPHS[i].cp == cp) {
      return SHEN_BITMAP_GLYPHS[i].rows;
    }
  }
  return NULL;
}

/* Render visual-order UTF-8 line into Unicode Braille (U+2800..U+28FF) dot-matrix rows.
 * Each 8x12 glyph maps to 4 Braille columns x 3 Braille rows (2x4 pixels per Braille cell).
 */
static inline void shen_render_braille_line(const char *visual_utf8, size_t len,
                                            FILE *out) {
  size_t cap = len + 1;
  uint32_t *cps = (uint32_t *)malloc(cap * sizeof(uint32_t));
  if (!cps) return;
  size_t n = shen_utf8_decode(visual_utf8, len, cps, cap);
  if (n == 0) {
    free(cps);
    fputc('\\n', out);
    return;
  }

  for (int brow = 0; brow < 3; brow++) {
    int y0 = brow * 4;
    for (size_t i = 0; i < n; i++) {
      const uint8_t *bmp = shen_find_bitmap(cps[i]);
      for (int bcol = 0; bcol < 4; bcol++) {
        int x0 = bcol * 2;
        uint32_t mask = 0;
        if (bmp) {
          static const int bit_map[4][2] = {
              {0x01, 0x08}, {0x02, 0x10}, {0x04, 0x20}, {0x40, 0x80}};
          for (int dy = 0; dy < 4; dy++) {
            uint8_t rowbits = bmp[y0 + dy];
            for (int dx = 0; dx < 2; dx++) {
              if (rowbits & (1u << (7 - (x0 + dx)))) {
                mask |= (uint32_t)bit_map[dy][dx];
              }
            }
          }
        }
        char buf[5];
        size_t blen = shen_utf8_encode_cp(0x2800 + mask, buf);
        fwrite(buf, 1, blen, out);
      }
    }
    fputc('\\n', out);
  }
  free(cps);
}

/* Render visual-order UTF-8 line into Half-Block (▀ ▄ █) pixel rows (1x2 pixels per cell). */
static inline void shen_render_halfblock_line(const char *visual_utf8, size_t len,
                                              FILE *out) {
  size_t cap = len + 1;
  uint32_t *cps = (uint32_t *)malloc(cap * sizeof(uint32_t));
  if (!cps) return;
  size_t n = shen_utf8_decode(visual_utf8, len, cps, cap);
  if (n == 0) {
    free(cps);
    fputc('\\n', out);
    return;
  }

  for (int y = 0; y < 12; y += 2) {
    for (size_t i = 0; i < n; i++) {
      const uint8_t *bmp = shen_find_bitmap(cps[i]);
      for (int x = 0; x < 8; x++) {
        int top = bmp ? ((bmp[y] >> (7 - x)) & 1) : 0;
        int bot = bmp ? ((bmp[y + 1] >> (7 - x)) & 1) : 0;
        uint32_t block = ' ';
        if (top && bot) block = 0x2588;      /* █ */
        else if (top) block = 0x2580;        /* ▀ */
        else if (bot) block = 0x2584;        /* ▄ */
        char buf[5];
        size_t blen = shen_utf8_encode_cp(block, buf);
        fwrite(buf, 1, blen, out);
      }
    }
    fputc('\\n', out);
  }
  free(cps);
}

#endif
`,se=[{base:1569,name:`Hamza (ء)`,iso:65152,fin:65152,ini:65152,med:65152,joinsRight:!1,joinsLeft:!1},{base:1570,name:`Alef Madda (آ)`,iso:65153,fin:65154,ini:65153,med:65154,joinsRight:!0,joinsLeft:!1},{base:1571,name:`Alef Hamza Above (أ)`,iso:65155,fin:65156,ini:65155,med:65156,joinsRight:!0,joinsLeft:!1},{base:1572,name:`Waw Hamza (ؤ)`,iso:65157,fin:65158,ini:65157,med:65158,joinsRight:!0,joinsLeft:!1},{base:1573,name:`Alef Hamza Below (إ)`,iso:65159,fin:65160,ini:65159,med:65160,joinsRight:!0,joinsLeft:!1},{base:1574,name:`Yeh Hamza (ئ)`,iso:65161,fin:65162,ini:65163,med:65164,joinsRight:!0,joinsLeft:!0},{base:1575,name:`Alef (ا)`,iso:65165,fin:65166,ini:65165,med:65166,joinsRight:!0,joinsLeft:!1},{base:1576,name:`Beh (ب)`,iso:65167,fin:65168,ini:65169,med:65170,joinsRight:!0,joinsLeft:!0},{base:1662,name:`Peh (پ)`,iso:64342,fin:64343,ini:64344,med:64345,joinsRight:!0,joinsLeft:!0},{base:1578,name:`Teh (ت)`,iso:65173,fin:65174,ini:65175,med:65176,joinsRight:!0,joinsLeft:!0},{base:1579,name:`Theh (ث)`,iso:65177,fin:65178,ini:65179,med:65180,joinsRight:!0,joinsLeft:!0},{base:1580,name:`Jeem (ج)`,iso:65181,fin:65182,ini:65183,med:65184,joinsRight:!0,joinsLeft:!0},{base:1670,name:`Tcheh (چ)`,iso:64378,fin:64379,ini:64380,med:64381,joinsRight:!0,joinsLeft:!0},{base:1581,name:`Hah (ح)`,iso:65185,fin:65186,ini:65187,med:65188,joinsRight:!0,joinsLeft:!0},{base:1582,name:`Khah (خ)`,iso:65189,fin:65190,ini:65191,med:65192,joinsRight:!0,joinsLeft:!0},{base:1583,name:`Dal (د)`,iso:65193,fin:65194,ini:65193,med:65194,joinsRight:!0,joinsLeft:!1},{base:1584,name:`Thal (ذ)`,iso:65195,fin:65196,ini:65195,med:65196,joinsRight:!0,joinsLeft:!1},{base:1585,name:`Reh (ر)`,iso:65197,fin:65198,ini:65197,med:65198,joinsRight:!0,joinsLeft:!1},{base:1586,name:`Zain (ز)`,iso:65199,fin:65200,ini:65199,med:65200,joinsRight:!0,joinsLeft:!1},{base:1688,name:`Jeh (ژ)`,iso:64394,fin:64395,ini:64394,med:64395,joinsRight:!0,joinsLeft:!1},{base:1587,name:`Seen (س)`,iso:65201,fin:65202,ini:65203,med:65204,joinsRight:!0,joinsLeft:!0},{base:1588,name:`Sheen (ش)`,iso:65205,fin:65206,ini:65207,med:65208,joinsRight:!0,joinsLeft:!0},{base:1589,name:`Sad (ص)`,iso:65209,fin:65210,ini:65211,med:65212,joinsRight:!0,joinsLeft:!0},{base:1590,name:`Dad (ض)`,iso:65213,fin:65214,ini:65215,med:65216,joinsRight:!0,joinsLeft:!0},{base:1591,name:`Tah (ط)`,iso:65217,fin:65218,ini:65219,med:65220,joinsRight:!0,joinsLeft:!0},{base:1592,name:`Zah (ظ)`,iso:65221,fin:65222,ini:65223,med:65224,joinsRight:!0,joinsLeft:!0},{base:1593,name:`Ain (ع)`,iso:65225,fin:65226,ini:65227,med:65228,joinsRight:!0,joinsLeft:!0},{base:1594,name:`Ghain (غ)`,iso:65229,fin:65230,ini:65231,med:65232,joinsRight:!0,joinsLeft:!0},{base:1601,name:`Feh (ف)`,iso:65233,fin:65234,ini:65235,med:65236,joinsRight:!0,joinsLeft:!0},{base:1602,name:`Qaf (ق)`,iso:65237,fin:65238,ini:65239,med:65240,joinsRight:!0,joinsLeft:!0},{base:1705,name:`Keheh (ک)`,iso:64398,fin:64399,ini:64400,med:64401,joinsRight:!0,joinsLeft:!0},{base:1603,name:`Arabic Kaf (ك)`,iso:65241,fin:65242,ini:65243,med:65244,joinsRight:!0,joinsLeft:!0},{base:1711,name:`Gaf (گ)`,iso:64402,fin:64403,ini:64404,med:64405,joinsRight:!0,joinsLeft:!0},{base:1604,name:`Lam (ل)`,iso:65245,fin:65246,ini:65247,med:65248,joinsRight:!0,joinsLeft:!0},{base:1605,name:`Meem (م)`,iso:65249,fin:65250,ini:65251,med:65252,joinsRight:!0,joinsLeft:!0},{base:1606,name:`Noon (ن)`,iso:65253,fin:65254,ini:65255,med:65256,joinsRight:!0,joinsLeft:!0},{base:1608,name:`Waw (و)`,iso:65261,fin:65262,ini:65261,med:65262,joinsRight:!0,joinsLeft:!1},{base:1607,name:`Heh (ه)`,iso:65257,fin:65258,ini:65259,med:65260,joinsRight:!0,joinsLeft:!0},{base:1740,name:`Farsi Yeh (ی)`,iso:64508,fin:64509,ini:64510,med:64511,joinsRight:!0,joinsLeft:!0},{base:1610,name:`Arabic Yeh (ي)`,iso:65265,fin:65266,ini:65267,med:65268,joinsRight:!0,joinsLeft:!0},{base:1609,name:`Alef Maksura (ى)`,iso:65263,fin:65264,ini:65263,med:65264,joinsRight:!0,joinsLeft:!1},{base:1577,name:`Teh Marbuta (ة)`,iso:65171,fin:65172,ini:65171,med:65172,joinsRight:!0,joinsLeft:!1},{base:1600,name:`Tatweel (ـ)`,iso:1600,fin:1600,ini:1600,med:1600,joinsRight:!0,joinsLeft:!0}],ce=new Map(se.map(e=>[e.base,e]));function le(e){let t=new Map,n=/\{\s*(0x[0-9A-Fa-f]+|'[^']')\s*,\s*\{([^}]+)\}\s*\}/g,r;for(;(r=n.exec(e))!==null;){let e=r[1],n=e.startsWith(`'`)?e.charCodeAt(1):parseInt(e,16),i=r[2].split(`,`).map(e=>parseInt(e.trim(),16));t.set(n,i)}return t}var ue=le(oe);function de(e){let t=e;return t===65265?t=64508:t===65266?t=64509:t===65267?t=64510:t===65268?t=64511:t===65241?t=64398:t===65242?t=64399:t===65243?t=64400:t===65244?t=64401:t>=97&&t<=122&&(t-=32),ue.get(t)}function fe(e){return e>=1536&&e<=1791||e>=1872&&e<=1919||e>=2208&&e<=2303||e>=64336&&e<=65023||e>=65136&&e<=65279?!(e>=1632&&e<=1641||e>=1776&&e<=1785):!1}function pe(e){return e>=1611&&e<=1631||e===1648}function me(e){return e===32||e===9||e===44||e===46||e===33||e===63||e===58||e===59||e===45||e===40||e===41||e===91||e===93||e===123||e===125||e===1548||e===1563||e===1567||e===171||e===187}function he(e){switch(e){case 40:return 41;case 41:return 40;case 91:return 93;case 93:return 91;case 123:return 125;case 125:return 123;case 60:return 62;case 62:return 60;default:return e}}function ge(e){if(e>=65269&&e<=65276)return`Ligature`;for(let t of se){if(t.med===e&&t.med!==t.iso)return`Medial`;if(t.ini===e&&t.ini!==t.iso)return`Initial`;if(t.fin===e&&t.fin!==t.iso)return`Final`;if(t.iso===e)return`Isolated`}return`LTR`}function _e(e){let t=e.replace(/ /g,`‌`),n=Array.from(t).map(e=>e.codePointAt(0)??32),r=Array.from(e),i=[];for(let e=0;e<n.length;e++){let t=n[e];if(t===8204||t===8205||pe(t))continue;let r=ce.get(t);if(!r){i.push(t);continue}let a=!1;for(let t=e;t>0;t--){let e=n[t-1];if(!pe(e)){if(e===8204){a=!1;break}if(e===8205){a=!0;break}a=!!ce.get(e)?.joinsLeft;break}}if(t===1604&&e+1<n.length){let t=e+1;for(;t<n.length&&pe(n[t]);)t++;if(t<n.length){let o=n[t],s=0,c=0;if(o===1570?(s=65269,c=65270):o===1571?(s=65271,c=65272):o===1573?(s=65273,c=65274):o===1575&&(s=65275,c=65276),s!==0){i.push(a&&r.joinsRight?c:s),e=t;continue}}}let o=!1;for(let t=e+1;t<n.length;t++){let e=n[t];if(!pe(e)){if(e===8204){o=!1;break}if(e===8205){o=!0;break}o=!!ce.get(e)?.joinsRight;break}}let s=a&&r.joinsRight,c=o&&r.joinsLeft;s&&c?i.push(r.med):s?i.push(r.fin):c?i.push(r.ini):i.push(r.iso)}let a=i.some(fe),o;if(!a)o=i;else{o=[...i].reverse().map(he);let e=0;for(;e<o.length;){let t=o[e];if(!(!fe(t)&&!me(t)||t>=48&&t<=57||t>=1776&&t<=1785||t>=1632&&t<=1641)){e++;continue}let n=e,r=e+1;for(;r<o.length;){let e=o[r];if(fe(e))break;if(me(e)){let e=r+1;for(;e<o.length&&me(o[e]);)e++;if(e>=o.length||fe(o[e]))break}r++}for(let e=n,t=r-1;e<t;e++,t--){let n=o[e];o[e]=he(o[t]),o[t]=he(n)}n===r-1&&(o[n]=he(o[n])),e=r}}let s=o.map(e=>({codePoint:e,char:String.fromCodePoint(e),hex:`U+${e.toString(16).toUpperCase().padStart(4,`0`)}`,formKind:ge(e)})),c=s.map(e=>e.char).join(``),l=[[1,8],[2,16],[4,32],[64,128]],u=[];for(let e=0;e<3;e++){let t=e*4,n=``;for(let e of o){let r=de(e);for(let e=0;e<4;e++){let i=e*2,a=0;if(r)for(let e=0;e<4;e++){let n=r[t+e]??0;for(let t=0;t<2;t++)n&1<<7-(i+t)&&(a|=l[e][t])}n+=String.fromCodePoint(10240+a)}}u.push(n)}let d=[];for(let e=0;e<12;e+=2){let t=``;for(let n of o){let r=de(n);for(let n=0;n<8;n++){let i=r?(r[e]??0)>>7-n&1:0,a=r?(r[e+1]??0)>>7-n&1:0;t+=i&&a?`█`:i?`▀`:a?`▄`:` `}}d.push(t)}return{visualString:c,cells:s,brailleLines:u,halfBlockLines:d,brokenTermuxCells:r}}var ve=`MIT License

Copyright (c) 2026 SHΞN™

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,ye=`CC ?= cc
CFLAGS ?= -O2 -Wall -Wextra -std=c99 -D_POSIX_C_SOURCE=200809L
LDFLAGS ?=
PREFIX ?= /data/data/com.termux/files/usr

UNAME_S := $(shell uname -s)
ifeq ($(UNAME_S),Linux)
	LDFLAGS += -lutil
endif

TARGET := build/shen-tty
FONT := assets/SHEN-Persian-Blocks.ttf

.PHONY: all font fonts install uninstall deb test verify-fonts clean

all: $(TARGET) font

$(TARGET): src/shen_tty.c src/persian_shaper.h src/bitmap_font_8x16.h
	@mkdir -p build
	$(CC) $(CFLAGS) src/shen_tty.c -o $(TARGET) $(LDFLAGS)

font: $(FONT)

fonts:
	python3 scripts/generate_font.py $(FONT)

$(FONT): scripts/generate_font.py
	@mkdir -p assets
	python3 scripts/generate_font.py $(FONT)

install: all
	install -d $(DESTDIR)$(PREFIX)/bin $(DESTDIR)$(PREFIX)/share/shen-persian
	install -m 755 $(TARGET) $(DESTDIR)$(PREFIX)/bin/shen-tty
	install -m 755 termux-pkg/shen-font $(DESTDIR)$(PREFIX)/bin/shen-font
	install -m 644 assets/SHEN-Persian-Blocks.ttf $(DESTDIR)$(PREFIX)/share/shen-persian/
	install -m 644 assets/SHEN-Persian-Mono.ttf $(DESTDIR)$(PREFIX)/share/shen-persian/
	@if [ -d "$$HOME/.termux" ] || [ -n "$$TERMUX_VERSION" ]; then \\
		mkdir -p "$$HOME/.termux"; \\
		[ -f "$$HOME/.termux/font.ttf" ] && cp "$$HOME/.termux/font.ttf" "$$HOME/.termux/font.ttf.bak" || true; \\
		cp $(FONT) "$$HOME/.termux/font.ttf"; \\
		command -v termux-reload-settings >/dev/null 2>&1 && termux-reload-settings || true; \\
	fi

uninstall:
	rm -f $(DESTDIR)$(PREFIX)/bin/shen-tty $(DESTDIR)$(PREFIX)/bin/shen-font

deb: all
	bash termux-pkg/build-deb.sh

test: $(TARGET)
	bash tests/test_shaper.sh
	python3 tests/test_font_coverage.py
	$(MAKE) --no-print-directory verify-fonts

verify-fonts:
	@mkdir -p build/font-check
	@python3 scripts/generate_font.py build/font-check/SHEN-Persian-Blocks.ttf >/dev/null
	@python3 -c "import sys; \\
pairs=[('build/font-check/SHEN-Persian-Blocks.ttf','assets/SHEN-Persian-Blocks.ttf'), \\
       ('build/font-check/SHEN-Persian-Mono.ttf','assets/SHEN-Persian-Mono.ttf')]; \\
stale=[b for a,b in pairs if open(a,'rb').read()!=open(b,'rb').read()]; \\
print('Font assets are stale: run make fonts -> '+', '.join(stale)) if stale else print('Font assets match generate_font.py'); \\
sys.exit(1 if stale else 0)"

clean:
	rm -rf build
`,be='# SHΞN™ Termux Persian Font Injector\n\n> حل همیشگی مشکل نمایش و تایپ فارسی در ترمینال Termux (اندروید) و ترمینال‌های لینوکسی — ترکیبی از **فونت کاشی مربعی (`Block Tiles`)**، **فونت مونو بدون شکاف (`Clean Mono`)**، **موتور PTY BiDi/Shaping** و **حالت بلوک تک‌خطی ANSI (`--ansi-block`)**.\n\n---\n\n## Why Font Alone Isn\'t Enough / چرا فونت به‌تنهایی کافی نیست؟\n\nStandard terminal emulators (including stock Termux) render characters cell-by-cell from left to right on a strict monospace grid without running Unicode Bidirectional (BiDi) reordering or Arabic/Persian contextual shaping (`Initial / Medial / Final / Isolated`). As a result, `"سلام"` prints reversed and disconnected (`م ا ل س`).\n\n**SHΞN™ Termux Persian Font Injector** solves all three layers in one installable package:\n\n1. **Negative-Squared Block-Tile Font (`SHEN-Persian-Blocks.ttf`)**: Inspired by `🅷🅴🅻🅻🅾 🆆🅾🆁🅻🅳`, every Persian letter form (`U+FB50–U+FDFF`, `U+FE70–U+FEFF`) is carved inside a 1-cell chamfered square keycap tile in **one single terminal row**.\n2. **Zero-Gap Clean Mono Font (`SHEN-Persian-Mono.ttf`)**: `1024 UPEM` edge-to-edge (`pad_x = 0, pixel_w = 64`) positive-stroke monospace font so connected Initial/Medial/Final strokes weld seamlessly across adjacent cells.\n3. **Real-Time PTY Wrapper (`shen-tty`) + Stock Fallbacks**: Preserves ANSI escape codes and alternate buffers (`vim`, `htop`, `nano`), handles Lam-Alef ligatures and BiDi reordering, and includes `--tile-white` (white keycap / black letter), `--tile-green` (black tile / green letter), `--tile-lime` (green tile / black letter), `--tile-cyan` (cyan tile), `--stroke-green`/`--text-color` (green strokes only, no tile/background — use with `shen-font mono`), `--logical` (keep typed order with mirrored initial/final forms), `--ansi-block`, `--braille`, and `--halfblock` modes.\n\n---\n\n## Quick Install in Termux / نصب سریع در ترموکس\n\n```bash\ncurl -fsSL https://raw.githubusercontent.com/aishervin/Termux-Persian-Font-Injector/main/install.sh | bash\n```\n\nOr build a `.deb` package:\n\n```bash\nmake deb\npkg install ./build/shen-persian-injector_*.deb\n```\n\n---\n\n## Usage / نحوه استفاده\n\n```bash\n# Start interactive shell with live Persian RTL\nshen-tty\n\n# Switch Termux font between Block Tiles and Zero-Gap Clean Mono\nshen-font blocks\nshen-font mono\nshen-font restore\n\n# Filter any command output\necho "سلام دنیا! Test 123" | shen-tty --filter\n\n# Single-line inverted block tiles on stock terminal fonts\necho "سلام ترموکس" | shen-tty --ansi-block\n\n# Two keycap presets for SHEN-Persian-Blocks.ttf\necho "سلام ترموکس" | shen-tty --tile-white   # white tile, black letter\necho "سلام ترموکس" | shen-tty --tile-green   # black tile, neon-green letter\necho "سلام ترموکس" | shen-tty --logical --tile-white  # keep typed order\necho "سلام ترموکس" | shen-tty --tile-lime    # green tile, black letter\necho "سلام ترموکس" | shen-tty --tile-cyan    # cyan tile\necho "سلام ترموکس" | shen-tty --stroke-green  # green strokes only (needs shen-font mono)\n```\n\n---\n\n## Live Workbench\n\n[https://aishervin.github.io/Termux-Persian-Font-Injector/](https://aishervin.github.io/Termux-Persian-Font-Injector/)\n\n## License\n\nMIT License — SHΞN™\n',xe=`#!/bin/sh
# Re-exec under bash: /usr/bin/env does not exist on Termux/Android.
if [ -z "\${BASH_VERSION:-}" ]; then exec bash "$0" "$@"; fi
set -euo pipefail

REPO_DIR="$(cd "$(dirname "\${BASH_SOURCE[0]}")" && pwd)"
PREFIX_DIR="\${PREFIX:-/usr/local}"
IS_TERMUX=0
FONT_MODE="blocks"

for arg in "$@"; do
  case "$arg" in
    --mono) FONT_MODE="mono" ;;
    --blocks) FONT_MODE="blocks" ;;
  esac
done

if [ -n "\${TERMUX_VERSION:-}" ] || [ -d "/data/data/com.termux/files/usr" ]; then
  IS_TERMUX=1
  PREFIX_DIR="\${PREFIX:-/data/data/com.termux/files/usr}"
fi

echo "==> SHΞN™ Termux Persian Font Injector — Installer"
echo "    Target prefix: $PREFIX_DIR"
echo "    Active font profile: $FONT_MODE"

if [ "$IS_TERMUX" -eq 1 ]; then
  if ! command -v clang >/dev/null 2>&1 && ! command -v cc >/dev/null 2>&1; then
    echo "==> Installing clang, make, and python via pkg..."
    pkg update -y && pkg install -y clang make python
  fi
fi

CC_BIN="\${CC:-}"
if [ -z "$CC_BIN" ]; then
  if command -v clang >/dev/null 2>&1; then
    CC_BIN="clang"
  elif command -v gcc >/dev/null 2>&1; then
    CC_BIN="gcc"
  else
    echo "Error: No C compiler (clang/gcc) found." >&2
    exit 1
  fi
fi

echo "==> Compiling shen-tty with $CC_BIN..."
mkdir -p "$REPO_DIR/build"
"$CC_BIN" -O2 -Wall -Wextra -std=c99 -D_POSIX_C_SOURCE=200809L \\
  "$REPO_DIR/src/shen_tty.c" -o "$REPO_DIR/build/shen-tty" -lutil

echo "==> Installing binary to $PREFIX_DIR/bin/shen-tty..."
mkdir -p "$PREFIX_DIR/bin" "$PREFIX_DIR/share/shen-persian"
install -m 755 "$REPO_DIR/build/shen-tty" "$PREFIX_DIR/bin/shen-tty"

if { [ ! -f "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf" ] || [ ! -f "$REPO_DIR/assets/SHEN-Persian-Mono.ttf" ]; } && command -v python3 >/dev/null 2>&1; then
  echo "==> Generating TrueType fonts..."
  mkdir -p "$REPO_DIR/assets"
  python3 "$REPO_DIR/scripts/generate_font.py" "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf"
fi

[ -f "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf" ] && install -m 644 "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf" "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Blocks.ttf"
[ -f "$REPO_DIR/assets/SHEN-Persian-Mono.ttf" ] && install -m 644 "$REPO_DIR/assets/SHEN-Persian-Mono.ttf" "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Mono.ttf"

install -m 755 "$REPO_DIR/termux-pkg/shen-font" "$PREFIX_DIR/bin/shen-font"
chmod 644 "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Blocks.ttf" 2>/dev/null || true
chmod 644 "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Mono.ttf" 2>/dev/null || true

if [ "$IS_TERMUX" -eq 1 ]; then
  mkdir -p "$HOME/.termux"
  if [ -f "$HOME/.termux/font.ttf" ] && [ ! -f "$HOME/.termux/font.ttf.shen-backup" ]; then
    cp "$HOME/.termux/font.ttf" "$HOME/.termux/font.ttf.shen-backup"
    echo "==> Backed up previous font to ~/.termux/font.ttf.shen-backup"
  fi
  if [ "$FONT_MODE" = "mono" ] && [ -f "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Mono.ttf" ]; then
    cp "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Mono.ttf" "$HOME/.termux/font.ttf"
    echo "==> Injected SHEN-Persian-Mono.ttf (zero-gap monospace) into ~/.termux/font.ttf"
  elif [ -f "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Blocks.ttf" ]; then
    cp "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Blocks.ttf" "$HOME/.termux/font.ttf"
    echo "==> Injected SHEN-Persian-Blocks.ttf (negative squared Persian tiles) into ~/.termux/font.ttf"
  fi
  if command -v termux-reload-settings >/dev/null 2>&1; then
    termux-reload-settings || true
  fi
fi

append_rc_helpers() {
  local rc_file="$1"
  [ -f "$rc_file" ] || touch "$rc_file"
  if ! grep -q "# >>> SHEN Persian Font Injector >>>" "$rc_file"; then
    cat >> "$rc_file" <<'EOF'

# >>> SHEN Persian Font Injector >>>
alias shen-on='exec shen-tty'
alias pecho='shen-tty --filter <<<'
alias pansi='shen-tty --ansi-block <<<'
alias pblock='shen-tty --braille <<<'
pcat() { shen-tty --filter < "$1"; }
# <<< SHEN Persian Font Injector <<<
EOF
    echo "==> Added shell helpers (shen-on, pecho, pansi, pblock, pcat) to $rc_file"
  fi
}

if [ -f "$HOME/.zshrc" ]; then
  append_rc_helpers "$HOME/.zshrc"
else
  append_rc_helpers "$HOME/.bashrc"
fi

echo ""
echo "Installation complete!"
echo "  shen-tty              -> Launch interactive RTL Persian shell"
echo "  shen-font mono        -> Switch Termux font to Zero-Gap Clean Mono"
echo "  shen-font blocks      -> Switch Termux font to Negative Block Tiles"
echo "  pecho \\"سلام دنیا\\"     -> Print shaped Persian line"
echo "  pansi \\"سلام دنیا\\"     -> Print single-line ANSI inverted tiles"
`,Se=`+\r
\0\0\0\0G�k��\0\0�\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�
	\0\0�\0R\0t\0^\0RIt^\0RIt^\0RItRtRt^t^8t\x07^8t\b^@t	Rt
R�t\v/\0^ R.^,\0\0\0\0\0\0\0\0\0\0bR.\0R�ObR\b.\0R�ObR	.\0R�ObR
.\0R�ObR\v.\0R�ObR\r.\0R�ObR.\0R�ObR.\0R�ObR.\0R�ObR.\0R�ObR.\0R�ObR.\0R�ObR.\0R�ObR.\0R�ObR.\0R�ObR.\0R�Ob/\0R\x1B.\0R�ObR.\0R�ObR.\0R�ObR.\0R�ObR.\0R�ObR .\0R�ObR!.\0R�ObR".\0R�ObR#.\0R�ObR$.\0R�ObR%.\0R�ObR&.\0R�ObR'.\0R�ObR(.\0R�ObR)RRRR\x07RR\fRR*RR+R,P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0RR-RRR.bR..\0R�ObR/.\0R�ObCR0.\0R�O/Ct\rR�R1\0ltR�R2\0ltR�R3\0ltR�R4\0ltR�R5\0ltR�R6\0ltR�R7\0ltR�R8\0ltR�R9\0ltR�R:\0ltR�R;\0ltR�R<\0ltR�R=\0ltR�R>\0lt\x1BR�R?\0ltR�R@\0ltR�RA\0ltRB\0t/\0RC.\0R�ObRD.\0R�ObRE.\0R�ObRF.\0R�ObRG.\0R�ObRH.\0R�ObRI.\0R�ObRJ.\0R�ObRK.\0R�ObRL.\0R�ObRM.\0R�ObRN.\0R�ObRO.\0R�ObRP.\0R�ObRQ.\0R�ObRR.\0R�ObRS.\0R�Ob/\0RT.\0R�ObRU.\0R�ObRV.\0R�ObRW.\0R�ObRX.\0R�ObRY.\0R�ObRZ.\0R�ObR[.\0R�ObR\\.\0R�ObR].\0R�ObR^.\0R�ObR_.\0R�ObR\`.\0R�ObRa.\0R�ObRb.\0R�ObRc.\0R�ObRd.\0R�ObC/\0Re.\0R�ObRf.\0R�ObRg.\0R�ObRh.\0R�ObRi.\0R�ObRj.\0R�ObRk.\0R�ObRl.\0R�ObRm.\0R�ObRn.\0R�ObRo.\0R�ObRp.\0R�ObRq.\0R�ObRr.\0R�ObRs.\0R�ObRt.\0R�ObRu.\0R�ObC/\0Rv.\0R�ObRw.\0R�ObRx.\0R�ObRy.\0R�ObRz.\0R�ObR{.\0R�ObR|.\0R�ObR}.\0R�ObR~.\0R�ObR.\0ER\0ObR�.\0ERObR�.\0ERObR�.\0ERObR�.\0ERObR�.\0ERObR�.\0ERObR�.\0ER\x07ObCt ER\bt!ER	t"R�\0t#R�\0t$R�\0t%ER
R�\0lt&R�\0t'R�\0t(R�\0t)R�\0t*]	]\x07]\b3R�\0lt+R�\0t,R�\0t-R�\0t.]	]\x07R3R�\0lt/R�\0t0]1R�8X\0\0Ed�\0\0\0]!\x004\0\0\0\0\0\0\0\0] Pe\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0\0FG\0\0w\0\0t3t4])!\0]44\0\0\0\0\0\0t5]5]\r]6!\0]34\0\0\0\0\0\0&\0\0\0RM]3u;8:\0\0d
\0\0\0Rf8:\0\0g\0\0\0K*\0\0M\0K.\0\0]5]\r]6!\0]3Po\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0&\0\0\0KI\0\0	\0\0](!\x004\0\0\0\0\0\0\0t8]\rPs\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0]84\0\0\0\0\0\0\0]:!\0]84\0\0\0\0\0\0t;/\0t<]\rPe\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0\0F&\0\0w\0\0t=t5]0!\0]=4\0\0\0\0\0\0'\0\0\0\0\0\0\0d\0\0\0]*!\0]54\0\0\0\0\0\0]<]=&\0\0\0K!\0\0]5]<]=&\0\0\0K(\0\0	\0\0]P|\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0]P|\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0P�\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0]A4\0\0\0\0\0\x004\0\0\0\0\0\0tB]C!\0]P�\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0^8�\0\0d\0\0\0]P�\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0^,\0\0\0\0\0\0\0\0\0\0M]P|\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0P�\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0]BR�R�R�4\0\0\0\0\0\0tF]P|\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0P�\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0]P|\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0]F4\0\0\0\0\0\0R�4\0\0\0\0\0\0tG]/!\0]<]FR�^ ^<];R�7\0\0\0\0\0\0\0]/!\0]\r]GR�^\0^@];R�7\0\0\0\0\0\0\0R#\0R#\0(\v\0\0us\0\0
SHEN Termux Persian Font Injector — TrueType (.ttf) Block-Tile & Mono Builder
Generates:
  1. SHEN-Persian-Blocks.ttf : Negative-squared enclosed tiles (style of 🅷🅴🅻🅻🅾)
     for every Persian Presentation Form (U+FB50..FDFF, U+FE70..FEFF) + ASCII.
  2. SHEN-Persian-Mono.ttf   : Clean positive monospace variant.
Zero third-party dependencies required.
Ni\0\0\0i\\\0\0�................��\0\0�.......##.......�.....######.....i�\0\0i�\0\0i�\0\0i�\0\0�.........##.....i�\0\0�....##....##....i�\0\0�....##..........�........##......i�\0\0i�\0\0��\0\0��\0\0��\0\0��\0\0��\0\0��\0\0��\0\0��\0\0��\0\0�V�\0\0�W�\0\0�X�\0\0�Y�\0\0��\0\0��\0\0��\0\0��\0\0��\0\0��\0\0��\0\0��\0\0��\0\0�......##........z...##........... �...##...........�.....########...��\0\0��\0\0��\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�R\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppV'\0\0\0\0\0\0\0dd\0\0\0V'\0\0\0\0\0\0\0d\\\0\0\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0F\x1B\0\0p\x07RV^	,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0K\0\0	\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0M�V'\0\0\0\0\0\0\0d\\\0\0\0\\\0\0\0\0\0\0\0\0^\f4\0\0\0\0\0\0\0F\x1B\0\0p\x07RV^	,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0K\0\0	\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0M�\\\0\0\0\0\0\0\0\0^^\r4\0\0\0\0\0\0\0F\x1B\0\0p\x07RV^	,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0K\0\0	\0\0R\0F/\0\0p\bR;Wh,\0\0\0\0\0\0\0\0\0\0^&\0\0\0Wh,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;Wh,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0Wh,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0K1\0\0	\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^\f^4\0\0\0\0\0\0\0F\x1B\0\0p\x07RV^	,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0K\0\0	\0\0V\0^8X\0\0dG\0\0\0VR8X\0\0d\0\0\0^\rM^p	R;Wi,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0Wi,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;Wi^,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0Wi^,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0M�V\0^8X\0\0d9\0\0\0VR8X\0\0d\0\0\0^\rM^p	R;Wi,\0\0\0\0\0\0\0\0\0\0^&\0\0\0Wi,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;Wi,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0Wi,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0MmV\0^8X\0\0dg\0\0\0VR8X\0\0d\0\0\0^\rM^p	R;Wi,\0\0\0\0\0\0\0\0\0\0^&\0\0\0Wi,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;Wi,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0Wi,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0VR8X\0\0d
\0\0\0V	^,\0\0\0\0\0\0\0\0\0\0\0M\bV	^,
\0\0\0\0\0\0\0\0\0\0p
R;Wj,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0Wj,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V\0U	u.\0uF\0\0p	RP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V	4\0\0\0\0\0\0NK\0\0	\0\0up	#\0u\0upi\0u\0up	i\0)�\0\0\0r\0\0\0�#�below�\0��\x07\0\0\0�\b\0\0\0��range�list�join)\v�dots�\x07dot_pos�	conn_left�
conn_right�
tall_tooth�_�grid�x�y�r�r2s\v\0\0\0&&&&&      �r/data/data/com.termux/files/home/shenzi-workspace/repos/Termux-Persian-Font-Injector/repo/scripts/generate_font.py�	make_bowlr>\0\0\0�\0\0s�\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\x07�Z��r��A��D��G�A�J��D��H�Q�K�\0\x1B�\0#&�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z�	��r��A��D��G�A�J��D��H�Q�K�\0\x1B�\0%(�\b'��Q�\x07��\v�d�1�g�b�k�$'�\b'��Q�\x07��\v�d�1�g�b�k��q�"��A��D��G�A�J��D��H�Q�K�\0�\0�A�&)�\f)�D�G�A�J�����(+�\f+�D�G�B�K�$�'�"�+�\0�\0\f��2�r�]�� ��Q�\x07��
�!��R�\b��\v�\0#�\0\b\f�q�y��W�$�B�!��"%�\b%��\x07��
�T�W�Q�Z�*-�\b-���U�\v�A���!�e�\x1B�Q��	\r����W�$�B�!��"%�\b%��\x07��
�T�W�Q�Z�#&�\b&��\x07��
�T�W�R�[�	\r����W�$�B�!��"%�\b%��\x07��
�T�W�Q�Z�#&�\b&��\x07��
�T�W�R�[���(�Q��U�a�!�e��$'�\b'��\b��\v�d�h�q�k� $�\v%��1�B�G�G�A�J��\v%�%��M\0\f9��L\0\f&s\v\0\0\0�J�J$c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�b\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppV'\0\0\0\0\0\0\0d�\0\0\0\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0;V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0^\0p\x07V'\0\0\0\0\0\0\0d\0\0\0^M^\fp\b\\\0\0\0\0\0\0\0\0Wx4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0EM�\\\0\0\0\0\0\0\0\0^^\v4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0;V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^	,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^	,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^
,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^
,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^\v,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\v,\0\0\0\0\0\0\0\0\0\0^&\0\0\0\\\0\0\0\0\0\0\0\0^^\f4\0\0\0\0\0\0\0F\0\0pRV^\f,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V'\0\0\0\0\0\0\0d�\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0;V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^\r&\0\0\0\\\0\0\0\0\0\0\0\0^\r^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0^8X\0\0dG\0\0\0VR8X\0\0d\0\0\0^\rM^p	R;WY,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0WY,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;WY^,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0WY^,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0MOV\0^8X\0\0dI\0\0\0R;V^\r,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\r,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^\r,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^\r,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V\0U	u.\0uF\0\0p	RP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V	4\0\0\0\0\0\0NK\0\0	\0\0up	#\0u\0upi\0u\0up	i\0)r'\0\0\0r\0\0\0r(\0\0\0r)\0\0\0r*\0\0\0r.\0\0\0)
r2\0\0\0r3\0\0\0r4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r9\0\0\0�\x07start_x�end_xr;\0\0\0s
\0\0\0&&&&      r=\0\0\0�make_hah_familyrB\0\0\0�\0\0s<\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\x07��q�"��A��D��G�A�J�\0�03�\b3��Q�\x07��
�\b3�T�!�W�Q�Z�$�q�'�"�+�#&�\b&��Q�\x07��
�T�!�W�R�[�"%�\b%��Q�\x07��
�T�!�W�Q�Z��\x07� ��b���w�&�A��D��G�A�J��D��H�Q�K�\0'�
\0�q�"��A��D��G�A�J�\0�14�\b4��Q�\x07��
�\b4�T�!�W�R�[�4��7�2�;�#&�\b&��Q�\x07��
�T�!�W�R�[�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z�$'�\b'��R�\b��\v�d�2�h�q�k�$'�\b'��R�\b��\v�d�2�h�q�k��q�"��A��D��H�Q�K�\0�\v�58�\f8�D��G�A�J�\f8��a���\x1B�t�A�w�r�{�(+�\f+�D��G�B�K�$�q�'�"�+�(+�\f+�D��G�B�K�$�q�'�"�+��2�r�]�� ��Q�\x07��
�!��R�\b��\v�\0#�\0\b\f�q�y��W�$�B�!��"%�\b%��\x07��
�T�W�Q�Z�*-�\b-���U�\v�A���!�e�\x1B�Q��	\r���$'�\b'��R�\b��\v�d�2�h�q�k�%(�\b(��R�\b��\v�d�2�h�r�l�$'�\b'��R�\b��\v�d�2�h�q�k� $�\v%��1�B�G�G�A�J��\v%�%��U\0\f9��T\0\f&s\v\0\0\0�L'�
L,c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppR;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0\\\0\0\0\0\0\0\0\0^^\v4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^	^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0^8X\0\0d1\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V\0Uu.\0uF\0\0pRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0NK\0\0	\0\0up#\0u\0upi\0u\0upi\0�r'\0\0\0r\0\0\0r(\0\0\0r*\0\0\0r.\0\0\0�r2\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r9\0\0\0r;\0\0\0s\0\0\0&&    r=\0\0\0�make_dal_familyrF\0\0\0�\0\0sR\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�+.�.�D��G�A�J�.��a����d�1�g�a�j�!�!�D��G�A�J��a����"�"�D��G�A�J��a���\x1B�"�"�D��G�A�J��a���\x1B�\r�1�b�\\����Q�\x07��
���R�\b��\v�\0�\0\b��q�"��A��D��G�A�J��D��H�Q�K�\0�\0\b\f�q�y�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z� $�\v%��1�B�G�G�A�J��\v%�%��\0\f9��\0\f&s\v\0\0\0�E�)E\vc\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppR;V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^	,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V^	,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0R;V^
,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^
,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;V^\v,\0\0\0\0\0\0\0\0\0\0^&\0\0\0;V^\v,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\v,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0R;V^\f,\0\0\0\0\0\0\0\0\0\0^&\0\0\0;V^\f,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\f,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^	^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0^8X\0\0d2\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0MOV\0^8X\0\0dI\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V\0Uu.\0uF\0\0pRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0NK\0\0	\0\0up#\0u\0upi\0u\0upi\0rD\0\0\0r.\0\0\0rE\0\0\0s\0\0\0&&    r=\0\0\0�make_reh_familyrH\0\0\0�\0\0s�\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�"�"�D��G�A�J��a���\x1B�"�"�D��G�A�J��a���\x1B�"�"�D��G�A�J��a���\x1B�!�!�D��G�A�J��a���� #�#�D��H�Q�K�$�r�(�1�+�.1�1�D��H�Q�K�1�$�r�(�1�+��R�\b��\v�.1�1�D��H�Q�K�1�$�r�(�1�+��R�\b��\v�\x07��q�"��A��D��G�A�J��D��H�Q�K�\0�\0\b\f�q�y�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z�	\r���"%�\b%��Q�\x07��
�T�!�W�Q�Z�#&�\b&��Q�\x07��
�T�!�W�R�[�"%�\b%��Q�\x07��
�T�!�W�Q�Z� $�\v%��1�B�G�G�A�J��\v%�%��'\0\f9��&\0\f&s\v\0\0\0�F?�"Gc\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppV'\0\0\0\0\0\0\0d[\0\0\0R\0F\x1B\0\0pRV^\x07,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^\b,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0^\0pV'\0\0\0\0\0\0\0d\0\0\0^M^\rp\x07\\\0\0\0\0\0\0\0\0Wg4\0\0\0\0\0\0\0F\x1B\0\0p\bRV^	,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0K\0\0	\0\0M�R\0F\x1B\0\0pRV^\x07,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^\b,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0\\\0\0\0\0\0\0\0\0^\x07^4\0\0\0\0\0\0\0F\0\0p\bRV^	,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0K\0\0	\0\0R\0F/\0\0p	R;WI,\0\0\0\0\0\0\0\0\0\0^&\0\0\0WI,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;WI,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0WI,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0K1\0\0	\0\0\\\0\0\0\0\0\0\0\0^^	4\0\0\0\0\0\0\0F\0\0p\bRV^\f,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0K\0\0	\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^\r^4\0\0\0\0\0\0\0F\x1B\0\0p\bRV^	,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0K\0\0	\0\0V\0^8X\0\0dI\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V\0U
u.\0uF\0\0p
RP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V
4\0\0\0\0\0\0NK\0\0	\0\0up
#\0u\0upi\0u\0up
i\0)\x07r'\0\0\0r\0\0\0r(\0\0\0r*\0\0\0)�\0\0\0�	\0\0\0�\f\0\0\0)r,\0\0\0�
\0\0\0�\r\0\0\0�rK\0\0\0rM\0\0\0�\v\0\0\0rL\0\0\0r.\0\0\0)\vr2\0\0\0r4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0�txr@\0\0\0rA\0\0\0r9\0\0\0r:\0\0\0r;\0\0\0s\v\0\0\0&&&        r=\0\0\0�make_seen_familyrR\0\0\0\0\0s�\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\x07��B��D��G�B�K��D��G�B�K�\0�\0�\x07� ��b���w�&�A��D��G�A�J��D��H�Q�K�\0'�\b\0�B��D��G�B�K��D��G�B�K�\0�\0�q�"��A��D��G�A�J�\0� �A�&)�\f)�D�G�A�J�����&)�\f)�D�G�A�J�����\0!�\0�q�!�\x1B�A��D��H�Q�K�\0�\v��2�r�]�� ��Q�\x07��
�!��R�\b��\v�\0#�\0\b\f�q�y�"%�\b%��Q�\x07��
�T�!�W�Q�Z�$'�\b'��Q�\x07��\v�d�1�g�b�k�"%�\b%��Q�\x07��
�T�!�W�Q�Z� $�\v%��1�B�G�G�A�J��\v%�%��=\0\f9��<\0\f&s\v\0\0\0�F=� Gc\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppV'\0\0\0\0\0\0\0d�\0\0\0\\\0\0\0\0\0\0\0\0^^\f4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0\\\0\0\0\0\0\0\0\0^\0V'\0\0\0\0\0\0\0d\0\0\0^M^\r4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0M�\\\0\0\0\0\0\0\0\0^\b^\r4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\r&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^\r&\0\0\0\\\0\0\0\0\0\0\0\0^\x07^4\0\0\0\0\0\0\0F\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R\0F/\0\0pR;WF,\0\0\0\0\0\0\0\0\0\0^&\0\0\0WF,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;WF,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0WF,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0K1\0\0	\0\0\\\0\0\0\0\0\0\0\0^^	4\0\0\0\0\0\0\0F\0\0pRV^\f,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^\r^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0^8X\0\0d1\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V\0U\x07u.\0uF\0\0p\x07RP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V\x074\0\0\0\0\0\0NK\0\0	\0\0up\x07#\0u\0upi\0u\0up\x07i\0)r'\0\0\0r\0\0\0r(\0\0\0r*\0\0\0rO\0\0\0r.\0\0\0)\br2\0\0\0r4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r9\0\0\0r:\0\0\0r;\0\0\0s\b\0\0\0&&&     r=\0\0\0�make_sad_familyrT\0\0\x001\0\0s�\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\x07��q�"��A��D��G�A�J�\0�#&�\b&��Q�\x07��
�T�!�W�R�[�#&�\b&��Q�\x07��
�T�!�W�R�[��q�
�"��3�A��D��G�A�J��D��H�Q�K�\04�\b\0�q�"��A��D��G�A�J�\0�#&�\b&��Q�\x07��
�T�!�W�R�[�#&�\b&��Q�\x07��
�T�!�W�R�[��q�"��A��D��G�A�J�\0� �A�&)�\f)�D�G�A�J�����&)�\f)�D�G�A�J�����\0!�\0�q�!�\x1B�A��D��H�Q�K�\0�\v��2�r�]�� ��Q�\x07��
�!��R�\b��\v�\0#�\0\b\f�q�y�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z� $�\v%��1�B�G�G�A�J��\v%�%��9\0\f9��8\0\f&s\v\0\0\0�G>�!Hc\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�P\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0pp\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\0\0pR;WE,\0\0\0\0\0\0\0\0\0\0^&\0\0\0WE,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0K\x1B\0\0	\0\0\\\0\0\0\0\0\0\0\0^\x07^\f4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0RV^\x07,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0RV^\b,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0V'\0\0\0\0\0\0\0d\0\0\0^\0M^p\x07V'\0\0\0\0\0\0\0d\0\0\0^M^\rp\b\\\0\0\0\0\0\0\0\0Wx4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0^8X\0\0d1\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0V\0U	u.\0uF\0\0p	RP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V	4\0\0\0\0\0\0NK\0\0	\0\0up	#\0u\0upi\0u\0up	i\0rD\0\0\0r.\0\0\0)
r2\0\0\0r4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r:\0\0\0r9\0\0\0�sx�exr;\0\0\0s
\0\0\0&&&       r=\0\0\0�make_tah_familyrX\0\0\0Q\0\0s\x1B\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\r�1�b�\\��"%�\b%��\x07��
�T�W�Q�Z�\0�\r�1�b�\\����Q�\x07��
�\0��D��G�B�K��D��G�B�K���Q�B���r�B�\r�2�]����Q�\x07��
���R�\b��\v�\0\x1B�\0\b\f�q�y�$'�\b'��Q�\x07��\v�d�1�g�b�k�$'�\b'��Q�\x07��\v�d�1�g�b�k� $�\v%��1�B�G�G�A�J��\v%�%��\0\f9��\0\f&s\v\0\0\0�D�D#c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppV'\0\0\0\0\0\0\0d�\0\0\0V'\0\0\0\0\0\0\0d|\0\0\0\\\0\0\0\0\0\0\0\0^^\v4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0EM�V'\0\0\0\0\0\0\0d�\0\0\0\\\0\0\0\0\0\0\0\0^\x07^\f4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0\\\0\0\0\0\0\0\0\0^\0^\f4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0EM1\\\0\0\0\0\0\0\0\0^^\v4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0;V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^	,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^	,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^
,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^
,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^\v,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\v,\0\0\0\0\0\0\0\0\0\0^&\0\0\0\\\0\0\0\0\0\0\0\0^^\v4\0\0\0\0\0\0\0F\0\0pRV^\f,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^\b^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0^8X\0\0d1\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V\0Uu.\0uF\0\0pRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0NK\0\0	\0\0up#\0u\0upi\0u\0upi\0rD\0\0\0r.\0\0\0)\x07r2\0\0\0r4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r9\0\0\0r;\0\0\0s\x07\0\0\0&&&    r=\0\0\0�make_ain_familyrZ\0\0\0d\0\0s�\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\x07�Z��q�"��A��D��G�A�J�\0�#&�\b&��Q�\x07��
�T�!�W�R�[�"%�\b%��Q�\x07��
�T�!�W�Q�Z��r��A��D��G�A�J��D��H�Q�K�\0\x1B�\0
��q�"��A��D��G�A�J�\0�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z��q�"��A��D��G�A�J��D��H�Q�K�\0�\b\0�q�"��A��D��G�A�J�\0�"%�\b%��Q�\x07��
�T�!�W�Q�Z�<?�\b?��Q�\x07��
�\b?�T�!�W�Q�Z�\b?�$�q�'�!�*�t�A�w�q�z�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z�$'�\b'��R�\b��\v�d�2�h�q�k�$'�\b'��R�\b��\v�d�2�h�q�k��q�"��A��D��H�Q�K�\0�\v��1�b�\\�� ��Q�\x07��
�!��R�\b��\v�\0"�\0\b\f�q�y�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z� $�\v%��1�B�G�G�A�J��\v%�%��K\0\f9��J\0\f&s\v\0\0\0�K�7Kc\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�@\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppV\0'\0\0\0\0\0\0\0d2\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0;V^,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0M0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V'\0\0\0\0\0\0\0d�\0\0\0\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0^\0pV'\0\0\0\0\0\0\0d\0\0\0^M^\vp\x07\\\0\0\0\0\0\0\0\0Wg4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0EM?\\\0\0\0\0\0\0\0\0^\b^\f4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0V\0'\0\0\0\0\0\0\0dV\0\0\0R\0F/\0\0p\bR;WH,\0\0\0\0\0\0\0\0\0\0^&\0\0\0WH,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;WH,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0WH,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0K1\0\0	\0\0\\\0\0\0\0\0\0\0\0^^\f4\0\0\0\0\0\0\0F\0\0pRV^\f,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0M\`R\0F/\0\0p\bR;WH,\0\0\0\0\0\0\0\0\0\0^&\0\0\0WH,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;WH,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0WH,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0K1\0\0	\0\0\\\0\0\0\0\0\0\0\0^^\r4\0\0\0\0\0\0\0F\x1B\0\0pRV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^\v,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^\f^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0U	u.\0uF\0\0p	RP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V	4\0\0\0\0\0\0NK\0\0	\0\0up	#\0u\0upi\0u\0up	i\0)r'\0\0\0r\0\0\0r(\0\0\0r*\0\0\0rO\0\0\0�rK\0\0\0rM\0\0\0r.\0\0\0)
�is_qafr4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r9\0\0\0rV\0\0\0rW\0\0\0r:\0\0\0r;\0\0\0s
\0\0\0&&&       r=\0\0\0�\fmake_feh_qafr^\0\0\0�\0\0s�\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\x07\r�=@�\b@��Q�\x07��
�\b@�T�!�W�Q�Z�\b@�$�q�'�!�*�t�A�w�r�{�"%�\b%��Q�\x07��
�T�!�W�Q�Z�"%�\b%��Q�\x07��
�T�!�W�Q�Z�\x07��q�"��A��D��G�A�J�\0�#&�\b&��Q�\x07��
�T�!�W�R�[�#&�\b&��Q�\x07��
�T�!�W�R�[�"%�\b%��Q�\x07��
�T�!�W�Q�Z�\r���R�2���r��A��D��G�A�J��D��H�Q�K�\0�\b\0�q�"��A��D��G�A�J�\0�#&�\b&��Q�\x07��
�T�!�W�R�[�#&�\b&��Q�\x07��
�T�!�W�R�[�\v�$��*-�-��\x07��
�T�W�Q�Z�,/�/��\x07��\v�d�g�b�k�\0%�\0\x1B�1�b�\\��!��R�\b��\v�\0"�\0��*-�-��\x07��
�T�W�Q�Z�,/�/��\x07��\v�d�g�b�k�\0�\0\x1B�1�b�\\��!��R�\b��\v�!��R�\b��\v�\0"�\0\f��2�r�]�� ��Q�\x07��
�!��R�\b��\v�\0#�\0!%�\v%��1�B�G�G�A�J��\v%�%��O\0\f9��N\0\f&s\v\0\0\0�J�9J\x1Bc\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0��\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0pp\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0F7\0\0pRV^V,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^\vV,
\0\0\0\0\0\0\0\0\0\0&\0\0\0RV^V,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^\fV,
\0\0\0\0\0\0\0\0\0\0&\0\0\0K9\0\0	\0\0V\0'\0\0\0\0\0\0\0dG\0\0\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0F7\0\0pRV^V,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^\vV,
\0\0\0\0\0\0\0\0\0\0&\0\0\0RV^V,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^\fV,
\0\0\0\0\0\0\0\0\0\0&\0\0\0K9\0\0	\0\0V'\0\0\0\0\0\0\0dR\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0^\0pV'\0\0\0\0\0\0\0d\0\0\0^M^\vp\x07\\\0\0\0\0\0\0\0\0Wg4\0\0\0\0\0\0\0F\x1B\0\0p\bRV^	,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0K\0\0	\0\0M�R;V^\b,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0R\0F/\0\0p	R;WI,\0\0\0\0\0\0\0\0\0\0^&\0\0\0WI,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;WI,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0WI,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0K1\0\0	\0\0\\\0\0\0\0\0\0\0\0^^\r4\0\0\0\0\0\0\0F\x1B\0\0p\bRV^	,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0K\0\0	\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^\f^4\0\0\0\0\0\0\0F\x1B\0\0p\bRV^	,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\b&\0\0\0K\0\0	\0\0V\0U
u.\0uF\0\0p
RP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V
4\0\0\0\0\0\0NK\0\0	\0\0up
#\0u\0upi\0u\0up
i\0)r'\0\0\0r\0\0\0r(\0\0\0r*\0\0\0r\\\0\0\0r.\0\0\0)\v�is_gafr4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0�krV\0\0\0rW\0\0\0r9\0\0\0r:\0\0\0r;\0\0\0s\v\0\0\0&&&        r=\0\0\0�\fmake_kaf_gafrb\0\0\0�\0\0s�\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\r�1�X��!��Q��U�\v�B��F�\b\x1B�!��Q��U�\v�B��F�\b\x1B�\0�\0\b��q��A�"%�D��Q��K��Q��\f�"%�D��Q��K��Q��\f�\0�\0\b�"%�\b%��Q�\x07��
�T�!�W�Q�Z�\r���R�2���r��A��D��G�A�J��D��H�Q�K�\0�\b\0#&�\b%��Q�\x07��
�T�!�W�Q�Z��A�&)�\f)�D�G�A�J�����(+�\f+�D�G�B�K�$�'�"�+�\0�\0�q�"��A��D��G�A�J��D��H�Q�K�\0�\0\f��2�r�]�� ��Q�\x07��
�!��R�\b��\v�\0#�\0!%�\v%��1�B�G�G�A�J��\v%�%��9\0\f9��8\0\f&s\v\0\0\0�G�\0G"c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppV\0'\0\0\0\0\0\0\0dc\0\0\0\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\0\0pR;W4,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0W4,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0K\x1B\0\0	\0\0^\0pV'\0\0\0\0\0\0\0d\0\0\0^M^
p\\\0\0\0\0\0\0\0\0WV4\0\0\0\0\0\0\0F\x1B\0\0p\x07RV^	,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0K\0\0	\0\0M�\\\0\0\0\0\0\0\0\0^^\f4\0\0\0\0\0\0\0F\0\0pR;W4,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0W4,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0K\x1B\0\0	\0\0R\0F\0\0pR;W4,\0\0\0\0\0\0\0\0\0\0^&\0\0\0W4,\0\0\0\0\0\0\0\0\0\0^&\0\0\0K\x1B\0\0	\0\0\\\0\0\0\0\0\0\0\0^^\v4\0\0\0\0\0\0\0F\x1B\0\0p\x07RV^\v,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0RV^\f,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0K\0\0	\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^\v^4\0\0\0\0\0\0\0F\x1B\0\0p\x07RV^	,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V\x07&\0\0\0K\0\0	\0\0V\0U\bu.\0uF\0\0p\bRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V\b4\0\0\0\0\0\0NK\0\0	\0\0up\b#\0u\0upi\0u\0up\bi\0)r'\0\0\0r\0\0\0r(\0\0\0r*\0\0\0)rK\0\0\0rM\0\0\0rP\0\0\0r.\0\0\0)	r4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r:\0\0\0rV\0\0\0rW\0\0\0r9\0\0\0r;\0\0\0s	\0\0\0&&       r=\0\0\0�\bmake_lamrd\0\0\0�\0\0sI\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\x07��q�"��A�&)�\f)�D�G�A�J�����\0�\r���R�2���r��A��D��G�A�J��D��H�Q�K�\0�\b\0�q�"��A�(+�\f+�D�G�B�K�$�'�"�+�\0��A�&)�\f)�D�G�A�J�����\0��q�"��A��D��H�Q�K��D��H�Q�K�\0�\0\f��2�r�]�� ��Q�\x07��
�!��R�\b��\v�\0#�\0!%�\v%��1�B�G�G�A�J��\v%�%��+\0\f9��*\0\f&s\v\0\0\0�E�8Ec\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�N\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0pp\\\0\0\0\0\0\0\0\0^\b4\0\0\0\0\0\0\0Fk\0\0pR;V^V,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^V,\0\0\0\0\0\0\0\0\0\0\0&\0\0\0V^V,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^V,\0\0\0\0\0\0\0\0\0\0\0&\0\0\0R;V^V,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^\vV,
\0\0\0\0\0\0\0\0\0\0&\0\0\0V^V,\0\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0^\fV,
\0\0\0\0\0\0\0\0\0\0&\0\0\0Km\0\0	\0\0\\\0\0\0\0\0\0\0\0^^\v4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^
^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0Uu.\0uF\0\0pRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0NK\0\0	\0\0up#\0u\0upi\0u\0upi\0rD\0\0\0r.\0\0\0)r5\0\0\0r7\0\0\0r8\0\0\0�ir9\0\0\0r;\0\0\0s\0\0\0&     r=\0\0\0�\rmake_lam_alefrg\0\0\0�\0\0s
\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\r�1�X��25�\b5��Q��U�\v�A��E�\b�T�!�a�%�[��Q��/�47�\b7��Q��U�\v�B��F�\b\x1B�d�1�q�5�k�"�q�&�1�\0�\0�1�b�\\����Q�\x07��
���R�\b��\v�\0�\0\b��r�2��A��D��G�A�J��D��H�Q�K�\0�\0!%�\v%��1�B�G�G�A�J��\v%�%��\0\f9��\0\f&s\v\0\0\0�D�\0D"c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0pp\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\x1B\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0V\0'\0\0\0\0\0\0\0d:\0\0\0^\0pV'\0\0\0\0\0\0\0d\0\0\0^M^\vp\\\0\0\0\0\0\0\0\0WV4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0M\\\\\0\0\0\0\0\0\0\0^	^4\0\0\0\0\0\0\0F\0\0p\x07R;W7,\0\0\0\0\0\0\0\0\0\0^&\0\0\0W7,\0\0\0\0\0\0\0\0\0\0^&\0\0\0K\x1B\0\0	\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^
^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0U\bu.\0uF\0\0p\bRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V\b4\0\0\0\0\0\0NK\0\0	\0\0up\b#\0u\0upi\0u\0up\bi\0rD\0\0\0r.\0\0\0)	r4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r9\0\0\0rV\0\0\0rW\0\0\0r:\0\0\0r;\0\0\0s	\0\0\0&&       r=\0\0\0�	make_meemri\0\0\0\0\0\0s7\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\r�1�b�\\����Q�\x07��
���Q�\x07��
�\0�\0 #�"�D��G�A�J��a���\x1B�"�"�D��G�A�J��a���\x1B�\x07�\r���R�2���r��A��D��G�A�J��D��H�Q�K�\0�\b\0�q�"��A�&)�\f)�D�G�A�J�����\0�\v��2�r�]�� ��Q�\x07��
�!��R�\b��\v�\0#�\0!%�\v%��1�B�G�G�A�J��\v%�%��'\0\f9��&\0\f&s\v\0\0\0�D=� Ec\0\0\0\0\0\0\0\0\0\0\0\x07\0\0\0\0\0\0�R\0\0�\0V\0'\0\0\0\0\0\0\0d\0\0\0\\\0\0\0\0\0\0\0\0^RRVR7\0\0\0\0\0\0#\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppR;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R\x07\0F/\0\0pR;W4,\0\0\0\0\0\0\0\0\0\0^&\0\0\0W4,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;W4,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0W4,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0K1\0\0	\0\0\\\0\0\0\0\0\0\0\0^^\f4\0\0\0\0\0\0\0F\x1B\0\0pRV^\v,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^\f,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^\f^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0Uu.\0uF\0\0pRP\x07\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0NK\0\0	\0\0up#\0u\0upi\0u\0upi\0)\b�\0\0\0�aboveT�r2\0\0\0r3\0\0\0r4\0\0\0r5\0\0\0r\0\0\0r(\0\0\0r*\0\0\0)r,\0\0\0r-\0\0\0rK\0\0\0rM\0\0\0rP\0\0\0�r>\0\0\0r/\0\0\0r0\0\0\0r1\0\0\0)\x07r4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r:\0\0\0r9\0\0\0r;\0\0\0s\x07\0\0\0&&     r=\0\0\0�	make_noonro\0\0\0\0\0s"\0\0�\0�\x07��a��D�Z�X�\bX�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�!�!�D��G�A�J��a����!�!�D��G�A�J��a����\r��"%�\b%��\x07��
�T�W�Q�Z�$'�\b'��\x07��\v�d�g�b�k�\0�\0�1�b�\\����R�\b��\v���R�\b��\v�\0�\0\b��r�2��A��D��G�A�J��D��H�Q�K�\0�\0!%�\v%��1�B�G�G�A�J��\v%�%��\x1B\0\f9��\0\f&s\v\0\0\0�D�D$c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0pp\\\0\0\0\0\0\0\0\0^\x07^\v4\0\0\0\0\0\0\0F\x1B\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^\b,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0R;V^	,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0V^	,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0R;V^
,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^
,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\v,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^\v,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0R;V^\f,\0\0\0\0\0\0\0\0\0\0^&\0\0\0;V^\f,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\f,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V\0'\0\0\0\0\0\0\0d,\0\0\0\\\0\0\0\0\0\0\0\0^\v^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0Uu.\0uF\0\0pRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0NK\0\0	\0\0up#\0u\0upi\0u\0upi\0rD\0\0\0r.\0\0\0)r5\0\0\0r7\0\0\0r8\0\0\0r9\0\0\0r;\0\0\0s\0\0\0&    r=\0\0\0�\bmake_wawrq\0\0\0*\0\0sK\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\r�1�b�\\����Q�\x07��
���Q�\x07��
�\0�\0 #�"�D��G�A�J��a���\x1B�"�"�D��G�A�J��a���\x1B� #�#�D��G�B�K�$�q�'�"�+�!$�$�D��H�Q�K�$�r�(�2�,� #�#�D��H�Q�K�$�r�(�1�+�.1�1�D��H�Q�K�1�$�r�(�1�+��R�\b��\v�\x07��r�2��A��D��G�A�J��D��H�Q�K�\0�\0!%�\v%��1�B�G�G�A�J��\v%�%��\0\f9��\0\f&s\v\0\0\0�D?�"Ec\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�(\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0ppV\0'\0\0\0\0\0\0\0d�\0\0\0V'\0\0\0\0\0\0\0d�\0\0\0\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\x1B\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^\f,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0R;V^\v,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\v,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0EM�V\0'\0\0\0\0\0\0\0d�\0\0\0\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0\\\0\0\0\0\0\0\0\0^\0^\f4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0M�V'\0\0\0\0\0\0\0d�\0\0\0\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\x1B\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^\b,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0R;V^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0\\\0\0\0\0\0\0\0\0^
^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0MT\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\x1B\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\0\0pR;W5,\0\0\0\0\0\0\0\0\0\0^&\0\0\0W5,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0K\x1B\0\0	\0\0V\0Uu.\0uF\0\0pRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0NK\0\0	\0\0up#\0u\0upi\0u\0upi\0rD\0\0\0r.\0\0\0)\x07r4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r9\0\0\0r:\0\0\0r;\0\0\0s\x07\0\0\0&&     r=\0\0\0�\bmake_hehrs\0\0\0<\0\0s�\0\0�\0�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\x07�Z��q�"��A��D��G�A�J��D��H�Q�K�\0�\0$'�\b&��Q�\x07��
�T�!�W�R�[�"%�\b%��Q�\x07��
�T�!�W�Q�Z�%(�\b(��R�\b��\v�d�2�h�r�l��r��A��D��G�A�J��D��H�Q�K�\0\x1B�\0
��q�"��A��D��G�A�J�\0�#&�\b&��Q�\x07��
�T�!�W�R�[�#&�\b&��Q�\x07��
�T�!�W�R�[�#&�\b&��Q�\x07��
�T�!�W�R�[�#&�\b&��Q�\x07��
�T�!�W�R�[��q�"��A��D��G�A�J��D��H�Q�K�\0�\0
��q�"��A��D��G�A�J��D��G�A�J�\0�\0$'�\b&��Q�\x07��
�T�!�W�R�[�#&�\b&��Q�\x07��
�T�!�W�R�[��r�2��A��D��G�A�J��D��H�Q�K�\0�\b\0�q�"��A��D��G�A�J��D��H�Q�K�\0�\0�q�"��A�'*�\f*�D�G�A�J����\x1B�\0� $�\v%��1�B�G�G�A�J��\v%�%��I\0\f9��H\0\f&s\v\0\0\0�J
�-Jc\0\0\0\0\0\0\0\0\0\0\0\x07\0\0\0\0\0\0�\0\0�\0V\0'\0\0\0\0\0\0\0d\0\0\0\\\0\0\0\0\0\0\0\0^RRVR7\0\0\0\0\0\0#\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Uu.\0uF\0\0p\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0NK\0\0	\0\0pp\\\0\0\0\0\0\0\0\0^\x07^\v4\0\0\0\0\0\0\0F\0\0pRV^,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0RV^,\0\0\0\0\0\0\0\0\0\0^&\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\x07&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\b&\0\0\0;V^\b,\0\0\0\0\0\0\0\0\0\0^	&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0RV^	,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0R;V^\v,\0\0\0\0\0\0\0\0\0\0^&\0\0\0;V^\v,\0\0\0\0\0\0\0\0\0\0^&\0\0\0V^\v,\0\0\0\0\0\0\0\0\0\0^
&\0\0\0\\\0\0\0\0\0\0\0\0^^
4\0\0\0\0\0\0\0F\0\0pRV^\f,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V'\0\0\0\0\0\0\0d\\\0\0\0R;V^\x07,\0\0\0\0\0\0\0\0\0\0^\v&\0\0\0V^\x07,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0R;V^\b,\0\0\0\0\0\0\0\0\0\0^\f&\0\0\0V^\b,\0\0\0\0\0\0\0\0\0\0^\r&\0\0\0\\\0\0\0\0\0\0\0\0^\r^4\0\0\0\0\0\0\0F\x1B\0\0pRV^	,\0\0\0\0\0\0\0\0\0\0V&\0\0\0RV^
,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0V\0Uu.\0uF\0\0pRP\x07\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0NK\0\0	\0\0up#\0u\0upi\0u\0upi\0)\x07�\0\0\0r)\0\0\0Trm\0\0\0r\0\0\0r(\0\0\0r*\0\0\0rn\0\0\0)r4\0\0\0r5\0\0\0r7\0\0\0r8\0\0\0r9\0\0\0r;\0\0\0s\0\0\0&&    r=\0\0\0�\bmake_yehrv\0\0\0d\0\0s�\0\0�\0�\x07��a��D�Z�X�\bX�.3�B�i�\v8�i��D�#�\f$�i�D�\v8�\r�1�b�\\����Q�\x07��
�\0��D��G�A�J�!�!�D��G�A�J��a����,/�/�D��G�A�J�/��a����d�1�g�b�k��D��G�B�K��D��H�R�L�/2�2�D��H�Q�K�2�$�r�(�1�+��R�\b��\f�\r�1�b�\\����R�\b��\v�\0�\x07�$'�\b'��Q�\x07��\v�d�1�g�b�k�$'�\b'��Q�\x07��\v�d�1�g�b�k��r�2��A��D��G�A�J��D��H�Q�K�\0�\0!%�\v%��1�B�G�G�A�J��\v%�%��#\0\f9��"\0\f&s\v\0\0\0�F�$Fc\0\0\0\0\0\0\0\0\0\0\0\0\x07\0\0\0\0\0\0�d
\0\0�\0R\0FW\0\0w\0\0rr#rE\\\0\0\0\0\0\0\0\0WERR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\0&\0\0\0\\\0\0\0\0\0\0\0\0WERR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0WERR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0WERR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0KY\0\0	\0\0R\0FW\0\0w\0\0rr#rE\\\0\0\0\0\0\0\0\0WERR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\0&\0\0\0\\\0\0\0\0\0\0\0\0WERR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0WERR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0WERR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0KY\0\0	\0\0R\0F,\0\0w\0\0rp\\\x07\0\0\0\0\0\0\0\0VR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\0&\0\0\0\\\x07\0\0\0\0\0\0\0\0VR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0K.\0\0	\0\0R\0F,\0\0w\0\0rp\\	\0\0\0\0\0\0\0\0VR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\0&\0\0\0\\	\0\0\0\0\0\0\0\0VR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0K.\0\0	\0\0R \0FW\0\0w\0\0rr#p\\\v\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\0&\0\0\0\\\v\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\v\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\v\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0KY\0\0	\0\0R!\0FW\0\0w\0\0rr#p\\\r\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\0&\0\0\0\\\r\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\r\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\r\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0KY\0\0	\0\0R"\0FW\0\0w\0\0rr#p\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\0&\0\0\0\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0KY\0\0	\0\0R#\0FW\0\0w\0\0rr#p\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\0&\0\0\0\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0KY\0\0	\0\0R$\0FW\0\0w\0\0rr#p\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\0&\0\0\0\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0VRR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0KY\0\0	\0\0R%\0FW\0\0w\0\0rr#p\x07\\\0\0\0\0\0\0\0\0V\x07RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\0&\0\0\0\\\0\0\0\0\0\0\0\0V\x07RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0V\x07RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0\\\0\0\0\0\0\0\0\0V\x07RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V&\0\0\0KY\0\0	\0\0\\\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R\x07&\0\0\0\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R\b&\0\0\0\\\x1B\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R	&\0\0\0\\\x1B\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R
&\0\0\0\\\x1B\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R\v&\0\0\0\\\x1B\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R\f&\0\0\0\\\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R\r&\0\0\0\\\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\!\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\!\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\!\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\!\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\#\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\#\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\#\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0\\#\0\0\0\0\0\0\0\0RR4\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0R&\0\0\0R&\0F\0\0w\0\0r�\\\0\0\0\0\0\0\0\0V	,\0\0\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\b&\0\0\0K\x1B\0\0	\0\0R\x1B#\0)'r\0\0\0FTi��\0\0i��\0\0i��\0\0i��\0\0���\0\0���\0\0i��\0\0i��\0\0i��\0\0i��\0\0i��\0\0i��\0\0i��\0\0i��\0\0i��\0\0i��\0\0i��\0\0i��\0\0i��\0\0i��\0\0���\0\0���\0\0���\0\0���\0\0N))r\0\0\0r#\0\0\0r$\0\0\0r%\0\0\0rk\0\0\0r)\0\0\0)iz�\0\0i{�\0\0i|�\0\0i}�\0\0�\0\0\0r)\0\0\0)i��\0\0i��\0\0i��\0\0i��\0\0�\0\0\0\0r)\0\0\0)i��\0\0i��\0\0i��\0\0i��\0\0rk\0\0\0rl\0\0\0))r\0\0\0r\0\0\0r\0\0\0r\0\0\0rk\0\0\0r)\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r~\0\0\0r)\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0ru\0\0\0rl\0\0\0)r\x1B\0\0\0r\0\0\0r\0\0\0r\0\0\0r~\0\0\0rl\0\0\0))i��\0\0i��\0\0r\0\0\0)i��\0\0i��\0\0rk\0\0\0))i��\0\0i��\0\0r\0\0\0)i��\0\0i��\0\0rk\0\0\0)i��\0\0i��\0\0r~\0\0\0))i��\0\0i��\0\0i��\0\0i��\0\0r\0\0\0)i��\0\0i��\0\0i��\0\0i��\0\0r~\0\0\0))i��\0\0i��\0\0i��\0\0i��\0\0r\0\0\0)i��\0\0i��\0\0i��\0\0i��\0\0rk\0\0\0))i��\0\0i��\0\0i��\0\0i��\0\0r\0\0\0)i��\0\0i��\0\0i��\0\0i��\0\0rk\0\0\0))i��\0\0i��\0\0i��\0\0i��\0\0r\0\0\0)i��\0\0i��\0\0i��\0\0i��\0\0rk\0\0\0))i��\0\0i��\0\0i��\0\0i��\0\0F)i��\0\0i��\0\0i��\0\0i��\0\0T))��\0\0��\0\0��\0\0��\0\0F)i��\0\0i��\0\0i��\0\0i��\0\0T))i��\0\0rz\0\0\0)i��\0\0r{\0\0\0)i��\0\0r|\0\0\0)i��\0\0r}\0\0\0)i��\0\0r�\0\0\0)i��\0\0r�\0\0\0)i��\0\0r�\0\0\0)i��\0\0r�\0\0\0)i��\0\0r\v\0\0\0)i��\0\0r\f\0\0\0)i��\0\0r\r\0\0\0)i��\0\0r\0\0\0)i��\0\0rx\0\0\0)i��\0\0ry\0\0\0)i��\0\0rx\0\0\0)i��\0\0ry\0\0\0)i��\0\0rx\0\0\0)i��\0\0ry\0\0\0)rB\0\0\0�\fGLYPH_ART_16r>\0\0\0rF\0\0\0rH\0\0\0rR\0\0\0rT\0\0\0rX\0\0\0rZ\0\0\0r^\0\0\0rb\0\0\0rd\0\0\0rg\0\0\0ri\0\0\0ro\0\0\0rq\0\0\0rs\0\0\0rv\0\0\0)
�iso�fin�ini�medr2\0\0\0�posr]\0\0\0r\`\0\0\0�dst�srcs
\0\0\0          r=\0\0\0�populate_persian_artr�\0\0\0{\0\0s#\0\0�\0�,�\b'��3�T�\f\0,�D�u�e�D�\f�S�\b�+�D�u�d�C�\f�S�\b�+�D�t�U�C�\f�S�\b�+�D�t�T�B�\f�S�\b�,�,�\b'��3�T�\f\0&�d���>�\f�S�\b�%�d���=�\f�S�\b�%�d��u�=�\f�S�\b�%�d��t�<�\f�S�\b�,��\b��4�\b\0,�D�%�8�\f�S�\b�+�D�$�7�\f�S�\b�\v��\b��4�
\0,�D�%�8�\f�S�\b�+�D�$�7�\f�S�\b�\r�'�\b"��3�T�\b\0-�T�5�%�@�\f�S�\b�,�T�5�$�?�\f�S�\b�,�T�4��?�\f�S�\b�,�T�4��>�\f�S�\b�'�'�\b"��3�T�\b\0,�D�%��?�\f�S�\b�+�D�%��>�\f�S�\b�+�D�$��>�\f�S�\b�+�D�$��=�\f�S�\b�'�'�\b"��3�T�\b\0,�D�%��?�\f�S�\b�+�D�%��>�\f�S�\b�+�D�$��>�\f�S�\b�+�D�$��=�\f�S�\b�'�'�\b"��3�T�\b\0,�D�%��?�\f�S�\b�+�D�%��>�\f�S�\b�+�D�$��>�\f�S�\b�+�D�$��=�\f�S�\b�'�)�\b$��3�V�\b\0)����>�\f�S�\b�(����=�\f�S�\b�(���u�=�\f�S�\b�(���t�<�\f�S�\b�)�)�\b$��3�V�\b\0)����>�\f�S�\b�(����=�\f�S�\b�(���u�=�\f�S�\b�(���t�<�\f�S�\b�)�\0$�E�5�\x1B1�L���\x1B#�E�4�\x1B0�L���\x1B#�D�%�\x1B0�L���\x1B#�D�$�\x1B/�L���\x1B(��\x1B/�L���\x1B(��\x1B.�L���\x1B$�U�E�\x1B2�L���\x1B$�U�D�\x1B1�L���\x1B$�T�5�\x1B1�L���\x1B$�T�4�\x1B0�L���\x1B$�U�E�\x1B2�L���\x1B$�U�D�\x1B1�L���\x1B$�T�5�\x1B1�L���\x1B$�T�4�\x1B0�L���\x1B#�E�?�L���\x1B#�D�>�L���\x1B#�E�5�\x1B1�L���\x1B#�E�4�\x1B0�L���\x1B#�D�%�\x1B0�L���\x1B#�D�$�\x1B/�L���\x1B#�E�5�\x1B1�L���\x1B#�E�4�\x1B0�L���\x1B#�D�%�\x1B0�L���\x1B#�D�$�\x1B/�L����\b��\0)��-�\f�S�\b��\0\0\0\0�0�1�2�3�4�5�6�7�8�9�A�B�C�D�E�F�G�H�I�J�K�L�M�N�O�P�Q�R�S�T�U�V�W�X�Y�Z�-r7\0\0\0�/�:�.�!�$�"r(\0\0\0�%�&�'�(�)�*�+�,�;�<�=�>�?�@�[�\\�]�^�\`�{�|�}�~c\0\0\0\0\0\0\0\0\0\0\0\0\x07\0\0\0\0\0\0�~\0\0\0�\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0U\0u.\0uF\0\0p\0\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0U\0u.\0uF\0\0p\0RNK\x07\0\0	\0\0up\0NK \0\0	\0\0up\0#\0u\0up\0i\0u\0up\0i\0)r'\0\0\0r�\0\0\0�r/\0\0\0)r7\0\0\0s\0\0\0 r=\0\0\0�\v_blank_gridr�\0\0\0Q\0\0s4\0\0\0�\0�.3�B�i�\v8�i��%��)�\f$�)�Q�S�)�\f$�i�\v8�8��\f$��\v8s\0\0\0�:�\v5
�\x07:�:c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�\0\0\0�\0\\\0\0\0\0\0\0\0\0W$^,\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0F'\0\0p\\\0\0\0\0\0\0\0\0W^,\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0F\0\0pRW,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\0\0	\0\0K)\0\0	\0\0R#\0)rk\0\0\0r(\0\0\0Nr�\0\0\0)\x07r8\0\0\0�x0�y0�x1�y1r:\0\0\0r9\0\0\0s\x07\0\0\0&&&&&  r=\0\0\0�_fillr�\0\0\0U\0\0s3\0\0\0�\0�\r�2�A�v�\r���r��6�"�A��D�G�A�J�\0#�\0r�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�N\0\0\0�\0V\0\0Uu.\0uF\0\0pR\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0NK\0\0	\0\0up#\0u\0upi\0)r*\0\0\0)r1\0\0\0)r8\0\0\0�rows\0\0\0& r=\0\0\0�\x07_as_artr�\0\0\0[\0\0s"\0\0\0�\0�$(�\v)�D�S�B�G�G�C�L�D�\v)�)��\v)s\0\0\0�"c\0\0\0\0\0\0\0\0\0\0\0\b\0\0\0\0\0�\0\0\0�\0\\\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0pV\0\0F\0\0w\0\0r4p\\\0\0\0\0\0\0\0\0W#WTV4\0\0\0\0\0\0\0K\0\0	\0\0V\0F\0\0w\0\0rgp\b\\\0\0\0\0\0\0\0\0W(WhV\x074\0\0\0\0\0\0\0K\0\0	\0\0\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0#\0)z;hlines: (x0, x1, y) segments, vlines: (y0, y1, x) segments.)r�\0\0\0r�\0\0\0r�\0\0\0)	�hlines�vlines�gr�\0\0\0r�\0\0\0r:\0\0\0r�\0\0\0r�\0\0\0r9\0\0\0s	\0\0\0&&       r=\0\0\0�
_box_glyphr�\0\0\0_\0\0sG\0\0\0�\0�\b�\r�A�\x1B�	���\b\r�a�Q�A�\b�\0�\x1B�	���\b\r�a�B�2�\b�\0�\v�1�:�r�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�*\0\0�\0\\\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0Fp\0\0p\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0F^\0\0pV\0R8X\0\0d\0\0\0W2,\0\0\0\0\0\0\0\0\0\0\0^,\0\0\0\0\0\0\0\0\0\0^\x008H\0\0pM,V\0R8X\0\0d\0\0\0W2,\0\0\0\0\0\0\0\0\0\0\0^,\0\0\0\0\0\0\0\0\0\0^\x008H\0\0pMW2,\0\0\0\0\0\0\0\0\0\0\0^,\0\0\0\0\0\0\0\0\0\0^8g\0\0pV'\0\0\0\0\0\0\0g\0\0\0KS\0\0RW,\0\0\0\0\0\0\0\0\0\0V&\0\0\0K\`\0\0	\0\0Kr\0\0	\0\0\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0#\0)r'\0\0\0�light�mediumr(\0\0\0)r�\0\0\0r/\0\0\0r�\0\0\0)�kindr�\0\0\0r:\0\0\0r9\0\0\0�ons\0\0\0&    r=\0\0\0�\f_shade_glyphr�\0\0\0i\0\0s�\0\0\0�\0�\b�\r�A�\r�2�Y���r��A��w���e�q�[�A�%����!��e�q�[�A�%���e�q�[�A�%���r����Q�\x07�\0\x1B�\0�\0\f�1�:�r�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\0!\0\0\0\0\0\0�b\x07\0\0�\0\\\0\0\0\0\0\0\0\0\0w\0\0r\\\0\0\0\0\0\0\0\0w\0\0r#\\\0\0\0\0\0\0\0\0W^,\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0Uu.\0uF\b\0\0p^\0^V3NK
\0\0	\0\0pp\\\0\0\0\0\0\0\0\0W^,\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0Uu.\0uF\b\0\0p^\0^V3NK
\0\0	\0\0p\x07pW#3\0Uu.\0uF\b\0\0p^\0^V3NK
\0\0	\0\0p\bpW#3\0Uu.\0uF\b\0\0p^\0^V3NK
\0\0	\0\0p	p/\0R\\\x07\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0bR\\\x07\0\0\0\0\0\0\0\0V\x07R7\0\0\0\0\0\0bR\\\x07\0\0\0\0\0\0\0\0R%R&.R%R&.4\0\0\0\0\0\0bR\\\x07\0\0\0\0\0\0\0\0R'R(.R%R&.4\0\0\0\0\0\0bR\\\x07\0\0\0\0\0\0\0\0R%R&.R'R(.4\0\0\0\0\0\0bR\x07\\\x07\0\0\0\0\0\0\0\0R'R(.R'R(.4\0\0\0\0\0\0bR\b\\\x07\0\0\0\0\0\0\0\0R%R&.V\x074\0\0\0\0\0\0bR	\\\x07\0\0\0\0\0\0\0\0R'R(.V\x074\0\0\0\0\0\0bR
\\\x07\0\0\0\0\0\0\0\0VR%R&.4\0\0\0\0\0\0bR\v\\\x07\0\0\0\0\0\0\0\0VR'R(.4\0\0\0\0\0\0bR\f\\\x07\0\0\0\0\0\0\0\0WW4\0\0\0\0\0\0bR\r\\\x07\0\0\0\0\0\0\0\0V\b4\0\0\0\0\0\0bR\\\x07\0\0\0\0\0\0\0\0V	R7\0\0\0\0\0\0bR\\\x07\0\0\0\0\0\0\0\0R)R*.R)R*.4\0\0\0\0\0\0bR\\\x07\0\0\0\0\0\0\0\0R+R,.R-R..4\0\0\0\0\0\0bR\\\x07\0\0\0\0\0\0\0\0R-R..R+R,.4\0\0\0\0\0\0bR\\\x07\0\0\0\0\0\0\0\0R/R0.R/R0.4\0\0\0\0\0\0bR\\\x07\0\0\0\0\0\0\0\0R)R*.V	4\0\0\0\0\0\0R\\\x07\0\0\0\0\0\0\0\0R+R,.V	4\0\0\0\0\0\0R\\\x07\0\0\0\0\0\0\0\0V\bR1R2.4\0\0\0\0\0\0R\\\x07\0\0\0\0\0\0\0\0V\bR3R4.4\0\0\0\0\0\0R\\\x07\0\0\0\0\0\0\0\0W�4\0\0\0\0\0\0R\\\x07\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\0^\b4\0\0\0\0\0\0\0Uu.\0uF\b\0\0p^\0^V3NK
\0\0	\0\0up4\0\0\0\0\0\0R\\\x07\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\b^4\0\0\0\0\0\0\0Uu.\0uF\b\0\0p^\0^V3NK
\0\0	\0\0up4\0\0\0\0\0\0R\\\x07\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\0^4\0\0\0\0\0\0\0Uu.\0uF\b\0\0p^\0^V3NK
\0\0	\0\0up4\0\0\0\0\0\0R\x1B\\\x07\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\0^4\0\0\0\0\0\0\0Uu.\0uF\b\0\0p^\0^\x07V3NK
\0\0	\0\0up4\0\0\0\0\0\0R\\\x07\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\0^4\0\0\0\0\0\0\0Uu.\0uF\b\0\0p^\b^V3NK
\0\0	\0\0up4\0\0\0\0\0\0R\\\x07\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\0^4\0\0\0\0\0\0\0Uu.\0uF\b\0\0p^\0^V3NK
\0\0	\0\0up4\0\0\0\0\0\0R\\\x07\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\0^4\0\0\0\0\0\0\0Uu.\0uF\b\0\0p^^V3NK
\0\0	\0\0up4\0\0\0\0\0\0R\\	\0\0\0\0\0\0\0\0R 4\0\0\0\0\0\0R!\\	\0\0\0\0\0\0\0\0R"4\0\0\0\0\0\0R#\\	\0\0\0\0\0\0\0\0R$4\0\0\0\0\0\0/Cp
R5\0F/\0\0w\0\0r�\\\x07\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V\f^4\0\0\0\0\0\0\0Uu.\0uF\b\0\0p^\0^V3NK
\0\0	\0\0up4\0\0\0\0\0\0W�&\0\0\0K1\0\0	\0\0R6\0F.\0\0w\0\0r�\\\x07\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\0^4\0\0\0\0\0\0\0Uu.\0uF\x07\0\0p^\0W�3NK	\0\0	\0\0up4\0\0\0\0\0\0W�&\0\0\0K0\0\0	\0\0V
#\0u\0upi\0u\0upi\0u\0upi\0u\0upi\0u\0upi\0u\0upi\0u\0upi\0u\0upi\0u\0upi\0u\0upi\0u\0upi\0u\0upi\0u\0upi\0)7rk\0\0\0i\0%\0\0i%\0\0)r�\0\0\0i\f%\0\0i%\0\0i%\0\0i%\0\0i%\0\0i$%\0\0i,%\0\0i4%\0\0i<%\0\0iP%\0\0iQ%\0\0iT%\0\0iW%\0\0iZ%\0\0i]%\0\0i\`%\0\0ic%\0\0if%\0\0ii%\0\0il%\0\0i�%\0\0i�%\0\0i�%\0\0i�%\0\0i�%\0\0i�%\0\0i�%\0\0i�%\0\0r�\0\0\0i�%\0\0r�\0\0\0i�%\0\0�dark)r,\0\0\0�\0\0\0r,\0\0\0)r,\0\0\0r�\0\0\0r-\0\0\0)r\0\0\0r-\0\0\0r,\0\0\0)r\0\0\0r-\0\0\0r-\0\0\0)rJ\0\0\0r�\0\0\0rJ\0\0\0)rK\0\0\0r�\0\0\0rK\0\0\0)r\0\0\0rK\0\0\0rJ\0\0\0)r\0\0\0rJ\0\0\0rK\0\0\0)rJ\0\0\0r�\0\0\0rK\0\0\0)rK\0\0\0r�\0\0\0rJ\0\0\0)r\0\0\0rK\0\0\0rK\0\0\0)r\0\0\0rJ\0\0\0rJ\0\0\0)rK\0\0\0r�\0\0\0r,\0\0\0)rK\0\0\0r�\0\0\0r-\0\0\0)r\0\0\0rJ\0\0\0r,\0\0\0)r\0\0\0rJ\0\0\0r-\0\0\0))i�%\0\0r�\0\0\0)i�%\0\0�\0\0\0)i�%\0\0rN\0\0\0)i�%\0\0rP\0\0\0)i�%\0\0rM\0\0\0)i�%\0\0rK\0\0\0))i�%\0\0rN\0\0\0)i�%\0\0rP\0\0\0)i�%\0\0rK\0\0\0)i�%\0\0�\0\0\0)i�%\0\0r~\0\0\0)i�%\0\0rk\0\0\0)�
BOX_SINGLE�
BOX_DOUBLEr/\0\0\0r�\0\0\0r�\0\0\0)�t0�t1�d0�d1r:\0\0\0�h_fullr9\0\0\0�v_full�\x07dh_full�\x07dv_full�art�cp�top�rights\0\0\0              r=\0\0\0�build_box_drawing_artr�\0\0\0x\0\0sf\0\0�\0�\r�F�B�\r�F�B�"'���F�"3�\r4�"3�Q�q�"�a�j�"3�F�\r4�"'���F�"3�\r4�"3�Q�q�"�a�j�"3�F�\r4�$&�8�,�8�a��2�q�z�8�G�,�$&�8�,�8�a��2�q�z�8�G�,�,\v�\b�
�6�"�,\v�\0	�
�&�)�\x07,\v�\b\0	�
�J�
�\x1B3�&�
�\x1B3�5�	,\v�\f\0	�
�I�y�\x1B1�&�
�\x1B3�5�\r,\v�\0	�
�J�
�\x1B3�%�y�\x1B1�3�,\v�\0	�
�I�y�\x1B1�%�y�\x1B1�3�,\v�\0	�
�J�
�\x1B3�V�<�,\v�\0	�
�I�y�\x1B1�6�:�\x1B,\v�\0	�
�6�J�
�#;�<�,\v�\0	�
�6�I�y�#9�:�,\v� \0	�
�6�*�!,\v�$\0	�
�7�#�%,\v�&\0	�
�'�*�',\v�(\0	�
�J�
�\x1B3�&�
�\x1B3�5�),\v�,\0	�
�I�y�\x1B1�&�
�\x1B3�5�-,\v�0\0	�
�J�
�\x1B3�%�y�\x1B1�3�1,\v�4\0	�
�I�y�\x1B1�%�y�\x1B1�3�5,\v�8\0	�
�J�
�\x1B3�W�=�\b�
�I�y�\x1B1�7�;�\b�
�7�Z��$<�=�\b�
�7�Y�	�$:�;�\b�
�7�,�\b�
��a��\v�\x1B<�\v�1�Q��A�J�\v�\x1B<�=�\b�
��a��\f�\x1B=�\f�1�Q��A�J�\f�\x1B=�>�\b�
��a��\f�\x1B=�\f�1�Q��A�J�\f�\x1B=�>�\b�
�u�Q��|�\x1B<�|�!�Q��1�I�|�\x1B<�=�\b�
��a��\f�\x1B=�\f�1�Q��A�J�\f�\x1B=�>�\b�
��a��\v�\x1B<�\v�1�Q��A�J�\v�\x1B<�=�\b�
��q�"��\x1B>��A�R��Q�K��\x1B>�?�\b�\f�W�%�\b�\f�X�&�\b�\f�V�$�W,\v�C�\\=�\x07���%��R�.�A�.�Q�q�"�a�j�.�A�B��\x07�=�=�	���U�1�b�\\�B�\\��q�%�m�\\�B�C��\x07�=�\0\f�J��s\05��\r4��,��,��H\0=��\x1B=��\x1B=��\x1B<��\x1B=��\x1B<��\x1B>��\0B��\0CsM\0\0\0�M0�	M5�M:�3M?�N �N	$�-N(�N,�=N0�%N4�\rN"8�N'
�\rN,
c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0��\0\0\0�\0R\0.^,\0\0\0\0\0\0\0\0\0\0pV\0\0FA\0\0pRRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R\0V\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0R,\0\0\0\0\0\0\0\0\0\0\0pVP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0VR,\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0KC\0\0	\0\0\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0^8\0\0d\0\0\0VP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R\x004\0\0\0\0\0\0\0K#\0\0V#\0)r\0\0\0z...r*\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�6\0\0\0"\0\0�\0T\0F\0\0qR\x008X\0\0d\0\0\0RMRx\0�\0K\0\0	\0\0R#\x005i)r�\0\0\0�..Nz##�\0��.0�cs\0\0\0& r=\0\0\0�	<genexpr>�embed_5x7.<locals>.<genexpr>�\0\0s\0\0\0�\0�\0�J��1��H�y�$�>��s\0\0\0�:Nr'\0\0\0N)r1\0\0\0�append�len)�\x07pattern�rowsr;\0\0\0�lines\0\0\0&   r=\0\0\0�	embed_5x7r	\0\0�\0\0sf\0\0\0�\0�\f�\v�!�\v#�D�\r���r�w�w�J��J�J�J�U�R��\b\f�\v�\v�D��I�\b�\0�\0\v�d�)�b�.�\b\f�\v�\v�&�\b'�\v�Kr�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�>\0\0�\0.\0p\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0F�\0\0p.\0p\\\0\0\0\0\0\0\0\0^4\0\0\0\0\0\0\0FW\0\0pVR9\0\0\0;'\0\0\0\0\0\0\0d\0\0\0\0VR9\0\0\0pV'\0\0\0\0\0\0\0d\0\0\0VP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0\0K0\0\0TP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0W,\0\0\0\0\0\0\0\0\0\0V,\0\0\0\0\0\0\0\0\0\0R8X\0\0d\0\0\0RMR4\0\0\0\0\0\0\0KY\0\0	\0\0VP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0RP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\x004\0\0\0\0\0\0\0K�\0\0	\0\0V#\0)uG\0\0\0Turn positive 16x16 letter art into a 🅷-style negative squared tile.r�\0\0\0r(\0\0\0r*\0\0\0)r\0\0\0r�\0\0\0)r/\0\0\0r\0\0r1\0\0\0)r�\0\0\0�outr:\0\0\0r�\0\0\0r9\0\0\0�	is_corners\0\0\0&     r=\0\0\0�to_negative_block_tiler\r\0\0�\0\0s�\0\0\0�\0�
\f�C�\r�2�Y�����r��A��g��6�6�!�w�,�I���
�
�3��\0�
�
�#�&��)�s�"2�3��<�\0\x1B�\0	\f�
�
�2�7�7�3�<�\b �\0�\0\f�Jr�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\b\0\0\0\0\0\0��\0\0�\0.\0p\\\0\0\0\0\0\0\0\0V\x004\0\0\0\0\0\0\0F�\0\0w\0\0rV^\0p\x07V\x07^8\0\0g\0\0\0K\0\0Wg,\0\0\0\0\0\0\0\0\0\0R8X\0\0dy\0\0\0V\x07^,\0\0\0\0\0\0\0\0\0\0\0p\bV\b^8\0\0d\0\0\0Wh,\0\0\0\0\0\0\0\0\0\0R8X\0\0d\f\0\0\0V\b^,\r\0\0\0\0\0\0\0\0\0\0p\bK\0\0WV,\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0p	WV,\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0p
\\\0\0\0\0\0\0\0\0WS,\0\0\0\0\0\0\0\0\0\0,
\0\0\0\0\0\0\0\0\0\0p\vW�,
\0\0\0\0\0\0\0\0\0\0p\fVP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0W�W�34\0\0\0\0\0\0\0T\bp\x07K�\0\0V\x07^,\r\0\0\0\0\0\0\0\0\0\0p\x07K�\0\0	\0\0V'\0\0\0\0\0\0\0g\0\0\0R#\0\\\x07\0\0\0\0\0\0\0\0R\0V\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0p\r\\\x07\0\0\0\0\0\0\0\0R\0V\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0p\\	\0\0\0\0\0\0\0\0R\0V\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0p\\	\0\0\0\0\0\0\0\0R\0V\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0p\\\v\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0p\\\f\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\x07VW�VV4\0\0\0\0\0\0pRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R\b\0\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0p\\\f\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R	^\x004\0\0\0\0\0\0p.\0pV\0F\0\0w\0\0r�r�VP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0W�3W�3W�3W�3.4\0\0\0\0\0\0\0K!\0\0	\0\0\\\0\0\0\0\0\0\0\0^.\\\v\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0p^\0p^\0pV\0Fd\0\0w\0\0p\x1BpVP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\\\f\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R
V\x1BV,
\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\x004\0\0\0\0\0\0\0VP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\\\f\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R
VV,
\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\x004\0\0\0\0\0\0\0T\x1BpTpKf\0\0	\0\0VV,\0\0\0\0\0\0\0\0\0\0\0V,\0\0\0\0\0\0\0\0\0\0\0V,\0\0\0\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0p\\\v\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0^,\0\0\0\0\0\0\0\0\0\0^\x008w\0\0d\f\0\0\0VR\v,\r\0\0\0\0\0\0\0\0\0\0pK"\0\0V#\0)\fr\0\0\0r(\0\0\0r�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�2\0\0\0"\0\0�\0T\0F\r\0\0q^\0,\0\0\0\0\0\0\0\0\0\0x\0�\0K\0\0	\0\0R#\x005i)r\0\0\0Nr�\0\0\0�r\0\0\0r;\0\0\0s\0\0\0& r=\0\0\0r\0\0�&encode_simple_glyph.<locals>.<genexpr>�\0\0�\0\0\0�\0�\0�$�e��!���e��\0\0\0�c\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�2\0\0\0"\0\0�\0T\0F\r\0\0q^,\0\0\0\0\0\0\0\0\0\0x\0�\0K\0\0	\0\0R#\x005i)rk\0\0\0Nr�\0\0\0r\0\0s\0\0\0& r=\0\0\0r\0\0r\0\0�\0\0r\0\0r\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�2\0\0\0"\0\0�\0T\0F\r\0\0q^,\0\0\0\0\0\0\0\0\0\0x\0�\0K\0\0	\0\0R#\x005i)ru\0\0\0Nr�\0\0\0r\0\0s\0\0\0& r=\0\0\0r\0\0r\0\0�\0\0r\0\0r\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�2\0\0\0"\0\0�\0T\0F\r\0\0q^,\0\0\0\0\0\0\0\0\0\0x\0�\0K\0\0	\0\0R#\x005i)r~\0\0\0Nr�\0\0\0r\0\0s\0\0\0& r=\0\0\0r\0\0r\0\0�\0\0r\0\0r\0\0z>hhhhhc\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�z\0\0\0"\0\0�\0T\0F1\0\0p\\\0\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\0V^,\0\0\0\0\0\0\0\0\0\0\0^,\0\0\0\0\0\0\0\0\0\0^,
\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0x\0�\0K3\0\0	\0\0R#\x005i��>HN��struct�pack)r\0\0\0rf\0\0\0s\0\0\0& r=\0\0\0r\0\0r\0\0�\0\0s,\0\0\0�\0�\0�W�CV�a�v�{�{�4�!�a�%�1�\x1B�q��9�9�CV�s\0\0\0�9;r\0\0z>h�\0\0\0\0)\r�	enumerate�ASCENTr\0\0�min�maxr\0\0r\x1B\0\0r\0\0r1\0\0\0r/\0\0\0�extend�bytes�	bytearray)�\bart_rows�pad_x�\x07pixel_w�\x07pixel_h�rects�y_idxr�\0\0\0r9\0\0\0�x_endr�\0\0\0r�\0\0\0r�\0\0\0r�\0\0\0�x_min�y_min�x_max�y_max�\fnum_contours�header�\x07end_pts�\binst_len�pts�flags�xs�ys�prev_x�prev_y�px�py�raws\0\0\0&&&&                          r=\0\0\0�encode_simple_glyphr=\0\0�\0\0s\0\0�\0�\f�E��\b�)�
��\f\r���"�f��v��}��A���\x1B�b�j�S�Z�3�%6��Q�J�E���[�(���W�_�,��\x1B�e�o�-���\\���\f�\f�b�b�-�.����Q���\0*� \0\f��\f�$�e�$�\f$�E�\f�$�e�$�\f$�E�\f�$�e�$�\f$�E�\f�$�e�$�\f$�E��u�:�L�\r�[�[��<��u�e�\rL�F��h�h�W�5��CV�W�W�G��{�{�4��#�H�
\f�C�!�\b���\b\v�
�
�R�H�r�h��\b�2�(�;�\b<�\0"�\0\r�4�&�3�s�8�#�\f$�E�	�\x1B�B�	�\x1B�B�\r�F�\r�F��\b��R�\b
�	�	�&�+�+�d�B��K�0�\b1�\b
�	�	�&�+�+�d�B��K�0�\b1�����	\0�\f\0\v�7�
�X�
%��
-��b�	�
9�E�"�I�
E�C�
\r�c�(�Q�,�!�
\x1B�\b\v�w���\v�Jr�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0	\0\0\0\0\0\0�
\0\0�\0V\0R\0^\\\0\0\0\0\0\0\0\0V\x004\0\0\0\0\0\0^,\0\0\0\0\0\0\0\0\0\0,
\0\0\0\0\0\0\0\0\0\0^,\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0p^\0p\\\0\0\0\0\0\0\0\0^\0\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0^4\0\0\0\0\0\0\0F8\0\0pV\\\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0RWV^,\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0^\0,\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0R,\0\0\0\0\0\0\0\0\0\0pK:\0\0	\0\0V#\0)r\0\0�>I�\0\0\0��\0)r\0\0r/\0\0\0r\x1B\0\0�unpack)�data�padded�totalrf\0\0\0s\0\0\0&   r=\0\0\0�\rsfnt_checksumrE\0\0\x07\0\0sk\0\0\0�\0�\r�G��C��I��M� 1�Q�6�7�\r7�F�\f\r�E�\r�1�c�&�k�1�\r%������t�V�a�!�e�_�=�a�@�@�J�N��\0&�\v�Lr�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\x07\0\0\0\0\0\0�v\0\0�\0\\\0\0\0\0\0\0\0\0R\0\0V\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0p.\0pV^\0,\0\0\0\0\0\0\0\0\0\0pV^\0,\0\0\0\0\0\0\0\0\0\0pW,\0\0\0\0\0\0\0\0\0\0pVR,\0\0\0\0\0\0\0\0\0\0\0FX\0\0pW,\0\0\0\0\0\0\0\0\0\0p\x07Wd^,\0\0\0\0\0\0\0\0\0\0\x008X\0\0d\0\0\0Wu^,\0\0\0\0\0\0\0\0\0\0\x008X\0\0d\x07\0\0\0TpT\x07pK+\0\0VP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0W4W,\0\0\0\0\0\0\0\0\0\0V,
\0\0\0\0\0\0\0\0\0\0R,\0\0\0\0\0\0\0\0\0\x0034\0\0\0\0\0\0\0TpTpT\x07pKZ\0\0	\0\0VP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0W4W,\0\0\0\0\0\0\0\0\0\0V,
\0\0\0\0\0\0\0\0\0\0R,\0\0\0\0\0\0\0\0\0\x0034\0\0\0\0\0\0\0VP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R\f4\0\0\0\0\0\0\0\\\x07\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0p\b^^V\bP	\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0^,
\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0p	V	^,\0\0\0\0\0\0\0\0\0\0P	\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0^,
\0\0\0\0\0\0\0\0\0\0p
^V\b,\0\0\0\0\0\0\0\0\0\0V	,
\0\0\0\0\0\0\0\0\0\0p\vRP\v\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R\0V\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0p\fRP\v\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R\0V\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0p\rRP\v\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R\0V\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0pR\x07V\b,\0\0\0\0\0\0\0\0\0\0p\\\f\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\bV\b^,\0\0\0\0\0\0\0\0\0\0W�V\v4\0\0\0\0\0\0V\f,\0\0\0\0\0\0\0\0\0\0\0R\x07,\0\0\0\0\0\0\0\0\0\0\0V\r,\0\0\0\0\0\0\0\0\0\0\0V,\0\0\0\0\0\0\0\0\0\0\0V,\0\0\0\0\0\0\0\0\0\0\0p^\\\x07\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0p\\\f\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R	^V^\x004\0\0\0\0\0\0V,\0\0\0\0\0\0\0\0\0\0\0p\\\f\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R
^\0^4\0\0\0\0\0\0\\\f\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\v^^^\f4\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0V,\0\0\0\0\0\0\0\0\0\0\0#\0)\rc\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�6\0\0\0"\0\0�\0T\0F\0\0qR\x008:\0\0g\0\0\0K\v\0\0Vx\0�\0K\0\0	\0\0R#\x005i)���\0\0Nr�\0\0\0r�\0\0\0s\0\0\0& r=\0\0\0r\0\0�%build_cmap_format4.<locals>.<genexpr>\0\0s\0\0\0�\0�\0�>�.��v�+�1�1�.�s\b\0\0\0�\b�
:rk\0\0\0NNrH\0\0r�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�^\0\0\0"\0\0�\0T\0F#\0\0p\\\0\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\0V^,\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0x\0�\0K%\0\0	\0\0R#\x005ir\0\0r\0\0�r\0\0\0�ss\0\0\0& r=\0\0\0r\0\0rI\0\0(\0\0�"\0\0\0�\0�\0�?�$�Q��\x1B�\x1B�T�1�Q�4�0�0�$��\0\0\0�+-c\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�^\0\0\0"\0\0�\0T\0F#\0\0p\\\0\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\0V^\0,\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0x\0�\0K%\0\0	\0\0R#\x005ir\0\0r\0\0rK\0\0s\0\0\0& r=\0\0\0r\0\0rI\0\0)\0\0s"\0\0\0�\0�\0�A�D�q�6�;�;�t�Q�q�T�\x1B2�\x1B2�D�rN\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�^\0\0\0"\0\0�\0T\0F#\0\0p\\\0\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\0V^,\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0x\0�\0K%\0\0	\0\0R#\x005ir\0\0r\0\0rK\0\0s\0\0\0& r=\0\0\0r\0\0rI\0\0*\0\0rM\0\0rN\0\0s\0\0\0\0\0z>HHHH�>HHHz>HHz>HHI)rH\0\0rH\0\0rk\0\0\0)\b�sorted�keysr\0\0r\0\0�
bit_lengthr1\0\0\0r\x1B\0\0r\0\0)�	cp_to_gid�codes�segs�start�prev�\bprev_gidr\0\0�gid�	seg_count�\fsearch_range�entry_selector�\vrange_shift�	end_codes�\vstart_codes�	id_deltas�\fid_range_off�\rsubtable_body�\fsubtable_len�\bsubtables\0\0\0&                  r=\0\0\0�build_cmap_format4rg\0\0\0\0s�\0\0�\0�\f�>�i�n�n�.�>�\f>�E�\v\r�D�\f�!�H�E�\v��8�D���H�\r�2�Y�Y���l��\v\f�q�\b�=�S�q�L�0��D��H�\f�K�K��y�'7�%�'?�6�&I�J�\fK��E��D��H�\0�\0	�K�K��y�/�%�7�6�A�B�C�\b�K�K�#�$��D�	�I���i�2�2�4�q�8�9�:�L�"�a�'�3�3�5��9�N��i�-�,�.�K��\b�\b�?�$�?�?�I��(�(�A�D�A�A�K��\b�\b�?�$�?�?�I���*�L�\0	�\v�\v�G�Y��]�L�+�\bV�
�	�
�	�\0\v�\x07	�\b\0\v�		�
\0\v�\v	�\0�\0�s�=�)�)�L��{�{�6�1�l�A�6��F�H�\v�;�;�u�a��\v#�f�k�k�&�!�Q��&C�\vC�h�\vN�Nr�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\r\0\0\0\0\0\0�\b\0\0�\0V\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R\0R4\0\0\0\0\0\0R,\0\0\0\0\0\0\0\0\0\0\0p^V\x003R	^V\f\0R23^V\0\f\0R23R
^V3.p\\\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0pV\0Ff\0\0w\0\0rVVP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R4\0\0\0\0\0\0p\x07\\\x07\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0p\bVP	\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V\x074\0\0\0\0\0\0\0VP	\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\\
\0\0\0\0\0\0\0\0P\f\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R^^R\x07V\\\x07\0\0\0\0\0\0\0\0V\x074\0\0\0\0\0\0V\b4\x07\0\0\0\0\0\x004\0\0\0\0\0\0\0Kh\0\0	\0\0\\
\0\0\0\0\0\0\0\0P\f\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\b^\0\\\x07\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0^\\\x07\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0p	V	\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0#\0)\v� r*\0\0\0z\b-Regularz-2.0z\b Regularz	utf-16-bez\x07>HHHHHHi	\0\0rQ\0\0)ru\0\0\0�\x07Regular)r�\0\0\0z\vVersion 2.0)\b�\x07replacer$\0\0�encoder\0\0r"\0\0r\x1B\0\0r\0\0r#\0\0)
�\vfamily_name�\x07ps_name�\x07records�\x07storage�\x07entries�\x07name_id�text�\x07encoded�offsetr1\0\0s
\0\0\0&         r=\0\0\0�build_name_tablerv\0\0:\0\0s�\0\0\0�\0��!�!�#�r�*�Z�7�G�	
�K�\b�\b�	
�w�i�t�\f�\b�	
�{�m�8�\f$�\b%�\b�	
�G�\f�\r\x07�G�\0�k�G��k�G� �\r�\x07��+�+�k�*�\x07��W���\b���w�\b�\b���v�{�{�9�a��F�G�S��\\�SY�Z�\b[�	\0!�
\0�[�[���C�\x07�L�!�c�'�l�2B�\rC�F�\v�E�'�N�\v"�U�7�^�\v3�3r�\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�0
\0\0�\0T;'\0\0\0\0\0\0\0g\v\0\0\0\0\\\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0V\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0p\\\x07\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0\0U\x07U\bu/\0uF\0\0w\0\0rxW�^,\0\0\0\0\0\0\0\0\0\0\0bK\0\0	\0\0p	p\x07p\bR.p
^\0^\0.p\v\\\b\0\0\0\0\0\0\0\0^\x003.p\f^\0p\rV\0F~\0\0p\bW�9\0\0\0d\0\0\0\\\v\0\0\0\0\0\0\0\0W\b,\0\0\0\0\0\0\0\0\0\0^\0^@^@R7\0\0\0\0\0\0pM\\\v\0\0\0\0\0\0\0\0W\b,\0\0\0\0\0\0\0\0\0\0VVR7\0\0\0\0\0\0pV
P\r\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0\0V\r\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0,\r\0\0\0\0\0\0\0\0\0\0p\rV\vP\r\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V\r4\0\0\0\0\0\0\0V\fP\r\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\\\b\0\0\0\0\0\0\0\0^\x0034\0\0\0\0\0\0\0K�\0\0	\0\0RP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V
4\0\0\0\0\0\0;'\0\0\0\0\0\0\0g\0\0\0\0RpRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R\0V\v\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0pRP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0R\0V\f\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0V\f4\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\x07R\bR	^\0R
^\v\\\0\0\0\0\0\0\0\x004\x07\0\0\0\0\0\0R,,\0\0\0\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\f^\0\\\0\0\0\0\0\0\0\0\\\b\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\0^\b^^^\x004
\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\rR\b\\\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\0\\\b\0\0\0\0\0\0\0\0^\0^\0^\0^^\0^\0^\0^\0^\0^\0^\0V4\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0RR\bV4\0\0\0\0\0\0R-,\0\0\0\0\0\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R^\\\b\0\0\0\0\0\0\0\0R^4\0\0\0\0\0\0R.,\0\0\0\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R^@^ R\\\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0^\0\\\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0)\x004	\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0R/,\0\0\0\0\0\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0RR^\0R0^2^^\0^\0^\0^\x004
\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0V	4\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0pRVRVRVRVRVRVR\x1BVRVRVRV/
p\\\0\0\0\0\0\0\0\0V4\0\0\0\0\0\0p\x1B^^V\x1BP!\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0^,
\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0pV^,\0\0\0\0\0\0\0\0\0\0P!\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0^,
\0\0\0\0\0\0\0\0\0\0pV\x1B^,\0\0\0\0\0\0\0\0\0\0V,
\0\0\0\0\0\0\0\0\0\0p\\\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0RR\bV\x1BVVV4\0\0\0\0\0\0p^\fV\x1B^,\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0p \\#\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0p!\\#\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\0p"^\0p#\\\0\0\0\0\0\0\0\0VP\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0\x004\0\0\0\0\0\0\0F�\0\0p$VV$,\0\0\0\0\0\0\0\0\0\0p%\\%\0\0\0\0\0\0\0\0V%4\0\0\0\0\0\0p&V$R8X\0\0d\0\0\0T p#V!P'\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\\\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R V$V&V \\\0\0\0\0\0\0\0\0V%4\0\0\0\0\0\x004\0\0\0\0\0\x004\0\0\0\0\0\0\0V%R\v^\\\0\0\0\0\0\0\0\0V%4\0\0\0\0\0\0^,\0\0\0\0\0\0\0\0\0\0,
\0\0\0\0\0\0\0\0\0\0^,\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0p'V"P'\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V'4\0\0\0\0\0\0\0V \\\0\0\0\0\0\0\0\0V'4\0\0\0\0\0\0,\r\0\0\0\0\0\0\0\0\0\0p K�\0\0	\0\0\\#\0\0\0\0\0\0\0\0V\\)\0\0\0\0\0\0\0\0V!4\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\0\\)\0\0\0\0\0\0\0\0V"4\0\0\0\0\0\0,\0\0\0\0\0\0\0\0\0\0\x004\0\0\0\0\0\0p(R!\\%\0\0\0\0\0\0\0\0\\)\0\0\0\0\0\0\0\0V(4\0\0\0\0\0\x004\0\0\0\0\0\0,
\0\0\0\0\0\0\0\0\0\0R",\0\0\0\0\0\0\0\0\0\0p)\\\0\0\0\0\0\0\0\0P*\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R#V(V#^\b,\0\0\0\0\0\0\0\0\0\0\0V)4\0\0\0\0\0\0\0\\,\0\0\0\0\0\0\0\0P.\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0\\,\0\0\0\0\0\0\0\0P0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0P3\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\\,\0\0\0\0\0\0\0\0P0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0P5\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V4\0\0\0\0\0\x004\0\0\0\0\0\0R$R%7\0\0\0\0\0\0\0\\7\0\0\0\0\0\0\0\0VR&4\0\0\0\0\0\0;_uu_\x004\0\0\0\0\0\0\0p*V*P9\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0V(4\0\0\0\0\0\0\0R'R'R'4\0\0\0\0\0\0\0\\;\0\0\0\0\0\0\0\0R(V\f\0R)\\\0\0\0\0\0\0\0\0V(4\0\0\0\0\0\0\f\0R*V\f\0R+2\x074\0\0\0\0\0\0\0R'#\0u\0up\bp\x07i\0 \0+\0'\0\0\0\0\0\0\0g\0\0\0i\0\0\0\0\0L6;\0i)1z�Build a monospace TrueType font.

\`\`bleed\`\` is a set of codepoints (box-drawing / block elements) that must
touch all four cell edges so grid lines join seamlessly even in the padded
Block-Tiles profile.
r�\0\0\0)r&\0\0r'\0\0r(\0\0)r&\0\0r'\0\0s\0\0\0\0\0\0\0c\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�P\0\0\0"\0\0�\0T\0F\0\0p\\\0\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\0V4\0\0\0\0\0\0x\0�\0K\0\0	\0\0R#\x005i)r?\0\0Nr\0\0)r\0\0\0�offs\0\0\0& r=\0\0\0r\0\0�build_ttf.<locals>.<genexpr>m\0\0s\0\0\0�\0�\0�C�l�s�F�K�K��c�*�*�l�s\0\0\0�$&c\0\0\0\0\0\0\0\0\0\0\0\0\0\x003\0\0\0�T\0\0\0"\0\0�\0T\0F\0\0w\0\0r\\\0\0\0\0\0\0\0\0\0P\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0!\0R\0W4\0\0\0\0\0\0x\0�\0K \0\0	\0\0R#\x005i)z>HhNr\0\0)r\0\0\0�adv�lsbs\0\0\0&  r=\0\0\0r\0\0rz\0\0n\0\0s \0\0\0�\0�\0�N��X�S�F�K�K��s�0�0��s\0\0\0�&(z\x07>IIIIHHi\0\0\0i\0\0\0i�<_r\0\0z
>hhhhHHhhhz>IhhhHhhhhhhhhhhhhz>IHz>HhHHi�\0\0z	>HHHhhhHH���\0\0z
>IIhhIIIIIi\0\0\0s\0\0\0OS/2s\0\0\0cmaps\0\0\0glyfs\0\0\0heads\0\0\0hheas\0\0\0hmtxs\0\0\0locas\0\0\0maxps\0\0\0names\0\0\0postz>IHHHHz>4sIIIl\0\0\0�/ac\0r@\0\0r?\0\0T)�\bexist_ok�wbNz
Generated z (z\b bytes, z\b glyphs)s\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0s\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0s6\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0s\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0i����)�setrR\0\0rS\0\0r\0\0�CELL_Wr=\0\0r\0\0r\0\0r1\0\0\0r\x1B\0\0r\0\0�UPEM�\x07DESCENTr\0\0rg\0\0rv\0\0rT\0\0r$\0\0rE\0\0r"\0\0r#\0\0�	pack_into�os�\bmakedirs�path�\x07dirname�\x07abspath�open�write�print)+�	glyph_map�\bout_pathrm\0\0r&\0\0r'\0\0�bleed�
sorted_cps�idxr�\0\0\0rU\0\0�\vglyf_chunks�\floca_offsets�\fhmtx_entries�\x07cur_off�gbytes�glyf�loca�hmtx�
num_glyphs�head�hhea�maxp�os2�post�cmap�name�tables�
num_tables�sr�es�rs�\vsfnt_headerru\0\0�	directory�body�\vhead_offset�tagr<\0\0�chkrC\0\0�	full_font�	whole_chk�fs+\0\0\0&&&&&&                                     r=\0\0\0�	build_ttfr�\0\0O\0\0se\0\0�\0�\0\r�N�N�S�U�E��	���(�)�J�,5�j�,A�B�,A����1�W�\x1B�,A�I�B��%�K��q�6�L�\x1B�Q�K�=�L��G���\v\r�;�(���a��13�5�F�\0)���e�18�:�F�\b�\b�\b�6�\b"�\b�3�v�;�\b�\x07�\b�\b\x1B�\b\x1B�G�\b$�\b�\b\x1B�\b\x1B�V�Q�K�\b(�\0�\0\f�8�8�K�\v �\v7�\v7�$7�D�\v�8�8�C�l�C�\vC�D�\v�8�8�N��N�\vN�D��\\�"�J�\0	�\v�\v�I�z�:�q�*�f�d�\bS�
�	�
�+�+�l�A�w����1�a��A�
N�	O�\0	�
\0\f�;�;�\b�\b�F�G�Q���1�a��A�q�!�Q��1�a�Q[�\f�D�\b\0\f�;�;�u�j�*�\v5�\f�\vD�D�\b�\v�\v�G�Q���Q�\b/�
�	�
�+�+�k�6�6�6�6�7�A�v�X_�W_�
\`�	a�\0\v�\x07	�\0\b�\f\0\f�;�;�|�Z��C��Q��1�a��\vK�D�\v�i�\v(�D�\v\x1B�K�\v(�D�\0	��\b��\b��\b��\b��\b��\b��\b��\b��\b��\v�F�\0�V�\x1B�J�	\v�q�Z�*�*�,�q�0�1�	2�B�
\f��(�	�	�	 �1�	$�B�	�b��2�	�B��+�+�h�
�J��B��K�K�\r�*�r�/�\r!�F��\v�I�\v�;�D��K��f�k�k�m�$���S�k��\x1B�C� ��\v�'�>� �K�\b�\b�\b��\x1B�\x1B�X�s�C���S��J�\bK��w�1�s�3�x�!�|�#3�q�"8�9�9��\b\f�\v�\v�F�\b\x1B�\b�#�f�+�\b��\0%�\0�+��i�(8�8�5��;�F�G�I�\x1B�m�E�)�,<�=�=��K�I�
���T�9�k�A�o�y�A��K�K��\x07�\x07����\x07�\x07���\b� 9�:�T�J�	\r�h��	�	��\b	�\x07�\x07�	�\b�\0
�	�J�x�j��3�y�>�"2�(�:�,�h�
O�P��k\0C�f\0
�	�s\0\0\0�S?�T�\vT	c\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0�\0\0\0�\0RT\0u;8*\0\0;'\0\0\0\0\0\0\0d\0\0\0\0R8*\0\0Mu\0;'\0\0\0\0\0\0\0g5\0\0\0\0RT\0u;8*\0\0;'\0\0\0\0\0\0\0d\0\0\0\0R8*\0\0Mu\0;'\0\0\0\0\0\0\0g\0\0\0\0RT\0u;8*\0\0;'\0\0\0\0\0\0\0d\0\0\0\0R8*\0\0#\0u\0#\0)\x07zGOnly Persian/Arabic presentation forms and Persian digits become tiles.iP�\0\0i��\0\0ip�\0\0r~\0\0r\0\0\0r
\0\0\0r�\0\0\0)r�\0\0\0s\0\0\0&r=\0\0\0�is_persian_tile_cpr�\0\0�\0\0sR\0\0\0�\0�\f�b�\f"�\f"�F�\f"�\0\f!�\0\f!��"�(>�(>��(>�\0\f!�\0\f!�	�2�	�	��	�!�	�!r�\0\0\0�\b__main__r�\0\0\0�assetszSHEN-Persian-Blocks.ttfzSHEN-Persian-Mono.ttfzSHEN Persian Blocks)r&\0\0r'\0\0r�\0\0zSHEN Persian Monoi\\���)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0�......####......r\0\0\0r\0\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0�.....##..##.....r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0�....##.##.##....r�\0\0�....########....r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r�\0\0z.....##.........r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r\x07\0\0\0r\x07\0\0\0r\0\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0�.....#####......r\b\0\0\0r�\0\0r\0\0\0r	\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\x07\0\0\0r\x07\0\0\0r\x07\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\x07\0\0\0r\x07\0\0\0r\x07\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r�\0\0�....##...##.....r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0�....###..###....�...##..###.##...r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0�.......#########r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0�...##......##...r�\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r�\0\0�....############r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0�...........##...r�\0\0�###########.....r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0�################r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\0\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\0\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\0\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r\0\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\x07\0\0\0r\0\0\0z........########r \0\0\0r\b\0\0\0r!\0\0\0r!\0\0\0r\b\0\0\0r"\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r�\0\0r�\0\0r\0\0\0r	\0\0\0r�\0\0r�\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0r\0\0\0)r\0\0\0r)\0\0\0FFF)r\0\0\0r)\0\0\0FF)r\0\0\0F)r\0\0\0FF)FFF)FF)F)\x07�01110�10001�10011�10101�11001r�\0\0r�\0\0)\x07�00100�01100r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0�00001�00110�01000�10000�11111)\x07�11110r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07�00010r�\0\0�01010�10010r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0�01111r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0�10111r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07�00111r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0�10100�11000r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0�11011r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0�01101)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07�00000r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0�00101r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0r�\0\0)\x07r�\0\0r�\0\0�01001�10110r�\0\0r�\0\0r�\0\0r+\0\0\0)rJ\0\0\0rK\0\0\0)r�\0\0\0r�\0\0\0)H�\x07__doc__r�\0\0r\x1B\0\0�sysr�\0\0r�\0\0�	TILE_GRID�\x07PIXEL_W�\x07PIXEL_H�PAD_Xr\0\0r�\0\0�stripr�\0\0\0r>\0\0\0rB\0\0\0rF\0\0\0rH\0\0\0rR\0\0\0rT\0\0\0rX\0\0\0rZ\0\0\0r^\0\0\0rb\0\0\0rd\0\0\0rg\0\0\0ri\0\0\0ro\0\0\0rq\0\0\0rs\0\0\0rv\0\0\0r�\0\0\0�	ASCII_5X7r�\0\0\0r�\0\0\0r�\0\0\0r�\0\0\0r�\0\0\0r�\0\0\0r�\0\0\0r�\0\0\0r	\0\0r\r\0\0r=\0\0rE\0\0rg\0\0rv\0\0r�\0\0r�\0\0�\b__name__�items�ch�patr�\0\0\0�ord�lower�\x07box_art�updater�\0\0�
full_bleed�\fblock_glyphsr�\0\0\0r�\0\0r�\0\0r�\0\0�\b__file__�
script_dirr\0\0�argvr1\0\0\0�
out_blocks�\bout_monor�\0\0\0r�\0\0\0r=\0\0\0�\b<module>r�\0\0\0\0\0s:	\0\0��\x07�\0
�\0\r�\0
�\x07\v��	\r��\f�	�
\f�\x07�
\f�\x07�\b
��	\f��
�\x07�\bp	�
�\r�\f �2�\f%�p	�\0\v�\0\r�\x07p	�*\0\v�\0\r�+p	�N\0\v�\0\r�Op	�r\0\v�\0\r�sp	�V\0\v�\0\r�Wp	�z\0\v�\0\r�{p	�^\0\v�\0\r�_p	�B\0\v�\0\r�Cp	�f\0\v�\0\r�gp	�J\0\v�\0\r�Kp	�t\0\v�\0\r�up	�X\0\v�\0\r�Yp	�~\0\v�\0\r�p	�b\x07\0\v�\0\r�c\x07p	�H\b\0\v�\0\r�I\bp	�l\b\0\v�\0\r�m\bp	�P	\0\v�\0\r�Q	p	�t	\0\v�\0\r�u	p	�Z
\0\v�\0\r�[
p	�~
\0\v�\0\r�
p	�b\v\0\v�\0\r�c\vp	�F\f\0\v�\0\r�G\fp	�l\f\0\v�\0\r�m\fp	�P\r\0\v�\0\r�Q\rp	�t\r\0\v�\0\r�u\rp	�X\0\v�\0\r�Yp	�~\0\v�\0\r�p	�b\0\v�\0\r�cp	�F\0\v�\0\r�Gp	�j\0\v�\0\r�kp	�P\0\v�\b�\b�\b�\b�\b�\b�\b�\b�\b�\b\x1B�\b�\b �\b �\b"�\b�\b�\b�\b�\b�!\r�Qp	�t\0\v�\0\r�up	�X\0\v�\0\r�Yp	�|\0\v�\0\r�}p	�\f�f'&�T+&�\\&�&&�.&�D&�@&�&&&�R(&�V&�@&�2\f&�&�.&�&&�$%&�P&�.D.�PE\r�\x07�	B�E\r�\x07�	B�E\r�\0\b�	B�\x07E\r�\b\0\b�	B�	E\r�
\0\b�	B�\vE\r�\f\0\b�	B�\rE\r�\0\b�	B�E\r�\0\b�	B�E\r�\0\b�	B�E\r�\0\b�	B�E\r�\0\b�	B�E\r�\0\b�	B�E\r�\0\b�	B�\x1BE\r�\0\b�	B�E\r�\0\b�	B�E\r� \0\b�	B�!E\r�"\0\b�	B�#E\r�$\0\b�	B�%E\r�&\0\b�	B�'E\r�(\0\b�	B�)E\r�*\0\b�	B�+E\r�,\0\b�	B�-E\r�.\0\b�	B�/E\r�0\0\b�	B�1E\r�2\0\b�	B�3E\r�4\0\b�	B�5E\r�6\0\b�	B�7E\r�8\0\b�	B�9E\r�:\0\b�	B�;E\r�<\0\b�	B�=E\r�>\0\b�	B�?E\r�@\0\b�	B�AE\r�B\0\b�	B�CE\r�D\0\b�	B�EE\r�F\0\b�	B�GE\r�H\0\b�	B�IE\r�J\0\b�	B�KE\r�L\0\b�	B�ME\r�N\0\b�	B�OE\r�P\0\b�	B�QE\r�R\0\b�	B�SE\r�T\0\b�	B�UE\r�V\0\b�	B�WE\r�X\0\b�	B�YE\r�Z\0\b�	B�[E\r�\\\0\b�	B�]E\r�^\0\b�	B�_E\r�\`\0\b�	B�aE\r�b\0\b�	B�cE\r�d\0\b�	B�eE\r�f\0\b�	B�gE\r�h\0\b�	B�iE\r�j\0\b�	B�kE\r�l\0\b�	B�mE\r�n\0\b�	B�oE\r�p\0\b�	B�qE\r�r\0\b�	B�sE\r�t\0\b�	B�uE\r�v\0\b�	B�wE\r�x\0\b�	B�yE\r�z\0	�
C�{E\r�|\0\b�	B�}E\r�~\0\b�	B�E\r�@\0\b�	B�AE\r�B\0\b�	B�CE\r�D\0\b�	B�EE\r�F\0\b�	B�GE\r�H\0\b�	B�IE\r�	�T\0�
�\r�
�9�\b�\f*�\b\x07�\f�<�@\x07��"\0).�w�\x07�\x001�h�(O�V4�*\x007<�W��_Q�D!�\f\0\f�z����\0�?�?�$�\x07��C���n�� #�\f�S��W�\b�\v�"�\v\x1B��\v\x1B�\v\x1B�,/�L��R�X�X�Z��\f)�	\0%�\0$�%�G����\x07� ��W��J�\0�L��%�%�'�\x07��C�\v�b�\v!�\v!�5�c�:�L��\f�"�L��\f�	\0(�\f\0�����������!:�;�J� #�C�H�H�\r�� 1����!�\x1B�r�w�w�|�|�\b�D�(�$=�8�J�\0�w�w�|�|�B�G�G�O�O�J�7�9P�Q�H�\r�l�J�(=�R��
�,�\r�l�H�&9���
�,�?\0r�\0\0\0`,Ce=`#!/usr/bin/env python3
"""
SHEN Termux Persian Font Injector — TrueType (.ttf) Block-Tile & Mono Builder
Generates:
  1. SHEN-Persian-Blocks.ttf : Negative-squared enclosed tiles (style of 🅷🅴🅻🅻🅾)
     for every Persian Presentation Form (U+FB50..FDFF, U+FE70..FEFF) + ASCII.
  2. SHEN-Persian-Mono.ttf   : Clean positive monospace variant.
Zero third-party dependencies required.
"""

import os
import struct
import sys

UPEM = 1024
CELL_W = 1024
TILE_GRID = 16
PIXEL_W = 56    # 16 * 56 = 896 (64px side padding -> crisp 1px gap between tiles)
PIXEL_H = 56    # 16 * 56 = 896
PAD_X = 64
ASCENT = 860
DESCENT = -164

# 16x16 positive stroke art ('.' = empty, '#' = letter stroke)
# Baseline is row 10. Connections extend to col 0 (left) and/or col 15 (right).
GLYPH_ART_16 = {
    0x0020: ["................"] * 16,
    # Persian Digits ۰-۹
    0x06F0: [
        "................",
        "................",
        "................",
        "................",
        ".......##.......",
        "......####......",
        ".....######.....",
        ".....######.....",
        "......####......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F1: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F2: [
        "................",
        "................",
        ".....##..##.....",
        ".....##..##.....",
        ".....######.....",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F3: [
        "................",
        "................",
        "....##.##.##....",
        "....##.##.##....",
        "....########....",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F4: [
        "................",
        "................",
        "......####......",
        ".....##.........",
        "......####......",
        ".........##.....",
        ".....######.....",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F5: [
        "................",
        "................",
        "................",
        ".......##.......",
        "......####......",
        ".....##..##.....",
        "....##....##....",
        "....##....##....",
        ".....######.....",
        "......####......",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F6: [
        "................",
        "................",
        ".....#####......",
        "....##..........",
        ".....#####......",
        ".........##.....",
        "........##......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F7: [
        "................",
        "................",
        "....##....##....",
        "....##....##....",
        "....##....##....",
        ".....##..##.....",
        ".....##..##.....",
        "......####......",
        "......####......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F8: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        "......####......",
        "......####......",
        ".....##..##.....",
        ".....##..##.....",
        "....##....##....",
        "....##....##....",
        "....##....##....",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F9: [
        "................",
        "................",
        ".....#####......",
        "....##...##.....",
        "....##...##.....",
        ".....######.....",
        ".........##.....",
        ".........##.....",
        ".........##.....",
        ".........##.....",
        ".........##.....",
        ".........##.....",
        "................",
        "................",
        "................",
        "................",
    ],

    # === Persian Presentation Forms ===
    # آ (Alef Madda)
    0xFE81: [
        "................",
        "....###..###....",
        "...##..###.##...",
        "................",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE82: [
        "................",
        "....###..###....",
        "...##..###.##...",
        "................",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......#########",
        ".......#########",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    # ا (Alef)
    0xFE8D: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE8E: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......#########",
        ".......#########",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    # ب (Beh)
    0xFE8F: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....########....",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
    0xFE90: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....############",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
    0xFE91: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...........##...",
        "...........##...",
        "###########.....",
        "###########.....",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
    0xFE92: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        "################",
        "################",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
    # پ (Peh)
    0xFB56: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....########....",
        "................",
        ".....##..##.....",
        ".......##.......",
        "................",
        "................",
    ],
    0xFB57: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....############",
        "................",
        ".....##..##.....",
        ".......##.......",
        "................",
        "................",
    ],
    0xFB58: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...........##...",
        "...........##...",
        "###########.....",
        "###########.....",
        "................",
        ".....##..##.....",
        ".......##.......",
        "................",
        "................",
    ],
    0xFB59: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        "################",
        "################",
        "................",
        ".....##..##.....",
        ".......##.......",
        "................",
        "................",
    ],
    # ت (Teh)
    0xFE95: [
        "................",
        "................",
        "................",
        "................",
        ".....##..##.....",
        ".....##..##.....",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....########....",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE96: [
        "................",
        "................",
        "................",
        "................",
        ".....##..##.....",
        ".....##..##.....",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....############",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE97: [
        "................",
        "................",
        "................",
        "................",
        ".....##..##.....",
        ".....##..##.....",
        "................",
        "...........##...",
        "...........##...",
        "###########.....",
        "###########.....",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE98: [
        "................",
        "................",
        "................",
        "................",
        ".....##..##.....",
        ".....##..##.....",
        "................",
        ".......##.......",
        ".......##.......",
        "################",
        "################",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    # ث (Theh)
    0xFE99: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".....##..##.....",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....########....",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE9A: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".....##..##.....",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....############",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE9B: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".....##..##.....",
        "................",
        "................",
        "...........##...",
        "...........##...",
        "###########.....",
        "###########.....",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE9C: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".....##..##.....",
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        "################",
        "################",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    # ج (Jeem)
    0xFE9D: [
        "................",
        "................",
        "................",
        ".....######.....",
        "....##....##....",
        ".........##.....",
        "........##......",
        "......##........",
        "....##..........",
        "...##........... ",
        "...##...........".strip(),
        "....##..........",
        ".....########...",
        ".......##.......",
        "................",
        "................",
    ],
    0xFE9E: [
        "................",
        "................",
        "................",
        ".....######.....",
        "....##....##....",
        ".........##.....",
        "........########",
        "......##........",
        "....##..........",
        "...##...........",
        "...##...........",
        "....##..........",
        ".....########...",
        ".......##.......",
        "................",
        "................",
    ],
    0xFE9F: [
        "................",
        "................",
        "................",
        "................",
        "................",
        ".....#####......",
        "....##...##.....",
        ".........##.....",
        "........##......",
        "################",
        "################",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
    0xFEA0: [
        "................",
        "................",
        "................",
        "................",
        "................",
        ".....#####......",
        "....##...##.....",
        ".........##.....",
        "........##......",
        "################",
        "################",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
}

# Build remaining forms cleanly from shared stroke builders
def make_bowl(dots=0, dot_pos="below", conn_left=False, conn_right=False, tall_tooth=False):
    grid = [list("................") for _ in range(16)]
    if conn_left and conn_right:
        for x in range(16):
            grid[9][x] = "#"
            grid[10][x] = "#"
        grid[7][7] = grid[7][8] = "#"
        grid[8][7] = grid[8][8] = "#"
    elif conn_left:
        for x in range(12):
            grid[9][x] = "#"
            grid[10][x] = "#"
        grid[7][11] = grid[7][12] = "#"
        grid[8][11] = grid[8][12] = "#"
    else:
        for x in range(3, 13):
            grid[9][x] = "#"
            grid[10][x] = "#"
        for y in (7, 8):
            grid[y][3] = grid[y][4] = "#"
            grid[y][11] = grid[y][12] = "#"
        if conn_right:
            for x in range(12, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    if dots == 1:
        r = 13 if dot_pos == "below" else 4
        grid[r][7] = grid[r][8] = "#"
        grid[r + 1][7] = grid[r + 1][8] = "#"
    elif dots == 2:
        r = 13 if dot_pos == "below" else 4
        grid[r][5] = grid[r][6] = "#"
        grid[r][9] = grid[r][10] = "#"
    elif dots == 3:
        r = 13 if dot_pos == "below" else 4
        grid[r][5] = grid[r][6] = "#"
        grid[r][9] = grid[r][10] = "#"
        r2 = r + 1 if dot_pos == "below" else r - 2
        grid[r2][7] = grid[r2][8] = "#"
    return ["".join(r) for r in grid]


def make_hah_family(dots=0, dot_pos="below", conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left:
        # Initial / Medial
        for x in range(4, 10):
            grid[5][x] = "#"
        grid[6][4] = grid[6][9] = grid[6][10] = "#"
        grid[7][9] = grid[7][10] = "#"
        grid[8][8] = grid[8][9] = "#"
        start_x = 0
        end_x = 16 if conn_right else 12
        for x in range(start_x, end_x):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        # Isolated / Final
        for x in range(5, 11):
            grid[3][x] = "#"
        grid[4][4] = grid[4][10] = grid[4][11] = "#"
        grid[5][9] = grid[5][10] = "#"
        grid[6][7] = grid[6][8] = "#"
        grid[7][5] = grid[7][6] = "#"
        grid[8][4] = grid[8][5] = "#"
        grid[9][3] = grid[9][4] = "#"
        grid[10][3] = grid[10][4] = "#"
        grid[11][4] = grid[11][5] = "#"
        for x in range(5, 12):
            grid[12][x] = "#"
        if conn_right:
            grid[6][9] = grid[6][10] = grid[6][11] = "#"
            grid[7][11] = grid[7][12] = "#"
            grid[8][12] = grid[8][13] = "#"
            for x in range(13, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    if dots == 1:
        r = 13 if dot_pos == "below" else 1
        grid[r][7] = grid[r][8] = "#"
        grid[r + 1][7] = grid[r + 1][8] = "#"
    elif dots == 3:
        grid[13][5] = grid[13][6] = "#"
        grid[13][9] = grid[13][10] = "#"
        grid[14][7] = grid[14][8] = "#"
    return ["".join(r) for r in grid]


def make_dal_family(dots=0, conn_right=False):
    grid = [list("................") for _ in range(16)]
    grid[5][6] = grid[5][7] = grid[5][8] = "#"
    grid[6][8] = grid[6][9] = "#"
    grid[7][9] = grid[7][10] = "#"
    grid[8][9] = grid[8][10] = "#"
    for x in range(4, 11):
        grid[9][x] = "#"
        grid[10][x] = "#"
    if conn_right:
        for x in range(9, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    if dots == 1:
        grid[2][7] = grid[2][8] = "#"
        grid[3][7] = grid[3][8] = "#"
    return ["".join(r) for r in grid]


def make_reh_family(dots=0, conn_right=False):
    grid = [list("................") for _ in range(16)]
    grid[6][9] = grid[6][10] = "#"
    grid[7][9] = grid[7][10] = "#"
    grid[8][9] = grid[8][10] = "#"
    grid[9][8] = grid[9][9] = "#"
    grid[10][7] = grid[10][8] = "#"
    grid[11][5] = grid[11][6] = grid[11][7] = "#"
    grid[12][3] = grid[12][4] = grid[12][5] = "#"
    if conn_right:
        for x in range(9, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    if dots == 1:
        grid[3][7] = grid[3][8] = "#"
        grid[4][7] = grid[4][8] = "#"
    elif dots == 3:
        grid[4][5] = grid[4][6] = "#"
        grid[4][9] = grid[4][10] = "#"
        grid[2][7] = grid[2][8] = "#"
    return ["".join(r) for r in grid]


def make_seen_family(dots=0, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left:
        # 3 teeth on right + baseline bar
        for tx in (6, 9, 12):
            grid[7][tx] = "#"
            grid[8][tx] = "#"
        start_x = 0
        end_x = 16 if conn_right else 13
        for x in range(start_x, end_x):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for tx in (7, 10, 13):
            grid[7][tx] = "#"
            grid[8][tx] = "#"
        for x in range(7, 14):
            grid[9][x] = "#"
        for y in (9, 10, 11, 12):
            grid[y][3] = grid[y][4] = "#"
            grid[y][7] = grid[y][8] = "#"
        for x in range(3, 9):
            grid[12][x] = "#"
        if conn_right:
            for x in range(13, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    if dots == 3:
        grid[4][6] = grid[4][7] = "#"
        grid[4][10] = grid[4][11] = "#"
        grid[2][8] = grid[2][9] = "#"
    return ["".join(r) for r in grid]


def make_sad_family(dots=0, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left:
        for x in range(6, 12):
            grid[6][x] = "#"
        grid[7][5] = grid[7][12] = "#"
        grid[8][4] = grid[8][12] = "#"
        for x in range(0, 16 if conn_right else 13):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for x in range(8, 13):
            grid[6][x] = "#"
        grid[7][7] = grid[7][13] = "#"
        grid[8][7] = grid[8][13] = "#"
        for x in range(7, 14):
            grid[9][x] = "#"
        for y in (9, 10, 11, 12):
            grid[y][3] = grid[y][4] = "#"
            grid[y][7] = grid[y][8] = "#"
        for x in range(3, 9):
            grid[12][x] = "#"
        if conn_right:
            for x in range(13, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    if dots == 1:
        grid[3][8] = grid[3][9] = "#"
        grid[4][8] = grid[4][9] = "#"
    return ["".join(r) for r in grid]


def make_tah_family(dots=0, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    for y in range(2, 10):
        grid[y][6] = grid[y][7] = "#"
    for x in range(7, 12):
        grid[6][x] = "#"
    grid[7][12] = "#"
    grid[8][12] = "#"
    sx = 0 if conn_left else 4
    ex = 16 if conn_right else 13
    for x in range(sx, ex):
        grid[9][x] = "#"
        grid[10][x] = "#"
    if dots == 1:
        grid[3][10] = grid[3][11] = "#"
        grid[4][10] = grid[4][11] = "#"
    return ["".join(r) for r in grid]


def make_ain_family(dots=0, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left and conn_right:
        for x in range(6, 11):
            grid[6][x] = "#"
        grid[7][6] = grid[7][10] = "#"
        grid[8][7] = grid[8][9] = "#"
        for x in range(16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    elif conn_left:
        for x in range(7, 12):
            grid[5][x] = "#"
        grid[6][6] = grid[6][7] = "#"
        grid[7][6] = grid[7][7] = "#"
        grid[8][7] = grid[8][8] = "#"
        for x in range(0, 12):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for x in range(6, 11):
            grid[4][x] = "#"
        grid[5][5] = grid[5][6] = "#"
        grid[6][6] = grid[6][7] = grid[6][8] = grid[6][9] = "#"
        grid[7][5] = grid[7][6] = "#"
        grid[8][4] = grid[8][5] = "#"
        grid[9][3] = grid[9][4] = "#"
        grid[10][3] = grid[10][4] = "#"
        grid[11][4] = grid[11][5] = "#"
        for x in range(5, 11):
            grid[12][x] = "#"
        if conn_right:
            for x in range(8, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    if dots == 1:
        grid[2][7] = grid[2][8] = "#"
        grid[3][7] = grid[3][8] = "#"
    return ["".join(r) for r in grid]


def make_feh_qaf(is_qaf=False, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if is_qaf:
        grid[3][5] = grid[3][6] = grid[3][9] = grid[3][10] = "#"
    else:
        grid[3][7] = grid[3][8] = "#"
        grid[4][7] = grid[4][8] = "#"
    if conn_left:
        for x in range(6, 10):
            grid[5][x] = "#"
        grid[6][5] = grid[6][10] = "#"
        grid[7][5] = grid[7][10] = "#"
        grid[8][6] = grid[8][9] = "#"
        sx = 0
        ex = 16 if conn_right else 11
        for x in range(sx, ex):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for x in range(8, 12):
            grid[6][x] = "#"
        grid[7][7] = grid[7][12] = "#"
        grid[8][8] = grid[8][12] = "#"
        if is_qaf:
            for y in (9, 10, 11, 12):
                grid[y][3] = grid[y][4] = "#"
                grid[y][11] = grid[y][12] = "#"
            for x in range(4, 12):
                grid[12][x] = "#"
        else:
            for y in (9, 10):
                grid[y][3] = grid[y][4] = "#"
                grid[y][11] = grid[y][12] = "#"
            for x in range(3, 13):
                grid[10][x] = "#"
                grid[11][x] = "#"
        if conn_right:
            for x in range(12, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_kaf_gaf(is_gaf=False, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    # Diagonal top bar
    for k in range(5):
        grid[4 + k][11 - k] = "#"
        grid[4 + k][12 - k] = "#"
    if is_gaf:
        for k in range(4):
            grid[2 + k][11 - k] = "#"
            grid[2 + k][12 - k] = "#"
    if conn_left:
        grid[8][7] = grid[8][8] = "#"
        sx = 0
        ex = 16 if conn_right else 11
        for x in range(sx, ex):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        grid[8][8] = grid[8][9] = "#"
        for y in (9, 10):
            grid[y][3] = grid[y][4] = "#"
            grid[y][11] = grid[y][12] = "#"
        for x in range(3, 13):
            grid[9][x] = "#"
            grid[10][x] = "#"
        if conn_right:
            for x in range(12, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_lam(conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left:
        for y in range(2, 10):
            grid[y][8] = grid[y][9] = "#"
        sx = 0
        ex = 16 if conn_right else 10
        for x in range(sx, ex):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for y in range(2, 12):
            grid[y][10] = grid[y][11] = "#"
        for y in (9, 10, 11):
            grid[y][3] = grid[y][4] = "#"
        for x in range(4, 11):
            grid[11][x] = "#"
            grid[12][x] = "#"
        if conn_right:
            for x in range(11, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_lam_alef(conn_right=False):
    grid = [list("................") for _ in range(16)]
    for i in range(8):
        grid[2 + i][4 + i] = grid[2 + i][5 + i] = "#"
        grid[2 + i][11 - i] = grid[2 + i][12 - i] = "#"
    for x in range(5, 11):
        grid[9][x] = "#"
        grid[10][x] = "#"
    if conn_right:
        for x in range(10, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_meem(conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    for x in range(6, 10):
        grid[6][x] = "#"
        grid[9][x] = "#"
    grid[7][5] = grid[7][10] = "#"
    grid[8][5] = grid[8][10] = "#"
    if conn_left:
        sx = 0
        ex = 16 if conn_right else 11
        for x in range(sx, ex):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for y in range(9, 14):
            grid[y][4] = grid[y][5] = "#"
        if conn_right:
            for x in range(10, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_noon(conn_left=False, conn_right=False):
    if conn_left:
        return make_bowl(dots=1, dot_pos="above", conn_left=True, conn_right=conn_right)
    grid = [list("................") for _ in range(16)]
    grid[4][7] = grid[4][8] = "#"
    grid[5][7] = grid[5][8] = "#"
    for y in (7, 8, 9, 10, 11):
        grid[y][4] = grid[y][5] = "#"
        grid[y][11] = grid[y][12] = "#"
    for x in range(5, 12):
        grid[11][x] = "#"
        grid[12][x] = "#"
    if conn_right:
        for x in range(12, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_waw(conn_right=False):
    grid = [list("................") for _ in range(16)]
    for x in range(7, 11):
        grid[5][x] = "#"
        grid[8][x] = "#"
    grid[6][6] = grid[6][11] = "#"
    grid[7][6] = grid[7][11] = "#"
    grid[9][10] = grid[9][11] = "#"
    grid[10][9] = grid[10][10] = "#"
    grid[11][7] = grid[11][8] = "#"
    grid[12][4] = grid[12][5] = grid[12][6] = "#"
    if conn_right:
        for x in range(11, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_heh(conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left and conn_right:
        for x in range(6, 10):
            grid[5][x] = "#"
            grid[12][x] = "#"
        grid[6][5] = grid[6][10] = "#"
        grid[7][6] = grid[7][9] = "#"
        grid[11][5] = grid[11][10] = "#"
        for x in range(16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    elif conn_left:
        for x in range(6, 10):
            grid[4][x] = "#"
        grid[5][5] = grid[5][10] = "#"
        grid[6][5] = grid[6][10] = "#"
        grid[7][6] = grid[7][11] = "#"
        grid[8][7] = grid[8][11] = "#"
        for x in range(0, 12):
            grid[9][x] = "#"
            grid[10][x] = "#"
    elif conn_right:
        for x in range(6, 10):
            grid[5][x] = "#"
            grid[8][x] = "#"
        grid[6][5] = grid[6][10] = "#"
        grid[7][5] = grid[7][10] = "#"
        for x in range(10, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for x in range(6, 10):
            grid[5][x] = "#"
            grid[10][x] = "#"
        for y in range(6, 10):
            grid[y][5] = grid[y][10] = "#"
    return ["".join(r) for r in grid]


def make_yeh(conn_left=False, conn_right=False):
    if conn_left:
        return make_bowl(dots=2, dot_pos="below", conn_left=True, conn_right=conn_right)
    grid = [list("................") for _ in range(16)]
    for x in range(7, 11):
        grid[5][x] = "#"
    grid[6][6] = "#"
    grid[7][6] = grid[7][7] = "#"
    grid[8][8] = grid[8][9] = grid[8][10] = "#"
    grid[9][11] = "#"
    grid[10][11] = "#"
    grid[11][3] = grid[11][4] = grid[11][10] = "#"
    for x in range(4, 10):
        grid[12][x] = "#"
    if conn_right:
        grid[7][11] = grid[7][12] = "#"
        grid[8][12] = grid[8][13] = "#"
        for x in range(13, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    return ["".join(r) for r in grid]


def populate_persian_art():
    # Override ج/چ/ح/خ cleanly with unified builder
    for (iso, fin, ini, med, dots, pos) in [
        (0xFE9D, 0xFE9E, 0xFE9F, 0xFEA0, 1, "below"),  # ج
        (0xFB7A, 0xFB7B, 0xFB7C, 0xFB7D, 3, "below"),  # چ
        (0xFEA1, 0xFEA2, 0xFEA3, 0xFEA4, 0, "below"),  # ح
        (0xFEA5, 0xFEA6, 0xFEA7, 0xFEA8, 1, "above"),  # خ
    ]:
        GLYPH_ART_16[iso] = make_hah_family(dots, pos, False, False)
        GLYPH_ART_16[fin] = make_hah_family(dots, pos, False, True)
        GLYPH_ART_16[ini] = make_hah_family(dots, pos, True, False)
        GLYPH_ART_16[med] = make_hah_family(dots, pos, True, True)

    for (iso, fin, ini, med, dots, pos) in [
        (0xFE8F, 0xFE90, 0xFE91, 0xFE92, 1, "below"),  # ب
        (0xFB56, 0xFB57, 0xFB58, 0xFB59, 3, "below"),  # پ
        (0xFE95, 0xFE96, 0xFE97, 0xFE98, 2, "above"),  # ت
        (0xFE99, 0xFE9A, 0xFE9B, 0xFE9C, 3, "above"),  # ث
    ]:
        GLYPH_ART_16[iso] = make_bowl(dots, pos, False, False)
        GLYPH_ART_16[fin] = make_bowl(dots, pos, False, True)
        GLYPH_ART_16[ini] = make_bowl(dots, pos, True, False)
        GLYPH_ART_16[med] = make_bowl(dots, pos, True, True)

    for (iso, fin, dots) in [
        (0xFEA9, 0xFEAA, 0),  # د
        (0xFEAB, 0xFEAC, 1),  # ذ
    ]:
        GLYPH_ART_16[iso] = make_dal_family(dots, False)
        GLYPH_ART_16[fin] = make_dal_family(dots, True)

    for (iso, fin, dots) in [
        (0xFEAD, 0xFEAE, 0),  # ر
        (0xFEAF, 0xFEB0, 1),  # ز
        (0xFB8A, 0xFB8B, 3),  # ژ
    ]:
        GLYPH_ART_16[iso] = make_reh_family(dots, False)
        GLYPH_ART_16[fin] = make_reh_family(dots, True)

    for (iso, fin, ini, med, dots) in [
        (0xFEB1, 0xFEB2, 0xFEB3, 0xFEB4, 0),  # س
        (0xFEB5, 0xFEB6, 0xFEB7, 0xFEB8, 3),  # ش
    ]:
        GLYPH_ART_16[iso] = make_seen_family(dots, False, False)
        GLYPH_ART_16[fin] = make_seen_family(dots, False, True)
        GLYPH_ART_16[ini] = make_seen_family(dots, True, False)
        GLYPH_ART_16[med] = make_seen_family(dots, True, True)

    for (iso, fin, ini, med, dots) in [
        (0xFEB9, 0xFEBA, 0xFEBB, 0xFEBC, 0),  # ص
        (0xFEBD, 0xFEBE, 0xFEBF, 0xFEC0, 1),  # ض
    ]:
        GLYPH_ART_16[iso] = make_sad_family(dots, False, False)
        GLYPH_ART_16[fin] = make_sad_family(dots, False, True)
        GLYPH_ART_16[ini] = make_sad_family(dots, True, False)
        GLYPH_ART_16[med] = make_sad_family(dots, True, True)

    for (iso, fin, ini, med, dots) in [
        (0xFEC1, 0xFEC2, 0xFEC3, 0xFEC4, 0),  # ط
        (0xFEC5, 0xFEC6, 0xFEC7, 0xFEC8, 1),  # ظ
    ]:
        GLYPH_ART_16[iso] = make_tah_family(dots, False, False)
        GLYPH_ART_16[fin] = make_tah_family(dots, False, True)
        GLYPH_ART_16[ini] = make_tah_family(dots, True, False)
        GLYPH_ART_16[med] = make_tah_family(dots, True, True)

    for (iso, fin, ini, med, dots) in [
        (0xFEC9, 0xFECA, 0xFECB, 0xFECC, 0),  # ع
        (0xFECD, 0xFECE, 0xFECF, 0xFED0, 1),  # غ
    ]:
        GLYPH_ART_16[iso] = make_ain_family(dots, False, False)
        GLYPH_ART_16[fin] = make_ain_family(dots, False, True)
        GLYPH_ART_16[ini] = make_ain_family(dots, True, False)
        GLYPH_ART_16[med] = make_ain_family(dots, True, True)

    for (iso, fin, ini, med, is_qaf) in [
        (0xFED1, 0xFED2, 0xFED3, 0xFED4, False),  # ف
        (0xFED5, 0xFED6, 0xFED7, 0xFED8, True),   # ق
    ]:
        GLYPH_ART_16[iso] = make_feh_qaf(is_qaf, False, False)
        GLYPH_ART_16[fin] = make_feh_qaf(is_qaf, False, True)
        GLYPH_ART_16[ini] = make_feh_qaf(is_qaf, True, False)
        GLYPH_ART_16[med] = make_feh_qaf(is_qaf, True, True)

    for (iso, fin, ini, med, is_gaf) in [
        (0xFB8E, 0xFB8F, 0xFB90, 0xFB91, False),  # ک
        (0xFB92, 0xFB93, 0xFB94, 0xFB95, True),   # گ
    ]:
        GLYPH_ART_16[iso] = make_kaf_gaf(is_gaf, False, False)
        GLYPH_ART_16[fin] = make_kaf_gaf(is_gaf, False, True)
        GLYPH_ART_16[ini] = make_kaf_gaf(is_gaf, True, False)
        GLYPH_ART_16[med] = make_kaf_gaf(is_gaf, True, True)

    GLYPH_ART_16[0xFEDD] = make_lam(False, False)
    GLYPH_ART_16[0xFEDE] = make_lam(False, True)
    GLYPH_ART_16[0xFEDF] = make_lam(True, False)
    GLYPH_ART_16[0xFEE0] = make_lam(True, True)

    GLYPH_ART_16[0xFEFB] = make_lam_alef(False)
    GLYPH_ART_16[0xFEFC] = make_lam_alef(True)

    GLYPH_ART_16[0xFEE1] = make_meem(False, False)
    GLYPH_ART_16[0xFEE2] = make_meem(False, True)
    GLYPH_ART_16[0xFEE3] = make_meem(True, False)
    GLYPH_ART_16[0xFEE4] = make_meem(True, True)

    GLYPH_ART_16[0xFEE5] = make_noon(False, False)
    GLYPH_ART_16[0xFEE6] = make_noon(False, True)
    GLYPH_ART_16[0xFEE7] = make_noon(True, False)
    GLYPH_ART_16[0xFEE8] = make_noon(True, True)

    GLYPH_ART_16[0xFEED] = make_waw(False)
    GLYPH_ART_16[0xFEEE] = make_waw(True)

    GLYPH_ART_16[0xFEE9] = make_heh(False, False)
    GLYPH_ART_16[0xFEEA] = make_heh(False, True)
    GLYPH_ART_16[0xFEEB] = make_heh(True, False)
    GLYPH_ART_16[0xFEEC] = make_heh(True, True)

    GLYPH_ART_16[0xFBFC] = make_yeh(False, False)
    GLYPH_ART_16[0xFBFD] = make_yeh(False, True)
    GLYPH_ART_16[0xFBFE] = make_yeh(True, False)
    GLYPH_ART_16[0xFBFF] = make_yeh(True, True)

    # Arabic kaf/yeh + alef variants
    for dst, src in [
        (0xFEF1, 0xFBFC), (0xFEF2, 0xFBFD), (0xFEF3, 0xFBFE), (0xFEF4, 0xFBFF),
        (0xFED9, 0xFB8E), (0xFEDA, 0xFB8F), (0xFEDB, 0xFB90), (0xFEDC, 0xFB91),
        (0xFE83, 0xFE81), (0xFE84, 0xFE82), (0xFE87, 0xFE8D), (0xFE88, 0xFE8E),
        (0xFEF5, 0xFEFB), (0xFEF6, 0xFEFC), (0xFEF7, 0xFEFB), (0xFEF8, 0xFEFC),
        (0xFEF9, 0xFEFB), (0xFEFA, 0xFEFC),
    ]:
        GLYPH_ART_16[dst] = GLYPH_ART_16[src]


# Minimal crisp 16x16 ASCII glyphs (positive, clean) so English commands stay clean
ASCII_5X7 = {
    '0': ["01110","10001","10011","10101","11001","10001","01110"],
    '1': ["00100","01100","00100","00100","00100","00100","01110"],
    '2': ["01110","10001","00001","00110","01000","10000","11111"],
    '3': ["11110","00001","00001","01110","00001","00001","11110"],
    '4': ["00010","00110","01010","10010","11111","00010","00010"],
    '5': ["11111","10000","11110","00001","00001","10001","01110"],
    '6': ["01110","10000","11110","10001","10001","10001","01110"],
    '7': ["11111","00001","00010","00100","01000","01000","01000"],
    '8': ["01110","10001","10001","01110","10001","10001","01110"],
    '9': ["01110","10001","10001","01111","00001","00001","01110"],
    'A': ["01110","10001","10001","11111","10001","10001","10001"],
    'B': ["11110","10001","10001","11110","10001","10001","11110"],
    'C': ["01110","10001","10000","10000","10000","10001","01110"],
    'D': ["11110","10001","10001","10001","10001","10001","11110"],
    'E': ["11111","10000","10000","11110","10000","10000","11111"],
    'F': ["11111","10000","10000","11110","10000","10000","10000"],
    'G': ["01110","10001","10000","10111","10001","10001","01110"],
    'H': ["10001","10001","10001","11111","10001","10001","10001"],
    'I': ["01110","00100","00100","00100","00100","00100","01110"],
    'J': ["00111","00010","00010","00010","10010","10010","01100"],
    'K': ["10001","10010","10100","11000","10100","10010","10001"],
    'L': ["10000","10000","10000","10000","10000","10000","11111"],
    'M': ["10001","11011","10101","10101","10001","10001","10001"],
    'N': ["10001","11001","10101","10011","10001","10001","10001"],
    'O': ["01110","10001","10001","10001","10001","10001","01110"],
    'P': ["11110","10001","10001","11110","10000","10000","10000"],
    'Q': ["01110","10001","10001","10001","10101","10010","01101"],
    'R': ["11110","10001","10001","11110","10100","10010","10001"],
    'S': ["01111","10000","10000","01110","00001","00001","11110"],
    'T': ["11111","00100","00100","00100","00100","00100","00100"],
    'U': ["10001","10001","10001","10001","10001","10001","01110"],
    'V': ["10001","10001","10001","10001","10001","01010","00100"],
    'W': ["10001","10001","10001","10101","10101","11011","10001"],
    'X': ["10001","10001","01010","00100","01010","10001","10001"],
    'Y': ["10001","10001","01010","00100","00100","00100","00100"],
    'Z': ["11111","00001","00010","00100","01000","10000","11111"],
    '-': ["00000","00000","00000","11111","00000","00000","00000"],
    '_': ["00000","00000","00000","00000","00000","00000","11111"],
    '/': ["00001","00010","00010","00100","01000","01000","10000"],
    ':': ["00000","00100","00100","00000","00100","00100","00000"],
    '.': ["00000","00000","00000","00000","00000","00100","00100"],
    '!': ["00100","00100","00100","00100","00100","00000","00100"],
    '$': ["00100","01111","10100","01110","00101","11110","00100"],
    '"': ["01010","01010","00000","00000","00000","00000","00000"],
    '#': ["01010","01010","11111","01010","11111","01010","01010"],
    '%': ["11001","11011","00100","01000","11011","10011","00000"],
    '&': ["01100","10010","10100","01000","10101","10010","01101"],
    "'": ["00100","00100","00000","00000","00000","00000","00000"],
    '(': ["00010","00100","01000","01000","01000","00100","00010"],
    ')': ["01000","00100","00010","00010","00010","00100","01000"],
    '*': ["00000","10101","01110","11111","01110","10101","00000"],
    '+': ["00000","00100","00100","11111","00100","00100","00000"],
    ',': ["00000","00000","00000","00000","00110","00100","01000"],
    ';': ["00000","00110","00110","00000","00110","00100","01000"],
    '<': ["00010","00100","01000","10000","01000","00100","00010"],
    '=': ["00000","00000","11111","00000","11111","00000","00000"],
    '>': ["01000","00100","00010","00001","00010","00100","01000"],
    '?': ["01110","10001","00001","00110","00100","00000","00100"],
    '@': ["01110","10001","10111","10101","10111","10000","01110"],
    '[': ["01110","01000","01000","01000","01000","01000","01110"],
    '\\\\': ["10000","01000","00100","00010","00001","00000","00000"],
    ']': ["01110","00010","00010","00010","00010","00010","01110"],
    '^': ["00100","01010","10001","00000","00000","00000","00000"],
    '\`': ["01000","00100","00000","00000","00000","00000","00000"],
    '{': ["00010","00100","00100","01000","00100","00100","00010"],
    '|': ["00100","00100","00100","00100","00100","00100","00100"],
    '}': ["01000","00100","00100","00010","00100","00100","01000"],
    '~': ["00000","00000","01001","10110","00000","00000","00000"],
}

# --- Box-drawing + block-element glyphs (16x16, full-bleed) -----------------
# A terminal font must ship these itself: Android font fallback renders them
# from a proportional font, which shreds TUI frames and progress bars.
BOX_SINGLE = (7, 8)     # 2-cell-thick single line, exactly centred in the cell
BOX_DOUBLE = (6, 9)     # two 1-cell-thick strokes, centred


def _blank_grid():
    return [["." for _ in range(16)] for _ in range(16)]


def _fill(grid, x0, y0, x1, y1):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            grid[y][x] = "#"


def _as_art(grid):
    return ["".join(row) for row in grid]


def _box_glyph(hlines=(), vlines=()):
    """hlines: (x0, x1, y) segments, vlines: (y0, y1, x) segments."""
    g = _blank_grid()
    for x0, x1, y in hlines:
        _fill(g, x0, y, x1, y)
    for y0, y1, x in vlines:
        _fill(g, x, y0, x, y1)
    return _as_art(g)


def _shade_glyph(kind):
    g = _blank_grid()
    for y in range(16):
        for x in range(16):
            if kind == "light":
                on = (x + y) % 4 == 0
            elif kind == "medium":
                on = (x + y) % 2 == 0
            else:
                on = (x + y) % 4 != 3
            if on:
                g[y][x] = "#"
    return _as_art(g)


def build_box_drawing_art():
    t0, t1 = BOX_SINGLE
    d0, d1 = BOX_DOUBLE
    h_full = [(0, 15, y) for y in range(t0, t1 + 1)]
    v_full = [(0, 15, x) for x in range(t0, t1 + 1)]
    dh_full = [(0, 15, y) for y in (d0, d1)]
    dv_full = [(0, 15, x) for x in (d0, d1)]

    art = {
        # single-line junctions
        0x2500: _box_glyph(h_full),                                   # ─
        0x2502: _box_glyph(vlines=v_full),                            # │
        0x250C: _box_glyph([(7, 15, 7), (7, 15, 8)],
                           [(7, 15, 7), (7, 15, 8)]),                 # ┌
        0x2510: _box_glyph([(0, 8, 7), (0, 8, 8)],
                           [(7, 15, 7), (7, 15, 8)]),                 # ┐
        0x2514: _box_glyph([(7, 15, 7), (7, 15, 8)],
                           [(0, 8, 7), (0, 8, 8)]),                   # └
        0x2518: _box_glyph([(0, 8, 7), (0, 8, 8)],
                           [(0, 8, 7), (0, 8, 8)]),                   # ┘
        0x251C: _box_glyph([(7, 15, 7), (7, 15, 8)], v_full),         # ├
        0x2524: _box_glyph([(0, 8, 7), (0, 8, 8)], v_full),           # ┤
        0x252C: _box_glyph(h_full, [(7, 15, 7), (7, 15, 8)]),         # ┬
        0x2534: _box_glyph(h_full, [(0, 8, 7), (0, 8, 8)]),           # ┴
        0x253C: _box_glyph(h_full, v_full),                           # ┼
        # double-line junctions
        0x2550: _box_glyph(dh_full),                                  # ═
        0x2551: _box_glyph(vlines=dv_full),                           # ║
        0x2554: _box_glyph([(6, 15, 6), (9, 15, 9)],
                           [(6, 15, 6), (9, 15, 9)]),                 # ╔
        0x2557: _box_glyph([(0, 9, 6), (0, 6, 9)],
                           [(6, 15, 9), (9, 15, 6)]),                 # ╗
        0x255A: _box_glyph([(6, 15, 9), (9, 15, 6)],
                           [(0, 9, 6), (0, 6, 9)]),                   # ╚
        0x255D: _box_glyph([(0, 9, 9), (0, 6, 6)],
                           [(0, 9, 9), (0, 6, 6)]),                   # ╝
        0x2560: _box_glyph([(6, 15, 6), (9, 15, 9)], dv_full),        # ╠
        0x2563: _box_glyph([(0, 9, 6), (0, 6, 9)], dv_full),          # ╣
        0x2566: _box_glyph(dh_full, [(9, 15, 7), (9, 15, 8)]),        # ╦
        0x2569: _box_glyph(dh_full, [(0, 6, 7), (0, 6, 8)]),          # ╩
        0x256C: _box_glyph(dh_full, dv_full),                         # ╬
        # block elements
        0x2580: _box_glyph([(0, 15, y) for y in range(0, 8)]),        # ▀
        0x2584: _box_glyph([(0, 15, y) for y in range(8, 16)]),       # ▄
        0x2588: _box_glyph([(0, 15, y) for y in range(0, 16)]),       # █
        0x258C: _box_glyph([(0, 7, y) for y in range(0, 16)]),        # ▌
        0x2590: _box_glyph([(8, 15, y) for y in range(0, 16)]),       # ▐
        0x2594: _box_glyph([(0, 15, y) for y in range(0, 2)]),        # ▔
        0x2595: _box_glyph([(14, 15, y) for y in range(0, 16)]),      # ▕
        0x2591: _shade_glyph("light"),                                # ░
        0x2592: _shade_glyph("medium"),                               # ▒
        0x2593: _shade_glyph("dark"),                                 # ▓
    }
    # Lower/left fractional blocks (progress bars, gauge widgets).
    for cp, top in ((0x2581, 15), (0x2582, 14), (0x2583, 13),
                    (0x2585, 11), (0x2586, 10), (0x2587, 9)):
        art[cp] = _box_glyph([(0, 15, y) for y in range(top, 16)])
    for cp, right in ((0x2589, 13), (0x258A, 11), (0x258B, 9),
                      (0x258D, 5), (0x258E, 3), (0x258F, 1)):
        art[cp] = _box_glyph([(0, right, y) for y in range(0, 16)])
    return art



def embed_5x7(pattern):
    rows = ["................"] * 4
    for r in pattern:
        line = "..." + "".join("#" + "#" if c == "1" else ".." for c in r) + "..."
        rows.append(line[:16])
    while len(rows) < 16:
        rows.append("................")
    return rows


def to_negative_block_tile(art):
    """Turn positive 16x16 letter art into a 🅷-style negative squared tile."""
    out = []
    for y in range(16):
        row = []
        for x in range(16):
            # Chamfered rounded square corners
            is_corner = (y in (0, 15) and x in (0, 15))
            if is_corner:
                row.append(".")
            else:
                # Carve out letter pixels inside the solid square tile
                row.append("." if art[y][x] == "#" else "#")
        out.append("".join(row))
    return out


def encode_simple_glyph(art_rows, pad_x=PAD_X, pixel_w=PIXEL_W, pixel_h=PIXEL_H):
    rects = []
    for y_idx, row in enumerate(art_rows):
        x = 0
        while x < 16:
            if row[x] == "#":
                x_end = x + 1
                while x_end < 16 and row[x_end] == "#":
                    x_end += 1
                x0 = pad_x + x * pixel_w
                x1 = pad_x + x_end * pixel_w
                y1 = ASCENT - y_idx * pixel_h
                y0 = y1 - pixel_h
                rects.append((x0, y0, x1, y1))
                x = x_end
            else:
                x += 1

    if not rects:
        return b""

    x_min = min(r[0] for r in rects)
    y_min = min(r[1] for r in rects)
    x_max = max(r[2] for r in rects)
    y_max = max(r[3] for r in rects)

    num_contours = len(rects)
    header = struct.pack(">hhhhh", num_contours, x_min, y_min, x_max, y_max)
    end_pts = b"".join(struct.pack(">H", (i + 1) * 4 - 1) for i in range(num_contours))
    inst_len = struct.pack(">H", 0)

    pts = []
    for (x0, y0, x1, y1) in rects:
        pts.extend([(x0, y0), (x0, y1), (x1, y1), (x1, y0)])

    flags = bytes([0x01] * len(pts))
    xs = bytearray()
    ys = bytearray()
    prev_x = 0
    prev_y = 0
    for (px, py) in pts:
        xs.extend(struct.pack(">h", px - prev_x))
        ys.extend(struct.pack(">h", py - prev_y))
        prev_x = px
        prev_y = py

    raw = header + end_pts + inst_len + flags + bytes(xs) + bytes(ys)
    while len(raw) % 4 != 0:
        raw += b"\\x00"
    return raw


def sfnt_checksum(data):
    padded = data + b"\\x00" * ((4 - len(data) % 4) % 4)
    total = 0
    for i in range(0, len(padded), 4):
        total = (total + struct.unpack(">I", padded[i:i + 4])[0]) & 0xFFFFFFFF
    return total


def build_cmap_format4(cp_to_gid):
    # cmap format 4 only supports BMP <= 0xFFFF
    codes = sorted(c for c in cp_to_gid.keys() if c <= 0xFFFF)
    segs = []
    start = codes[0]
    prev = codes[0]
    prev_gid = cp_to_gid[start]
    for c in codes[1:]:
        gid = cp_to_gid[c]
        if c == prev + 1 and gid == prev_gid + 1:
            prev = c
            prev_gid = gid
        else:
            segs.append((start, prev, (cp_to_gid[start] - start) & 0xFFFF))
            start = c
            prev = c
            prev_gid = gid
    segs.append((start, prev, (cp_to_gid[start] - start) & 0xFFFF))
    segs.append((0xFFFF, 0xFFFF, 1))

    seg_count = len(segs)
    search_range = 2 * (1 << (seg_count.bit_length() - 1))
    entry_selector = (search_range // 2).bit_length() - 1
    range_shift = 2 * seg_count - search_range

    end_codes = b"".join(struct.pack(">H", s[1]) for s in segs)
    start_codes = b"".join(struct.pack(">H", s[0]) for s in segs)
    id_deltas = b"".join(struct.pack(">H", s[2]) for s in segs)
    id_range_off = b"\\x00\\x00" * seg_count

    subtable_body = (
        struct.pack(">HHHH", seg_count * 2, search_range, entry_selector, range_shift)
        + end_codes
        + b"\\x00\\x00"
        + start_codes
        + id_deltas
        + id_range_off
    )
    subtable_len = 6 + len(subtable_body)
    subtable = struct.pack(">HHH", 4, subtable_len, 0) + subtable_body
    return struct.pack(">HH", 0, 1) + struct.pack(">HHI", 3, 1, 12) + subtable


def build_name_table(family_name):
    ps_name = family_name.replace(" ", "") + "-Regular"
    records = [
        (1, family_name),
        (2, "Regular"),
        (3, f"{ps_name}-2.0"),
        (4, f"{family_name} Regular"),
        (5, "Version 2.0"),
        (6, ps_name),
    ]
    storage = bytearray()
    entries = bytearray()
    for name_id, text in records:
        encoded = text.encode("utf-16-be")
        offset = len(storage)
        storage.extend(encoded)
        entries.extend(struct.pack(">HHHHHH", 3, 1, 0x0409, name_id, len(encoded), offset))
    header = struct.pack(">HHH", 0, len(records), 6 + len(entries))
    return header + bytes(entries) + bytes(storage)


def build_ttf(glyph_map, out_path, family_name, pad_x=PAD_X, pixel_w=PIXEL_W,
              bleed=None):
    """Build a monospace TrueType font.

    \`\`bleed\`\` is a set of codepoints (box-drawing / block elements) that must
    touch all four cell edges so grid lines join seamlessly even in the padded
    Block-Tiles profile.
    """
    bleed = bleed or set()
    sorted_cps = sorted(glyph_map.keys())
    cp_to_gid = {cp: idx + 1 for idx, cp in enumerate(sorted_cps)}

    glyf_chunks = [b""]
    loca_offsets = [0, 0]
    hmtx_entries = [(CELL_W, 0)]

    cur_off = 0
    for cp in sorted_cps:
        if cp in bleed:
            gbytes = encode_simple_glyph(glyph_map[cp], pad_x=0, pixel_w=64,
                                         pixel_h=64)
        else:
            gbytes = encode_simple_glyph(glyph_map[cp], pad_x=pad_x,
                                         pixel_w=pixel_w)
        glyf_chunks.append(gbytes)
        cur_off += len(gbytes)
        loca_offsets.append(cur_off)
        hmtx_entries.append((CELL_W, 0))

    glyf = b"".join(glyf_chunks) or b"\\x00\\x00\\x00\\x00"
    loca = b"".join(struct.pack(">I", off) for off in loca_offsets)
    hmtx = b"".join(struct.pack(">Hh", adv, lsb) for adv, lsb in hmtx_entries)
    num_glyphs = len(hmtx_entries)

    head = (
        struct.pack(">IIIIHH", 0x00010000, 0x00020000, 0, 0x5F0F3CF5, 0x000B, UPEM)
        + b"\\x00" * 16
        + struct.pack(">hhhhHHhhh", 0, DESCENT, CELL_W, ASCENT, 0, 8, 2, 1, 0)
    )
    hhea = struct.pack(
        ">IhhhHhhhhhhhhhhhh",
        0x00010000, ASCENT, DESCENT, 0, CELL_W, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, num_glyphs,
    )
    maxp = struct.pack(">IH", 0x00010000, num_glyphs) + b"\\x00" * 26
    os2 = (
        struct.pack(">HhHH", 4, CELL_W, 400, 5)
        + b"\\x00" * 54
        + struct.pack(">HHHhhhHH", 0x0040, 0x0020, 0xFEFF, ASCENT, DESCENT, 0, ASCENT, -DESCENT)
        + b"\\x00" * 18
    )
    post = struct.pack(">IIhhIIIII", 0x00030000, 0, -50, 50, 1, 0, 0, 0, 0)
    cmap = build_cmap_format4(cp_to_gid)
    name = build_name_table(family_name)

    tables = {
        b"OS/2": os2,
        b"cmap": cmap,
        b"glyf": glyf,
        b"head": head,
        b"hhea": hhea,
        b"hmtx": hmtx,
        b"loca": loca,
        b"maxp": maxp,
        b"name": name,
        b"post": post,
    }

    num_tables = len(tables)
    sr = 16 * (1 << (num_tables.bit_length() - 1))
    es = (sr // 16).bit_length() - 1
    rs = num_tables * 16 - sr
    sfnt_header = struct.pack(">IHHHH", 0x00010000, num_tables, sr, es, rs)

    offset = 12 + num_tables * 16
    directory = bytearray()
    body = bytearray()
    head_offset = 0

    for tag in sorted(tables.keys()):
        raw = tables[tag]
        chk = sfnt_checksum(raw)
        if tag == b"head":
            head_offset = offset
        directory.extend(struct.pack(">4sIII", tag, chk, offset, len(raw)))
        padded = raw + b"\\x00" * ((4 - len(raw) % 4) % 4)
        body.extend(padded)
        offset += len(padded)

    full_font = bytearray(sfnt_header + bytes(directory) + bytes(body))
    whole_chk = (0xB1B0AFBA - sfnt_checksum(bytes(full_font))) & 0xFFFFFFFF
    struct.pack_into(">I", full_font, head_offset + 8, whole_chk)

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    with open(out_path, "wb") as f:
        f.write(full_font)
    print(f"Generated {out_path} ({len(full_font)} bytes, {num_glyphs} glyphs)")


def is_persian_tile_cp(cp):
    """Only Persian/Arabic presentation forms and Persian digits become tiles."""
    return (0xFB50 <= cp <= 0xFDFF) or (0xFE70 <= cp <= 0xFEFF) or \\
        (0x06F0 <= cp <= 0x06F9)


if __name__ == "__main__":
    populate_persian_art()

    # Include ASCII letters + digits cleanly
    for ch, pat in ASCII_5X7.items():
        art = embed_5x7(pat)
        GLYPH_ART_16[ord(ch)] = art
        if "A" <= ch <= "Z":
            GLYPH_ART_16[ord(ch.lower())] = art

    # Box-drawing / block elements are drawn edge-to-edge so TUIs keep their grid.
    box_art = build_box_drawing_art()
    GLYPH_ART_16.update(box_art)
    full_bleed = set(box_art)

    # Build 1) Negative Squared Block-Tile Font (style of 🅷🅴🅻🅻🅾)
    block_glyphs = {}
    for cp, art in GLYPH_ART_16.items():
        if is_persian_tile_cp(cp):
            block_glyphs[cp] = to_negative_block_tile(art)
        else:
            block_glyphs[cp] = art

    script_dir = os.path.dirname(os.path.abspath(__file__))
    out_blocks = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
        script_dir, "..", "assets", "SHEN-Persian-Blocks.ttf"
    )
    out_mono = os.path.join(os.path.dirname(out_blocks), "SHEN-Persian-Mono.ttf")

    build_ttf(block_glyphs, out_blocks, "SHEN Persian Blocks", pad_x=32,
              pixel_w=60, bleed=full_bleed)
    build_ttf(GLYPH_ART_16, out_mono, "SHEN Persian Mono", pad_x=0,
              pixel_w=64, bleed=full_bleed)
`,we=`#ifndef SHEN_PERSIAN_SHAPER_H
#define SHEN_PERSIAN_SHAPER_H

#include <stddef.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
  uint32_t base;
  uint32_t iso;
  uint32_t fin;
  uint32_t ini;
  uint32_t med;
  uint8_t joins_right; /* accepts connection from previous char */
  uint8_t joins_left;  /* connects to next char */
} ShenGlyphForm;

static const ShenGlyphForm SHEN_FORMS[] = {
    {0x0621, 0xFE80, 0xFE80, 0xFE80, 0xFE80, 0, 0}, /* HAMZA ء */
    {0x0622, 0xFE81, 0xFE82, 0xFE81, 0xFE82, 1, 0}, /* ALEF MADDA آ */
    {0x0623, 0xFE83, 0xFE84, 0xFE83, 0xFE84, 1, 0}, /* ALEF HAMZA ABOVE أ */
    {0x0624, 0xFE85, 0xFE86, 0xFE85, 0xFE86, 1, 0}, /* WAW HAMZA ؤ */
    {0x0625, 0xFE87, 0xFE88, 0xFE87, 0xFE88, 1, 0}, /* ALEF HAMZA BELOW إ */
    {0x0626, 0xFE89, 0xFE8A, 0xFE8B, 0xFE8C, 1, 1}, /* YEH HAMZA ئ */
    {0x0627, 0xFE8D, 0xFE8E, 0xFE8D, 0xFE8E, 1, 0}, /* ALEF ا */
    {0x0628, 0xFE8F, 0xFE90, 0xFE91, 0xFE92, 1, 1}, /* BEH ب */
    {0x0629, 0xFE93, 0xFE94, 0xFE93, 0xFE94, 1, 0}, /* TEH MARBUTA ة */
    {0x062A, 0xFE95, 0xFE96, 0xFE97, 0xFE98, 1, 1}, /* TEH ت */
    {0x062B, 0xFE99, 0xFE9A, 0xFE9B, 0xFE9C, 1, 1}, /* THEH ث */
    {0x062C, 0xFE9D, 0xFE9E, 0xFE9F, 0xFEA0, 1, 1}, /* JEEM ج */
    {0x062D, 0xFEA1, 0xFEA2, 0xFEA3, 0xFEA4, 1, 1}, /* HAH ح */
    {0x062E, 0xFEA5, 0xFEA6, 0xFEA7, 0xFEA8, 1, 1}, /* KHAH خ */
    {0x062F, 0xFEA9, 0xFEAA, 0xFEA9, 0xFEAA, 1, 0}, /* DAL د */
    {0x0630, 0xFEAB, 0xFEAC, 0xFEAB, 0xFEAC, 1, 0}, /* THAL ذ */
    {0x0631, 0xFEAD, 0xFEAE, 0xFEAD, 0xFEAE, 1, 0}, /* REH ر */
    {0x0632, 0xFEAF, 0xFEB0, 0xFEAF, 0xFEB0, 1, 0}, /* ZAIN ز */
    {0x0633, 0xFEB1, 0xFEB2, 0xFEB3, 0xFEB4, 1, 1}, /* SEEN س */
    {0x0634, 0xFEB5, 0xFEB6, 0xFEB7, 0xFEB8, 1, 1}, /* SHEEN ش */
    {0x0635, 0xFEB9, 0xFEBA, 0xFEBB, 0xFEBC, 1, 1}, /* SAD ص */
    {0x0636, 0xFEBD, 0xFEBE, 0xFEBF, 0xFEC0, 1, 1}, /* DAD ض */
    {0x0637, 0xFEC1, 0xFEC2, 0xFEC3, 0xFEC4, 1, 1}, /* TAH ط */
    {0x0638, 0xFEC5, 0xFEC6, 0xFEC7, 0xFEC8, 1, 1}, /* ZAH ظ */
    {0x0639, 0xFEC9, 0xFECA, 0xFECB, 0xFECC, 1, 1}, /* AIN ع */
    {0x063A, 0xFECD, 0xFECE, 0xFECF, 0xFED0, 1, 1}, /* GHAIN غ */
    {0x0640, 0x0640, 0x0640, 0x0640, 0x0640, 1, 1}, /* TATWEEL ـ */
    {0x0641, 0xFED1, 0xFED2, 0xFED3, 0xFED4, 1, 1}, /* FEH ف */
    {0x0642, 0xFED5, 0xFED6, 0xFED7, 0xFED8, 1, 1}, /* QAF ق */
    {0x0643, 0xFED9, 0xFEDA, 0xFEDB, 0xFEDC, 1, 1}, /* ARABIC KAF ك */
    {0x0644, 0xFEDD, 0xFEDE, 0xFEDF, 0xFEE0, 1, 1}, /* LAM ل */
    {0x0645, 0xFEE1, 0xFEE2, 0xFEE3, 0xFEE4, 1, 1}, /* MEEM م */
    {0x0646, 0xFEE5, 0xFEE6, 0xFEE7, 0xFEE8, 1, 1}, /* NOON ن */
    {0x0647, 0xFEE9, 0xFEEA, 0xFEEB, 0xFEEC, 1, 1}, /* HEH ه */
    {0x0648, 0xFEED, 0xFEEE, 0xFEED, 0xFEEE, 1, 0}, /* WAW و */
    {0x0649, 0xFEEF, 0xFEF0, 0xFEEF, 0xFEF0, 1, 0}, /* ALEF MAKSURA ى */
    {0x064A, 0xFEF1, 0xFEF2, 0xFEF3, 0xFEF4, 1, 1}, /* ARABIC YEH ي */
    {0x067E, 0xFB56, 0xFB57, 0xFB58, 0xFB59, 1, 1}, /* PEH پ */
    {0x0686, 0xFB7A, 0xFB7B, 0xFB7C, 0xFB7D, 1, 1}, /* TCHEH چ */
    {0x0698, 0xFB8A, 0xFB8B, 0xFB8A, 0xFB8B, 1, 0}, /* JEH ژ */
    {0x06A9, 0xFB8E, 0xFB8F, 0xFB90, 0xFB91, 1, 1}, /* KEHEH ک */
    {0x06AF, 0xFB92, 0xFB93, 0xFB94, 0xFB95, 1, 1}, /* GAF گ */
    {0x06CC, 0xFBFC, 0xFBFD, 0xFBFE, 0xFBFF, 1, 1}  /* FARSI YEH ی */
};

static inline const ShenGlyphForm *shen_find_form(uint32_t cp) {
  size_t count = sizeof(SHEN_FORMS) / sizeof(SHEN_FORMS[0]);
  for (size_t i = 0; i < count; i++) {
    if (SHEN_FORMS[i].base == cp) {
      return &SHEN_FORMS[i];
    }
  }
  return NULL;
}

static inline int shen_is_rtl_cp(uint32_t cp) {
  if ((cp >= 0x0600 && cp <= 0x06FF) || (cp >= 0x0750 && cp <= 0x077F) ||
      (cp >= 0x08A0 && cp <= 0x08FF) || (cp >= 0xFB50 && cp <= 0xFDFF) ||
      (cp >= 0xFE70 && cp <= 0xFEFF)) {
    /* Persian/Arabic digits are weak LTR inside RTL runs */
    if ((cp >= 0x0660 && cp <= 0x0669) || (cp >= 0x06F0 && cp <= 0x06F9)) {
      return 0;
    }
    return 1;
  }
  return 0;
}

static inline int shen_is_harakat(uint32_t cp) {
  return (cp >= 0x064B && cp <= 0x065F) || cp == 0x0670;
}

static inline size_t shen_utf8_decode(const char *src, size_t len, uint32_t *out,
                                      size_t max_out) {
  size_t i = 0, n = 0;
  while (i < len && n < max_out) {
    unsigned char c = (unsigned char)src[i];
    uint32_t cp = 0;
    size_t adv = 1;
    if (c < 0x80) {
      cp = c;
    } else if ((c & 0xE0) == 0xC0 && i + 1 < len) {
      cp = ((uint32_t)(c & 0x1F) << 6) | ((unsigned char)src[i + 1] & 0x3F);
      adv = 2;
    } else if ((c & 0xF0) == 0xE0 && i + 2 < len) {
      cp = ((uint32_t)(c & 0x0F) << 12) |
           (((uint32_t)(unsigned char)src[i + 1] & 0x3F) << 6) |
           ((unsigned char)src[i + 2] & 0x3F);
      adv = 3;
    } else if ((c & 0xF8) == 0xF0 && i + 3 < len) {
      cp = ((uint32_t)(c & 0x07) << 18) |
           (((uint32_t)(unsigned char)src[i + 1] & 0x3F) << 12) |
           (((uint32_t)(unsigned char)src[i + 2] & 0x3F) << 6) |
           ((unsigned char)src[i + 3] & 0x3F);
      adv = 4;
    } else {
      cp = 0xFFFD;
    }
    out[n++] = cp;
    i += adv;
  }
  return n;
}

static inline size_t shen_utf8_encode_cp(uint32_t cp, char *dst) {
  if (cp < 0x80) {
    dst[0] = (char)cp;
    return 1;
  } else if (cp < 0x800) {
    dst[0] = (char)(0xC0 | (cp >> 6));
    dst[1] = (char)(0x80 | (cp & 0x3F));
    return 2;
  } else if (cp < 0x10000) {
    dst[0] = (char)(0xE0 | (cp >> 12));
    dst[1] = (char)(0x80 | ((cp >> 6) & 0x3F));
    dst[2] = (char)(0x80 | (cp & 0x3F));
    return 3;
  } else {
    dst[0] = (char)(0xF0 | (cp >> 18));
    dst[1] = (char)(0x80 | ((cp >> 12) & 0x3F));
    dst[2] = (char)(0x80 | ((cp >> 6) & 0x3F));
    dst[3] = (char)(0x80 | (cp & 0x3F));
    return 4;
  }
}

/* Shape logical Persian/Arabic codepoints into Presentation Forms (still logical order) */
static inline size_t shen_shape_logical(const uint32_t *in, size_t len,
                                        uint32_t *out, size_t max_out) {
  size_t n = 0;
  for (size_t i = 0; i < len && n < max_out; i++) {
    uint32_t cur = in[i];
    if (cur == 0x200C || cur == 0x200D || shen_is_harakat(cur)) {
      /* ZWNJ breaks joining; skip emitting zero-width codepoint into fixed cell grid */
      continue;
    }

    const ShenGlyphForm *cur_form = shen_find_form(cur);
    if (!cur_form) {
      out[n++] = cur;
      continue;
    }

    /* Check previous non-harakat character */
    int prev_joins_left = 0;
    for (size_t p = i; p > 0; p--) {
      uint32_t prev = in[p - 1];
      if (shen_is_harakat(prev)) continue;
      if (prev == 0x200C) {
        prev_joins_left = 0;
        break;
      }
      if (prev == 0x200D) {
        prev_joins_left = 1;
        break;
      }
      const ShenGlyphForm *pf = shen_find_form(prev);
      prev_joins_left = (pf && pf->joins_left) ? 1 : 0;
      break;
    }

    /* Handle LAM + ALEF family ligatures */
    if (cur == 0x0644 && i + 1 < len) {
      size_t nxt = i + 1;
      while (nxt < len && shen_is_harakat(in[nxt])) nxt++;
      if (nxt < len) {
        uint32_t a = in[nxt];
        uint32_t lig_iso = 0, lig_fin = 0;
        if (a == 0x0622) { lig_iso = 0xFEF5; lig_fin = 0xFEF6; }
        else if (a == 0x0623) { lig_iso = 0xFEF7; lig_fin = 0xFEF8; }
        else if (a == 0x0625) { lig_iso = 0xFEF9; lig_fin = 0xFEFA; }
        else if (a == 0x0627) { lig_iso = 0xFEFB; lig_fin = 0xFEFC; }
        if (lig_iso != 0) {
          out[n++] = (prev_joins_left && cur_form->joins_right) ? lig_fin : lig_iso;
          i = nxt;
          continue;
        }
      }
    }

    /* Check next non-harakat character */
    int next_joins_right = 0;
    for (size_t q = i + 1; q < len; q++) {
      uint32_t nxt = in[q];
      if (shen_is_harakat(nxt)) continue;
      if (nxt == 0x200C) {
        next_joins_right = 0;
        break;
      }
      if (nxt == 0x200D) {
        next_joins_right = 1;
        break;
      }
      const ShenGlyphForm *nf = shen_find_form(nxt);
      next_joins_right = (nf && nf->joins_right) ? 1 : 0;
      break;
    }

    int conn_prev = (prev_joins_left && cur_form->joins_right);
    int conn_next = (next_joins_right && cur_form->joins_left);

    if (conn_prev && conn_next) out[n++] = cur_form->med;
    else if (conn_prev) out[n++] = cur_form->fin;
    else if (conn_next) out[n++] = cur_form->ini;
    else out[n++] = cur_form->iso;
  }
  return n;
}

static inline uint32_t shen_mirror_bracket(uint32_t cp) {
  switch (cp) {
  case '(': return ')';
  case ')': return '(';
  case '[': return ']';
  case ']': return '[';
  case '{': return '}';
  case '}': return '{';
  case '<': return '>';
  case '>': return '<';
  default: return cp;
  }
}

static inline int shen_is_neutral(uint32_t cp) {
  return cp == ' ' || cp == '\\t' || cp == ',' || cp == '.' || cp == '!' ||
         cp == '?' || cp == ':' || cp == ';' || cp == '-' || cp == '(' ||
         cp == ')' || cp == '[' || cp == ']' || cp == '{' || cp == '}' ||
         cp == 0x060C || cp == 0x061B || cp == 0x061F || cp == 0x00AB ||
         cp == 0x00BB;
}

/* Reorder shaped codepoints to visual LTR grid order for terminal output */
static inline size_t shen_bidi_visual_order(const uint32_t *shaped, size_t len,
                                            uint32_t *visual, size_t max_out) {
  int has_rtl = 0;
  for (size_t i = 0; i < len; i++) {
    if (shen_is_rtl_cp(shaped[i])) {
      has_rtl = 1;
      break;
    }
  }
  if (!has_rtl) {
    size_t n = len < max_out ? len : max_out;
    memcpy(visual, shaped, n * sizeof(uint32_t));
    return n;
  }

  /* Reverse entire line into RTL visual base, then un-reverse embedded LTR runs */
  size_t n = len < max_out ? len : max_out;
  for (size_t i = 0; i < n; i++) {
    visual[i] = shen_mirror_bracket(shaped[n - 1 - i]);
  }

  size_t i = 0;
  while (i < n) {
    uint32_t cp = visual[i];
    int is_ltr_strong =
        (!shen_is_rtl_cp(cp) && !shen_is_neutral(cp)) ||
        (cp >= '0' && cp <= '9') || (cp >= 0x06F0 && cp <= 0x06F9) ||
        (cp >= 0x0660 && cp <= 0x0669);
    if (!is_ltr_strong) {
      i++;
      continue;
    }
    size_t start = i;
    size_t end = i + 1;
    while (end < n) {
      uint32_t c = visual[end];
      if (shen_is_rtl_cp(c)) break;
      if (shen_is_neutral(c)) {
        /* Include neutral only if followed by another LTR strong char */
        size_t look = end + 1;
        int more_ltr = 0;
        while (look < n && shen_is_neutral(visual[look])) look++;
        if (look < n && !shen_is_rtl_cp(visual[look])) more_ltr = 1;
        if (!more_ltr) break;
      }
      end++;
    }
    /* Reverse [start, end) back to LTR order */
    for (size_t l = start, r = end - 1; l < r; l++, r--) {
      uint32_t tmp = visual[l];
      visual[l] = shen_mirror_bracket(visual[r]);
      visual[r] = shen_mirror_bracket(tmp);
    }
    if (start == end - 1) {
      visual[start] = shen_mirror_bracket(visual[start]);
    }
    i = end;
  }

  return n;
}

/* Initial/final forms are horizontal mirror images.  In --logical mode the
 * glyphs are displayed left-to-right, so swap them to keep the pen strokes on
 * the correct side of each letter.  Both members exist in the shipped TTFs. */
static const uint16_t shen_ltr_form_pairs[][2] = {
    {0xFB57, 0xFB58}, {0xFB7B, 0xFB7C}, {0xFB8F, 0xFB90}, {0xFB93, 0xFB94},
    {0xFBFD, 0xFBFE}, {0xFE90, 0xFE91}, {0xFE96, 0xFE97}, {0xFE9A, 0xFE9B},
    {0xFE9E, 0xFE9F}, {0xFEA2, 0xFEA3}, {0xFEA6, 0xFEA7}, {0xFEB2, 0xFEB3},
    {0xFEB6, 0xFEB7}, {0xFEBA, 0xFEBB}, {0xFEBE, 0xFEBF}, {0xFEC2, 0xFEC3},
    {0xFEC6, 0xFEC7}, {0xFECA, 0xFECB}, {0xFECE, 0xFECF}, {0xFED2, 0xFED3},
    {0xFED6, 0xFED7}, {0xFEDA, 0xFEDB}, {0xFEDE, 0xFEDF}, {0xFEE2, 0xFEE3},
    {0xFEE6, 0xFEE7}, {0xFEEA, 0xFEEB}, {0xFEF2, 0xFEF3}};

static inline uint32_t shen_ltr_form(uint32_t cp) {
  for (size_t i = 0; i < sizeof(shen_ltr_form_pairs) / sizeof(shen_ltr_form_pairs[0]); i++) {
    if (cp == shen_ltr_form_pairs[i][0]) return shen_ltr_form_pairs[i][1];
    if (cp == shen_ltr_form_pairs[i][1]) return shen_ltr_form_pairs[i][0];
  }
  return cp;
}

/* Process a single line (without trailing \\n), preserving ANSI CSI sequences */
static inline size_t shen_process_line_ex(const char *line, size_t len,
                                          char *out_utf8, size_t out_cap,
                                          int visual_order) {
  /* Fast path: pure ASCII with no high-bit UTF-8 bytes */
  int has_utf8 = 0;
  for (size_t i = 0; i < len; i++) {
    if ((unsigned char)line[i] >= 0x80) {
      has_utf8 = 1;
      break;
    }
  }
  if (!has_utf8) {
    size_t n = len < out_cap ? len : out_cap;
    memcpy(out_utf8, line, n);
    return n;
  }

  /* Strip/track ANSI sequences or process plain segment */
  uint32_t *raw_cp = (uint32_t *)malloc((len + 4) * sizeof(uint32_t));
  uint32_t *shaped_cp = (uint32_t *)malloc((len + 4) * sizeof(uint32_t));
  uint32_t *visual_cp = (uint32_t *)malloc((len + 4) * sizeof(uint32_t));
  if (!raw_cp || !shaped_cp || !visual_cp) {
    free(raw_cp);
    free(shaped_cp);
    free(visual_cp);
    return 0;
  }

  /* Extract printable text while preserving ANSI SGR codes at segment boundaries */
  size_t written = 0;
  size_t pos = 0;
  while (pos < len) {
    if (line[pos] == '\\x1b' && pos + 1 < len && line[pos + 1] == '[') {
      size_t seq_start = pos;
      pos += 2;
      while (pos < len && (unsigned char)line[pos] >= 0x20 &&
             (unsigned char)line[pos] <= 0x3F) {
        pos++;
      }
      if (pos < len) pos++;
      size_t seq_len = pos - seq_start;
      if (written + seq_len < out_cap) {
        memcpy(out_utf8 + written, line + seq_start, seq_len);
        written += seq_len;
      }
      continue;
    }

    size_t seg_start = pos;
    while (pos < len && !(line[pos] == '\\x1b' && pos + 1 < len && line[pos + 1] == '[')) {
      pos++;
    }
    size_t seg_len = pos - seg_start;
    size_t cp_len = shen_utf8_decode(line + seg_start, seg_len, raw_cp, len + 4);
    size_t sh_len = shen_shape_logical(raw_cp, cp_len, shaped_cp, len + 4);
    /* visual_order = 1: LTR-grid visual order (default RTL terminal layout).
     * visual_order = 0: keep the logical (typed) order, so a long sentence is
     * never read back-to-front and never wraps clause-by-clause in reverse. */
    size_t vis_len;
    if (visual_order) {
      vis_len = shen_bidi_visual_order(shaped_cp, sh_len, visual_cp, len + 4);
    } else {
      vis_len = sh_len < len + 4 ? sh_len : len + 4;
      for (size_t k = 0; k < vis_len; k++)
        visual_cp[k] = shen_ltr_form(shaped_cp[k]);
    }
    for (size_t k = 0; k < vis_len; k++) {
      if (written + 4 >= out_cap) break;
      written += shen_utf8_encode_cp(visual_cp[k], out_utf8 + written);
    }
  }

  free(raw_cp);
  free(shaped_cp);
  free(visual_cp);
  return written;
}

/* Default: full RTL visual reordering (correct on a classic terminal grid). */
static inline size_t shen_process_line(const char *line, size_t len,
                                       char *out_utf8, size_t out_cap) {
  return shen_process_line_ex(line, len, out_utf8, out_cap, 1);
}

/* Logical order: letters keep the order they were typed in.  Handy when the
 * sentence is longer than the terminal width — wrapping then stays in order. */
static inline size_t shen_process_line_logical(const char *line, size_t len,
                                               char *out_utf8, size_t out_cap) {
  return shen_process_line_ex(line, len, out_utf8, out_cap, 0);
}

#endif
`,Te=`#define _XOPEN_SOURCE 600
#include "bitmap_font_8x16.h"
#include "persian_shaper.h"

#include <errno.h>
#include <fcntl.h>
#include <pty.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/ioctl.h>
#include <sys/select.h>
#include <sys/wait.h>
#include <termios.h>
#include <unistd.h>

typedef enum {
  MODE_FONT_SHAPED = 0,
  MODE_ANSI_TILE = 1,
  MODE_BRAILLE_BLOCK = 2,
  MODE_HALF_BLOCK = 3,
  MODE_TILE_WHITE = 4,
  MODE_TILE_GREEN = 5,
  MODE_TILE_CYAN = 6,
  MODE_TEXT_COLOR = 7,
  MODE_TILE_LIME = 8
} ShenRenderMode;

static volatile sig_atomic_t g_winch = 0;
static int g_logical_order = 0;
static int g_master_fd = -1;
static struct termios g_orig_termios;
static int g_termios_saved = 0;

static void on_sigwinch(int sig) {
  (void)sig;
  g_winch = 1;
}

static void restore_terminal(void) {
  if (g_termios_saved) {
    tcsetattr(STDIN_FILENO, TCSAFLUSH, &g_orig_termios);
  }
}

static void print_usage(const char *prog) {
  fprintf(stderr,
          "SHEN Termux Persian Font Injector (shen-tty)\\n"
          "Usage:\\n"
          "  %s [--filter|-f] [--logical] [--tile-white|-w] [--tile-green|-g] [--tile-lime] [--tile-cyan] "
          "[--text-color|--stroke-green] [--ansi-block|-a] [--braille] [--halfblock] "
          "[--] [command [args...]]\\n"
          "  %s --help\\n\\n"
          "Modes:\\n"
          "  (default)      Launch interactive PTY shell with live Persian RTL shaping\\n"
          "  --filter       Filter stdin -> stdout into Presentation Forms + RTL (pair with SHEN-Persian-Blocks.ttf)\\n"
          "  --logical      Keep the typed letter order (no RTL reversal; long lines never wrap backwards)\\n"
          "  --tile-white   White keycap tile, black letter (SHEN-Persian-Blocks.ttf)\\n"
          "  --tile-green   Black keycap tile, neon-green letter (SHEN-Persian-Blocks.ttf)\\n"
          "  --tile-cyan    Cyan keycap tile, black letter (SHEN-Persian-Blocks.ttf)\\n"
          "  --tile-lime    Green keycap tile, black letter (SHEN-Persian-Blocks.ttf)\\n"
          "  --text-color   Alias: --stroke-green. Green letter strokes only, no tile, no border, no background fill.\\n"
          "                 Requires the positive-stroke font: shen-font mono.\\n"
          "  --ansi-block   Single-line inverted keycap tiles via ANSI reverse-video (works on stock fonts)\\n"
          "  --braille      Multi-line Braille dot-matrix fallback\\n"
          "  --halfblock    Multi-line Unicode half-block fallback\\n",
          prog, prog);
}

static void emit_ansi_tiles(const char *visual_utf8, size_t len, int has_nl,
                            FILE *out) {
  size_t cap = len + 1; /* a codepoint is never shorter than one byte */
  uint32_t *cps = (uint32_t *)malloc(cap * sizeof(uint32_t));
  if (!cps) {
    fwrite(visual_utf8, 1, len, out);
    if (has_nl) fputc('\\n', out);
    return;
  }
  size_t n = shen_utf8_decode(visual_utf8, len, cps, cap);
  for (size_t i = 0; i < n; i++) {
    char buf[5];
    size_t blen = shen_utf8_encode_cp(cps[i], buf);
    if (cps[i] == ' ' || cps[i] == '\\t') {
      fwrite(buf, 1, blen, out);
    } else if (shen_is_rtl_cp(cps[i])) {
      fputs("\\x1b[7m", out);
      fwrite(buf, 1, blen, out);
      fputs("\\x1b[0m", out);
    } else {
      fwrite(buf, 1, blen, out);
    }
  }
  free(cps);
  if (has_nl) fputc('\\n', out);
}

static void emit_tile_theme(const char *visual_utf8, size_t len, int has_nl,
                            FILE *out, int green) {
  /* Two keycap presets for SHEN-Persian-Blocks.ttf.  The Blocks face paints
   * the square tile with the *foreground* colour and leaves the letter itself
   * transparent, so the letter shows the cell background:
   *   white: white tile  + black letter
   *   green: black tile  + green letter (card background, brand neon)
   */
  size_t cap = len + 1;
  uint32_t *cps = (uint32_t *)malloc(cap * sizeof(uint32_t));
  if (!cps) {
    fwrite(visual_utf8, 1, len, out);
    if (has_nl) fputc('\\n', out);
    return;
  }
  size_t n = shen_utf8_decode(visual_utf8, len, cps, cap);
  const char *normal = green ? "\\x1b[92;40m" : "\\x1b[97;40m";
  const char *tile = "\\x1b[30;102m";
  fputs(normal, out);
  if (green) {
    int in_tile = 0;
    for (size_t i = 0; i < n; i++) {
      char buf[5];
      size_t blen = shen_utf8_encode_cp(cps[i], buf);
      int want_tile =
          cps[i] != ' ' && cps[i] != '\\t' && shen_is_rtl_cp(cps[i]);
      if (want_tile != in_tile) {
        fputs(want_tile ? tile : normal, out);
        in_tile = want_tile;
      }
      fwrite(buf, 1, blen, out);
    }
  } else {
    for (size_t i = 0; i < n; i++) {
      char buf[5];
      size_t blen = shen_utf8_encode_cp(cps[i], buf);
      fwrite(buf, 1, blen, out);
    }
  }
  fputs("\\x1b[0m", out);
  free(cps);
  if (has_nl) fputc('\\n', out);
}

static void emit_solid_tiles(const char *visual_utf8, size_t len, int has_nl,
                             FILE *out, const char *sgr) {
  fputs(sgr, out);
  fwrite(visual_utf8, 1, len, out);
  fputs("\\x1b[0m", out);
  if (has_nl) fputc('\\n', out);
}

static void emit_text_color(const char *visual_utf8, size_t len, int has_nl, FILE *out) {
  /* Foreground-only ANSI color; terminal background remains untouched. */
  fputs("\\x1b[92m", out);
  fwrite(visual_utf8, 1, len, out);
  fputs("\\x1b[0m", out);
  if (has_nl) fputc('\\n', out);
}

static inline size_t shen_shape_line(const char *line, size_t len, char *out,
                                     size_t cap) {
  return g_logical_order ? shen_process_line_logical(line, len, out, cap)
                         : shen_process_line(line, len, out, cap);
}

static void emit_line(const char *line, size_t len, ShenRenderMode mode,
                      int has_nl, FILE *out) {
  /* Bidirectional reordering can inflate UTF-8 output (e.g. 2-byte Persian
   * letters become 3-byte presentation forms), so never cap at 8 KiB. */
  size_t cap = len * 4 + 64;
  char *shaped_buf = (char *)malloc(cap);
  if (!shaped_buf) return;
  size_t shaped_len = shen_shape_line(line, len, shaped_buf, cap);

  if (mode == MODE_TILE_CYAN || mode == MODE_TILE_LIME) {
    emit_solid_tiles(shaped_buf, shaped_len, has_nl, out,
                     mode == MODE_TILE_CYAN ? "\\x1b[96;40m" : "\\x1b[92;40m");
  } else if (mode == MODE_TEXT_COLOR) {
    emit_text_color(shaped_buf, shaped_len, has_nl, out);
  } else if (mode == MODE_ANSI_TILE) {
    emit_ansi_tiles(shaped_buf, shaped_len, has_nl, out);
  } else if (mode == MODE_TILE_WHITE || mode == MODE_TILE_GREEN) {
    emit_tile_theme(shaped_buf, shaped_len, has_nl, out,
                    mode == MODE_TILE_GREEN);
  } else if (mode == MODE_BRAILLE_BLOCK) {
    shen_render_braille_line(shaped_buf, shaped_len, out);
  } else if (mode == MODE_HALF_BLOCK) {
    shen_render_halfblock_line(shaped_buf, shaped_len, out);
  } else {
    fwrite(shaped_buf, 1, shaped_len, out);
    if (has_nl) fputc('\\n', out);
  }
  free(shaped_buf);
}

static int grow_buffer(char **buf, size_t *cap, size_t need) {
  if (need <= *cap) return 1;
  size_t next = *cap ? *cap : 8192;
  while (next < need) next *= 2;
  char *nb = (char *)realloc(*buf, next);
  if (!nb) return 0;
  *buf = nb;
  *cap = next;
  return 1;
}

static int run_filter_mode(ShenRenderMode mode) {
  size_t cap = 8192;
  size_t len = 0;
  char *buf = (char *)malloc(cap);
  if (!buf) return 1;
  int ch;
  while ((ch = fgetc(stdin)) != EOF) {
    if (ch == '\\n') {
      emit_line(buf, len, mode, 1, stdout);
      fflush(stdout);
      len = 0;
    } else {
      if (!grow_buffer(&buf, &cap, len + 2)) break;
      buf[len++] = (char)ch;
    }
  }
  if (len > 0) {
    emit_line(buf, len, mode, 0, stdout);
    fflush(stdout);
  }
  free(buf);
  return 0;
}

static int has_high_utf8(const char *s, size_t len) {
  for (size_t i = 0; i < len; i++) {
    if ((unsigned char)s[i] >= 0x80) return 1;
  }
  return 0;
}

static int shen_contains(const char *haystack, size_t hlen, const char *needle,
                         size_t nlen) {
  if (nlen == 0 || hlen < nlen) return 0;
  for (size_t i = 0; i <= hlen - nlen; i++) {
    if (memcmp(haystack + i, needle, nlen) == 0) return 1;
  }
  return 0;
}

static int run_pty_mode(int argc, char **argv, int cmd_idx) {
  struct winsize ws;
  if (ioctl(STDIN_FILENO, TIOCGWINSZ, &ws) < 0) {
    ws.ws_row = 24;
    ws.ws_col = 80;
    ws.ws_xpixel = 0;
    ws.ws_ypixel = 0;
  }

  if (isatty(STDIN_FILENO)) {
    if (tcgetattr(STDIN_FILENO, &g_orig_termios) == 0) {
      g_termios_saved = 1;
      atexit(restore_terminal);
      struct termios raw = g_orig_termios;
      raw.c_iflag &= (tcflag_t) ~(ICRNL | IXON);
      raw.c_lflag &= (tcflag_t) ~(ICANON | ECHO | IEXTEN | ISIG);
      raw.c_cc[VMIN] = 1;
      raw.c_cc[VTIME] = 0;
      tcsetattr(STDIN_FILENO, TCSAFLUSH, &raw);
    }
  }

  pid_t pid = forkpty(&g_master_fd, NULL, NULL, &ws);
  if (pid < 0) {
    perror("forkpty");
    return 1;
  }

  if (pid == 0) {
    setenv("SHEN_PERSIAN_ACTIVE", "1", 1);
    if (cmd_idx < argc) {
      execvp(argv[cmd_idx], &argv[cmd_idx]);
      perror("execvp");
    } else {
      const char *shell = getenv("SHELL");
      if (!shell || !*shell) shell = "/bin/sh";
      execl(shell, shell, (char *)NULL);
      perror("execl");
    }
    _exit(127);
  }

  struct sigaction sa;
  memset(&sa, 0, sizeof(sa));
  sa.sa_handler = on_sigwinch;
  sigaction(SIGWINCH, &sa, NULL);

  int alt_screen = 0;
  int stdin_open = 1;
  size_t acc_cap = 8192;
  size_t acc_len = 0;
  char *line_acc = (char *)malloc(acc_cap);
  size_t shaped_cap = 8192;
  char *shaped_buf = (char *)malloc(shaped_cap);
  char scan_tail[8];
  size_t scan_tail_len = 0;
  if (!line_acc || !shaped_buf) {
    free(line_acc);
    free(shaped_buf);
    return 1;
  }

  while (1) {
    if (g_winch) {
      g_winch = 0;
      if (ioctl(STDIN_FILENO, TIOCGWINSZ, &ws) == 0) {
        ioctl(g_master_fd, TIOCSWINSZ, &ws);
      }
    }

    fd_set rfds;
    FD_ZERO(&rfds);
    if (stdin_open) FD_SET(STDIN_FILENO, &rfds);
    FD_SET(g_master_fd, &rfds);
    int maxfd =
        (stdin_open && STDIN_FILENO > g_master_fd ? STDIN_FILENO : g_master_fd) + 1;

    int rc = select(maxfd, &rfds, NULL, NULL, NULL);
    if (rc < 0) {
      if (errno == EINTR) continue;
      break;
    }

    if (stdin_open && FD_ISSET(STDIN_FILENO, &rfds)) {
      char inbuf[1024];
      ssize_t n = read(STDIN_FILENO, inbuf, sizeof(inbuf));
      if (n <= 0) {
        /* /dev/null, a closed pipe or a background job: stop polling stdin
         * but keep draining the pty so \`shen-tty <cmd> < /dev/null\` still
         * prints the child's output instead of exiting silently. */
        stdin_open = 0;
      } else {
        ssize_t off = 0;
        while (off < n) {
          ssize_t w = write(g_master_fd, inbuf + off, (size_t)(n - off));
          if (w <= 0) break;
          off += w;
        }
      }
    }

    if (FD_ISSET(g_master_fd, &rfds)) {
      char outbuf[4096];
      ssize_t n = read(g_master_fd, outbuf, sizeof(outbuf));
      if (n <= 0) break;

      /* Detect alternate buffer switches used by vim / htop / nano. The
       * escape sequence can straddle two read() chunks, so scan the seam. */
      {
        char bridge[16];
        size_t blen = scan_tail_len;
        size_t take = (size_t)n < 8 ? (size_t)n : 8;
        memcpy(bridge, scan_tail, scan_tail_len);
        memcpy(bridge + blen, outbuf, take);
        if (shen_contains(bridge, blen + take, "\\x1b[?1049h", 8)) alt_screen = 1;
        if (shen_contains(bridge, blen + take, "\\x1b[?1049l", 8)) alt_screen = 0;
        scan_tail_len = (size_t)n < 7 ? (size_t)n : 7;
        memcpy(scan_tail, outbuf + (size_t)n - scan_tail_len, scan_tail_len);
      }

      if (alt_screen) {
        if (acc_len > 0) {
          fwrite(line_acc, 1, acc_len, stdout);
          acc_len = 0;
        }
        fwrite(outbuf, 1, (size_t)n, stdout);
        fflush(stdout);
        continue;
      }

      for (ssize_t i = 0; i < n; i++) {
        char c = outbuf[i];
        if (c == '\\n' || c == '\\r') {
          if (acc_len > 0) {
            if (has_high_utf8(line_acc, acc_len)) {
              size_t need = acc_len * 4 + 64;
              if (need > shaped_cap && !grow_buffer(&shaped_buf, &shaped_cap, need)) {
                fwrite(line_acc, 1, acc_len, stdout);
              } else {
                size_t slen = shen_shape_line(line_acc, acc_len, shaped_buf,
                                              shaped_cap);
                fwrite(shaped_buf, 1, slen, stdout);
              }
            } else {
              fwrite(line_acc, 1, acc_len, stdout);
            }
            acc_len = 0;
          }
          fputc(c, stdout);
        } else {
          if (!grow_buffer(&line_acc, &acc_cap, acc_len + 2)) continue;
          line_acc[acc_len++] = c;
          /* Flush interactive prompts immediately when no UTF-8 RTL pending */
          if (i == n - 1 && !has_high_utf8(line_acc, acc_len)) {
            fwrite(line_acc, 1, acc_len, stdout);
            acc_len = 0;
          }
        }
      }
      fflush(stdout);
    }
  }

  if (acc_len > 0) {
    fwrite(line_acc, 1, acc_len, stdout);
    fflush(stdout);
  }
  free(line_acc);
  free(shaped_buf);

  int status = 0;
  waitpid(pid, &status, 0);
  return WIFEXITED(status) ? WEXITSTATUS(status) : 0;
}

int main(int argc, char **argv) {
  int filter_mode = 0;
  ShenRenderMode render_mode = MODE_FONT_SHAPED;
  int cmd_idx = argc;

  for (int i = 1; i < argc; i++) {
    if (strcmp(argv[i], "--filter") == 0 || strcmp(argv[i], "-f") == 0) {
      filter_mode = 1;
    } else if (strcmp(argv[i], "--logical") == 0 ||
               strcmp(argv[i], "--no-reverse") == 0) {
      g_logical_order = 1;
      filter_mode = 1;
    } else if (strcmp(argv[i], "--tile-white") == 0 || strcmp(argv[i], "-w") == 0) {
      filter_mode = 1;
      render_mode = MODE_TILE_WHITE;
    } else if (strcmp(argv[i], "--tile-green") == 0 || strcmp(argv[i], "-g") == 0) {
      filter_mode = 1;
      render_mode = MODE_TILE_GREEN;
    } else if (strcmp(argv[i], "--tile-lime") == 0) {
      filter_mode = 1;
      render_mode = MODE_TILE_LIME;
    } else if (strcmp(argv[i], "--tile-cyan") == 0) {
      filter_mode = 1;
      render_mode = MODE_TILE_CYAN;
    } else if (strcmp(argv[i], "--text-color") == 0 ||
               strcmp(argv[i], "--stroke-green") == 0) {
      filter_mode = 1;
      render_mode = MODE_TEXT_COLOR;
    } else if (strcmp(argv[i], "--ansi-block") == 0 || strcmp(argv[i], "-a") == 0) {
      filter_mode = 1;
      render_mode = MODE_ANSI_TILE;
    } else if (strcmp(argv[i], "--block") == 0 || strcmp(argv[i], "-b") == 0 ||
               strcmp(argv[i], "--braille") == 0) {
      filter_mode = 1;
      render_mode = MODE_BRAILLE_BLOCK;
    } else if (strcmp(argv[i], "--halfblock") == 0) {
      filter_mode = 1;
      render_mode = MODE_HALF_BLOCK;
    } else if (strcmp(argv[i], "--help") == 0 || strcmp(argv[i], "-h") == 0) {
      print_usage(argv[0]);
      return 0;
    } else if (strcmp(argv[i], "--") == 0) {
      if (i + 1 < argc) cmd_idx = i + 1;
      break;
    } else if (argv[i][0] == '-') {
      fprintf(stderr, "%s: unknown option '%s'\\n\\n", argv[0], argv[i]);
      print_usage(argv[0]);
      return 2;
    } else {
      cmd_idx = i;
      break;
    }
  }

  if (filter_mode) {
    return run_filter_mode(render_mode);
  }
  return run_pty_mode(argc, argv, cmd_idx);
}
`,Ee=`#!/bin/sh
# Re-exec under bash: /usr/bin/env does not exist on Termux/Android.
if [ -z "\${BASH_VERSION:-}" ]; then exec bash "$0" "$@"; fi
set -euo pipefail

# Termux's login shell runs with umask 077, which makes dpkg-deb reject the
# staged control directory ("bad permissions 700"). Force sane permissions.
umask 022

REPO_DIR="$(cd "$(dirname "\${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_DIR"

PKG_NAME="shen-persian-injector"
VERSION="2.0.1"
ARCH="\${TERMUX_ARCH:-$(dpkg --print-architecture 2>/dev/null || uname -m)}"
case "$ARCH" in
  x86_64) ARCH="amd64" ;;
  arm64|aarch64) ARCH="aarch64" ;;
  i?86) ARCH="i686" ;;
esac

PREFIX_SUB="data/data/com.termux/files/usr"
STAGE="build/deb-stage"
OUT_DEB="build/\${PKG_NAME}_\${VERSION}_\${ARCH}.deb"

rm -rf "$STAGE"
mkdir -p "$STAGE/DEBIAN" "$STAGE/$PREFIX_SUB/bin" \\
         "$STAGE/$PREFIX_SUB/share/shen-persian"
chmod 755 "$STAGE" "$STAGE/DEBIAN" "$STAGE/$PREFIX_SUB" \\
          "$STAGE/$PREFIX_SUB/bin" "$STAGE/$PREFIX_SUB/share" \\
          "$STAGE/$PREFIX_SUB/share/shen-persian"

[ -x build/shen-tty ] || { echo "build/shen-tty missing; run 'make' first" >&2; exit 1; }

install -m 755 build/shen-tty "$STAGE/$PREFIX_SUB/bin/shen-tty"
install -m 755 termux-pkg/shen-font "$STAGE/$PREFIX_SUB/bin/shen-font"
install -m 644 assets/SHEN-Persian-Blocks.ttf \\
  "$STAGE/$PREFIX_SUB/share/shen-persian/SHEN-Persian-Blocks.ttf"
install -m 644 assets/SHEN-Persian-Mono.ttf \\
  "$STAGE/$PREFIX_SUB/share/shen-persian/SHEN-Persian-Mono.ttf"

cat > "$STAGE/DEBIAN/control" <<EOF
Package: $PKG_NAME
Version: $VERSION
Architecture: $ARCH
Maintainer: SHEN <noreply@github.com>
Depends: bash
Section: utils
Priority: optional
Installed-Size: $(du -sk "$STAGE" | cut -f1)
Description: SHEN Termux Persian Font Injector and RTL PTY Shaper
 Injects a negative-squared Persian block-tile font (style of 🅷🅴🅻🅻🅾)
 and a zero-gap monospace variant, and provides the shen-tty PTY wrapper
 with BiDi shaping plus the shen-font switcher.
EOF

cat > "$STAGE/DEBIAN/postinst" <<'EOF'
#!/data/data/com.termux/files/usr/bin/sh
set -e
FONT_TTF=/data/data/com.termux/files/usr/share/shen-persian/SHEN-Persian-Blocks.ttf
if [ -d "$HOME/.termux" ] || [ -n "\${TERMUX_VERSION:-}" ]; then
  mkdir -p "$HOME/.termux"
  if [ -f "$HOME/.termux/font.ttf" ] && [ ! -f "$HOME/.termux/font.ttf.shen-backup" ]; then
    cp "$HOME/.termux/font.ttf" "$HOME/.termux/font.ttf.shen-backup"
  fi
  cp "$FONT_TTF" "$HOME/.termux/font.ttf"
  command -v termux-reload-settings >/dev/null 2>&1 && termux-reload-settings || true
fi
exit 0
EOF

cat > "$STAGE/DEBIAN/prerm" <<'EOF'
#!/data/data/com.termux/files/usr/bin/sh
set -e
# Only restore on real removal, not during an upgrade.
if [ "\${1:-remove}" = "remove" ] && [ -f "$HOME/.termux/font.ttf.shen-backup" ]; then
  cp "$HOME/.termux/font.ttf.shen-backup" "$HOME/.termux/font.ttf"
  command -v termux-reload-settings >/dev/null 2>&1 && termux-reload-settings || true
fi
exit 0
EOF

chmod 755 "$STAGE/DEBIAN/postinst" "$STAGE/DEBIAN/prerm"

if command -v dpkg-deb >/dev/null 2>&1; then
  dpkg-deb --build "$STAGE" "$OUT_DEB"
  echo "Built package: $OUT_DEB"
else
  echo "dpkg-deb not found; staged package tree at $STAGE"
fi
`,De=`#!/bin/sh
# SHEN™ Termux Persian Font Injector — font switcher
#
# Installed as $PREFIX/bin/shen-font. Works on Termux (Android) and on plain
# Linux terminals that still honour ~/.termux/font.ttf, e.g. Termux:X11 forks.
set -eu

SELF_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd -P)
SHARE_DIR=\${SHEN_SHARE_DIR:-$SELF_DIR/../share/shen-persian}
if [ ! -d "$SHARE_DIR" ]; then
  SHARE_DIR=/data/data/com.termux/files/usr/share/shen-persian
fi

TERMUX_DIR=\${TERMUX_FONT_DIR:-$HOME/.termux}
ACTIVE=$TERMUX_DIR/font.ttf
BACKUP=$ACTIVE.shen-backup

usage() {
  echo "Usage: shen-font {blocks|mono|restore|status}" >&2
}

reload_settings() {
  if command -v termux-reload-settings >/dev/null 2>&1; then
    termux-reload-settings >/dev/null 2>&1 || true
  fi
}

backup_once() {
  if [ -f "$ACTIVE" ] && [ ! -f "$BACKUP" ]; then
    cp "$ACTIVE" "$BACKUP"
    echo "Backed up current font -> $BACKUP"
  fi
}

switch_to() {
  name=$1
  src=$SHARE_DIR/$name
  if [ ! -f "$src" ]; then
    echo "shen-font: missing font file: $src" >&2
    exit 1
  fi
  mkdir -p "$TERMUX_DIR"
  backup_once
  cp "$src" "$ACTIVE"
  reload_settings
  echo "Active Termux font -> $name"
}

case "\${1:-status}" in
  blocks) switch_to SHEN-Persian-Blocks.ttf ;;
  mono) switch_to SHEN-Persian-Mono.ttf ;;
  restore)
    if [ -f "$BACKUP" ]; then
      cp "$BACKUP" "$ACTIVE"
      reload_settings
      echo "Restored backup font from $BACKUP"
    else
      echo "No backup font found at $BACKUP" >&2
      exit 1
    fi
    ;;
  status)
    if [ ! -f "$ACTIVE" ]; then
      echo "No active Termux font at $ACTIVE" >&2
      exit 1
    fi
    for name in SHEN-Persian-Blocks.ttf SHEN-Persian-Mono.ttf; do
      if [ -f "$SHARE_DIR/$name" ] && cmp -s "$ACTIVE" "$SHARE_DIR/$name" 2>/dev/null; then
        echo "Active Termux font -> $name"
        exit 0
      fi
    done
    echo "Active Termux font -> custom ($ACTIVE)"
    ;;
  -h|--help|help) usage ;;
  *) usage; exit 2 ;;
esac
`,C=`#!/usr/bin/env python3
"""Verify the generated SHEN TrueType fonts keep a complete terminal grid.

Runs with the Python standard library only (no fontTools needed):

  * every printable ASCII codepoint exists (shell punctuation used to be missing,
    which forced Android font fallback and broke monospace alignment);
  * box-drawing and block-element glyphs exist and are full-bleed, so TUI frames
    and progress bars tile seamlessly;
  * every advance width equals the 1024-unit cell (true monospace);
  * every glyph stays inside the em box;
  * Block-Tiles Persian forms are inset (chamfered tile) while Mono forms weld
    edge-to-edge (zero-gap joining).
"""

import os
import struct
import sys

UPEM = 1024
ASCENT, DESCENT = 860, -164

BOX_CODEPOINTS = [
    0x2500, 0x2502, 0x250C, 0x2510, 0x2514, 0x2518, 0x251C, 0x2524,
    0x252C, 0x2534, 0x253C, 0x2550, 0x2551, 0x2554, 0x2557, 0x255A,
    0x255D, 0x2560, 0x2563, 0x2566, 0x2569, 0x256C, 0x2580, 0x2581,
    0x2582, 0x2583, 0x2584, 0x2585, 0x2586, 0x2587, 0x2588, 0x2589,
    0x258A, 0x258B, 0x258C, 0x258D, 0x258E, 0x258F, 0x2590, 0x2591,
    0x2592, 0x2593, 0x2594, 0x2595,
]


def fail(msg):
    print("FONT TEST FAILED: " + msg, file=sys.stderr)
    sys.exit(1)


def load_tables(path):
    with open(path, "rb") as fh:
        data = fh.read()
    if len(data) < 12:
        fail(f"{path}: truncated sfnt header")
    version, num = struct.unpack(">IH", data[:6])
    if version not in (0x00010000, 0x4F54544F):
        fail(f"{path}: not a TrueType/OpenType font (sfnt 0x{version:08X})")
    tables = {}
    for i in range(num):
        tag, _cs, off, ln = struct.unpack(">4sIII", data[12 + 16 * i:28 + 16 * i])
        tables[tag.decode("latin-1")] = (off, ln)
    for required in ("head", "hhea", "hmtx", "maxp", "loca", "glyf", "cmap"):
        if required not in tables:
            fail(f"{path}: missing required table '{required}'")
    return data, tables


def parse_cmap(data, tables):
    cmap_off = tables["cmap"][0]
    count = struct.unpack(">H", data[cmap_off + 2:cmap_off + 4])[0]
    sub = None
    for i in range(count):
        pid, eid, off = struct.unpack(
            ">HHI", data[cmap_off + 4 + 8 * i:cmap_off + 12 + 8 * i])
        fmt = struct.unpack(">H", data[cmap_off + off:cmap_off + off + 2])[0]
        if fmt == 4:
            sub = cmap_off + off
    if sub is None:
        fail("font has no format-4 Unicode cmap")
    seg_x2 = struct.unpack(">H", data[sub + 6:sub + 8])[0]
    seg = seg_x2 // 2
    ends = struct.unpack(">%dH" % seg, data[sub + 14:sub + 14 + seg_x2])
    starts = struct.unpack(">%dH" % seg, data[sub + 16 + seg_x2:sub + 16 + 2 * seg_x2])
    delta = struct.unpack(">%dh" % seg, data[sub + 16 + 2 * seg_x2:sub + 16 + 3 * seg_x2])
    range_off = sub + 16 + 3 * seg_x2
    ranges = struct.unpack(">%dH" % seg, data[range_off:range_off + 2 * seg])
    mapping = {}
    for i, (start, end) in enumerate(zip(starts, ends)):
        for cp in range(start, end + 1):
            if cp == 0xFFFF:
                continue
            if ranges[i] == 0:
                gid = (cp + delta[i]) & 0xFFFF
            else:
                addr = range_off + 2 * i + ranges[i] + 2 * (cp - start)
                gid = struct.unpack(">H", data[addr:addr + 2])[0]
                if gid:
                    gid = (gid + delta[i]) & 0xFFFF
            if gid == 0:
                fail("U+%04X maps to .notdef" % cp)
            mapping[cp] = gid
    return mapping


def glyph_bounds(data, tables, mapping):
    head = tables["head"][0]
    index_to_loc = struct.unpack(">h", data[head + 50:head + 52])[0]
    loca = tables["loca"][0]
    glyf = tables["glyf"][0]
    num_glyphs = struct.unpack(
        ">H", data[tables["maxp"][0] + 4:tables["maxp"][0] + 6])[0]
    if index_to_loc == 0:
        offsets = [struct.unpack(">H", data[loca + 2 * i:loca + 2 * i + 2])[0] * 2
                   for i in range(num_glyphs + 1)]
    else:
        offsets = [struct.unpack(">I", data[loca + 4 * i:loca + 4 * i + 4])[0]
                   for i in range(num_glyphs + 1)]
    bounds = {}
    for cp, gid in mapping.items():
        start, end = offsets[gid], offsets[gid + 1]
        if end <= start:
            continue
        bounds[cp] = struct.unpack(">hhhh", data[glyf + start + 2:glyf + start + 10])
    return bounds


def advance_widths(data, tables):
    hhea = tables["hhea"][0]
    num = struct.unpack(">H", data[hhea + 34:hhea + 36])[0]
    hmtx = tables["hmtx"][0]
    return [struct.unpack(">H", data[hmtx + 4 * i:hmtx + 4 * i + 2])[0]
            for i in range(num)]


def check_font(path, tag):
    data, tables = load_tables(path)
    mapping = parse_cmap(data, tables)
    bounds = glyph_bounds(data, tables, mapping)
    advances = advance_widths(data, tables)

    missing_ascii = [cp for cp in range(0x20, 0x7F) if cp not in mapping]
    if missing_ascii:
        fail("%s: missing printable ASCII %s" % (tag, "".join(map(chr, missing_ascii))))

    missing_box = [cp for cp in BOX_CODEPOINTS if cp not in mapping]
    if missing_box:
        fail("%s: missing box/block glyphs %s" % (tag, [hex(c) for c in missing_box]))

    odd_advances = sorted({a for a in advances if a != UPEM})
    if odd_advances:
        fail("%s: non-monospace advances %s" % (tag, odd_advances))

    for cp, (xmin, ymin, xmax, ymax) in bounds.items():
        if xmin < 0 or xmax > UPEM or ymin < DESCENT or ymax > ASCENT:
            fail("%s: U+%04X escapes em box %s" % (tag, cp, (xmin, ymin, xmax, ymax)))

    # Full-bleed glyphs must touch the cell edges exactly.
    for cp in (0x2500, 0x2588):
        b = bounds.get(cp)
        if not b or b[0] != 0 or b[2] != UPEM:
            fail("%s: U+%04X is not horizontally full-bleed (%s)" % (tag, cp, b))
    if 0x2588 in bounds:
        b = bounds[0x2588]
        if b[1] != DESCENT or b[3] != ASCENT:
            fail("%s: U+2588 is not vertically full-bleed (%s)" % (tag, b))
    b = bounds.get(0x2502)
    if not b or b[1] != DESCENT or b[3] != ASCENT:
        fail("%s: U+2502 does not span the full cell height (%s)" % (tag, b))

    # Persian presentation forms.
    forms = [cp for cp in mapping if 0xFE70 <= cp <= 0xFEFF]
    if len(forms) < 100:
        fail("%s: only %d Persian presentation forms" % (tag, len(forms)))
    xs = {(bounds[cp][0], bounds[cp][2]) for cp in forms if cp in bounds}

    if tag == "blocks":
        if xs != {(32, 992)}:
            fail("blocks: Persian tiles must be inset at x=32..992, got %s" % sorted(xs))
    else:
        welded = [cp for cp in forms
                  if cp in bounds and bounds[cp][0] == 0 and bounds[cp][2] == UPEM]
        if not welded:
            fail("mono: no edge-to-edge joining forms (zero-gap broken)")

    print("  %-6s %-34s %3d glyphs, %d Persian forms, %d advanced checks"
          % (tag, os.path.basename(path), len(mapping), len(forms), len(bounds)))


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    assets = os.path.join(root, "assets")
    targets = [
        ("blocks", os.path.join(assets, "SHEN-Persian-Blocks.ttf")),
        ("mono", os.path.join(assets, "SHEN-Persian-Mono.ttf")),
    ]
    if len(sys.argv) > 1:
        targets = [(os.path.basename(p).split("-")[-1].split(".")[0], p)
                   for p in sys.argv[1:]]
    print("==> Verifying TrueType coverage / monospace grid...")
    for tag, path in targets:
        if not os.path.isfile(path):
            fail("missing font asset: " + path)
        check_font(path, "blocks" if "Blocks" in path else "mono")
    print("All font coverage & grid tests passed!")


if __name__ == "__main__":
    main()
`,w=`#!/usr/bin/env bash
set -euo pipefail

BIN="\${1:-./build/shen-tty}"

echo "==> Testing pure ASCII passthrough..."
OUT_ASCII=$(printf 'hello termux 123\\n' | "$BIN" --filter)
[ "$OUT_ASCII" = "hello termux 123" ]

echo "==> Testing shell punctuation passthrough (no fallback glyphs)..."
OUT_PUNCT=$(printf '%s\\n' '?"#%&()*+,-;<=>@[\\]^_\`{|}~$' | "$BIN" --filter)
[ "$OUT_PUNCT" = '?"#%&()*+,-;<=>@[\\]^_\`{|}~$' ]

echo "==> Testing Persian shaping + Lam-Alef ligature + RTL (سلام)..."
OUT_FA=$(printf 'سلام\\n' | "$BIN" --filter)
# Logical: س(FEB3) + لا(FEFC) + م(FEE1) -> Visual RTL: م(FEE1) لا(FEFC) س(FEB3)
EXPECTED=$(python3 -c "print('\\uFEE1\\uFEFC\\uFEB3', end='')")
[ "$OUT_FA" = "$EXPECTED" ]

echo "==> Testing Persian multi-letter joining (تست)..."
OUT_TEST=$(printf 'تست\\n' | "$BIN" --filter)
EXPECTED_TEST=$(python3 -c "print('\\uFE96\\uFEB4\\uFE97', end='')")
[ "$OUT_TEST" = "$EXPECTED_TEST" ]

echo "==> Testing mixed Persian + LTR number preservation..."
OUT_MIX=$(printf 'تست 123\\n' | "$BIN" --filter)
echo "$OUT_MIX" | grep -q "123"

echo "==> Testing ZWNJ breaks joining (می‌خواهم)..."
OUT_ZWNJ=$(python3 -c "import sys; sys.stdout.write('می\\u200cخواهم\\n')" | "$BIN" --filter)
EXPECTED_ZWNJ=$(python3 -c "print('\\uFEE2\\uFEEB\\uFE8D\\uFEEE\\uFEA7\\uFBFD\\uFEE3', end='')")
[ "$OUT_ZWNJ" = "$EXPECTED_ZWNJ" ]

echo "==> Testing single-line ANSI block tiles (--ansi-block)..."
OUT_ANSI=$(printf 'سلام\\n' | "$BIN" --ansi-block)
ANSI_LINES=$(printf '%s\\n' "$OUT_ANSI" | wc -l)
[ "$ANSI_LINES" -eq 1 ]

echo "==> Testing Typewriter Braille Block mode (--braille)..."
OUT_BLK=$(printf 'سلام\\n' | "$BIN" --braille)
LINES=$(printf '%s\\n' "$OUT_BLK" | wc -l)
[ "$LINES" -eq 3 ]

echo "==> Testing Half-Block pixel mode (--halfblock)..."
OUT_HALF=$(printf 'سلام\\n' | "$BIN" --halfblock)
HALF_LINES=$(printf '%s\\n' "$OUT_HALF" | wc -l)
[ "$HALF_LINES" -eq 6 ]

echo "==> Testing long-line handling (no 8 KiB truncation)..."
python3 - "$BIN" <<'PY'
import subprocess
import sys

binp = sys.argv[1]
line = ("سلام دنیا " * 500).rstrip()
out = subprocess.run([binp, "--filter"], input=(line + "\\n").encode(),
                     stdout=subprocess.PIPE, check=True).stdout
assert b"\\xef\\xbf\\xbd" not in out, "output contains U+FFFD (partial UTF-8 cut)"
assert len(out) > 10000, "output truncated at %d bytes" % len(out)
assert out.count(b"\\n") == 1, "unexpected line count"
print("    long line ok: %d bytes" % len(out))
PY

echo "==> Testing UTF-8 boundary safety (byte-at-a-time stdin)..."
python3 - "$BIN" <<'PY'
import subprocess
import sys

binp = sys.argv[1]
payload = "سلام دنیا".encode()
p = subprocess.Popen([binp, "--filter"], stdin=subprocess.PIPE,
                     stdout=subprocess.PIPE)
for byte in payload:
    p.stdin.write(bytes([byte]))
    p.stdin.flush()
p.stdin.close()
chunked = p.stdout.read()
p.wait()
plain = subprocess.run([binp, "--filter"], input=payload,
                       stdout=subprocess.PIPE, check=True).stdout
assert chunked == plain, "byte-split input changed the shaped output"
print("    byte-split ok: %d bytes" % len(chunked))
PY

echo "==> Testing non-TTY command mode (shen-tty CMD < /dev/null)..."
OUT_CMD=$("$BIN" echo hello </dev/null | tr -d '\\r')
[ "$OUT_CMD" = "hello" ]

echo "==> Testing '--' option terminator..."
OUT_DASH=$("$BIN" -- echo hi </dev/null | tr -d '\\r')
[ "$OUT_DASH" = "hi" ]

echo "==> Testing keycap theme presets (--tile-white / --tile-green)..."
WHITE_OUT=$(printf 'سلام\\n' | "$BIN" --tile-white | cat -v)
GREEN_OUT=$(printf 'سلام\\n' | "$BIN" --tile-green | cat -v)
echo "$WHITE_OUT" | grep -q '\\^\\[\\[97;40m'
echo "$GREEN_OUT" | grep -q '\\^\\[\\[92;40m'
echo "$GREEN_OUT" | grep -q '\\^\\[\\[30;102m'
printf 'سلام\\n' | "$BIN" --tile-white | grep -q $'\\x1b\\[0m'

echo "==> Testing cyan tile and text-only color modes..."
CYAN_OUT=$(printf 'سلام\\n' | "$BIN" --tile-cyan | cat -v)
TEXT_OUT=$(printf 'سلام\\n' | "$BIN" --text-color | cat -v)
echo "$CYAN_OUT" | grep -Fq '^[[96;40m'
echo "$TEXT_OUT" | grep -Fq '^[[92m'
echo "$TEXT_OUT" | grep -Fq '^[[0m'
LIME_OUT=$(printf 'سلام\\n' | "$BIN" --tile-lime | cat -v)
echo "$LIME_OUT" | grep -Fq '^[[92;40m'
STROKE_OUT=$(printf 'سلام\\n' | "$BIN" --stroke-green)
[ "$STROKE_OUT" = "$(printf 'سلام\\n' | "$BIN" --text-color)" ]
case "$STROKE_OUT" in *$'\\x1b[48;'*) echo "stroke mode must not set a background" >&2; exit 1;; esac

echo "==> Testing --logical (typed order, no RTL reversal)..."
python3 - "$BIN" <<'PY'
import subprocess
import sys

binp = sys.argv[1]
out = subprocess.run([binp, "--logical"], input="سلام من\\n".encode(),
                     stdout=subprocess.PIPE, check=True).stdout.decode().rstrip("\\n")
assert out.startswith("\\ufeb2\\ufefc\\ufee1"), "logical order should start with mirrored س + لا + م"
assert out[4:6] == "\\ufee2\\ufee7", "من should use mirrored final/initial forms"
plain = subprocess.run([binp, "--filter"], input="سلام\\n".encode(),
                       stdout=subprocess.PIPE, check=True).stdout.decode().rstrip("\\n")
assert out != plain, "logical and visual output must differ"
print("    logical order ok: %r" % out)
PY

echo "==> Testing unknown option reporting..."
set +e
ERR_MSG=$("$BIN" --definitely-not-an-option 2>&1 >/dev/null)
RC=$?
set -e
[ "$RC" -eq 2 ]
echo "$ERR_MSG" | grep -q "unknown option"

echo "All SHEN shaper & block-tile tests passed!"
`,Oe=`build/
*.o
*.deb
shen-tty
.DS_Store
__pycache__/
*.pyc
`,ke=`name: Build & Release SHEN Termux Persian Font Injector

on:
  push:
    branches: [ main ]
    tags: [ "v*" ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Build binary and TTF font
        run: make all

      - name: Run shaper and block-mode tests
        run: make test

      - name: Build .deb package
        run: make deb

      - name: Upload build artifacts
        uses: actions/upload-artifact@v4
        with:
          name: shen-persian-injector-linux
          path: |
            build/shen-tty
            build/*.deb
            assets/SHEN-Persian-Blocks.ttf
            assets/SHEN-Persian-Mono.ttf
`,Ae=Object.assign({"../../repo/LICENSE":ve,"../../repo/Makefile":ye,"../../repo/README.md":be,"../../repo/install.sh":xe,"../../repo/scripts/__pycache__/generate_font.cpython-314.pyc":Se,"../../repo/scripts/generate_font.py":Ce,"../../repo/src/bitmap_font_8x16.h":oe,"../../repo/src/persian_shaper.h":we,"../../repo/src/shen_tty.c":Te,"../../repo/termux-pkg/build-deb.sh":Ee,"../../repo/termux-pkg/shen-font":De,"../../repo/tests/test_font_coverage.py":C,"../../repo/tests/test_shaper.sh":w});function je(){let e=new Map;for(let[t,n]of Object.entries(Ae)){let r=t.replace(/^.*\/repo\//,``),i=r.endsWith(`.sh`)||r.endsWith(`.py`);e.set(r,{path:r,content:n,executable:i})}return e.set(`.gitignore`,{path:`.gitignore`,content:Oe,executable:!1}),e.set(`.github/workflows/release.yml`,{path:`.github/workflows/release.yml`,content:ke,executable:!1}),Array.from(e.values()).sort((e,t)=>e.path.localeCompare(t.path))}function T(e,t,n,r){let i=new TextEncoder().encode(n);e.set(i.slice(0,r),t)}function E(e,t,n,r){T(e,t,n.toString(8).padStart(r-1,`0`)+`\0`,r)}function Me(e,t,n){let r=new Uint8Array(512);T(r,0,`shen-termux-persian-font-injector/${e}`,100),E(r,100,n,8),E(r,108,0,8),E(r,116,0,8),E(r,124,t,12),E(r,136,Math.floor(Date.now()/1e3),12),r.fill(32,148,156),r[156]=48,T(r,257,`ustar\0`,6),T(r,263,`00`,2);let i=0;for(let e=0;e<512;e++)i+=r[e];return T(r,148,i.toString(8).padStart(6,`0`)+`\0 `,8),r}async function Ne(){let e=je(),t=new TextEncoder,n=[];for(let r of e){let e=t.encode(r.content),i=r.executable?493:420;n.push(Me(r.path,e.length,i)),n.push(e);let a=(512-e.length%512)%512;a>0&&n.push(new Uint8Array(a))}for(let[e,t]of[[`assets/SHEN-Persian-Blocks.ttf`,S],[`assets/SHEN-Persian-Mono.ttf`,ae]])try{let r=await fetch(t);if(r.ok){let t=new Uint8Array(await r.arrayBuffer());n.push(Me(e,t.length,420)),n.push(t);let i=(512-t.length%512)%512;i>0&&n.push(new Uint8Array(i))}}catch{}n.push(new Uint8Array(1024));let r=n.reduce((e,t)=>e+t.length,0),i=new Uint8Array(r),a=0;for(let e of n)i.set(e,a),a+=e.length;let o=new Blob([i],{type:`application/x-tar`}),s=URL.createObjectURL(o),c=document.createElement(`a`);c.href=s,c.download=`shen-termux-persian-font-injector.tar`,document.body.appendChild(c),c.click(),document.body.removeChild(c),URL.revokeObjectURL(s)}var Pe=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.jsx=n,e.jsxs=n})),D=e(((e,t)=>{t.exports=Pe()}))(),Fe=[`سلام دنیا`,`تست ترموکس فارسی 2026`,`پژوهش و توسعه گیت‌هاب`,`پکیج نصب شد: /usr/bin/shen-tty`];function Ie({text:e,label:t=`Copy`}){let[n,r]=(0,h.useState)(!1);return(0,D.jsxs)(`button`,{type:`button`,onClick:async()=>{try{await navigator.clipboard.writeText(e),r(!0),setTimeout(()=>r(!1),1600)}catch{}},className:`inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500`,children:[n?(0,D.jsx)(v,{className:`h-3.5 w-3.5 text-emerald-400`}):(0,D.jsx)(y,{className:`h-3.5 w-3.5 text-zinc-400`}),(0,D.jsx)(`span`,{children:n?`Copied`:t})]})}function Le(){let[e,t]=(0,h.useState)(`simulator`),[n,r]=(0,h.useState)(`سلام دنیا`),[i,a]=(0,h.useState)(`block_ttf`),[o,s]=(0,h.useState)(``),[c,l]=(0,h.useState)(se[7]),[u,d]=(0,h.useState)(!1),[f,p]=(0,h.useState)(!1);(0,h.useEffect)(()=>{let e=!0;async function t(){try{let t=new FontFace(`SHENPersianBlocks`,`url(${S})`),n=new FontFace(`SHENPersianMono`,`url(${ae})`),[r,i]=await Promise.all([t.load(),n.load()]);if(!e)return;document.fonts.add(r),document.fonts.add(i),p(!0)}catch{e&&p(!1)}}return t(),()=>{e=!1}},[]);let m=(0,h.useMemo)(()=>je(),[]),[g,_]=(0,h.useState)(()=>m.find(e=>e.path===`scripts/generate_font.py`)?.path??m[0]?.path??`README.md`),v=(0,h.useMemo)(()=>_e(n),[n]),y=(0,h.useMemo)(()=>{let e=o.trim().toLowerCase();return e?se.filter(t=>t.name.toLowerCase().includes(e)||t.base.toString(16).toLowerCase().includes(e)||String.fromCodePoint(t.base).includes(e)):se},[o]),ie=(0,h.useMemo)(()=>m.find(e=>e.path===g)??m[0],[m,g]),oe=async()=>{d(!0);try{await Ne()}finally{d(!1)}},ce=`printf '%s\\n' '${n.replace(/ /g,`‌`)}' | shen-tty ${i===`ansi_tile`?`--ansi-block`:i===`tile_cyan`?`--tile-cyan`:i===`tile_lime`?`--tile-lime`:i===`text_color`?`--stroke-green`:`--filter`}`;return(0,D.jsxs)(`div`,{className:`min-h-screen bg-zinc-950 text-zinc-100 flex flex-col overflow-x-hidden`,children:[(0,D.jsx)(`header`,{className:`border-b border-zinc-800 bg-zinc-950/95 sticky top-0 z-20 backdrop-blur-sm`,children:(0,D.jsxs)(`div`,{className:`mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-4 py-3 sm:px-6 md:flex-nowrap md:py-3.5`,children:[(0,D.jsx)(`a`,{href:`#top`,onClick:e=>{e.preventDefault(),t(`simulator`)},className:`text-sm sm:text-base font-semibold tracking-tight text-zinc-100 whitespace-nowrap shrink-0`,children:`SHΞN™ Termux Persian`}),(0,D.jsxs)(`button`,{type:`button`,onClick:oe,disabled:u,className:`order-2 md:order-3 inline-flex items-center gap-1.5 sm:gap-2 rounded-lg bg-emerald-600 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-500 disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400`,children:[(0,D.jsx)(b,{className:`h-3.5 w-3.5`}),(0,D.jsx)(`span`,{className:`sm:hidden`,children:u?`Packing...`:`Repo (.tar)`}),(0,D.jsx)(`span`,{className:`hidden sm:inline`,children:u?`Packing...`:`Download Repo (.tar)`})]}),(0,D.jsx)(`nav`,{className:`order-3 md:order-2 w-full md:w-auto flex items-center gap-4 sm:gap-6 overflow-x-auto border-t border-zinc-900 pt-2 md:border-t-0 md:pt-0 text-xs sm:text-sm font-medium text-zinc-400`,children:[[`simulator`,`Simulator`],[`glyphs`,`Block Font Matrix`],[`repo`,`Repository`],[`guide`,`Install Guide`]].map(([n,r])=>(0,D.jsx)(`button`,{type:`button`,onClick:()=>t(n),className:`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${e===n?`border-emerald-500 text-zinc-100`:`border-transparent text-zinc-400 hover:text-zinc-200`}`,children:r},n))})]})}),(0,D.jsxs)(`main`,{className:`mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 sm:py-8`,children:[e===`simulator`&&(0,D.jsxs)(`div`,{className:`space-y-6 sm:space-y-8`,children:[(0,D.jsxs)(`section`,{className:`flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between`,children:[(0,D.jsxs)(`div`,{className:`space-y-1.5 min-w-0`,children:[(0,D.jsx)(`p`,{className:`text-xs font-medium text-zinc-400`,children:`1-Cell Negative Squared Block Tiles (🅷 Style) · C99 PTY BiDi Shaper · TrueType Generator`}),(0,D.jsx)(`h1`,{className:`text-xl sm:text-2xl font-semibold tracking-tight text-zinc-100 text-balance`,children:`SHΞN™ Termux Persian Font Injector Workbench`})]}),(0,D.jsx)(`div`,{className:`flex flex-wrap items-center gap-2`,children:Fe.map(e=>(0,D.jsx)(`button`,{type:`button`,onClick:()=>r(e),dir:`rtl`,className:`max-w-full truncate rounded-md border px-2.5 py-1.5 sm:px-3 text-xs transition-colors ${n===e?`border-emerald-500/60 bg-emerald-950/40 text-emerald-300`:`border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700`}`,children:e},e))})]}),(0,D.jsxs)(`section`,{className:`rounded-xl border border-zinc-800 bg-zinc-900/50 p-3.5 sm:p-4 space-y-3`,children:[(0,D.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,D.jsx)(`label`,{htmlFor:`persian-input`,className:`text-xs font-medium text-zinc-400`,children:`Terminal String Input (Persian, Mixed Latin, or Paths)`}),(0,D.jsxs)(`span`,{className:`font-mono text-xs text-zinc-500 tabular-nums`,children:[Array.from(n).length,` chars · `,v.cells.length,` single-line cells`]})]}),(0,D.jsx)(`input`,{id:`persian-input`,type:`text`,dir:`auto`,value:n,onChange:e=>r(e.target.value),placeholder:`متن فارسی یا ترکیبی با کد را اینجا وارد کنید...`,className:`w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none`})]}),(0,D.jsxs)(`section`,{className:`grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 items-stretch`,children:[(0,D.jsxs)(`div`,{className:`min-w-0 lg:col-span-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5 flex flex-col justify-between space-y-4`,children:[(0,D.jsxs)(`div`,{className:`space-y-1`,children:[(0,D.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,D.jsx)(`h2`,{className:`text-sm font-semibold text-zinc-200`,children:`Stock Termux (Default)`}),(0,D.jsx)(`span`,{className:`text-xs font-medium text-red-400`,children:`Broken LTR Grid`})]}),(0,D.jsx)(`p`,{className:`text-xs text-zinc-400`,children:`Raw isolated glyphs printed left-to-right without BiDi or contextual joining.`})]}),(0,D.jsxs)(`div`,{className:`rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 font-mono text-sm overflow-hidden`,children:[(0,D.jsxs)(`div`,{className:`text-xs text-zinc-500 mb-2 truncate`,children:[`$ echo "`,n,`"`]}),(0,D.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,dir:`ltr`,children:v.brokenTermuxCells.length===0?(0,D.jsx)(`span`,{className:`text-zinc-600`,children:`Empty input`}):v.brokenTermuxCells.map((e,t)=>(0,D.jsx)(`span`,{className:`inline-flex h-8 min-w-7 items-center justify-center rounded border border-zinc-800 bg-zinc-900 px-1.5 text-zinc-300`,children:e===` `?`␣`:e},`${t}-${e}`))})]}),(0,D.jsxs)(`p`,{className:`text-xs text-zinc-500`,children:[`Reference Latin style: `,(0,D.jsx)(`span`,{className:`text-zinc-300`,children:`🅷🅴🅻🅻🅾 🆆🅾🆁🅻🅳`})]})]}),(0,D.jsxs)(`div`,{className:`min-w-0 lg:col-span-8 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5 space-y-4 flex flex-col`,children:[(0,D.jsxs)(`div`,{className:`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between`,children:[(0,D.jsxs)(`div`,{className:`min-w-0`,children:[(0,D.jsx)(`h2`,{className:`text-sm font-semibold text-zinc-100`,children:`SHΞN™ Live Terminal Font Output`}),(0,D.jsx)(`p`,{className:`text-xs text-zinc-400 truncate`,children:f?`Rendering with live SHEN-Persian-Blocks.ttf & SHEN-Persian-Mono.ttf`:`Loading compiled TrueType fonts...`})]}),(0,D.jsx)(`div`,{className:`w-full sm:w-auto grid grid-cols-2 sm:grid-cols-6 sm:inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-1`,children:[[`block_ttf`,`White Tile`],[`ansi_tile`,`ANSI Block`],[`mono_ttf`,`Clean Mono`],[`tile_lime`,`Green Tile`],[`tile_cyan`,`Cyan Tile`],[`text_color`,`Green Stroke`]].map(([e,t])=>(0,D.jsx)(`button`,{type:`button`,onClick:()=>a(e),className:`rounded-md px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap truncate ${i===e?`bg-emerald-600 text-zinc-950`:`text-zinc-400 hover:text-zinc-200`}`,children:t},e))})]}),(0,D.jsxs)(`div`,{className:`min-w-0 flex-1 rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 font-mono space-y-4`,children:[(0,D.jsxs)(`div`,{className:`flex items-center justify-between gap-2 border-b border-zinc-900 pb-2 text-xs text-zinc-500`,children:[(0,D.jsxs)(`span`,{className:`min-w-0 flex-1 truncate`,children:[`$ `,ce]}),(0,D.jsx)(Ie,{text:v.visualString,label:`Copy`})]}),i===`block_ttf`&&(0,D.jsxs)(`div`,{className:`space-y-4`,children:[(0,D.jsx)(`div`,{className:`text-xs text-emerald-400`,children:`Live preview rendered directly from assets/SHEN-Persian-Blocks.ttf (1 cell = 1 square tile, zero double-BiDi):`}),(0,D.jsx)(`div`,{dir:`ltr`,className:`terminal-ltr-grid font-shen-blocks overflow-x-auto rounded border border-zinc-800 bg-zinc-900/50 px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none tracking-normal text-zinc-100 select-all whitespace-nowrap`,children:v.cells.length>0?v.cells.map((e,t)=>(0,D.jsx)(`span`,{className:`inline-block`,children:e.char===` `?`\xA0`:e.char},`${t}-${e.hex}`)):(0,D.jsx)(`span`,{className:`text-sm text-zinc-600`,children:`Empty`})}),(0,D.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,dir:`ltr`,children:v.cells.map((e,t)=>(0,D.jsxs)(`div`,{className:`flex flex-col items-center rounded border border-zinc-800 bg-zinc-900/60 px-2 py-1.5 sm:px-2.5 sm:py-2`,children:[(0,D.jsx)(`span`,{className:`font-shen-blocks text-xl sm:text-2xl leading-none text-emerald-300`,children:e.char===` `?` `:e.char}),(0,D.jsx)(`span`,{className:`mt-1 text-[10px] text-zinc-500`,children:e.hex})]},`${t}-${e.hex}`))})]}),i===`ansi_tile`&&(0,D.jsxs)(`div`,{className:`space-y-4`,children:[(0,D.jsx)(`div`,{className:`text-xs text-emerald-400`,children:`Single-line ANSI Reverse-Video (\\x1b[7m...\\x1b[0m) — zero-gap continuous blocks with edge-to-edge strokes:`}),(0,D.jsx)(`div`,{dir:`ltr`,className:`terminal-ltr-grid overflow-x-auto rounded border border-zinc-800 bg-zinc-900/50 px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none tracking-normal select-all whitespace-nowrap`,children:v.cells.map((e,t)=>e.char===` `?(0,D.jsx)(`span`,{className:`inline-block w-[0.55em]`,children:`\xA0`},t):(0,D.jsx)(`span`,{className:`font-shen-mono inline-block bg-zinc-100 text-zinc-950 py-1 sm:py-1.5 px-0 leading-none`,children:e.char},`${t}-${e.hex}`))})]}),i===`tile_lime`&&(0,D.jsxs)(`div`,{className:`space-y-4`,children:[(0,D.jsx)(`div`,{className:`text-xs text-emerald-400`,children:`Green keycap tile with black letter — the white preset with only the tile colour changed.`}),(0,D.jsx)(`div`,{dir:`ltr`,className:`terminal-ltr-grid font-shen-blocks overflow-x-auto px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none text-emerald-300 select-all whitespace-nowrap`,children:v.cells.map((e,t)=>(0,D.jsx)(`span`,{className:`inline-block`,children:e.char},`${t}-${e.hex}`))})]}),i===`tile_cyan`&&(0,D.jsxs)(`div`,{className:`space-y-4`,children:[(0,D.jsx)(`div`,{className:`text-xs text-cyan-400`,children:`Cyan tile glyphs, with the terminal background untouched.`}),(0,D.jsx)(`div`,{dir:`ltr`,className:`terminal-ltr-grid font-shen-blocks overflow-x-auto px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none text-cyan-400 select-all whitespace-nowrap`,children:v.cells.map((e,t)=>(0,D.jsx)(`span`,{className:`inline-block`,children:e.char},`${t}-${e.hex}`))})]}),i===`text_color`&&(0,D.jsxs)(`div`,{className:`space-y-4`,children:[(0,D.jsx)(`div`,{className:`text-xs text-emerald-400`,children:`Green letter strokes only — no keycap, no border, no background fill (SHEN-Persian-Mono.ttf).`}),(0,D.jsx)(`div`,{dir:`ltr`,className:`terminal-ltr-grid font-shen-mono overflow-x-auto px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none text-emerald-400 select-all whitespace-nowrap`,children:v.cells.map((e,t)=>(0,D.jsx)(`span`,{className:`inline-block`,children:e.char},`${t}-${e.hex}`))})]}),i===`mono_ttf`&&(0,D.jsxs)(`div`,{className:`space-y-4`,children:[(0,D.jsx)(`div`,{className:`text-xs text-zinc-400`,children:`Live preview rendered directly from assets/SHEN-Persian-Mono.ttf (positive stroke variant, zero double-BiDi):`}),(0,D.jsx)(`div`,{dir:`ltr`,className:`terminal-ltr-grid font-shen-mono overflow-x-auto rounded border border-zinc-800 bg-zinc-900/50 px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none text-emerald-300 select-all whitespace-nowrap`,children:v.cells.length>0?v.cells.map((e,t)=>(0,D.jsx)(`span`,{className:`inline-block`,children:e.char===` `?`\xA0`:e.char},`${t}-${e.hex}`)):(0,D.jsx)(`span`,{className:`text-sm text-zinc-600`,children:`Empty`})})]})]})]})]}),(0,D.jsxs)(`section`,{className:`rounded-xl border border-zinc-800 bg-zinc-900/30 overflow-hidden`,children:[(0,D.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 px-4 sm:px-5 py-3.5`,children:[(0,D.jsx)(`h2`,{className:`text-sm font-semibold text-zinc-200`,children:`Visual Grid Cell & Presentation Form Breakdown`}),(0,D.jsx)(`span`,{className:`text-xs text-zinc-500`,children:`Left-to-right terminal emission order`})]}),(0,D.jsx)(`div`,{className:`overflow-x-auto`,children:(0,D.jsxs)(`table`,{className:`w-full text-left text-xs`,children:[(0,D.jsx)(`thead`,{className:`border-b border-zinc-800 bg-zinc-900/60 text-zinc-400`,children:(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`th`,{className:`px-4 py-2.5 font-medium`,children:`Cell`}),(0,D.jsx)(`th`,{className:`px-4 py-2.5 font-medium`,children:`Block Tile`}),(0,D.jsx)(`th`,{className:`px-4 py-2.5 font-medium`,children:`Glyph`}),(0,D.jsx)(`th`,{className:`px-4 py-2.5 font-medium`,children:`Codepoint`}),(0,D.jsx)(`th`,{className:`px-4 py-2.5 font-medium text-right`,children:`Contextual Form`})]})}),(0,D.jsx)(`tbody`,{className:`divide-y divide-zinc-800/70`,children:v.cells.map((e,t)=>(0,D.jsxs)(`tr`,{className:`hover:bg-zinc-900/40`,children:[(0,D.jsx)(`td`,{className:`px-4 py-2.5 font-mono text-zinc-500 tabular-nums`,children:t+1}),(0,D.jsx)(`td`,{className:`font-shen-blocks px-4 py-2 text-2xl leading-none text-zinc-100`,children:e.char===` `?` `:e.char}),(0,D.jsx)(`td`,{className:`px-4 py-2.5 text-base text-zinc-300`,children:e.char===` `?`Space`:e.char}),(0,D.jsx)(`td`,{className:`px-4 py-2.5 font-mono text-emerald-400`,children:e.hex}),(0,D.jsxs)(`td`,{className:`px-4 py-2.5 text-right text-zinc-300`,children:[e.formKind,(ue.has(e.codePoint),``)]})]},`${t}-${e.hex}`))})]})})]})]}),e===`glyphs`&&(0,D.jsxs)(`div`,{className:`space-y-6`,children:[(0,D.jsxs)(`div`,{className:`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between`,children:[(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`h1`,{className:`text-xl font-semibold text-zinc-100`,children:`Block-Tile Font Glyph Matrix (SHEN-Persian-Blocks.ttf)`}),(0,D.jsx)(`p`,{className:`text-xs text-zinc-400 mt-1`,children:`Every Persian Presentation Form renders inside a 1024×1024 chamfered square block tile with aligned row 9–10 connectors.`})]}),(0,D.jsxs)(`div`,{className:`relative w-full sm:w-72`,children:[(0,D.jsx)(re,{className:`pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-500`}),(0,D.jsx)(`input`,{type:`text`,value:o,onChange:e=>s(e.target.value),placeholder:`Filter letter or hex (e.g. گ, fe8f)...`,className:`w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2 pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none`})]})]}),(0,D.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-12`,children:[(0,D.jsx)(`div`,{className:`min-w-0 lg:col-span-5 rounded-xl border border-zinc-800 bg-zinc-900/30 p-3 max-h-[340px] lg:max-h-[540px] overflow-y-auto`,children:(0,D.jsx)(`div`,{className:`grid grid-cols-2 gap-2 sm:grid-cols-3`,children:y.map(e=>{let t=c.base===e.base;return(0,D.jsxs)(`button`,{type:`button`,onClick:()=>l(e),className:`flex items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors ${t?`border-emerald-500 bg-emerald-950/30 text-zinc-100`:`border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700`}`,children:[(0,D.jsx)(`span`,{className:`text-lg`,children:String.fromCodePoint(e.base)}),(0,D.jsx)(`span`,{className:`font-mono text-[11px] text-zinc-500`,children:e.base.toString(16).toUpperCase()})]},e.base)})})}),(0,D.jsxs)(`div`,{className:`min-w-0 lg:col-span-7 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-6 space-y-6`,children:[(0,D.jsxs)(`div`,{className:`flex items-center justify-between border-b border-zinc-800 pb-4`,children:[(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`h2`,{className:`text-lg font-semibold text-zinc-100`,children:c.name}),(0,D.jsxs)(`p`,{className:`text-xs text-zinc-400 mt-0.5`,children:[`Base U+`,c.base.toString(16).toUpperCase(),` · Joins Right:`,` `,c.joinsRight?`Yes`:`No`,` · Joins Left:`,` `,c.joinsLeft?`Yes`:`No`]})]}),(0,D.jsx)(ne,{className:`h-5 w-5 text-zinc-500`})]}),(0,D.jsx)(`div`,{className:`grid grid-cols-2 gap-4 sm:grid-cols-4`,children:[[`Isolated`,c.iso],[`Initial`,c.ini],[`Medial`,c.med],[`Final`,c.fin]].map(([e,t])=>(0,D.jsxs)(`div`,{className:`flex flex-col items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950 p-4`,children:[(0,D.jsx)(`span`,{className:`text-xs font-medium text-zinc-400`,children:e}),(0,D.jsx)(`div`,{className:`font-shen-blocks flex h-20 w-20 items-center justify-center rounded border border-zinc-800 bg-zinc-900/50 text-6xl leading-none text-zinc-100`,children:String.fromCodePoint(t)}),(0,D.jsxs)(`div`,{className:`text-center`,children:[(0,D.jsx)(`div`,{className:`text-base text-zinc-300`,children:String.fromCodePoint(t)}),(0,D.jsxs)(`div`,{className:`font-mono text-[11px] text-emerald-400`,children:[`U+`,t.toString(16).toUpperCase()]})]})]},e))})]})]})]}),e===`repo`&&(0,D.jsxs)(`div`,{className:`space-y-6`,children:[(0,D.jsxs)(`div`,{className:`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between`,children:[(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`h1`,{className:`text-xl font-semibold text-zinc-100`,children:`GitHub Repository Source Tree`}),(0,D.jsxs)(`p`,{className:`text-xs text-zinc-400 mt-1`,children:[m.length,` source files + pre-compiled`,` `,(0,D.jsx)(`code`,{className:`text-zinc-300`,children:`SHEN-Persian-Blocks.ttf`}),` &`,` `,(0,D.jsx)(`code`,{className:`text-zinc-300`,children:`SHEN-Persian-Mono.ttf`}),`.`]})]}),(0,D.jsxs)(`button`,{type:`button`,onClick:oe,className:`inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-100 hover:bg-zinc-800 whitespace-nowrap shrink-0`,children:[(0,D.jsx)(b,{className:`h-3.5 w-3.5 text-emerald-400`}),(0,D.jsx)(`span`,{children:`Download Complete Repo (.tar)`})]})]}),(0,D.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-12`,children:[(0,D.jsxs)(`aside`,{className:`min-w-0 lg:col-span-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-3 space-y-1 max-h-[320px] lg:max-h-none overflow-y-auto`,children:[(0,D.jsxs)(`div`,{className:`flex items-center gap-2 px-2 py-1.5 text-xs font-medium text-zinc-400`,children:[(0,D.jsx)(te,{className:`h-4 w-4 text-emerald-400`}),(0,D.jsx)(`span`,{className:`truncate`,children:`shen-termux-persian-font-injector`})]}),m.map(e=>{let t=e.path===ie?.path;return(0,D.jsxs)(`button`,{type:`button`,onClick:()=>_(e.path),className:`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left font-mono text-xs transition-colors ${t?`bg-emerald-950/50 text-emerald-300`:`text-zinc-300 hover:bg-zinc-800/70`}`,children:[(0,D.jsxs)(`span`,{className:`flex items-center gap-2 truncate`,children:[(0,D.jsx)(ee,{className:`h-3.5 w-3.5 shrink-0 text-zinc-500`}),(0,D.jsx)(`span`,{className:`truncate`,children:e.path})]}),e.executable&&(0,D.jsx)(`span`,{className:`text-[10px] text-zinc-500 shrink-0`,children:`+x`})]},e.path)})]}),(0,D.jsxs)(`div`,{className:`min-w-0 lg:col-span-8 rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden flex flex-col`,children:[(0,D.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/60 px-4 py-3`,children:[(0,D.jsx)(`span`,{className:`min-w-0 flex-1 truncate font-mono text-xs text-zinc-200`,children:ie?.path}),ie&&(0,D.jsx)(Ie,{text:ie.content,label:`Copy File`})]}),(0,D.jsx)(`pre`,{className:`max-h-[600px] overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-300`,children:ie?.content})]})]})]}),e===`guide`&&(0,D.jsxs)(`div`,{className:`mx-auto max-w-4xl space-y-5 sm:space-y-6`,children:[(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`h1`,{className:`text-lg sm:text-xl font-semibold text-zinc-100`,children:`Termux One-Step Installation & Font Switcher`}),(0,D.jsx)(`p`,{className:`text-xs text-zinc-400 mt-1`,children:`Install directly from GitHub inside Termux or Linux, or download the standalone source tarball.`})]}),(0,D.jsxs)(`div`,{className:`space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5`,children:[(0,D.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,D.jsxs)(`h2`,{className:`text-sm font-semibold text-zinc-100 flex items-center gap-2`,children:[(0,D.jsx)(x,{className:`h-4 w-4 text-emerald-400 shrink-0`}),(0,D.jsx)(`span`,{children:`01. One-Liner Install in Termux (Recommended)`})]}),(0,D.jsx)(Ie,{text:`curl -fsSL https://raw.githubusercontent.com/aishervin/Termux-Persian-Font-Injector/main/install.sh | bash`})]}),(0,D.jsx)(`pre`,{className:`overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 font-mono text-xs leading-relaxed text-zinc-300`,children:`curl -fsSL https://raw.githubusercontent.com/aishervin/Termux-Persian-Font-Injector/main/install.sh | bash`})]}),(0,D.jsxs)(`div`,{className:`space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5`,children:[(0,D.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,D.jsx)(`h2`,{className:`text-sm font-semibold text-zinc-100`,children:`02. Clone & Install Locally`}),(0,D.jsx)(Ie,{text:`git clone https://github.com/aishervin/Termux-Persian-Font-Injector.git
cd Termux-Persian-Font-Injector
bash install.sh
shen-font mono   # or: shen-font blocks`})]}),(0,D.jsx)(`pre`,{className:`overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 font-mono text-xs leading-relaxed text-zinc-300`,children:`git clone https://github.com/aishervin/Termux-Persian-Font-Injector.git
cd Termux-Persian-Font-Injector
bash install.sh
shen-font mono   # or: shen-font blocks`})]}),(0,D.jsxs)(`div`,{className:`space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5`,children:[(0,D.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,D.jsx)(`h2`,{className:`text-sm font-semibold text-zinc-100`,children:`03. Build Installable Termux .deb Package`}),(0,D.jsx)(Ie,{text:`make -C repo deb
pkg install ./repo/build/shen-persian-injector_*.deb`})]}),(0,D.jsx)(`pre`,{className:`overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 font-mono text-xs leading-relaxed text-zinc-300`,children:`make -C repo deb
pkg install ./repo/build/shen-persian-injector_*.deb`})]})]})]})]})}(0,ie.createRoot)(document.getElementById(`root`)).render((0,D.jsx)(Le,{}));