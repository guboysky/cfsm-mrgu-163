import { ApiError, routeNodeId, themeApi, themeRoute, watchNodes } from "./cfsm-adapter.js";
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e2, t2) => () => (t2 || (e2((t2 = { exports: {} }).exports, t2), e2 = null), t2.exports), s = (e2, i2, o2, s2) => {
  if (i2 && typeof i2 == `object` || typeof i2 == `function`) for (var c2 = r(i2), l2 = 0, u2 = c2.length, d2; l2 < u2; l2++) d2 = c2[l2], !a.call(e2, d2) && d2 !== o2 && t(e2, d2, { get: ((e3) => i2[e3]).bind(null, d2), enumerable: !(s2 = n(i2, d2)) || s2.enumerable });
  return e2;
}, c = (n2, r2, o2) => (o2 = n2 == null ? {} : e(i(n2)), s(r2 || !n2 || !n2.__esModule || !a.call(n2, `default`) ? t(o2, `default`, { value: n2, enumerable: true }) : o2, n2));
(function() {
  let e2 = document.createElement(`link`).relList;
  if (e2 && e2.supports && e2.supports(`modulepreload`)) return;
  for (let e3 of document.querySelectorAll(`link[rel="modulepreload"]`)) n2(e3);
  new MutationObserver((e3) => {
    for (let t3 of e3) if (t3.type === `childList`) for (let e4 of t3.addedNodes) e4.tagName === `LINK` && e4.rel === `modulepreload` && n2(e4);
  }).observe(document, { childList: true, subtree: true });
  function t2(e3) {
    let t3 = {};
    return e3.integrity && (t3.integrity = e3.integrity), e3.referrerPolicy && (t3.referrerPolicy = e3.referrerPolicy), t3.credentials = e3.crossOrigin === `use-credentials` ? `include` : e3.crossOrigin === `anonymous` ? `omit` : `same-origin`, t3;
  }
  function n2(e3) {
    if (e3.ep) return;
    e3.ep = true;
    let n3 = t2(e3);
    fetch(e3.href, n3);
  }
})();
var l = o(((e2) => {
  var t2 = Symbol.for(`react.transitional.element`), n2 = Symbol.for(`react.portal`), r2 = Symbol.for(`react.fragment`), i2 = Symbol.for(`react.strict_mode`), a2 = Symbol.for(`react.profiler`), o2 = Symbol.for(`react.consumer`), s2 = Symbol.for(`react.context`), c2 = Symbol.for(`react.forward_ref`), l2 = Symbol.for(`react.suspense`), u2 = Symbol.for(`react.memo`), d2 = Symbol.for(`react.lazy`), f2 = Symbol.for(`react.activity`), p2 = Symbol.iterator;
  function m2(e3) {
    return typeof e3 != `object` || !e3 ? null : (e3 = p2 && e3[p2] || e3[`@@iterator`], typeof e3 == `function` ? e3 : null);
  }
  var h2 = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, g2 = Object.assign, _2 = {};
  function v2(e3, t3, n3) {
    this.props = e3, this.context = t3, this.refs = _2, this.updater = n3 || h2;
  }
  v2.prototype.isReactComponent = {}, v2.prototype.setState = function(e3, t3) {
    if (typeof e3 != `object` && typeof e3 != `function` && e3 != null) throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);
    this.updater.enqueueSetState(this, e3, t3, `setState`);
  }, v2.prototype.forceUpdate = function(e3) {
    this.updater.enqueueForceUpdate(this, e3, `forceUpdate`);
  };
  function y2() {
  }
  y2.prototype = v2.prototype;
  function b2(e3, t3, n3) {
    this.props = e3, this.context = t3, this.refs = _2, this.updater = n3 || h2;
  }
  var x2 = b2.prototype = new y2();
  x2.constructor = b2, g2(x2, v2.prototype), x2.isPureReactComponent = true;
  var ee2 = Array.isArray;
  function S2() {
  }
  var C2 = { H: null, A: null, T: null, S: null }, te2 = Object.prototype.hasOwnProperty;
  function ne2(e3, n3, r3) {
    var i3 = r3.ref;
    return { $$typeof: t2, type: e3, key: n3, ref: i3 === void 0 ? null : i3, props: r3 };
  }
  function w2(e3, t3) {
    return ne2(e3.type, t3, e3.props);
  }
  function T2(e3) {
    return typeof e3 == `object` && !!e3 && e3.$$typeof === t2;
  }
  function re2(e3) {
    var t3 = { "=": `=0`, ":": `=2` };
    return `$` + e3.replace(/[=:]/g, function(e4) {
      return t3[e4];
    });
  }
  var ie2 = /\/+/g;
  function E2(e3, t3) {
    return typeof e3 == `object` && e3 && e3.key != null ? re2(`` + e3.key) : t3.toString(36);
  }
  function ae2(e3) {
    switch (e3.status) {
      case `fulfilled`:
        return e3.value;
      case `rejected`:
        throw e3.reason;
      default:
        switch (typeof e3.status == `string` ? e3.then(S2, S2) : (e3.status = `pending`, e3.then(function(t3) {
          e3.status === `pending` && (e3.status = `fulfilled`, e3.value = t3);
        }, function(t3) {
          e3.status === `pending` && (e3.status = `rejected`, e3.reason = t3);
        })), e3.status) {
          case `fulfilled`:
            return e3.value;
          case `rejected`:
            throw e3.reason;
        }
    }
    throw e3;
  }
  function oe2(e3, r3, i3, a3, o3) {
    var s3 = typeof e3;
    (s3 === `undefined` || s3 === `boolean`) && (e3 = null);
    var c3 = false;
    if (e3 === null) c3 = true;
    else switch (s3) {
      case `bigint`:
      case `string`:
      case `number`:
        c3 = true;
        break;
      case `object`:
        switch (e3.$$typeof) {
          case t2:
          case n2:
            c3 = true;
            break;
          case d2:
            return c3 = e3._init, oe2(c3(e3._payload), r3, i3, a3, o3);
        }
    }
    if (c3) return o3 = o3(e3), c3 = a3 === `` ? `.` + E2(e3, 0) : a3, ee2(o3) ? (i3 = ``, c3 != null && (i3 = c3.replace(ie2, `$&/`) + `/`), oe2(o3, r3, i3, ``, function(e4) {
      return e4;
    })) : o3 != null && (T2(o3) && (o3 = w2(o3, i3 + (o3.key == null || e3 && e3.key === o3.key ? `` : (`` + o3.key).replace(ie2, `$&/`) + `/`) + c3)), r3.push(o3)), 1;
    c3 = 0;
    var l3 = a3 === `` ? `.` : a3 + `:`;
    if (ee2(e3)) for (var u3 = 0; u3 < e3.length; u3++) a3 = e3[u3], s3 = l3 + E2(a3, u3), c3 += oe2(a3, r3, i3, s3, o3);
    else if (u3 = m2(e3), typeof u3 == `function`) for (e3 = u3.call(e3), u3 = 0; !(a3 = e3.next()).done; ) a3 = a3.value, s3 = l3 + E2(a3, u3++), c3 += oe2(a3, r3, i3, s3, o3);
    else if (s3 === `object`) {
      if (typeof e3.then == `function`) return oe2(ae2(e3), r3, i3, a3, o3);
      throw r3 = String(e3), Error(`Objects are not valid as a React child (found: ` + (r3 === `[object Object]` ? `object with keys {` + Object.keys(e3).join(`, `) + `}` : r3) + `). If you meant to render a collection of children, use an array instead.`);
    }
    return c3;
  }
  function se2(e3, t3, n3) {
    if (e3 == null) return e3;
    var r3 = [], i3 = 0;
    return oe2(e3, r3, ``, ``, function(e4) {
      return t3.call(n3, e4, i3++);
    }), r3;
  }
  function ce2(e3) {
    if (e3._status === -1) {
      var t3 = e3._result;
      t3 = t3(), t3.then(function(t4) {
        (e3._status === 0 || e3._status === -1) && (e3._status = 1, e3._result = t4);
      }, function(t4) {
        (e3._status === 0 || e3._status === -1) && (e3._status = 2, e3._result = t4);
      }), e3._status === -1 && (e3._status = 0, e3._result = t3);
    }
    if (e3._status === 1) return e3._result.default;
    throw e3._result;
  }
  var D2 = typeof reportError == `function` ? reportError : function(e3) {
    if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
      var t3 = new window.ErrorEvent(`error`, { bubbles: true, cancelable: true, message: typeof e3 == `object` && e3 && typeof e3.message == `string` ? String(e3.message) : String(e3), error: e3 });
      if (!window.dispatchEvent(t3)) return;
    } else if (typeof process == `object` && typeof process.emit == `function`) {
      process.emit(`uncaughtException`, e3);
      return;
    }
    console.error(e3);
  }, O2 = { map: se2, forEach: function(e3, t3, n3) {
    se2(e3, function() {
      t3.apply(this, arguments);
    }, n3);
  }, count: function(e3) {
    var t3 = 0;
    return se2(e3, function() {
      t3++;
    }), t3;
  }, toArray: function(e3) {
    return se2(e3, function(e4) {
      return e4;
    }) || [];
  }, only: function(e3) {
    if (!T2(e3)) throw Error(`React.Children.only expected to receive a single React element child.`);
    return e3;
  } };
  e2.Activity = f2, e2.Children = O2, e2.Component = v2, e2.Fragment = r2, e2.Profiler = a2, e2.PureComponent = b2, e2.StrictMode = i2, e2.Suspense = l2, e2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C2, e2.__COMPILER_RUNTIME = { __proto__: null, c: function(e3) {
    return C2.H.useMemoCache(e3);
  } }, e2.cache = function(e3) {
    return function() {
      return e3.apply(null, arguments);
    };
  }, e2.cacheSignal = function() {
    return null;
  }, e2.cloneElement = function(e3, t3, n3) {
    if (e3 == null) throw Error(`The argument must be a React element, but you passed ` + e3 + `.`);
    var r3 = g2({}, e3.props), i3 = e3.key;
    if (t3 != null) for (a3 in t3.key !== void 0 && (i3 = `` + t3.key), t3) !te2.call(t3, a3) || a3 === `key` || a3 === `__self` || a3 === `__source` || a3 === `ref` && t3.ref === void 0 || (r3[a3] = t3[a3]);
    var a3 = arguments.length - 2;
    if (a3 === 1) r3.children = n3;
    else if (1 < a3) {
      for (var o3 = Array(a3), s3 = 0; s3 < a3; s3++) o3[s3] = arguments[s3 + 2];
      r3.children = o3;
    }
    return ne2(e3.type, i3, r3);
  }, e2.createContext = function(e3) {
    return e3 = { $$typeof: s2, _currentValue: e3, _currentValue2: e3, _threadCount: 0, Provider: null, Consumer: null }, e3.Provider = e3, e3.Consumer = { $$typeof: o2, _context: e3 }, e3;
  }, e2.createElement = function(e3, t3, n3) {
    var r3, i3 = {}, a3 = null;
    if (t3 != null) for (r3 in t3.key !== void 0 && (a3 = `` + t3.key), t3) te2.call(t3, r3) && r3 !== `key` && r3 !== `__self` && r3 !== `__source` && (i3[r3] = t3[r3]);
    var o3 = arguments.length - 2;
    if (o3 === 1) i3.children = n3;
    else if (1 < o3) {
      for (var s3 = Array(o3), c3 = 0; c3 < o3; c3++) s3[c3] = arguments[c3 + 2];
      i3.children = s3;
    }
    if (e3 && e3.defaultProps) for (r3 in o3 = e3.defaultProps, o3) i3[r3] === void 0 && (i3[r3] = o3[r3]);
    return ne2(e3, a3, i3);
  }, e2.createRef = function() {
    return { current: null };
  }, e2.forwardRef = function(e3) {
    return { $$typeof: c2, render: e3 };
  }, e2.isValidElement = T2, e2.lazy = function(e3) {
    return { $$typeof: d2, _payload: { _status: -1, _result: e3 }, _init: ce2 };
  }, e2.memo = function(e3, t3) {
    return { $$typeof: u2, type: e3, compare: t3 === void 0 ? null : t3 };
  }, e2.startTransition = function(e3) {
    var t3 = C2.T, n3 = {};
    C2.T = n3;
    try {
      var r3 = e3(), i3 = C2.S;
      i3 !== null && i3(n3, r3), typeof r3 == `object` && r3 && typeof r3.then == `function` && r3.then(S2, D2);
    } catch (e4) {
      D2(e4);
    } finally {
      t3 !== null && n3.types !== null && (t3.types = n3.types), C2.T = t3;
    }
  }, e2.unstable_useCacheRefresh = function() {
    return C2.H.useCacheRefresh();
  }, e2.use = function(e3) {
    return C2.H.use(e3);
  }, e2.useActionState = function(e3, t3, n3) {
    return C2.H.useActionState(e3, t3, n3);
  }, e2.useCallback = function(e3, t3) {
    return C2.H.useCallback(e3, t3);
  }, e2.useContext = function(e3) {
    return C2.H.useContext(e3);
  }, e2.useDebugValue = function() {
  }, e2.useDeferredValue = function(e3, t3) {
    return C2.H.useDeferredValue(e3, t3);
  }, e2.useEffect = function(e3, t3) {
    return C2.H.useEffect(e3, t3);
  }, e2.useEffectEvent = function(e3) {
    return C2.H.useEffectEvent(e3);
  }, e2.useId = function() {
    return C2.H.useId();
  }, e2.useImperativeHandle = function(e3, t3, n3) {
    return C2.H.useImperativeHandle(e3, t3, n3);
  }, e2.useInsertionEffect = function(e3, t3) {
    return C2.H.useInsertionEffect(e3, t3);
  }, e2.useLayoutEffect = function(e3, t3) {
    return C2.H.useLayoutEffect(e3, t3);
  }, e2.useMemo = function(e3, t3) {
    return C2.H.useMemo(e3, t3);
  }, e2.useOptimistic = function(e3, t3) {
    return C2.H.useOptimistic(e3, t3);
  }, e2.useReducer = function(e3, t3, n3) {
    return C2.H.useReducer(e3, t3, n3);
  }, e2.useRef = function(e3) {
    return C2.H.useRef(e3);
  }, e2.useState = function(e3) {
    return C2.H.useState(e3);
  }, e2.useSyncExternalStore = function(e3, t3, n3) {
    return C2.H.useSyncExternalStore(e3, t3, n3);
  }, e2.useTransition = function() {
    return C2.H.useTransition();
  }, e2.version = `19.2.8`;
})), u = o(((e2, t2) => {
  t2.exports = l();
})), d = o(((e2) => {
  function t2(e3, t3) {
    var n3 = e3.length;
    e3.push(t3);
    a: for (; 0 < n3; ) {
      var r3 = n3 - 1 >>> 1, a3 = e3[r3];
      if (0 < i2(a3, t3)) e3[r3] = t3, e3[n3] = a3, n3 = r3;
      else break a;
    }
  }
  function n2(e3) {
    return e3.length === 0 ? null : e3[0];
  }
  function r2(e3) {
    if (e3.length === 0) return null;
    var t3 = e3[0], n3 = e3.pop();
    if (n3 !== t3) {
      e3[0] = n3;
      a: for (var r3 = 0, a3 = e3.length, o3 = a3 >>> 1; r3 < o3; ) {
        var s3 = 2 * (r3 + 1) - 1, c3 = e3[s3], l3 = s3 + 1, u3 = e3[l3];
        if (0 > i2(c3, n3)) l3 < a3 && 0 > i2(u3, c3) ? (e3[r3] = u3, e3[l3] = n3, r3 = l3) : (e3[r3] = c3, e3[s3] = n3, r3 = s3);
        else if (l3 < a3 && 0 > i2(u3, n3)) e3[r3] = u3, e3[l3] = n3, r3 = l3;
        else break a;
      }
    }
    return t3;
  }
  function i2(e3, t3) {
    var n3 = e3.sortIndex - t3.sortIndex;
    return n3 === 0 ? String(e3.id).localeCompare(String(t3.id)) : n3;
  }
  if (e2.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
    var a2 = performance;
    e2.unstable_now = function() {
      return a2.now();
    };
  } else {
    var o2 = Date, s2 = o2.now();
    e2.unstable_now = function() {
      return o2.now() - s2;
    };
  }
  var c2 = [], l2 = [], u2 = 1, d2 = null, f2 = 3, p2 = false, m2 = false, h2 = false, g2 = false, _2 = typeof setTimeout == `function` ? setTimeout : null, v2 = typeof clearTimeout == `function` ? clearTimeout : null, y2 = typeof setImmediate < `u` ? setImmediate : null;
  function b2(e3) {
    for (var i3 = n2(l2); i3 !== null; ) {
      if (i3.callback === null) r2(l2);
      else if (i3.startTime <= e3) r2(l2), i3.sortIndex = i3.expirationTime, t2(c2, i3);
      else break;
      i3 = n2(l2);
    }
  }
  function x2(e3) {
    if (h2 = false, b2(e3), !m2) {
      if (n2(c2) !== null) m2 = true, ee2 || (ee2 = true, T2());
      else {
        var t3 = n2(l2);
        t3 !== null && E2(x2, t3.startTime - e3);
      }
    }
  }
  var ee2 = false, S2 = -1, C2 = 5, te2 = -1;
  function ne2() {
    return g2 ? true : !(e2.unstable_now() - te2 < C2);
  }
  function w2() {
    if (g2 = false, ee2) {
      var t3 = e2.unstable_now();
      te2 = t3;
      var i3 = true;
      try {
        a: {
          m2 = false, h2 && (h2 = false, v2(S2), S2 = -1), p2 = true;
          var a3 = f2;
          try {
            b: {
              for (b2(t3), d2 = n2(c2); d2 !== null && !(d2.expirationTime > t3 && ne2()); ) {
                var o3 = d2.callback;
                if (typeof o3 == `function`) {
                  d2.callback = null, f2 = d2.priorityLevel;
                  var s3 = o3(d2.expirationTime <= t3);
                  if (t3 = e2.unstable_now(), typeof s3 == `function`) {
                    d2.callback = s3, b2(t3), i3 = true;
                    break b;
                  }
                  d2 === n2(c2) && r2(c2), b2(t3);
                } else r2(c2);
                d2 = n2(c2);
              }
              if (d2 !== null) i3 = true;
              else {
                var u3 = n2(l2);
                u3 !== null && E2(x2, u3.startTime - t3), i3 = false;
              }
            }
            break a;
          } finally {
            d2 = null, f2 = a3, p2 = false;
          }
          i3 = void 0;
        }
      } finally {
        i3 ? T2() : ee2 = false;
      }
    }
  }
  var T2;
  if (typeof y2 == `function`) T2 = function() {
    y2(w2);
  };
  else if (typeof MessageChannel < `u`) {
    var re2 = new MessageChannel(), ie2 = re2.port2;
    re2.port1.onmessage = w2, T2 = function() {
      ie2.postMessage(null);
    };
  } else T2 = function() {
    _2(w2, 0);
  };
  function E2(t3, n3) {
    S2 = _2(function() {
      t3(e2.unstable_now());
    }, n3);
  }
  e2.unstable_IdlePriority = 5, e2.unstable_ImmediatePriority = 1, e2.unstable_LowPriority = 4, e2.unstable_NormalPriority = 3, e2.unstable_Profiling = null, e2.unstable_UserBlockingPriority = 2, e2.unstable_cancelCallback = function(e3) {
    e3.callback = null;
  }, e2.unstable_forceFrameRate = function(e3) {
    0 > e3 || 125 < e3 ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : C2 = 0 < e3 ? Math.floor(1e3 / e3) : 5;
  }, e2.unstable_getCurrentPriorityLevel = function() {
    return f2;
  }, e2.unstable_next = function(e3) {
    switch (f2) {
      case 1:
      case 2:
      case 3:
        var t3 = 3;
        break;
      default:
        t3 = f2;
    }
    var n3 = f2;
    f2 = t3;
    try {
      return e3();
    } finally {
      f2 = n3;
    }
  }, e2.unstable_requestPaint = function() {
    g2 = true;
  }, e2.unstable_runWithPriority = function(e3, t3) {
    switch (e3) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e3 = 3;
    }
    var n3 = f2;
    f2 = e3;
    try {
      return t3();
    } finally {
      f2 = n3;
    }
  }, e2.unstable_scheduleCallback = function(r3, i3, a3) {
    var o3 = e2.unstable_now();
    switch (typeof a3 == `object` && a3 ? (a3 = a3.delay, a3 = typeof a3 == `number` && 0 < a3 ? o3 + a3 : o3) : a3 = o3, r3) {
      case 1:
        var s3 = -1;
        break;
      case 2:
        s3 = 250;
        break;
      case 5:
        s3 = 1073741823;
        break;
      case 4:
        s3 = 1e4;
        break;
      default:
        s3 = 5e3;
    }
    return s3 = a3 + s3, r3 = { id: u2++, callback: i3, priorityLevel: r3, startTime: a3, expirationTime: s3, sortIndex: -1 }, a3 > o3 ? (r3.sortIndex = a3, t2(l2, r3), n2(c2) === null && r3 === n2(l2) && (h2 ? (v2(S2), S2 = -1) : h2 = true, E2(x2, a3 - o3))) : (r3.sortIndex = s3, t2(c2, r3), m2 || p2 || (m2 = true, ee2 || (ee2 = true, T2()))), r3;
  }, e2.unstable_shouldYield = ne2, e2.unstable_wrapCallback = function(e3) {
    var t3 = f2;
    return function() {
      var n3 = f2;
      f2 = t3;
      try {
        return e3.apply(this, arguments);
      } finally {
        f2 = n3;
      }
    };
  };
})), f = o(((e2, t2) => {
  t2.exports = d();
})), p = o(((e2) => {
  var t2 = u();
  function n2(e3) {
    var t3 = `https://react.dev/errors/` + e3;
    if (1 < arguments.length) {
      t3 += `?args[]=` + encodeURIComponent(arguments[1]);
      for (var n3 = 2; n3 < arguments.length; n3++) t3 += `&args[]=` + encodeURIComponent(arguments[n3]);
    }
    return `Minified React error #` + e3 + `; visit ` + t3 + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
  }
  function r2() {
  }
  var i2 = { d: { f: r2, r: function() {
    throw Error(n2(522));
  }, D: r2, C: r2, L: r2, m: r2, X: r2, S: r2, M: r2 }, p: 0, findDOMNode: null }, a2 = Symbol.for(`react.portal`);
  function o2(e3, t3, n3) {
    var r3 = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: a2, key: r3 == null ? null : `` + r3, children: e3, containerInfo: t3, implementation: n3 };
  }
  var s2 = t2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function c2(e3, t3) {
    if (e3 === `font`) return ``;
    if (typeof t3 == `string`) return t3 === `use-credentials` ? t3 : ``;
  }
  e2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i2, e2.createPortal = function(e3, t3) {
    var r3 = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!t3 || t3.nodeType !== 1 && t3.nodeType !== 9 && t3.nodeType !== 11) throw Error(n2(299));
    return o2(e3, t3, null, r3);
  }, e2.flushSync = function(e3) {
    var t3 = s2.T, n3 = i2.p;
    try {
      if (s2.T = null, i2.p = 2, e3) return e3();
    } finally {
      s2.T = t3, i2.p = n3, i2.d.f();
    }
  }, e2.preconnect = function(e3, t3) {
    typeof e3 == `string` && (t3 ? (t3 = t3.crossOrigin, t3 = typeof t3 == `string` ? t3 === `use-credentials` ? t3 : `` : void 0) : t3 = null, i2.d.C(e3, t3));
  }, e2.prefetchDNS = function(e3) {
    typeof e3 == `string` && i2.d.D(e3);
  }, e2.preinit = function(e3, t3) {
    if (typeof e3 == `string` && t3 && typeof t3.as == `string`) {
      var n3 = t3.as, r3 = c2(n3, t3.crossOrigin), a3 = typeof t3.integrity == `string` ? t3.integrity : void 0, o3 = typeof t3.fetchPriority == `string` ? t3.fetchPriority : void 0;
      n3 === `style` ? i2.d.S(e3, typeof t3.precedence == `string` ? t3.precedence : void 0, { crossOrigin: r3, integrity: a3, fetchPriority: o3 }) : n3 === `script` && i2.d.X(e3, { crossOrigin: r3, integrity: a3, fetchPriority: o3, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0 });
    }
  }, e2.preinitModule = function(e3, t3) {
    if (typeof e3 == `string`) {
      if (typeof t3 == `object` && t3) {
        if (t3.as == null || t3.as === `script`) {
          var n3 = c2(t3.as, t3.crossOrigin);
          i2.d.M(e3, { crossOrigin: n3, integrity: typeof t3.integrity == `string` ? t3.integrity : void 0, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0 });
        }
      } else t3 ?? i2.d.M(e3);
    }
  }, e2.preload = function(e3, t3) {
    if (typeof e3 == `string` && typeof t3 == `object` && t3 && typeof t3.as == `string`) {
      var n3 = t3.as, r3 = c2(n3, t3.crossOrigin);
      i2.d.L(e3, n3, { crossOrigin: r3, integrity: typeof t3.integrity == `string` ? t3.integrity : void 0, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0, type: typeof t3.type == `string` ? t3.type : void 0, fetchPriority: typeof t3.fetchPriority == `string` ? t3.fetchPriority : void 0, referrerPolicy: typeof t3.referrerPolicy == `string` ? t3.referrerPolicy : void 0, imageSrcSet: typeof t3.imageSrcSet == `string` ? t3.imageSrcSet : void 0, imageSizes: typeof t3.imageSizes == `string` ? t3.imageSizes : void 0, media: typeof t3.media == `string` ? t3.media : void 0 });
    }
  }, e2.preloadModule = function(e3, t3) {
    if (typeof e3 == `string`) {
      if (t3) {
        var n3 = c2(t3.as, t3.crossOrigin);
        i2.d.m(e3, { as: typeof t3.as == `string` && t3.as !== `script` ? t3.as : void 0, crossOrigin: n3, integrity: typeof t3.integrity == `string` ? t3.integrity : void 0 });
      } else i2.d.m(e3);
    }
  }, e2.requestFormReset = function(e3) {
    i2.d.r(e3);
  }, e2.unstable_batchedUpdates = function(e3, t3) {
    return e3(t3);
  }, e2.useFormState = function(e3, t3, n3) {
    return s2.H.useFormState(e3, t3, n3);
  }, e2.useFormStatus = function() {
    return s2.H.useHostTransitionStatus();
  }, e2.version = `19.2.8`;
})), m = o(((e2, t2) => {
  function n2() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`)) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n2);
    } catch (e3) {
      console.error(e3);
    }
  }
  n2(), t2.exports = p();
})), h = o(((e2) => {
  var t2 = f(), n2 = u(), r2 = m();
  function i2(e3) {
    var t3 = `https://react.dev/errors/` + e3;
    if (1 < arguments.length) {
      t3 += `?args[]=` + encodeURIComponent(arguments[1]);
      for (var n3 = 2; n3 < arguments.length; n3++) t3 += `&args[]=` + encodeURIComponent(arguments[n3]);
    }
    return `Minified React error #` + e3 + `; visit ` + t3 + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
  }
  function a2(e3) {
    return !(!e3 || e3.nodeType !== 1 && e3.nodeType !== 9 && e3.nodeType !== 11);
  }
  function o2(e3) {
    var t3 = e3, n3 = e3;
    if (e3.alternate) for (; t3.return; ) t3 = t3.return;
    else {
      e3 = t3;
      do
        t3 = e3, t3.flags & 4098 && (n3 = t3.return), e3 = t3.return;
      while (e3);
    }
    return t3.tag === 3 ? n3 : null;
  }
  function s2(e3) {
    if (e3.tag === 13) {
      var t3 = e3.memoizedState;
      if (t3 === null && (e3 = e3.alternate, e3 !== null && (t3 = e3.memoizedState)), t3 !== null) return t3.dehydrated;
    }
    return null;
  }
  function c2(e3) {
    if (e3.tag === 31) {
      var t3 = e3.memoizedState;
      if (t3 === null && (e3 = e3.alternate, e3 !== null && (t3 = e3.memoizedState)), t3 !== null) return t3.dehydrated;
    }
    return null;
  }
  function l2(e3) {
    if (o2(e3) !== e3) throw Error(i2(188));
  }
  function d2(e3) {
    var t3 = e3.alternate;
    if (!t3) {
      if (t3 = o2(e3), t3 === null) throw Error(i2(188));
      return t3 === e3 ? e3 : null;
    }
    for (var n3 = e3, r3 = t3; ; ) {
      var a3 = n3.return;
      if (a3 === null) break;
      var s3 = a3.alternate;
      if (s3 === null) {
        if (r3 = a3.return, r3 !== null) {
          n3 = r3;
          continue;
        }
        break;
      }
      if (a3.child === s3.child) {
        for (s3 = a3.child; s3; ) {
          if (s3 === n3) return l2(a3), e3;
          if (s3 === r3) return l2(a3), t3;
          s3 = s3.sibling;
        }
        throw Error(i2(188));
      }
      if (n3.return !== r3.return) n3 = a3, r3 = s3;
      else {
        for (var c3 = false, u2 = a3.child; u2; ) {
          if (u2 === n3) {
            c3 = true, n3 = a3, r3 = s3;
            break;
          }
          if (u2 === r3) {
            c3 = true, r3 = a3, n3 = s3;
            break;
          }
          u2 = u2.sibling;
        }
        if (!c3) {
          for (u2 = s3.child; u2; ) {
            if (u2 === n3) {
              c3 = true, n3 = s3, r3 = a3;
              break;
            }
            if (u2 === r3) {
              c3 = true, r3 = s3, n3 = a3;
              break;
            }
            u2 = u2.sibling;
          }
          if (!c3) throw Error(i2(189));
        }
      }
      if (n3.alternate !== r3) throw Error(i2(190));
    }
    if (n3.tag !== 3) throw Error(i2(188));
    return n3.stateNode.current === n3 ? e3 : t3;
  }
  function p2(e3) {
    var t3 = e3.tag;
    if (t3 === 5 || t3 === 26 || t3 === 27 || t3 === 6) return e3;
    for (e3 = e3.child; e3 !== null; ) {
      if (t3 = p2(e3), t3 !== null) return t3;
      e3 = e3.sibling;
    }
    return null;
  }
  var h2 = Object.assign, g2 = Symbol.for(`react.element`), _2 = Symbol.for(`react.transitional.element`), v2 = Symbol.for(`react.portal`), y2 = Symbol.for(`react.fragment`), b2 = Symbol.for(`react.strict_mode`), x2 = Symbol.for(`react.profiler`), ee2 = Symbol.for(`react.consumer`), S2 = Symbol.for(`react.context`), C2 = Symbol.for(`react.forward_ref`), te2 = Symbol.for(`react.suspense`), ne2 = Symbol.for(`react.suspense_list`), w2 = Symbol.for(`react.memo`), T2 = Symbol.for(`react.lazy`), re2 = Symbol.for(`react.activity`), ie2 = Symbol.for(`react.memo_cache_sentinel`), E2 = Symbol.iterator;
  function ae2(e3) {
    return typeof e3 != `object` || !e3 ? null : (e3 = E2 && e3[E2] || e3[`@@iterator`], typeof e3 == `function` ? e3 : null);
  }
  var oe2 = Symbol.for(`react.client.reference`);
  function se2(e3) {
    if (e3 == null) return null;
    if (typeof e3 == `function`) return e3.$$typeof === oe2 ? null : e3.displayName || e3.name || null;
    if (typeof e3 == `string`) return e3;
    switch (e3) {
      case y2:
        return `Fragment`;
      case x2:
        return `Profiler`;
      case b2:
        return `StrictMode`;
      case te2:
        return `Suspense`;
      case ne2:
        return `SuspenseList`;
      case re2:
        return `Activity`;
    }
    if (typeof e3 == `object`) switch (e3.$$typeof) {
      case v2:
        return `Portal`;
      case S2:
        return e3.displayName || `Context`;
      case ee2:
        return (e3._context.displayName || `Context`) + `.Consumer`;
      case C2:
        var t3 = e3.render;
        return e3 = e3.displayName, e3 ||= (e3 = t3.displayName || t3.name || ``, e3 === `` ? `ForwardRef` : `ForwardRef(` + e3 + `)`), e3;
      case w2:
        return t3 = e3.displayName || null, t3 === null ? se2(e3.type) || `Memo` : t3;
      case T2:
        t3 = e3._payload, e3 = e3._init;
        try {
          return se2(e3(t3));
        } catch {
        }
    }
    return null;
  }
  var ce2 = Array.isArray, D2 = n2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, O2 = r2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, le2 = { pending: false, data: null, method: null, action: null }, ue2 = [], de2 = -1;
  function k2(e3) {
    return { current: e3 };
  }
  function A2(e3) {
    0 > de2 || (e3.current = ue2[de2], ue2[de2] = null, de2--);
  }
  function j2(e3, t3) {
    de2++, ue2[de2] = e3.current, e3.current = t3;
  }
  var fe2 = k2(null), M2 = k2(null), pe2 = k2(null), me2 = k2(null);
  function he2(e3, t3) {
    switch (j2(pe2, t3), j2(M2, e3), j2(fe2, null), t3.nodeType) {
      case 9:
      case 11:
        e3 = (e3 = t3.documentElement) && (e3 = e3.namespaceURI) ? Vd(e3) : 0;
        break;
      default:
        if (e3 = t3.tagName, t3 = t3.namespaceURI) t3 = Vd(t3), e3 = Hd(t3, e3);
        else switch (e3) {
          case `svg`:
            e3 = 1;
            break;
          case `math`:
            e3 = 2;
            break;
          default:
            e3 = 0;
        }
    }
    A2(fe2), j2(fe2, e3);
  }
  function ge2() {
    A2(fe2), A2(M2), A2(pe2);
  }
  function _e2(e3) {
    e3.memoizedState !== null && j2(me2, e3);
    var t3 = fe2.current, n3 = Hd(t3, e3.type);
    t3 !== n3 && (j2(M2, e3), j2(fe2, n3));
  }
  function ve2(e3) {
    M2.current === e3 && (A2(fe2), A2(M2)), me2.current === e3 && (A2(me2), Qf._currentValue = le2);
  }
  var ye2, be2;
  function xe2(e3) {
    if (ye2 === void 0) try {
      throw Error();
    } catch (e4) {
      var t3 = e4.stack.trim().match(/\n( *(at )?)/);
      ye2 = t3 && t3[1] || ``, be2 = -1 < e4.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e4.stack.indexOf(`@`) ? `@unknown:0:0` : ``;
    }
    return `
` + ye2 + e3 + be2;
  }
  var Se2 = false;
  function Ce2(e3, t3) {
    if (!e3 || Se2) return ``;
    Se2 = true;
    var n3 = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r3 = { DetermineComponentFrameRoot: function() {
        try {
          if (t3) {
            var n4 = function() {
              throw Error();
            };
            if (Object.defineProperty(n4.prototype, "props", { set: function() {
              throw Error();
            } }), typeof Reflect == `object` && Reflect.construct) {
              try {
                Reflect.construct(n4, []);
              } catch (e4) {
                var r4 = e4;
              }
              Reflect.construct(e3, [], n4);
            } else {
              try {
                n4.call();
              } catch (e4) {
                r4 = e4;
              }
              e3.call(n4.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (e4) {
              r4 = e4;
            }
            (n4 = e3()) && typeof n4.catch == `function` && n4.catch(function() {
            });
          }
        } catch (e4) {
          if (e4 && r4 && typeof e4.stack == `string`) return [e4.stack, r4.stack];
        }
        return [null, null];
      } };
      r3.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
      var i3 = Object.getOwnPropertyDescriptor(r3.DetermineComponentFrameRoot, `name`);
      i3 && i3.configurable && Object.defineProperty(r3.DetermineComponentFrameRoot, "name", { value: `DetermineComponentFrameRoot` });
      var a3 = r3.DetermineComponentFrameRoot(), o3 = a3[0], s3 = a3[1];
      if (o3 && s3) {
        var c3 = o3.split(`
`), l3 = s3.split(`
`);
        for (i3 = r3 = 0; r3 < c3.length && !c3[r3].includes(`DetermineComponentFrameRoot`); ) r3++;
        for (; i3 < l3.length && !l3[i3].includes(`DetermineComponentFrameRoot`); ) i3++;
        if (r3 === c3.length || i3 === l3.length) for (r3 = c3.length - 1, i3 = l3.length - 1; 1 <= r3 && 0 <= i3 && c3[r3] !== l3[i3]; ) i3--;
        for (; 1 <= r3 && 0 <= i3; r3--, i3--) if (c3[r3] !== l3[i3]) {
          if (r3 !== 1 || i3 !== 1) do
            if (r3--, i3--, 0 > i3 || c3[r3] !== l3[i3]) {
              var u2 = `
` + c3[r3].replace(` at new `, ` at `);
              return e3.displayName && u2.includes(`<anonymous>`) && (u2 = u2.replace(`<anonymous>`, e3.displayName)), u2;
            }
          while (1 <= r3 && 0 <= i3);
          break;
        }
      }
    } finally {
      Se2 = false, Error.prepareStackTrace = n3;
    }
    return (n3 = e3 ? e3.displayName || e3.name : ``) ? xe2(n3) : ``;
  }
  function we2(e3, t3) {
    switch (e3.tag) {
      case 26:
      case 27:
      case 5:
        return xe2(e3.type);
      case 16:
        return xe2(`Lazy`);
      case 13:
        return e3.child !== t3 && t3 !== null ? xe2(`Suspense Fallback`) : xe2(`Suspense`);
      case 19:
        return xe2(`SuspenseList`);
      case 0:
      case 15:
        return Ce2(e3.type, false);
      case 11:
        return Ce2(e3.type.render, false);
      case 1:
        return Ce2(e3.type, true);
      case 31:
        return xe2(`Activity`);
      default:
        return ``;
    }
  }
  function Te2(e3) {
    try {
      var t3 = ``, n3 = null;
      do
        t3 += we2(e3, n3), n3 = e3, e3 = e3.return;
      while (e3);
      return t3;
    } catch (e4) {
      return `
Error generating stack: ` + e4.message + `
` + e4.stack;
    }
  }
  var Ee2 = Object.prototype.hasOwnProperty, De2 = t2.unstable_scheduleCallback, Oe2 = t2.unstable_cancelCallback, ke2 = t2.unstable_shouldYield, Ae2 = t2.unstable_requestPaint, je2 = t2.unstable_now, Me2 = t2.unstable_getCurrentPriorityLevel, Ne2 = t2.unstable_ImmediatePriority, Pe2 = t2.unstable_UserBlockingPriority, Fe2 = t2.unstable_NormalPriority, Ie2 = t2.unstable_LowPriority, Le2 = t2.unstable_IdlePriority, Re2 = t2.log, ze2 = t2.unstable_setDisableYieldValue, Be2 = null, Ve2 = null;
  function He2(e3) {
    if (typeof Re2 == `function` && ze2(e3), Ve2 && typeof Ve2.setStrictMode == `function`) try {
      Ve2.setStrictMode(Be2, e3);
    } catch {
    }
  }
  var Ue2 = Math.clz32 ? Math.clz32 : Ke2, We2 = Math.log, Ge2 = Math.LN2;
  function Ke2(e3) {
    return e3 >>>= 0, e3 === 0 ? 32 : 31 - (We2(e3) / Ge2 | 0) | 0;
  }
  var qe2 = 256, Je2 = 262144, Ye2 = 4194304;
  function Xe2(e3) {
    var t3 = e3 & 42;
    if (t3 !== 0) return t3;
    switch (e3 & -e3) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e3 & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e3 & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e3 & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e3;
    }
  }
  function Ze2(e3, t3, n3) {
    var r3 = e3.pendingLanes;
    if (r3 === 0) return 0;
    var i3 = 0, a3 = e3.suspendedLanes, o3 = e3.pingedLanes;
    e3 = e3.warmLanes;
    var s3 = r3 & 134217727;
    return s3 === 0 ? (s3 = r3 & ~a3, s3 === 0 ? o3 === 0 ? n3 || (n3 = r3 & ~e3, n3 !== 0 && (i3 = Xe2(n3))) : i3 = Xe2(o3) : i3 = Xe2(s3)) : (r3 = s3 & ~a3, r3 === 0 ? (o3 &= s3, o3 === 0 ? n3 || (n3 = s3 & ~e3, n3 !== 0 && (i3 = Xe2(n3))) : i3 = Xe2(o3)) : i3 = Xe2(r3)), i3 === 0 ? 0 : t3 !== 0 && t3 !== i3 && (t3 & a3) === 0 && (a3 = i3 & -i3, n3 = t3 & -t3, a3 >= n3 || a3 === 32 && n3 & 4194048) ? t3 : i3;
  }
  function Qe2(e3, t3) {
    return (e3.pendingLanes & ~(e3.suspendedLanes & ~e3.pingedLanes) & t3) === 0;
  }
  function $e2(e3, t3) {
    switch (e3) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t3 + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t3 + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function et2() {
    var e3 = Ye2;
    return Ye2 <<= 1, !(Ye2 & 62914560) && (Ye2 = 4194304), e3;
  }
  function tt2(e3) {
    for (var t3 = [], n3 = 0; 31 > n3; n3++) t3.push(e3);
    return t3;
  }
  function nt2(e3, t3) {
    e3.pendingLanes |= t3, t3 !== 268435456 && (e3.suspendedLanes = 0, e3.pingedLanes = 0, e3.warmLanes = 0);
  }
  function rt2(e3, t3, n3, r3, i3, a3) {
    var o3 = e3.pendingLanes;
    e3.pendingLanes = n3, e3.suspendedLanes = 0, e3.pingedLanes = 0, e3.warmLanes = 0, e3.expiredLanes &= n3, e3.entangledLanes &= n3, e3.errorRecoveryDisabledLanes &= n3, e3.shellSuspendCounter = 0;
    var s3 = e3.entanglements, c3 = e3.expirationTimes, l3 = e3.hiddenUpdates;
    for (n3 = o3 & ~n3; 0 < n3; ) {
      var u2 = 31 - Ue2(n3), d3 = 1 << u2;
      s3[u2] = 0, c3[u2] = -1;
      var f2 = l3[u2];
      if (f2 !== null) for (l3[u2] = null, u2 = 0; u2 < f2.length; u2++) {
        var p3 = f2[u2];
        p3 !== null && (p3.lane &= -536870913);
      }
      n3 &= ~d3;
    }
    r3 !== 0 && it2(e3, r3, 0), a3 !== 0 && i3 === 0 && e3.tag !== 0 && (e3.suspendedLanes |= a3 & ~(o3 & ~t3));
  }
  function it2(e3, t3, n3) {
    e3.pendingLanes |= t3, e3.suspendedLanes &= ~t3;
    var r3 = 31 - Ue2(t3);
    e3.entangledLanes |= t3, e3.entanglements[r3] = e3.entanglements[r3] | 1073741824 | n3 & 261930;
  }
  function at2(e3, t3) {
    var n3 = e3.entangledLanes |= t3;
    for (e3 = e3.entanglements; n3; ) {
      var r3 = 31 - Ue2(n3), i3 = 1 << r3;
      i3 & t3 | e3[r3] & t3 && (e3[r3] |= t3), n3 &= ~i3;
    }
  }
  function ot2(e3, t3) {
    var n3 = t3 & -t3;
    return n3 = n3 & 42 ? 1 : st2(n3), (n3 & (e3.suspendedLanes | t3)) === 0 ? n3 : 0;
  }
  function st2(e3) {
    switch (e3) {
      case 2:
        e3 = 1;
        break;
      case 8:
        e3 = 4;
        break;
      case 32:
        e3 = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e3 = 128;
        break;
      case 268435456:
        e3 = 134217728;
        break;
      default:
        e3 = 0;
    }
    return e3;
  }
  function ct2(e3) {
    return e3 &= -e3, 2 < e3 ? 8 < e3 ? e3 & 134217727 ? 32 : 268435456 : 8 : 2;
  }
  function lt2() {
    var e3 = O2.p;
    return e3 === 0 ? (e3 = window.event, e3 === void 0 ? 32 : mp(e3.type)) : e3;
  }
  function ut2(e3, t3) {
    var n3 = O2.p;
    try {
      return O2.p = e3, t3();
    } finally {
      O2.p = n3;
    }
  }
  var dt2 = Math.random().toString(36).slice(2), ft2 = `__reactFiber$` + dt2, pt2 = `__reactProps$` + dt2, mt2 = `__reactContainer$` + dt2, ht2 = `__reactEvents$` + dt2, gt2 = `__reactListeners$` + dt2, _t2 = `__reactHandles$` + dt2, vt2 = `__reactResources$` + dt2, yt2 = `__reactMarker$` + dt2;
  function bt2(e3) {
    delete e3[ft2], delete e3[pt2], delete e3[ht2], delete e3[gt2], delete e3[_t2];
  }
  function xt2(e3) {
    var t3 = e3[ft2];
    if (t3) return t3;
    for (var n3 = e3.parentNode; n3; ) {
      if (t3 = n3[mt2] || n3[ft2]) {
        if (n3 = t3.alternate, t3.child !== null || n3 !== null && n3.child !== null) for (e3 = df(e3); e3 !== null; ) {
          if (n3 = e3[ft2]) return n3;
          e3 = df(e3);
        }
        return t3;
      }
      e3 = n3, n3 = e3.parentNode;
    }
    return null;
  }
  function St2(e3) {
    if (e3 = e3[ft2] || e3[mt2]) {
      var t3 = e3.tag;
      if (t3 === 5 || t3 === 6 || t3 === 13 || t3 === 31 || t3 === 26 || t3 === 27 || t3 === 3) return e3;
    }
    return null;
  }
  function Ct2(e3) {
    var t3 = e3.tag;
    if (t3 === 5 || t3 === 26 || t3 === 27 || t3 === 6) return e3.stateNode;
    throw Error(i2(33));
  }
  function wt2(e3) {
    var t3 = e3[vt2];
    return t3 ||= e3[vt2] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }, t3;
  }
  function Tt2(e3) {
    e3[yt2] = true;
  }
  var Et2 = /* @__PURE__ */ new Set(), Dt2 = {};
  function Ot2(e3, t3) {
    N2(e3, t3), N2(e3 + `Capture`, t3);
  }
  function N2(e3, t3) {
    for (Dt2[e3] = t3, e3 = 0; e3 < t3.length; e3++) Et2.add(t3[e3]);
  }
  var kt2 = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), At2 = {}, jt2 = {};
  function Mt2(e3) {
    return Ee2.call(jt2, e3) ? true : Ee2.call(At2, e3) ? false : kt2.test(e3) ? jt2[e3] = true : (At2[e3] = true, false);
  }
  function Nt2(e3, t3, n3) {
    if (Mt2(t3)) {
      if (n3 === null) e3.removeAttribute(t3);
      else {
        switch (typeof n3) {
          case `undefined`:
          case `function`:
          case `symbol`:
            e3.removeAttribute(t3);
            return;
          case `boolean`:
            var r3 = t3.toLowerCase().slice(0, 5);
            if (r3 !== `data-` && r3 !== `aria-`) {
              e3.removeAttribute(t3);
              return;
            }
        }
        e3.setAttribute(t3, `` + n3);
      }
    }
  }
  function Pt2(e3, t3, n3) {
    if (n3 === null) e3.removeAttribute(t3);
    else {
      switch (typeof n3) {
        case `undefined`:
        case `function`:
        case `symbol`:
        case `boolean`:
          e3.removeAttribute(t3);
          return;
      }
      e3.setAttribute(t3, `` + n3);
    }
  }
  function Ft2(e3, t3, n3, r3) {
    if (r3 === null) e3.removeAttribute(n3);
    else {
      switch (typeof r3) {
        case `undefined`:
        case `function`:
        case `symbol`:
        case `boolean`:
          e3.removeAttribute(n3);
          return;
      }
      e3.setAttributeNS(t3, n3, `` + r3);
    }
  }
  function It2(e3) {
    switch (typeof e3) {
      case `bigint`:
      case `boolean`:
      case `number`:
      case `string`:
      case `undefined`:
        return e3;
      case `object`:
        return e3;
      default:
        return ``;
    }
  }
  function Lt2(e3) {
    var t3 = e3.type;
    return (e3 = e3.nodeName) && e3.toLowerCase() === `input` && (t3 === `checkbox` || t3 === `radio`);
  }
  function P2(e3, t3, n3) {
    var r3 = Object.getOwnPropertyDescriptor(e3.constructor.prototype, t3);
    if (!e3.hasOwnProperty(t3) && r3 !== void 0 && typeof r3.get == `function` && typeof r3.set == `function`) {
      var i3 = r3.get, a3 = r3.set;
      return Object.defineProperty(e3, t3, { configurable: true, get: function() {
        return i3.call(this);
      }, set: function(e4) {
        n3 = `` + e4, a3.call(this, e4);
      } }), Object.defineProperty(e3, t3, { enumerable: r3.enumerable }), { getValue: function() {
        return n3;
      }, setValue: function(e4) {
        n3 = `` + e4;
      }, stopTracking: function() {
        e3._valueTracker = null, delete e3[t3];
      } };
    }
  }
  function Rt2(e3) {
    if (!e3._valueTracker) {
      var t3 = Lt2(e3) ? `checked` : `value`;
      e3._valueTracker = P2(e3, t3, `` + e3[t3]);
    }
  }
  function zt2(e3) {
    if (!e3) return false;
    var t3 = e3._valueTracker;
    if (!t3) return true;
    var n3 = t3.getValue(), r3 = ``;
    return e3 && (r3 = Lt2(e3) ? e3.checked ? `true` : `false` : e3.value), e3 = r3, e3 !== n3 && (t3.setValue(e3), true);
  }
  function Bt2(e3) {
    if (e3 ||= typeof document < `u` ? document : void 0, e3 === void 0) return null;
    try {
      return e3.activeElement || e3.body;
    } catch {
      return e3.body;
    }
  }
  var Vt2 = /[\n"\\]/g;
  function Ht2(e3) {
    return e3.replace(Vt2, function(e4) {
      return `\\` + e4.charCodeAt(0).toString(16) + ` `;
    });
  }
  function Ut2(e3, t3, n3, r3, i3, a3, o3, s3) {
    e3.name = ``, o3 != null && typeof o3 != `function` && typeof o3 != `symbol` && typeof o3 != `boolean` ? e3.type = o3 : e3.removeAttribute(`type`), t3 == null ? o3 !== `submit` && o3 !== `reset` || e3.removeAttribute(`value`) : o3 === `number` ? (t3 === 0 && e3.value === `` || e3.value != t3) && (e3.value = `` + It2(t3)) : e3.value !== `` + It2(t3) && (e3.value = `` + It2(t3)), t3 == null ? n3 == null ? r3 != null && e3.removeAttribute(`value`) : Gt2(e3, o3, It2(n3)) : Gt2(e3, o3, It2(t3)), i3 == null && a3 != null && (e3.defaultChecked = !!a3), i3 != null && (e3.checked = i3 && typeof i3 != `function` && typeof i3 != `symbol`), s3 != null && typeof s3 != `function` && typeof s3 != `symbol` && typeof s3 != `boolean` ? e3.name = `` + It2(s3) : e3.removeAttribute(`name`);
  }
  function Wt2(e3, t3, n3, r3, i3, a3, o3, s3) {
    if (a3 != null && typeof a3 != `function` && typeof a3 != `symbol` && typeof a3 != `boolean` && (e3.type = a3), t3 != null || n3 != null) {
      if (!(a3 !== `submit` && a3 !== `reset` || t3 != null)) {
        Rt2(e3);
        return;
      }
      n3 = n3 == null ? `` : `` + It2(n3), t3 = t3 == null ? n3 : `` + It2(t3), s3 || t3 === e3.value || (e3.value = t3), e3.defaultValue = t3;
    }
    r3 ??= i3, r3 = typeof r3 != `function` && typeof r3 != `symbol` && !!r3, e3.checked = s3 ? e3.checked : !!r3, e3.defaultChecked = !!r3, o3 != null && typeof o3 != `function` && typeof o3 != `symbol` && typeof o3 != `boolean` && (e3.name = o3), Rt2(e3);
  }
  function Gt2(e3, t3, n3) {
    t3 === `number` && Bt2(e3.ownerDocument) === e3 || e3.defaultValue === `` + n3 || (e3.defaultValue = `` + n3);
  }
  function Kt2(e3, t3, n3, r3) {
    if (e3 = e3.options, t3) {
      t3 = {};
      for (var i3 = 0; i3 < n3.length; i3++) t3[`$` + n3[i3]] = true;
      for (n3 = 0; n3 < e3.length; n3++) i3 = t3.hasOwnProperty(`$` + e3[n3].value), e3[n3].selected !== i3 && (e3[n3].selected = i3), i3 && r3 && (e3[n3].defaultSelected = true);
    } else {
      for (n3 = `` + It2(n3), t3 = null, i3 = 0; i3 < e3.length; i3++) {
        if (e3[i3].value === n3) {
          e3[i3].selected = true, r3 && (e3[i3].defaultSelected = true);
          return;
        }
        t3 !== null || e3[i3].disabled || (t3 = e3[i3]);
      }
      t3 !== null && (t3.selected = true);
    }
  }
  function qt2(e3, t3, n3) {
    if (t3 != null && (t3 = `` + It2(t3), t3 !== e3.value && (e3.value = t3), n3 == null)) {
      e3.defaultValue !== t3 && (e3.defaultValue = t3);
      return;
    }
    e3.defaultValue = n3 == null ? `` : `` + It2(n3);
  }
  function Jt2(e3, t3, n3, r3) {
    if (t3 == null) {
      if (r3 != null) {
        if (n3 != null) throw Error(i2(92));
        if (ce2(r3)) {
          if (1 < r3.length) throw Error(i2(93));
          r3 = r3[0];
        }
        n3 = r3;
      }
      n3 ??= ``, t3 = n3;
    }
    n3 = It2(t3), e3.defaultValue = n3, r3 = e3.textContent, r3 === n3 && r3 !== `` && r3 !== null && (e3.value = r3), Rt2(e3);
  }
  function F2(e3, t3) {
    if (t3) {
      var n3 = e3.firstChild;
      if (n3 && n3 === e3.lastChild && n3.nodeType === 3) {
        n3.nodeValue = t3;
        return;
      }
    }
    e3.textContent = t3;
  }
  var Yt2 = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));
  function Xt2(e3, t3, n3) {
    var r3 = t3.indexOf(`--`) === 0;
    n3 == null || typeof n3 == `boolean` || n3 === `` ? r3 ? e3.setProperty(t3, ``) : t3 === `float` ? e3.cssFloat = `` : e3[t3] = `` : r3 ? e3.setProperty(t3, n3) : typeof n3 != `number` || n3 === 0 || Yt2.has(t3) ? t3 === `float` ? e3.cssFloat = n3 : e3[t3] = (`` + n3).trim() : e3[t3] = n3 + `px`;
  }
  function Zt2(e3, t3, n3) {
    if (t3 != null && typeof t3 != `object`) throw Error(i2(62));
    if (e3 = e3.style, n3 != null) {
      for (var r3 in n3) !n3.hasOwnProperty(r3) || t3 != null && t3.hasOwnProperty(r3) || (r3.indexOf(`--`) === 0 ? e3.setProperty(r3, ``) : r3 === `float` ? e3.cssFloat = `` : e3[r3] = ``);
      for (var a3 in t3) r3 = t3[a3], t3.hasOwnProperty(a3) && n3[a3] !== r3 && Xt2(e3, a3, r3);
    } else for (var o3 in t3) t3.hasOwnProperty(o3) && Xt2(e3, o3, t3[o3]);
  }
  function Qt2(e3) {
    if (e3.indexOf(`-`) === -1) return false;
    switch (e3) {
      case `annotation-xml`:
      case `color-profile`:
      case `font-face`:
      case `font-face-src`:
      case `font-face-uri`:
      case `font-face-format`:
      case `font-face-name`:
      case `missing-glyph`:
        return false;
      default:
        return true;
    }
  }
  var $t2 = /* @__PURE__ */ new Map([[`acceptCharset`, `accept-charset`], [`htmlFor`, `for`], [`httpEquiv`, `http-equiv`], [`crossOrigin`, `crossorigin`], [`accentHeight`, `accent-height`], [`alignmentBaseline`, `alignment-baseline`], [`arabicForm`, `arabic-form`], [`baselineShift`, `baseline-shift`], [`capHeight`, `cap-height`], [`clipPath`, `clip-path`], [`clipRule`, `clip-rule`], [`colorInterpolation`, `color-interpolation`], [`colorInterpolationFilters`, `color-interpolation-filters`], [`colorProfile`, `color-profile`], [`colorRendering`, `color-rendering`], [`dominantBaseline`, `dominant-baseline`], [`enableBackground`, `enable-background`], [`fillOpacity`, `fill-opacity`], [`fillRule`, `fill-rule`], [`floodColor`, `flood-color`], [`floodOpacity`, `flood-opacity`], [`fontFamily`, `font-family`], [`fontSize`, `font-size`], [`fontSizeAdjust`, `font-size-adjust`], [`fontStretch`, `font-stretch`], [`fontStyle`, `font-style`], [`fontVariant`, `font-variant`], [`fontWeight`, `font-weight`], [`glyphName`, `glyph-name`], [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`], [`glyphOrientationVertical`, `glyph-orientation-vertical`], [`horizAdvX`, `horiz-adv-x`], [`horizOriginX`, `horiz-origin-x`], [`imageRendering`, `image-rendering`], [`letterSpacing`, `letter-spacing`], [`lightingColor`, `lighting-color`], [`markerEnd`, `marker-end`], [`markerMid`, `marker-mid`], [`markerStart`, `marker-start`], [`overlinePosition`, `overline-position`], [`overlineThickness`, `overline-thickness`], [`paintOrder`, `paint-order`], [`panose-1`, `panose-1`], [`pointerEvents`, `pointer-events`], [`renderingIntent`, `rendering-intent`], [`shapeRendering`, `shape-rendering`], [`stopColor`, `stop-color`], [`stopOpacity`, `stop-opacity`], [`strikethroughPosition`, `strikethrough-position`], [`strikethroughThickness`, `strikethrough-thickness`], [`strokeDasharray`, `stroke-dasharray`], [`strokeDashoffset`, `stroke-dashoffset`], [`strokeLinecap`, `stroke-linecap`], [`strokeLinejoin`, `stroke-linejoin`], [`strokeMiterlimit`, `stroke-miterlimit`], [`strokeOpacity`, `stroke-opacity`], [`strokeWidth`, `stroke-width`], [`textAnchor`, `text-anchor`], [`textDecoration`, `text-decoration`], [`textRendering`, `text-rendering`], [`transformOrigin`, `transform-origin`], [`underlinePosition`, `underline-position`], [`underlineThickness`, `underline-thickness`], [`unicodeBidi`, `unicode-bidi`], [`unicodeRange`, `unicode-range`], [`unitsPerEm`, `units-per-em`], [`vAlphabetic`, `v-alphabetic`], [`vHanging`, `v-hanging`], [`vIdeographic`, `v-ideographic`], [`vMathematical`, `v-mathematical`], [`vectorEffect`, `vector-effect`], [`vertAdvY`, `vert-adv-y`], [`vertOriginX`, `vert-origin-x`], [`vertOriginY`, `vert-origin-y`], [`wordSpacing`, `word-spacing`], [`writingMode`, `writing-mode`], [`xmlnsXlink`, `xmlns:xlink`], [`xHeight`, `x-height`]]), en2 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function tn2(e3) {
    return en2.test(`` + e3) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e3;
  }
  function I2() {
  }
  var nn2 = null;
  function rn2(e3) {
    return e3 = e3.target || e3.srcElement || window, e3.correspondingUseElement && (e3 = e3.correspondingUseElement), e3.nodeType === 3 ? e3.parentNode : e3;
  }
  var an2 = null, on2 = null;
  function sn2(e3) {
    var t3 = St2(e3);
    if (t3 && (e3 = t3.stateNode)) {
      var n3 = e3[pt2] || null;
      a: switch (e3 = t3.stateNode, t3.type) {
        case `input`:
          if (Ut2(e3, n3.value, n3.defaultValue, n3.defaultValue, n3.checked, n3.defaultChecked, n3.type, n3.name), t3 = n3.name, n3.type === `radio` && t3 != null) {
            for (n3 = e3; n3.parentNode; ) n3 = n3.parentNode;
            for (n3 = n3.querySelectorAll(`input[name="` + Ht2(`` + t3) + `"][type="radio"]`), t3 = 0; t3 < n3.length; t3++) {
              var r3 = n3[t3];
              if (r3 !== e3 && r3.form === e3.form) {
                var a3 = r3[pt2] || null;
                if (!a3) throw Error(i2(90));
                Ut2(r3, a3.value, a3.defaultValue, a3.defaultValue, a3.checked, a3.defaultChecked, a3.type, a3.name);
              }
            }
            for (t3 = 0; t3 < n3.length; t3++) r3 = n3[t3], r3.form === e3.form && zt2(r3);
          }
          break a;
        case `textarea`:
          qt2(e3, n3.value, n3.defaultValue);
          break a;
        case `select`:
          t3 = n3.value, t3 != null && Kt2(e3, !!n3.multiple, t3, false);
      }
    }
  }
  var cn2 = false;
  function ln2(e3, t3, n3) {
    if (cn2) return e3(t3, n3);
    cn2 = true;
    try {
      return e3(t3);
    } finally {
      if (cn2 = false, (an2 !== null || on2 !== null) && (bu(), an2 && (t3 = an2, e3 = on2, on2 = an2 = null, sn2(t3), e3))) for (t3 = 0; t3 < e3.length; t3++) sn2(e3[t3]);
    }
  }
  function un2(e3, t3) {
    var n3 = e3.stateNode;
    if (n3 === null) return null;
    var r3 = n3[pt2] || null;
    if (r3 === null) return null;
    n3 = r3[t3];
    a: switch (t3) {
      case `onClick`:
      case `onClickCapture`:
      case `onDoubleClick`:
      case `onDoubleClickCapture`:
      case `onMouseDown`:
      case `onMouseDownCapture`:
      case `onMouseMove`:
      case `onMouseMoveCapture`:
      case `onMouseUp`:
      case `onMouseUpCapture`:
      case `onMouseEnter`:
        (r3 = !r3.disabled) || (e3 = e3.type, r3 = e3 !== `button` && e3 !== `input` && e3 !== `select` && e3 !== `textarea`), e3 = !r3;
        break a;
      default:
        e3 = false;
    }
    if (e3) return null;
    if (n3 && typeof n3 != `function`) throw Error(i2(231, t3, typeof n3));
    return n3;
  }
  var dn2 = !(typeof window > `u` || window.document === void 0 || window.document.createElement === void 0), fn2 = false;
  if (dn2) try {
    var pn2 = {};
    Object.defineProperty(pn2, "passive", { get: function() {
      fn2 = true;
    } }), window.addEventListener(`test`, pn2, pn2), window.removeEventListener(`test`, pn2, pn2);
  } catch {
    fn2 = false;
  }
  var mn2 = null, hn2 = null, gn2 = null;
  function _n2() {
    if (gn2) return gn2;
    var e3, t3 = hn2, n3 = t3.length, r3, i3 = `value` in mn2 ? mn2.value : mn2.textContent, a3 = i3.length;
    for (e3 = 0; e3 < n3 && t3[e3] === i3[e3]; e3++) ;
    var o3 = n3 - e3;
    for (r3 = 1; r3 <= o3 && t3[n3 - r3] === i3[a3 - r3]; r3++) ;
    return gn2 = i3.slice(e3, 1 < r3 ? 1 - r3 : void 0);
  }
  function vn2(e3) {
    var t3 = e3.keyCode;
    return `charCode` in e3 ? (e3 = e3.charCode, e3 === 0 && t3 === 13 && (e3 = 13)) : e3 = t3, e3 === 10 && (e3 = 13), 32 <= e3 || e3 === 13 ? e3 : 0;
  }
  function yn2() {
    return true;
  }
  function bn2() {
    return false;
  }
  function xn2(e3) {
    function t3(t4, n3, r3, i3, a3) {
      for (var o3 in this._reactName = t4, this._targetInst = r3, this.type = n3, this.nativeEvent = i3, this.target = a3, this.currentTarget = null, e3) e3.hasOwnProperty(o3) && (t4 = e3[o3], this[o3] = t4 ? t4(i3) : i3[o3]);
      return this.isDefaultPrevented = (i3.defaultPrevented == null ? false === i3.returnValue : i3.defaultPrevented) ? yn2 : bn2, this.isPropagationStopped = bn2, this;
    }
    return h2(t3.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var e4 = this.nativeEvent;
      e4 && (e4.preventDefault ? e4.preventDefault() : typeof e4.returnValue != `unknown` && (e4.returnValue = false), this.isDefaultPrevented = yn2);
    }, stopPropagation: function() {
      var e4 = this.nativeEvent;
      e4 && (e4.stopPropagation ? e4.stopPropagation() : typeof e4.cancelBubble != `unknown` && (e4.cancelBubble = true), this.isPropagationStopped = yn2);
    }, persist: function() {
    }, isPersistent: yn2 }), t3;
  }
  var L2 = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e3) {
    return e3.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Sn2 = xn2(L2), Cn2 = h2({}, L2, { view: 0, detail: 0 }), wn2 = xn2(Cn2), Tn2, En2, Dn2, On2 = h2({}, Cn2, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zn2, button: 0, buttons: 0, relatedTarget: function(e3) {
    return e3.relatedTarget === void 0 ? e3.fromElement === e3.srcElement ? e3.toElement : e3.fromElement : e3.relatedTarget;
  }, movementX: function(e3) {
    return `movementX` in e3 ? e3.movementX : (e3 !== Dn2 && (Dn2 && e3.type === `mousemove` ? (Tn2 = e3.screenX - Dn2.screenX, En2 = e3.screenY - Dn2.screenY) : En2 = Tn2 = 0, Dn2 = e3), Tn2);
  }, movementY: function(e3) {
    return `movementY` in e3 ? e3.movementY : En2;
  } }), kn2 = xn2(On2), An2 = xn2(h2({}, On2, { dataTransfer: 0 })), jn2 = xn2(h2({}, Cn2, { relatedTarget: 0 })), Mn2 = xn2(h2({}, L2, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })), Nn2 = xn2(h2({}, L2, { clipboardData: function(e3) {
    return `clipboardData` in e3 ? e3.clipboardData : window.clipboardData;
  } })), Pn2 = xn2(h2({}, L2, { data: 0 })), Fn2 = { Esc: `Escape`, Spacebar: ` `, Left: `ArrowLeft`, Up: `ArrowUp`, Right: `ArrowRight`, Down: `ArrowDown`, Del: `Delete`, Win: `OS`, Menu: `ContextMenu`, Apps: `ContextMenu`, Scroll: `ScrollLock`, MozPrintableKey: `Unidentified` }, In2 = { 8: `Backspace`, 9: `Tab`, 12: `Clear`, 13: `Enter`, 16: `Shift`, 17: `Control`, 18: `Alt`, 19: `Pause`, 20: `CapsLock`, 27: `Escape`, 32: ` `, 33: `PageUp`, 34: `PageDown`, 35: `End`, 36: `Home`, 37: `ArrowLeft`, 38: `ArrowUp`, 39: `ArrowRight`, 40: `ArrowDown`, 45: `Insert`, 46: `Delete`, 112: `F1`, 113: `F2`, 114: `F3`, 115: `F4`, 116: `F5`, 117: `F6`, 118: `F7`, 119: `F8`, 120: `F9`, 121: `F10`, 122: `F11`, 123: `F12`, 144: `NumLock`, 145: `ScrollLock`, 224: `Meta` }, Ln2 = { Alt: `altKey`, Control: `ctrlKey`, Meta: `metaKey`, Shift: `shiftKey` };
  function Rn2(e3) {
    var t3 = this.nativeEvent;
    return t3.getModifierState ? t3.getModifierState(e3) : (e3 = Ln2[e3]) ? !!t3[e3] : false;
  }
  function zn2() {
    return Rn2;
  }
  var Bn2 = xn2(h2({}, Cn2, { key: function(e3) {
    if (e3.key) {
      var t3 = Fn2[e3.key] || e3.key;
      if (t3 !== `Unidentified`) return t3;
    }
    return e3.type === `keypress` ? (e3 = vn2(e3), e3 === 13 ? `Enter` : String.fromCharCode(e3)) : e3.type === `keydown` || e3.type === `keyup` ? In2[e3.keyCode] || `Unidentified` : ``;
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zn2, charCode: function(e3) {
    return e3.type === `keypress` ? vn2(e3) : 0;
  }, keyCode: function(e3) {
    return e3.type === `keydown` || e3.type === `keyup` ? e3.keyCode : 0;
  }, which: function(e3) {
    return e3.type === `keypress` ? vn2(e3) : e3.type === `keydown` || e3.type === `keyup` ? e3.keyCode : 0;
  } })), Vn2 = xn2(h2({}, On2, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 })), Hn2 = xn2(h2({}, Cn2, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zn2 })), Un2 = xn2(h2({}, L2, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })), Wn2 = xn2(h2({}, On2, { deltaX: function(e3) {
    return `deltaX` in e3 ? e3.deltaX : `wheelDeltaX` in e3 ? -e3.wheelDeltaX : 0;
  }, deltaY: function(e3) {
    return `deltaY` in e3 ? e3.deltaY : `wheelDeltaY` in e3 ? -e3.wheelDeltaY : `wheelDelta` in e3 ? -e3.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 })), Gn2 = xn2(h2({}, L2, { newState: 0, oldState: 0 })), Kn2 = [9, 13, 27, 32], qn2 = dn2 && `CompositionEvent` in window, Jn2 = null;
  dn2 && `documentMode` in document && (Jn2 = document.documentMode);
  var Yn2 = dn2 && `TextEvent` in window && !Jn2, Xn2 = dn2 && (!qn2 || Jn2 && 8 < Jn2 && 11 >= Jn2), Zn2 = ` `, Qn2 = false;
  function $n2(e3, t3) {
    switch (e3) {
      case `keyup`:
        return Kn2.indexOf(t3.keyCode) !== -1;
      case `keydown`:
        return t3.keyCode !== 229;
      case `keypress`:
      case `mousedown`:
      case `focusout`:
        return true;
      default:
        return false;
    }
  }
  function er2(e3) {
    return e3 = e3.detail, typeof e3 == `object` && `data` in e3 ? e3.data : null;
  }
  var tr2 = false;
  function nr2(e3, t3) {
    switch (e3) {
      case `compositionend`:
        return er2(t3);
      case `keypress`:
        return t3.which === 32 ? (Qn2 = true, Zn2) : null;
      case `textInput`:
        return e3 = t3.data, e3 === Zn2 && Qn2 ? null : e3;
      default:
        return null;
    }
  }
  function rr2(e3, t3) {
    if (tr2) return e3 === `compositionend` || !qn2 && $n2(e3, t3) ? (e3 = _n2(), gn2 = hn2 = mn2 = null, tr2 = false, e3) : null;
    switch (e3) {
      case `paste`:
        return null;
      case `keypress`:
        if (!(t3.ctrlKey || t3.altKey || t3.metaKey) || t3.ctrlKey && t3.altKey) {
          if (t3.char && 1 < t3.char.length) return t3.char;
          if (t3.which) return String.fromCharCode(t3.which);
        }
        return null;
      case `compositionend`:
        return Xn2 && t3.locale !== `ko` ? null : t3.data;
      default:
        return null;
    }
  }
  var ir2 = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function ar2(e3) {
    var t3 = e3 && e3.nodeName && e3.nodeName.toLowerCase();
    return t3 === `input` ? !!ir2[e3.type] : t3 === `textarea`;
  }
  function or2(e3, t3, n3, r3) {
    an2 ? on2 ? on2.push(r3) : on2 = [r3] : an2 = r3, t3 = Ed(t3, `onChange`), 0 < t3.length && (n3 = new Sn2(`onChange`, `change`, null, n3, r3), e3.push({ event: n3, listeners: t3 }));
  }
  var sr2 = null, cr2 = null;
  function lr2(e3) {
    yd(e3, 0);
  }
  function ur2(e3) {
    if (zt2(Ct2(e3))) return e3;
  }
  function dr2(e3, t3) {
    if (e3 === `change`) return t3;
  }
  var fr2 = false;
  if (dn2) {
    var pr2;
    if (dn2) {
      var mr2 = `oninput` in document;
      if (!mr2) {
        var hr2 = document.createElement(`div`);
        hr2.setAttribute(`oninput`, `return;`), mr2 = typeof hr2.oninput == `function`;
      }
      pr2 = mr2;
    } else pr2 = false;
    fr2 = pr2 && (!document.documentMode || 9 < document.documentMode);
  }
  function gr2() {
    sr2 && (sr2.detachEvent(`onpropertychange`, _r2), cr2 = sr2 = null);
  }
  function _r2(e3) {
    if (e3.propertyName === `value` && ur2(cr2)) {
      var t3 = [];
      or2(t3, cr2, e3, rn2(e3)), ln2(lr2, t3);
    }
  }
  function vr2(e3, t3, n3) {
    e3 === `focusin` ? (gr2(), sr2 = t3, cr2 = n3, sr2.attachEvent(`onpropertychange`, _r2)) : e3 === `focusout` && gr2();
  }
  function yr2(e3) {
    if (e3 === `selectionchange` || e3 === `keyup` || e3 === `keydown`) return ur2(cr2);
  }
  function br2(e3, t3) {
    if (e3 === `click`) return ur2(t3);
  }
  function xr2(e3, t3) {
    if (e3 === `input` || e3 === `change`) return ur2(t3);
  }
  function Sr2(e3, t3) {
    return e3 === t3 && (e3 !== 0 || 1 / e3 == 1 / t3) || e3 !== e3 && t3 !== t3;
  }
  var Cr2 = typeof Object.is == `function` ? Object.is : Sr2;
  function wr2(e3, t3) {
    if (Cr2(e3, t3)) return true;
    if (typeof e3 != `object` || !e3 || typeof t3 != `object` || !t3) return false;
    var n3 = Object.keys(e3), r3 = Object.keys(t3);
    if (n3.length !== r3.length) return false;
    for (r3 = 0; r3 < n3.length; r3++) {
      var i3 = n3[r3];
      if (!Ee2.call(t3, i3) || !Cr2(e3[i3], t3[i3])) return false;
    }
    return true;
  }
  function Tr2(e3) {
    for (; e3 && e3.firstChild; ) e3 = e3.firstChild;
    return e3;
  }
  function R2(e3, t3) {
    var n3 = Tr2(e3);
    e3 = 0;
    for (var r3; n3; ) {
      if (n3.nodeType === 3) {
        if (r3 = e3 + n3.textContent.length, e3 <= t3 && r3 >= t3) return { node: n3, offset: t3 - e3 };
        e3 = r3;
      }
      a: {
        for (; n3; ) {
          if (n3.nextSibling) {
            n3 = n3.nextSibling;
            break a;
          }
          n3 = n3.parentNode;
        }
        n3 = void 0;
      }
      n3 = Tr2(n3);
    }
  }
  function Er2(e3, t3) {
    return e3 && t3 ? e3 === t3 ? true : e3 && e3.nodeType === 3 ? false : t3 && t3.nodeType === 3 ? Er2(e3, t3.parentNode) : `contains` in e3 ? e3.contains(t3) : e3.compareDocumentPosition ? !!(e3.compareDocumentPosition(t3) & 16) : false : false;
  }
  function Dr2(e3) {
    e3 = e3 != null && e3.ownerDocument != null && e3.ownerDocument.defaultView != null ? e3.ownerDocument.defaultView : window;
    for (var t3 = Bt2(e3.document); t3 instanceof e3.HTMLIFrameElement; ) {
      try {
        var n3 = typeof t3.contentWindow.location.href == `string`;
      } catch {
        n3 = false;
      }
      if (n3) e3 = t3.contentWindow;
      else break;
      t3 = Bt2(e3.document);
    }
    return t3;
  }
  function Or2(e3) {
    var t3 = e3 && e3.nodeName && e3.nodeName.toLowerCase();
    return t3 && (t3 === `input` && (e3.type === `text` || e3.type === `search` || e3.type === `tel` || e3.type === `url` || e3.type === `password`) || t3 === `textarea` || e3.contentEditable === `true`);
  }
  var kr2 = dn2 && `documentMode` in document && 11 >= document.documentMode, Ar2 = null, jr2 = null, Mr2 = null, Nr2 = false;
  function Pr2(e3, t3, n3) {
    var r3 = n3.window === n3 ? n3.document : n3.nodeType === 9 ? n3 : n3.ownerDocument;
    Nr2 || Ar2 == null || Ar2 !== Bt2(r3) || (r3 = Ar2, `selectionStart` in r3 && Or2(r3) ? r3 = { start: r3.selectionStart, end: r3.selectionEnd } : (r3 = (r3.ownerDocument && r3.ownerDocument.defaultView || window).getSelection(), r3 = { anchorNode: r3.anchorNode, anchorOffset: r3.anchorOffset, focusNode: r3.focusNode, focusOffset: r3.focusOffset }), Mr2 && wr2(Mr2, r3) || (Mr2 = r3, r3 = Ed(jr2, `onSelect`), 0 < r3.length && (t3 = new Sn2(`onSelect`, `select`, null, t3, n3), e3.push({ event: t3, listeners: r3 }), t3.target = Ar2)));
  }
  function Fr2(e3, t3) {
    var n3 = {};
    return n3[e3.toLowerCase()] = t3.toLowerCase(), n3[`Webkit` + e3] = `webkit` + t3, n3[`Moz` + e3] = `moz` + t3, n3;
  }
  var Ir2 = { animationend: Fr2(`Animation`, `AnimationEnd`), animationiteration: Fr2(`Animation`, `AnimationIteration`), animationstart: Fr2(`Animation`, `AnimationStart`), transitionrun: Fr2(`Transition`, `TransitionRun`), transitionstart: Fr2(`Transition`, `TransitionStart`), transitioncancel: Fr2(`Transition`, `TransitionCancel`), transitionend: Fr2(`Transition`, `TransitionEnd`) }, Lr2 = {}, Rr2 = {};
  dn2 && (Rr2 = document.createElement(`div`).style, `AnimationEvent` in window || (delete Ir2.animationend.animation, delete Ir2.animationiteration.animation, delete Ir2.animationstart.animation), `TransitionEvent` in window || delete Ir2.transitionend.transition);
  function zr2(e3) {
    if (Lr2[e3]) return Lr2[e3];
    if (!Ir2[e3]) return e3;
    var t3 = Ir2[e3], n3;
    for (n3 in t3) if (t3.hasOwnProperty(n3) && n3 in Rr2) return Lr2[e3] = t3[n3];
    return e3;
  }
  var Br2 = zr2(`animationend`), Vr2 = zr2(`animationiteration`), Hr2 = zr2(`animationstart`), Ur2 = zr2(`transitionrun`), Wr2 = zr2(`transitionstart`), Gr2 = zr2(`transitioncancel`), Kr2 = zr2(`transitionend`), qr2 = /* @__PURE__ */ new Map(), Jr2 = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
  Jr2.push(`scrollEnd`);
  function Yr2(e3, t3) {
    qr2.set(e3, t3), Ot2(t3, [e3]);
  }
  var Xr2 = typeof reportError == `function` ? reportError : function(e3) {
    if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
      var t3 = new window.ErrorEvent(`error`, { bubbles: true, cancelable: true, message: typeof e3 == `object` && e3 && typeof e3.message == `string` ? String(e3.message) : String(e3), error: e3 });
      if (!window.dispatchEvent(t3)) return;
    } else if (typeof process == `object` && typeof process.emit == `function`) {
      process.emit(`uncaughtException`, e3);
      return;
    }
    console.error(e3);
  }, Zr2 = [], Qr2 = 0, $r2 = 0;
  function ei2() {
    for (var e3 = Qr2, t3 = $r2 = Qr2 = 0; t3 < e3; ) {
      var n3 = Zr2[t3];
      Zr2[t3++] = null;
      var r3 = Zr2[t3];
      Zr2[t3++] = null;
      var i3 = Zr2[t3];
      Zr2[t3++] = null;
      var a3 = Zr2[t3];
      if (Zr2[t3++] = null, r3 !== null && i3 !== null) {
        var o3 = r3.pending;
        o3 === null ? i3.next = i3 : (i3.next = o3.next, o3.next = i3), r3.pending = i3;
      }
      a3 !== 0 && ii2(n3, i3, a3);
    }
  }
  function ti2(e3, t3, n3, r3) {
    Zr2[Qr2++] = e3, Zr2[Qr2++] = t3, Zr2[Qr2++] = n3, Zr2[Qr2++] = r3, $r2 |= r3, e3.lanes |= r3, e3 = e3.alternate, e3 !== null && (e3.lanes |= r3);
  }
  function ni2(e3, t3, n3, r3) {
    return ti2(e3, t3, n3, r3), ai2(e3);
  }
  function ri2(e3, t3) {
    return ti2(e3, null, null, t3), ai2(e3);
  }
  function ii2(e3, t3, n3) {
    e3.lanes |= n3;
    var r3 = e3.alternate;
    r3 !== null && (r3.lanes |= n3);
    for (var i3 = false, a3 = e3.return; a3 !== null; ) a3.childLanes |= n3, r3 = a3.alternate, r3 !== null && (r3.childLanes |= n3), a3.tag === 22 && (e3 = a3.stateNode, e3 === null || e3._visibility & 1 || (i3 = true)), e3 = a3, a3 = a3.return;
    return e3.tag === 3 ? (a3 = e3.stateNode, i3 && t3 !== null && (i3 = 31 - Ue2(n3), e3 = a3.hiddenUpdates, r3 = e3[i3], r3 === null ? e3[i3] = [t3] : r3.push(t3), t3.lane = n3 | 536870912), a3) : null;
  }
  function ai2(e3) {
    if (50 < du) throw du = 0, fu = null, Error(i2(185));
    for (var t3 = e3.return; t3 !== null; ) e3 = t3, t3 = e3.return;
    return e3.tag === 3 ? e3.stateNode : null;
  }
  var oi2 = {};
  function si2(e3, t3, n3, r3) {
    this.tag = e3, this.key = n3, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t3, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r3, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ci2(e3, t3, n3, r3) {
    return new si2(e3, t3, n3, r3);
  }
  function li2(e3) {
    return e3 = e3.prototype, !(!e3 || !e3.isReactComponent);
  }
  function ui2(e3, t3) {
    var n3 = e3.alternate;
    return n3 === null ? (n3 = ci2(e3.tag, t3, e3.key, e3.mode), n3.elementType = e3.elementType, n3.type = e3.type, n3.stateNode = e3.stateNode, n3.alternate = e3, e3.alternate = n3) : (n3.pendingProps = t3, n3.type = e3.type, n3.flags = 0, n3.subtreeFlags = 0, n3.deletions = null), n3.flags = e3.flags & 65011712, n3.childLanes = e3.childLanes, n3.lanes = e3.lanes, n3.child = e3.child, n3.memoizedProps = e3.memoizedProps, n3.memoizedState = e3.memoizedState, n3.updateQueue = e3.updateQueue, t3 = e3.dependencies, n3.dependencies = t3 === null ? null : { lanes: t3.lanes, firstContext: t3.firstContext }, n3.sibling = e3.sibling, n3.index = e3.index, n3.ref = e3.ref, n3.refCleanup = e3.refCleanup, n3;
  }
  function di2(e3, t3) {
    e3.flags &= 65011714;
    var n3 = e3.alternate;
    return n3 === null ? (e3.childLanes = 0, e3.lanes = t3, e3.child = null, e3.subtreeFlags = 0, e3.memoizedProps = null, e3.memoizedState = null, e3.updateQueue = null, e3.dependencies = null, e3.stateNode = null) : (e3.childLanes = n3.childLanes, e3.lanes = n3.lanes, e3.child = n3.child, e3.subtreeFlags = 0, e3.deletions = null, e3.memoizedProps = n3.memoizedProps, e3.memoizedState = n3.memoizedState, e3.updateQueue = n3.updateQueue, e3.type = n3.type, t3 = n3.dependencies, e3.dependencies = t3 === null ? null : { lanes: t3.lanes, firstContext: t3.firstContext }), e3;
  }
  function fi2(e3, t3, n3, r3, a3, o3) {
    var s3 = 0;
    if (r3 = e3, typeof e3 == `function`) li2(e3) && (s3 = 1);
    else if (typeof e3 == `string`) s3 = Uf(e3, n3, fe2.current) ? 26 : e3 === `html` || e3 === `head` || e3 === `body` ? 27 : 5;
    else a: switch (e3) {
      case re2:
        return e3 = ci2(31, n3, t3, a3), e3.elementType = re2, e3.lanes = o3, e3;
      case y2:
        return pi2(n3.children, a3, o3, t3);
      case b2:
        s3 = 8, a3 |= 24;
        break;
      case x2:
        return e3 = ci2(12, n3, t3, a3 | 2), e3.elementType = x2, e3.lanes = o3, e3;
      case te2:
        return e3 = ci2(13, n3, t3, a3), e3.elementType = te2, e3.lanes = o3, e3;
      case ne2:
        return e3 = ci2(19, n3, t3, a3), e3.elementType = ne2, e3.lanes = o3, e3;
      default:
        if (typeof e3 == `object` && e3) switch (e3.$$typeof) {
          case S2:
            s3 = 10;
            break a;
          case ee2:
            s3 = 9;
            break a;
          case C2:
            s3 = 11;
            break a;
          case w2:
            s3 = 14;
            break a;
          case T2:
            s3 = 16, r3 = null;
            break a;
        }
        s3 = 29, n3 = Error(i2(130, e3 === null ? `null` : typeof e3, ``)), r3 = null;
    }
    return t3 = ci2(s3, n3, t3, a3), t3.elementType = e3, t3.type = r3, t3.lanes = o3, t3;
  }
  function pi2(e3, t3, n3, r3) {
    return e3 = ci2(7, e3, r3, t3), e3.lanes = n3, e3;
  }
  function mi2(e3, t3, n3) {
    return e3 = ci2(6, e3, null, t3), e3.lanes = n3, e3;
  }
  function hi2(e3) {
    var t3 = ci2(18, null, null, 0);
    return t3.stateNode = e3, t3;
  }
  function gi2(e3, t3, n3) {
    return t3 = ci2(4, e3.children === null ? [] : e3.children, e3.key, t3), t3.lanes = n3, t3.stateNode = { containerInfo: e3.containerInfo, pendingChildren: null, implementation: e3.implementation }, t3;
  }
  var _i2 = /* @__PURE__ */ new WeakMap();
  function vi2(e3, t3) {
    if (typeof e3 == `object` && e3) {
      var n3 = _i2.get(e3);
      return n3 === void 0 ? (t3 = { value: e3, source: t3, stack: Te2(t3) }, _i2.set(e3, t3), t3) : n3;
    }
    return { value: e3, source: t3, stack: Te2(t3) };
  }
  var yi2 = [], bi2 = 0, xi2 = null, Si2 = 0, Ci2 = [], wi2 = 0, Ti2 = null, Ei2 = 1, Di2 = ``;
  function Oi2(e3, t3) {
    yi2[bi2++] = Si2, yi2[bi2++] = xi2, xi2 = e3, Si2 = t3;
  }
  function ki2(e3, t3, n3) {
    Ci2[wi2++] = Ei2, Ci2[wi2++] = Di2, Ci2[wi2++] = Ti2, Ti2 = e3;
    var r3 = Ei2;
    e3 = Di2;
    var i3 = 32 - Ue2(r3) - 1;
    r3 &= ~(1 << i3), n3 += 1;
    var a3 = 32 - Ue2(t3) + i3;
    if (30 < a3) {
      var o3 = i3 - i3 % 5;
      a3 = (r3 & (1 << o3) - 1).toString(32), r3 >>= o3, i3 -= o3, Ei2 = 1 << 32 - Ue2(t3) + i3 | n3 << i3 | r3, Di2 = a3 + e3;
    } else Ei2 = 1 << a3 | n3 << i3 | r3, Di2 = e3;
  }
  function Ai2(e3) {
    e3.return !== null && (Oi2(e3, 1), ki2(e3, 1, 0));
  }
  function ji2(e3) {
    for (; e3 === xi2; ) xi2 = yi2[--bi2], yi2[bi2] = null, Si2 = yi2[--bi2], yi2[bi2] = null;
    for (; e3 === Ti2; ) Ti2 = Ci2[--wi2], Ci2[wi2] = null, Di2 = Ci2[--wi2], Ci2[wi2] = null, Ei2 = Ci2[--wi2], Ci2[wi2] = null;
  }
  function Mi2(e3, t3) {
    Ci2[wi2++] = Ei2, Ci2[wi2++] = Di2, Ci2[wi2++] = Ti2, Ei2 = t3.id, Di2 = t3.overflow, Ti2 = e3;
  }
  var Ni2 = null, z2 = null, B2 = false, Pi2 = null, Fi2 = false, Ii2 = Error(i2(519));
  function Li2(e3) {
    throw Ui2(vi2(Error(i2(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`, ``)), e3)), Ii2;
  }
  function Ri2(e3) {
    var t3 = e3.stateNode, n3 = e3.type, r3 = e3.memoizedProps;
    switch (t3[ft2] = e3, t3[pt2] = r3, n3) {
      case `dialog`:
        Q(`cancel`, t3), Q(`close`, t3);
        break;
      case `iframe`:
      case `object`:
      case `embed`:
        Q(`load`, t3);
        break;
      case `video`:
      case `audio`:
        for (n3 = 0; n3 < _d.length; n3++) Q(_d[n3], t3);
        break;
      case `source`:
        Q(`error`, t3);
        break;
      case `img`:
      case `image`:
      case `link`:
        Q(`error`, t3), Q(`load`, t3);
        break;
      case `details`:
        Q(`toggle`, t3);
        break;
      case `input`:
        Q(`invalid`, t3), Wt2(t3, r3.value, r3.defaultValue, r3.checked, r3.defaultChecked, r3.type, r3.name, true);
        break;
      case `select`:
        Q(`invalid`, t3);
        break;
      case `textarea`:
        Q(`invalid`, t3), Jt2(t3, r3.value, r3.defaultValue, r3.children);
    }
    n3 = r3.children, typeof n3 != `string` && typeof n3 != `number` && typeof n3 != `bigint` || t3.textContent === `` + n3 || true === r3.suppressHydrationWarning || Md(t3.textContent, n3) ? (r3.popover != null && (Q(`beforetoggle`, t3), Q(`toggle`, t3)), r3.onScroll != null && Q(`scroll`, t3), r3.onScrollEnd != null && Q(`scrollend`, t3), r3.onClick != null && (t3.onclick = I2), t3 = true) : t3 = false, t3 || Li2(e3, true);
  }
  function zi2(e3) {
    for (Ni2 = e3.return; Ni2; ) switch (Ni2.tag) {
      case 5:
      case 31:
      case 13:
        Fi2 = false;
        return;
      case 27:
      case 3:
        Fi2 = true;
        return;
      default:
        Ni2 = Ni2.return;
    }
  }
  function Bi2(e3) {
    if (e3 !== Ni2) return false;
    if (!B2) return zi2(e3), B2 = true, false;
    var t3 = e3.tag, n3;
    if ((n3 = t3 !== 3 && t3 !== 27) && ((n3 = t3 === 5) && (n3 = e3.type, n3 = n3 === `form` || n3 === `button` || Ud(e3.type, e3.memoizedProps)), n3 = !n3), n3 && z2 && Li2(e3), zi2(e3), t3 === 13) {
      if (e3 = e3.memoizedState, e3 = e3 === null ? null : e3.dehydrated, !e3) throw Error(i2(317));
      z2 = uf(e3);
    } else if (t3 === 31) {
      if (e3 = e3.memoizedState, e3 = e3 === null ? null : e3.dehydrated, !e3) throw Error(i2(317));
      z2 = uf(e3);
    } else t3 === 27 ? (t3 = z2, Zd(e3.type) ? (e3 = lf, lf = null, z2 = e3) : z2 = t3) : z2 = Ni2 ? cf(e3.stateNode.nextSibling) : null;
    return true;
  }
  function Vi2() {
    z2 = Ni2 = null, B2 = false;
  }
  function Hi2() {
    var e3 = Pi2;
    return e3 !== null && (Zl === null ? Zl = e3 : Zl.push.apply(Zl, e3), Pi2 = null), e3;
  }
  function Ui2(e3) {
    Pi2 === null ? Pi2 = [e3] : Pi2.push(e3);
  }
  var Wi2 = k2(null), Gi2 = null, Ki2 = null;
  function qi2(e3, t3, n3) {
    j2(Wi2, t3._currentValue), t3._currentValue = n3;
  }
  function Ji2(e3) {
    e3._currentValue = Wi2.current, A2(Wi2);
  }
  function V2(e3, t3, n3) {
    for (; e3 !== null; ) {
      var r3 = e3.alternate;
      if ((e3.childLanes & t3) === t3 ? r3 !== null && (r3.childLanes & t3) !== t3 && (r3.childLanes |= t3) : (e3.childLanes |= t3, r3 !== null && (r3.childLanes |= t3)), e3 === n3) break;
      e3 = e3.return;
    }
  }
  function Yi2(e3, t3, n3, r3) {
    var a3 = e3.child;
    for (a3 !== null && (a3.return = e3); a3 !== null; ) {
      var o3 = a3.dependencies;
      if (o3 !== null) {
        var s3 = a3.child;
        o3 = o3.firstContext;
        a: for (; o3 !== null; ) {
          var c3 = o3;
          o3 = a3;
          for (var l3 = 0; l3 < t3.length; l3++) if (c3.context === t3[l3]) {
            o3.lanes |= n3, c3 = o3.alternate, c3 !== null && (c3.lanes |= n3), V2(o3.return, n3, e3), r3 || (s3 = null);
            break a;
          }
          o3 = c3.next;
        }
      } else if (a3.tag === 18) {
        if (s3 = a3.return, s3 === null) throw Error(i2(341));
        s3.lanes |= n3, o3 = s3.alternate, o3 !== null && (o3.lanes |= n3), V2(s3, n3, e3), s3 = null;
      } else s3 = a3.child;
      if (s3 !== null) s3.return = a3;
      else for (s3 = a3; s3 !== null; ) {
        if (s3 === e3) {
          s3 = null;
          break;
        }
        if (a3 = s3.sibling, a3 !== null) {
          a3.return = s3.return, s3 = a3;
          break;
        }
        s3 = s3.return;
      }
      a3 = s3;
    }
  }
  function Xi2(e3, t3, n3, r3) {
    e3 = null;
    for (var a3 = t3, o3 = false; a3 !== null; ) {
      if (!o3) {
        if (a3.flags & 524288) o3 = true;
        else if (a3.flags & 262144) break;
      }
      if (a3.tag === 10) {
        var s3 = a3.alternate;
        if (s3 === null) throw Error(i2(387));
        if (s3 = s3.memoizedProps, s3 !== null) {
          var c3 = a3.type;
          Cr2(a3.pendingProps.value, s3.value) || (e3 === null ? e3 = [c3] : e3.push(c3));
        }
      } else if (a3 === me2.current) {
        if (s3 = a3.alternate, s3 === null) throw Error(i2(387));
        s3.memoizedState.memoizedState !== a3.memoizedState.memoizedState && (e3 === null ? e3 = [Qf] : e3.push(Qf));
      }
      a3 = a3.return;
    }
    e3 !== null && Yi2(t3, e3, n3, r3), t3.flags |= 262144;
  }
  function Zi2(e3) {
    for (e3 = e3.firstContext; e3 !== null; ) {
      if (!Cr2(e3.context._currentValue, e3.memoizedValue)) return true;
      e3 = e3.next;
    }
    return false;
  }
  function Qi2(e3) {
    Gi2 = e3, Ki2 = null, e3 = e3.dependencies, e3 !== null && (e3.firstContext = null);
  }
  function $i2(e3) {
    return ta2(Gi2, e3);
  }
  function ea2(e3, t3) {
    return Gi2 === null && Qi2(e3), ta2(e3, t3);
  }
  function ta2(e3, t3) {
    var n3 = t3._currentValue;
    if (t3 = { context: t3, memoizedValue: n3, next: null }, Ki2 === null) {
      if (e3 === null) throw Error(i2(308));
      Ki2 = t3, e3.dependencies = { lanes: 0, firstContext: t3 }, e3.flags |= 524288;
    } else Ki2 = Ki2.next = t3;
    return n3;
  }
  var na2 = typeof AbortController < `u` ? AbortController : function() {
    var e3 = [], t3 = this.signal = { aborted: false, addEventListener: function(t4, n3) {
      e3.push(n3);
    } };
    this.abort = function() {
      t3.aborted = true, e3.forEach(function(e4) {
        return e4();
      });
    };
  }, ra2 = t2.unstable_scheduleCallback, ia2 = t2.unstable_NormalPriority, aa2 = { $$typeof: S2, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
  function oa2() {
    return { controller: new na2(), data: /* @__PURE__ */ new Map(), refCount: 0 };
  }
  function sa2(e3) {
    e3.refCount--, e3.refCount === 0 && ra2(ia2, function() {
      e3.controller.abort();
    });
  }
  var ca2 = null, la2 = 0, ua2 = 0, da2 = null;
  function fa2(e3, t3) {
    if (ca2 === null) {
      var n3 = ca2 = [];
      la2 = 0, ua2 = dd(), da2 = { status: `pending`, value: void 0, then: function(e4) {
        n3.push(e4);
      } };
    }
    return la2++, t3.then(pa2, pa2), t3;
  }
  function pa2() {
    if (--la2 === 0 && ca2 !== null) {
      da2 !== null && (da2.status = `fulfilled`);
      var e3 = ca2;
      ca2 = null, ua2 = 0, da2 = null;
      for (var t3 = 0; t3 < e3.length; t3++) (0, e3[t3])();
    }
  }
  function ma2(e3, t3) {
    var n3 = [], r3 = { status: `pending`, value: null, reason: null, then: function(e4) {
      n3.push(e4);
    } };
    return e3.then(function() {
      r3.status = `fulfilled`, r3.value = t3;
      for (var e4 = 0; e4 < n3.length; e4++) (0, n3[e4])(t3);
    }, function(e4) {
      for (r3.status = `rejected`, r3.reason = e4, e4 = 0; e4 < n3.length; e4++) (0, n3[e4])(void 0);
    }), r3;
  }
  var ha2 = D2.S;
  D2.S = function(e3, t3) {
    eu = je2(), typeof t3 == `object` && t3 && typeof t3.then == `function` && fa2(e3, t3), ha2 !== null && ha2(e3, t3);
  };
  var ga2 = k2(null);
  function _a2() {
    var e3 = ga2.current;
    return e3 === null ? q.pooledCache : e3;
  }
  function va2(e3, t3) {
    t3 === null ? j2(ga2, ga2.current) : j2(ga2, t3.pool);
  }
  function ya2() {
    var e3 = _a2();
    return e3 === null ? null : { parent: aa2._currentValue, pool: e3 };
  }
  var ba2 = Error(i2(460)), xa2 = Error(i2(474)), Sa2 = Error(i2(542)), Ca2 = { then: function() {
  } };
  function wa2(e3) {
    return e3 = e3.status, e3 === `fulfilled` || e3 === `rejected`;
  }
  function Ta2(e3, t3, n3) {
    switch (n3 = e3[n3], n3 === void 0 ? e3.push(t3) : n3 !== t3 && (t3.then(I2, I2), t3 = n3), t3.status) {
      case `fulfilled`:
        return t3.value;
      case `rejected`:
        throw e3 = t3.reason, ka2(e3), e3;
      default:
        if (typeof t3.status == `string`) t3.then(I2, I2);
        else {
          if (e3 = q, e3 !== null && 100 < e3.shellSuspendCounter) throw Error(i2(482));
          e3 = t3, e3.status = `pending`, e3.then(function(e4) {
            if (t3.status === `pending`) {
              var n4 = t3;
              n4.status = `fulfilled`, n4.value = e4;
            }
          }, function(e4) {
            if (t3.status === `pending`) {
              var n4 = t3;
              n4.status = `rejected`, n4.reason = e4;
            }
          });
        }
        switch (t3.status) {
          case `fulfilled`:
            return t3.value;
          case `rejected`:
            throw e3 = t3.reason, ka2(e3), e3;
        }
        throw Da2 = t3, ba2;
    }
  }
  function Ea2(e3) {
    try {
      var t3 = e3._init;
      return t3(e3._payload);
    } catch (e4) {
      throw typeof e4 == `object` && e4 && typeof e4.then == `function` ? (Da2 = e4, ba2) : e4;
    }
  }
  var Da2 = null;
  function Oa2() {
    if (Da2 === null) throw Error(i2(459));
    var e3 = Da2;
    return Da2 = null, e3;
  }
  function ka2(e3) {
    if (e3 === ba2 || e3 === Sa2) throw Error(i2(483));
  }
  var Aa2 = null, ja2 = 0;
  function Ma2(e3) {
    var t3 = ja2;
    return ja2 += 1, Aa2 === null && (Aa2 = []), Ta2(Aa2, e3, t3);
  }
  function Na2(e3, t3) {
    t3 = t3.props.ref, e3.ref = t3 === void 0 ? null : t3;
  }
  function Pa2(e3, t3) {
    throw t3.$$typeof === g2 ? Error(i2(525)) : (e3 = Object.prototype.toString.call(t3), Error(i2(31, e3 === `[object Object]` ? `object with keys {` + Object.keys(t3).join(`, `) + `}` : e3)));
  }
  function Fa2(e3) {
    function t3(t4, n4) {
      if (e3) {
        var r4 = t4.deletions;
        r4 === null ? (t4.deletions = [n4], t4.flags |= 16) : r4.push(n4);
      }
    }
    function n3(n4, r4) {
      if (!e3) return null;
      for (; r4 !== null; ) t3(n4, r4), r4 = r4.sibling;
      return null;
    }
    function r3(e4) {
      for (var t4 = /* @__PURE__ */ new Map(); e4 !== null; ) e4.key === null ? t4.set(e4.index, e4) : t4.set(e4.key, e4), e4 = e4.sibling;
      return t4;
    }
    function a3(e4, t4) {
      return e4 = ui2(e4, t4), e4.index = 0, e4.sibling = null, e4;
    }
    function o3(t4, n4, r4) {
      return t4.index = r4, e3 ? (r4 = t4.alternate, r4 === null ? (t4.flags |= 67108866, n4) : (r4 = r4.index, r4 < n4 ? (t4.flags |= 67108866, n4) : r4)) : (t4.flags |= 1048576, n4);
    }
    function s3(t4) {
      return e3 && t4.alternate === null && (t4.flags |= 67108866), t4;
    }
    function c3(e4, t4, n4, r4) {
      return t4 === null || t4.tag !== 6 ? (t4 = mi2(n4, e4.mode, r4), t4.return = e4, t4) : (t4 = a3(t4, n4), t4.return = e4, t4);
    }
    function l3(e4, t4, n4, r4) {
      var i3 = n4.type;
      return i3 === y2 ? d3(e4, t4, n4.props.children, r4, n4.key) : t4 !== null && (t4.elementType === i3 || typeof i3 == `object` && i3 && i3.$$typeof === T2 && Ea2(i3) === t4.type) ? (t4 = a3(t4, n4.props), Na2(t4, n4), t4.return = e4, t4) : (t4 = fi2(n4.type, n4.key, n4.props, null, e4.mode, r4), Na2(t4, n4), t4.return = e4, t4);
    }
    function u2(e4, t4, n4, r4) {
      return t4 === null || t4.tag !== 4 || t4.stateNode.containerInfo !== n4.containerInfo || t4.stateNode.implementation !== n4.implementation ? (t4 = gi2(n4, e4.mode, r4), t4.return = e4, t4) : (t4 = a3(t4, n4.children || []), t4.return = e4, t4);
    }
    function d3(e4, t4, n4, r4, i3) {
      return t4 === null || t4.tag !== 7 ? (t4 = pi2(n4, e4.mode, r4, i3), t4.return = e4, t4) : (t4 = a3(t4, n4), t4.return = e4, t4);
    }
    function f2(e4, t4, n4) {
      if (typeof t4 == `string` && t4 !== `` || typeof t4 == `number` || typeof t4 == `bigint`) return t4 = mi2(`` + t4, e4.mode, n4), t4.return = e4, t4;
      if (typeof t4 == `object` && t4) {
        switch (t4.$$typeof) {
          case _2:
            return n4 = fi2(t4.type, t4.key, t4.props, null, e4.mode, n4), Na2(n4, t4), n4.return = e4, n4;
          case v2:
            return t4 = gi2(t4, e4.mode, n4), t4.return = e4, t4;
          case T2:
            return t4 = Ea2(t4), f2(e4, t4, n4);
        }
        if (ce2(t4) || ae2(t4)) return t4 = pi2(t4, e4.mode, n4, null), t4.return = e4, t4;
        if (typeof t4.then == `function`) return f2(e4, Ma2(t4), n4);
        if (t4.$$typeof === S2) return f2(e4, ea2(e4, t4), n4);
        Pa2(e4, t4);
      }
      return null;
    }
    function p3(e4, t4, n4, r4) {
      var i3 = t4 === null ? null : t4.key;
      if (typeof n4 == `string` && n4 !== `` || typeof n4 == `number` || typeof n4 == `bigint`) return i3 === null ? c3(e4, t4, `` + n4, r4) : null;
      if (typeof n4 == `object` && n4) {
        switch (n4.$$typeof) {
          case _2:
            return n4.key === i3 ? l3(e4, t4, n4, r4) : null;
          case v2:
            return n4.key === i3 ? u2(e4, t4, n4, r4) : null;
          case T2:
            return n4 = Ea2(n4), p3(e4, t4, n4, r4);
        }
        if (ce2(n4) || ae2(n4)) return i3 === null ? d3(e4, t4, n4, r4, null) : null;
        if (typeof n4.then == `function`) return p3(e4, t4, Ma2(n4), r4);
        if (n4.$$typeof === S2) return p3(e4, t4, ea2(e4, n4), r4);
        Pa2(e4, n4);
      }
      return null;
    }
    function m2(e4, t4, n4, r4, i3) {
      if (typeof r4 == `string` && r4 !== `` || typeof r4 == `number` || typeof r4 == `bigint`) return e4 = e4.get(n4) || null, c3(t4, e4, `` + r4, i3);
      if (typeof r4 == `object` && r4) {
        switch (r4.$$typeof) {
          case _2:
            return e4 = e4.get(r4.key === null ? n4 : r4.key) || null, l3(t4, e4, r4, i3);
          case v2:
            return e4 = e4.get(r4.key === null ? n4 : r4.key) || null, u2(t4, e4, r4, i3);
          case T2:
            return r4 = Ea2(r4), m2(e4, t4, n4, r4, i3);
        }
        if (ce2(r4) || ae2(r4)) return e4 = e4.get(n4) || null, d3(t4, e4, r4, i3, null);
        if (typeof r4.then == `function`) return m2(e4, t4, n4, Ma2(r4), i3);
        if (r4.$$typeof === S2) return m2(e4, t4, n4, ea2(t4, r4), i3);
        Pa2(t4, r4);
      }
      return null;
    }
    function h3(i3, a4, s4, c4) {
      for (var l4 = null, u3 = null, d4 = a4, h4 = a4 = 0, g4 = null; d4 !== null && h4 < s4.length; h4++) {
        d4.index > h4 ? (g4 = d4, d4 = null) : g4 = d4.sibling;
        var _3 = p3(i3, d4, s4[h4], c4);
        if (_3 === null) {
          d4 === null && (d4 = g4);
          break;
        }
        e3 && d4 && _3.alternate === null && t3(i3, d4), a4 = o3(_3, a4, h4), u3 === null ? l4 = _3 : u3.sibling = _3, u3 = _3, d4 = g4;
      }
      if (h4 === s4.length) return n3(i3, d4), B2 && Oi2(i3, h4), l4;
      if (d4 === null) {
        for (; h4 < s4.length; h4++) d4 = f2(i3, s4[h4], c4), d4 !== null && (a4 = o3(d4, a4, h4), u3 === null ? l4 = d4 : u3.sibling = d4, u3 = d4);
        return B2 && Oi2(i3, h4), l4;
      }
      for (d4 = r3(d4); h4 < s4.length; h4++) g4 = m2(d4, i3, h4, s4[h4], c4), g4 !== null && (e3 && g4.alternate !== null && d4.delete(g4.key === null ? h4 : g4.key), a4 = o3(g4, a4, h4), u3 === null ? l4 = g4 : u3.sibling = g4, u3 = g4);
      return e3 && d4.forEach(function(e4) {
        return t3(i3, e4);
      }), B2 && Oi2(i3, h4), l4;
    }
    function g3(a4, s4, c4, l4) {
      if (c4 == null) throw Error(i2(151));
      for (var u3 = null, d4 = null, h4 = s4, g4 = s4 = 0, _3 = null, v3 = c4.next(); h4 !== null && !v3.done; g4++, v3 = c4.next()) {
        h4.index > g4 ? (_3 = h4, h4 = null) : _3 = h4.sibling;
        var y3 = p3(a4, h4, v3.value, l4);
        if (y3 === null) {
          h4 === null && (h4 = _3);
          break;
        }
        e3 && h4 && y3.alternate === null && t3(a4, h4), s4 = o3(y3, s4, g4), d4 === null ? u3 = y3 : d4.sibling = y3, d4 = y3, h4 = _3;
      }
      if (v3.done) return n3(a4, h4), B2 && Oi2(a4, g4), u3;
      if (h4 === null) {
        for (; !v3.done; g4++, v3 = c4.next()) v3 = f2(a4, v3.value, l4), v3 !== null && (s4 = o3(v3, s4, g4), d4 === null ? u3 = v3 : d4.sibling = v3, d4 = v3);
        return B2 && Oi2(a4, g4), u3;
      }
      for (h4 = r3(h4); !v3.done; g4++, v3 = c4.next()) v3 = m2(h4, a4, g4, v3.value, l4), v3 !== null && (e3 && v3.alternate !== null && h4.delete(v3.key === null ? g4 : v3.key), s4 = o3(v3, s4, g4), d4 === null ? u3 = v3 : d4.sibling = v3, d4 = v3);
      return e3 && h4.forEach(function(e4) {
        return t3(a4, e4);
      }), B2 && Oi2(a4, g4), u3;
    }
    function b3(e4, r4, o4, c4) {
      if (typeof o4 == `object` && o4 && o4.type === y2 && o4.key === null && (o4 = o4.props.children), typeof o4 == `object` && o4) {
        switch (o4.$$typeof) {
          case _2:
            a: {
              for (var l4 = o4.key; r4 !== null; ) {
                if (r4.key === l4) {
                  if (l4 = o4.type, l4 === y2) {
                    if (r4.tag === 7) {
                      n3(e4, r4.sibling), c4 = a3(r4, o4.props.children), c4.return = e4, e4 = c4;
                      break a;
                    }
                  } else if (r4.elementType === l4 || typeof l4 == `object` && l4 && l4.$$typeof === T2 && Ea2(l4) === r4.type) {
                    n3(e4, r4.sibling), c4 = a3(r4, o4.props), Na2(c4, o4), c4.return = e4, e4 = c4;
                    break a;
                  }
                  n3(e4, r4);
                  break;
                }
                t3(e4, r4), r4 = r4.sibling;
              }
              o4.type === y2 ? (c4 = pi2(o4.props.children, e4.mode, c4, o4.key), c4.return = e4, e4 = c4) : (c4 = fi2(o4.type, o4.key, o4.props, null, e4.mode, c4), Na2(c4, o4), c4.return = e4, e4 = c4);
            }
            return s3(e4);
          case v2:
            a: {
              for (l4 = o4.key; r4 !== null; ) {
                if (r4.key === l4) {
                  if (r4.tag === 4 && r4.stateNode.containerInfo === o4.containerInfo && r4.stateNode.implementation === o4.implementation) {
                    n3(e4, r4.sibling), c4 = a3(r4, o4.children || []), c4.return = e4, e4 = c4;
                    break a;
                  }
                  n3(e4, r4);
                  break;
                }
                t3(e4, r4), r4 = r4.sibling;
              }
              c4 = gi2(o4, e4.mode, c4), c4.return = e4, e4 = c4;
            }
            return s3(e4);
          case T2:
            return o4 = Ea2(o4), b3(e4, r4, o4, c4);
        }
        if (ce2(o4)) return h3(e4, r4, o4, c4);
        if (ae2(o4)) {
          if (l4 = ae2(o4), typeof l4 != `function`) throw Error(i2(150));
          return o4 = l4.call(o4), g3(e4, r4, o4, c4);
        }
        if (typeof o4.then == `function`) return b3(e4, r4, Ma2(o4), c4);
        if (o4.$$typeof === S2) return b3(e4, r4, ea2(e4, o4), c4);
        Pa2(e4, o4);
      }
      return typeof o4 == `string` && o4 !== `` || typeof o4 == `number` || typeof o4 == `bigint` ? (o4 = `` + o4, r4 !== null && r4.tag === 6 ? (n3(e4, r4.sibling), c4 = a3(r4, o4), c4.return = e4, e4 = c4) : (n3(e4, r4), c4 = mi2(o4, e4.mode, c4), c4.return = e4, e4 = c4), s3(e4)) : n3(e4, r4);
    }
    return function(e4, t4, n4, r4) {
      try {
        ja2 = 0;
        var i3 = b3(e4, t4, n4, r4);
        return Aa2 = null, i3;
      } catch (t5) {
        if (t5 === ba2 || t5 === Sa2) throw t5;
        var a4 = ci2(29, t5, null, e4.mode);
        return a4.lanes = r4, a4.return = e4, a4;
      }
    };
  }
  var Ia2 = Fa2(true), La2 = Fa2(false), Ra2 = false;
  function za2(e3) {
    e3.updateQueue = { baseState: e3.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
  }
  function Ba2(e3, t3) {
    e3 = e3.updateQueue, t3.updateQueue === e3 && (t3.updateQueue = { baseState: e3.baseState, firstBaseUpdate: e3.firstBaseUpdate, lastBaseUpdate: e3.lastBaseUpdate, shared: e3.shared, callbacks: null });
  }
  function Va2(e3) {
    return { lane: e3, tag: 0, payload: null, callback: null, next: null };
  }
  function Ha2(e3, t3, n3) {
    var r3 = e3.updateQueue;
    if (r3 === null) return null;
    if (r3 = r3.shared, K & 2) {
      var i3 = r3.pending;
      return i3 === null ? t3.next = t3 : (t3.next = i3.next, i3.next = t3), r3.pending = t3, t3 = ai2(e3), ii2(e3, null, n3), t3;
    }
    return ti2(e3, r3, t3, n3), ai2(e3);
  }
  function Ua2(e3, t3, n3) {
    if (t3 = t3.updateQueue, t3 !== null && (t3 = t3.shared, n3 & 4194048)) {
      var r3 = t3.lanes;
      r3 &= e3.pendingLanes, n3 |= r3, t3.lanes = n3, at2(e3, n3);
    }
  }
  function Wa2(e3, t3) {
    var n3 = e3.updateQueue, r3 = e3.alternate;
    if (r3 !== null && (r3 = r3.updateQueue, n3 === r3)) {
      var i3 = null, a3 = null;
      if (n3 = n3.firstBaseUpdate, n3 !== null) {
        do {
          var o3 = { lane: n3.lane, tag: n3.tag, payload: n3.payload, callback: null, next: null };
          a3 === null ? i3 = a3 = o3 : a3 = a3.next = o3, n3 = n3.next;
        } while (n3 !== null);
        a3 === null ? i3 = a3 = t3 : a3 = a3.next = t3;
      } else i3 = a3 = t3;
      n3 = { baseState: r3.baseState, firstBaseUpdate: i3, lastBaseUpdate: a3, shared: r3.shared, callbacks: r3.callbacks }, e3.updateQueue = n3;
      return;
    }
    e3 = n3.lastBaseUpdate, e3 === null ? n3.firstBaseUpdate = t3 : e3.next = t3, n3.lastBaseUpdate = t3;
  }
  var Ga2 = false;
  function Ka2() {
    if (Ga2) {
      var e3 = da2;
      if (e3 !== null) throw e3;
    }
  }
  function qa2(e3, t3, n3, r3) {
    Ga2 = false;
    var i3 = e3.updateQueue;
    Ra2 = false;
    var a3 = i3.firstBaseUpdate, o3 = i3.lastBaseUpdate, s3 = i3.shared.pending;
    if (s3 !== null) {
      i3.shared.pending = null;
      var c3 = s3, l3 = c3.next;
      c3.next = null, o3 === null ? a3 = l3 : o3.next = l3, o3 = c3;
      var u2 = e3.alternate;
      u2 !== null && (u2 = u2.updateQueue, s3 = u2.lastBaseUpdate, s3 !== o3 && (s3 === null ? u2.firstBaseUpdate = l3 : s3.next = l3, u2.lastBaseUpdate = c3));
    }
    if (a3 !== null) {
      var d3 = i3.baseState;
      o3 = 0, u2 = l3 = c3 = null, s3 = a3;
      do {
        var f2 = s3.lane & -536870913, p3 = f2 !== s3.lane;
        if (p3 ? (Y & f2) === f2 : (r3 & f2) === f2) {
          f2 !== 0 && f2 === ua2 && (Ga2 = true), u2 !== null && (u2 = u2.next = { lane: 0, tag: s3.tag, payload: s3.payload, callback: null, next: null });
          a: {
            var m2 = e3, g3 = s3;
            f2 = t3;
            var _3 = n3;
            switch (g3.tag) {
              case 1:
                if (m2 = g3.payload, typeof m2 == `function`) {
                  d3 = m2.call(_3, d3, f2);
                  break a;
                }
                d3 = m2;
                break a;
              case 3:
                m2.flags = m2.flags & -65537 | 128;
              case 0:
                if (m2 = g3.payload, f2 = typeof m2 == `function` ? m2.call(_3, d3, f2) : m2, f2 == null) break a;
                d3 = h2({}, d3, f2);
                break a;
              case 2:
                Ra2 = true;
            }
          }
          f2 = s3.callback, f2 !== null && (e3.flags |= 64, p3 && (e3.flags |= 8192), p3 = i3.callbacks, p3 === null ? i3.callbacks = [f2] : p3.push(f2));
        } else p3 = { lane: f2, tag: s3.tag, payload: s3.payload, callback: s3.callback, next: null }, u2 === null ? (l3 = u2 = p3, c3 = d3) : u2 = u2.next = p3, o3 |= f2;
        if (s3 = s3.next, s3 === null) {
          if (s3 = i3.shared.pending, s3 === null) break;
          p3 = s3, s3 = p3.next, p3.next = null, i3.lastBaseUpdate = p3, i3.shared.pending = null;
        }
      } while (1);
      u2 === null && (c3 = d3), i3.baseState = c3, i3.firstBaseUpdate = l3, i3.lastBaseUpdate = u2, a3 === null && (i3.shared.lanes = 0), Gl |= o3, e3.lanes = o3, e3.memoizedState = d3;
    }
  }
  function Ja2(e3, t3) {
    if (typeof e3 != `function`) throw Error(i2(191, e3));
    e3.call(t3);
  }
  function Ya2(e3, t3) {
    var n3 = e3.callbacks;
    if (n3 !== null) for (e3.callbacks = null, e3 = 0; e3 < n3.length; e3++) Ja2(n3[e3], t3);
  }
  var Xa2 = k2(null), Za2 = k2(0);
  function Qa2(e3, t3) {
    e3 = Ul, j2(Za2, e3), j2(Xa2, t3), Ul = e3 | t3.baseLanes;
  }
  function $a2() {
    j2(Za2, Ul), j2(Xa2, Xa2.current);
  }
  function eo2() {
    Ul = Za2.current, A2(Xa2), A2(Za2);
  }
  var to2 = k2(null), no2 = null;
  function ro(e3) {
    var t3 = e3.alternate;
    j2(co, co.current & 1), j2(to2, e3), no2 === null && (t3 === null || Xa2.current !== null || t3.memoizedState !== null) && (no2 = e3);
  }
  function io(e3) {
    j2(co, co.current), j2(to2, e3), no2 === null && (no2 = e3);
  }
  function ao(e3) {
    e3.tag === 22 ? (j2(co, co.current), j2(to2, e3), no2 === null && (no2 = e3)) : oo(e3);
  }
  function oo() {
    j2(co, co.current), j2(to2, to2.current);
  }
  function so(e3) {
    A2(to2), no2 === e3 && (no2 = null), A2(co);
  }
  var co = k2(0);
  function lo(e3) {
    for (var t3 = e3; t3 !== null; ) {
      if (t3.tag === 13) {
        var n3 = t3.memoizedState;
        if (n3 !== null && (n3 = n3.dehydrated, n3 === null || af(n3) || of(n3))) return t3;
      } else if (t3.tag === 19 && (t3.memoizedProps.revealOrder === `forwards` || t3.memoizedProps.revealOrder === `backwards` || t3.memoizedProps.revealOrder === `unstable_legacy-backwards` || t3.memoizedProps.revealOrder === `together`)) {
        if (t3.flags & 128) return t3;
      } else if (t3.child !== null) {
        t3.child.return = t3, t3 = t3.child;
        continue;
      }
      if (t3 === e3) break;
      for (; t3.sibling === null; ) {
        if (t3.return === null || t3.return === e3) return null;
        t3 = t3.return;
      }
      t3.sibling.return = t3.return, t3 = t3.sibling;
    }
    return null;
  }
  var uo = 0, H = null, U = null, fo = null, po = false, mo = false, ho = false, go = 0, _o = 0, vo = null, yo = 0;
  function bo() {
    throw Error(i2(321));
  }
  function xo(e3, t3) {
    if (t3 === null) return false;
    for (var n3 = 0; n3 < t3.length && n3 < e3.length; n3++) if (!Cr2(e3[n3], t3[n3])) return false;
    return true;
  }
  function So(e3, t3, n3, r3, i3, a3) {
    return uo = a3, H = t3, t3.memoizedState = null, t3.updateQueue = null, t3.lanes = 0, D2.H = e3 === null || e3.memoizedState === null ? zs : Bs, ho = false, a3 = n3(r3, i3), ho = false, mo && (a3 = wo(t3, n3, r3, i3)), Co(e3), a3;
  }
  function Co(e3) {
    D2.H = Rs;
    var t3 = U !== null && U.next !== null;
    if (uo = 0, fo = U = H = null, po = false, _o = 0, vo = null, t3) throw Error(i2(300));
    e3 === null || rc || (e3 = e3.dependencies, e3 !== null && Zi2(e3) && (rc = true));
  }
  function wo(e3, t3, n3, r3) {
    H = e3;
    var a3 = 0;
    do {
      if (mo && (vo = null), _o = 0, mo = false, 25 <= a3) throw Error(i2(301));
      if (a3 += 1, fo = U = null, e3.updateQueue != null) {
        var o3 = e3.updateQueue;
        o3.lastEffect = null, o3.events = null, o3.stores = null, o3.memoCache != null && (o3.memoCache.index = 0);
      }
      D2.H = Vs, o3 = t3(n3, r3);
    } while (mo);
    return o3;
  }
  function To() {
    var e3 = D2.H, t3 = e3.useState()[0];
    return t3 = typeof t3.then == `function` ? Mo(t3) : t3, e3 = e3.useState()[0], (U === null ? null : U.memoizedState) !== e3 && (H.flags |= 1024), t3;
  }
  function Eo() {
    var e3 = go !== 0;
    return go = 0, e3;
  }
  function Do(e3, t3, n3) {
    t3.updateQueue = e3.updateQueue, t3.flags &= -2053, e3.lanes &= ~n3;
  }
  function Oo(e3) {
    if (po) {
      for (e3 = e3.memoizedState; e3 !== null; ) {
        var t3 = e3.queue;
        t3 !== null && (t3.pending = null), e3 = e3.next;
      }
      po = false;
    }
    uo = 0, fo = U = H = null, mo = false, _o = go = 0, vo = null;
  }
  function ko() {
    var e3 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return fo === null ? H.memoizedState = fo = e3 : fo = fo.next = e3, fo;
  }
  function Ao() {
    if (U === null) {
      var e3 = H.alternate;
      e3 = e3 === null ? null : e3.memoizedState;
    } else e3 = U.next;
    var t3 = fo === null ? H.memoizedState : fo.next;
    if (t3 !== null) fo = t3, U = e3;
    else {
      if (e3 === null) throw H.alternate === null ? Error(i2(467)) : Error(i2(310));
      U = e3, e3 = { memoizedState: U.memoizedState, baseState: U.baseState, baseQueue: U.baseQueue, queue: U.queue, next: null }, fo === null ? H.memoizedState = fo = e3 : fo = fo.next = e3;
    }
    return fo;
  }
  function jo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Mo(e3) {
    var t3 = _o;
    return _o += 1, vo === null && (vo = []), e3 = Ta2(vo, e3, t3), t3 = H, (fo === null ? t3.memoizedState : fo.next) === null && (t3 = t3.alternate, D2.H = t3 === null || t3.memoizedState === null ? zs : Bs), e3;
  }
  function No(e3) {
    if (typeof e3 == `object` && e3) {
      if (typeof e3.then == `function`) return Mo(e3);
      if (e3.$$typeof === S2) return $i2(e3);
    }
    throw Error(i2(438, String(e3)));
  }
  function Po(e3) {
    var t3 = null, n3 = H.updateQueue;
    if (n3 !== null && (t3 = n3.memoCache), t3 == null) {
      var r3 = H.alternate;
      r3 !== null && (r3 = r3.updateQueue, r3 !== null && (r3 = r3.memoCache, r3 != null && (t3 = { data: r3.data.map(function(e4) {
        return e4.slice();
      }), index: 0 })));
    }
    if (t3 ??= { data: [], index: 0 }, n3 === null && (n3 = jo(), H.updateQueue = n3), n3.memoCache = t3, n3 = t3.data[t3.index], n3 === void 0) for (n3 = t3.data[t3.index] = Array(e3), r3 = 0; r3 < e3; r3++) n3[r3] = ie2;
    return t3.index++, n3;
  }
  function Fo(e3, t3) {
    return typeof t3 == `function` ? t3(e3) : t3;
  }
  function Io(e3) {
    return Lo(Ao(), U, e3);
  }
  function Lo(e3, t3, n3) {
    var r3 = e3.queue;
    if (r3 === null) throw Error(i2(311));
    r3.lastRenderedReducer = n3;
    var a3 = e3.baseQueue, o3 = r3.pending;
    if (o3 !== null) {
      if (a3 !== null) {
        var s3 = a3.next;
        a3.next = o3.next, o3.next = s3;
      }
      t3.baseQueue = a3 = o3, r3.pending = null;
    }
    if (o3 = e3.baseState, a3 === null) e3.memoizedState = o3;
    else {
      t3 = a3.next;
      var c3 = s3 = null, l3 = null, u2 = t3, d3 = false;
      do {
        var f2 = u2.lane & -536870913;
        if (f2 === u2.lane ? (uo & f2) === f2 : (Y & f2) === f2) {
          var p3 = u2.revertLane;
          if (p3 === 0) l3 !== null && (l3 = l3.next = { lane: 0, revertLane: 0, gesture: null, action: u2.action, hasEagerState: u2.hasEagerState, eagerState: u2.eagerState, next: null }), f2 === ua2 && (d3 = true);
          else if ((uo & p3) === p3) {
            u2 = u2.next, p3 === ua2 && (d3 = true);
            continue;
          } else f2 = { lane: 0, revertLane: u2.revertLane, gesture: null, action: u2.action, hasEagerState: u2.hasEagerState, eagerState: u2.eagerState, next: null }, l3 === null ? (c3 = l3 = f2, s3 = o3) : l3 = l3.next = f2, H.lanes |= p3, Gl |= p3;
          f2 = u2.action, ho && n3(o3, f2), o3 = u2.hasEagerState ? u2.eagerState : n3(o3, f2);
        } else p3 = { lane: f2, revertLane: u2.revertLane, gesture: u2.gesture, action: u2.action, hasEagerState: u2.hasEagerState, eagerState: u2.eagerState, next: null }, l3 === null ? (c3 = l3 = p3, s3 = o3) : l3 = l3.next = p3, H.lanes |= f2, Gl |= f2;
        u2 = u2.next;
      } while (u2 !== null && u2 !== t3);
      if (l3 === null ? s3 = o3 : l3.next = c3, !Cr2(o3, e3.memoizedState) && (rc = true, d3 && (n3 = da2, n3 !== null))) throw n3;
      e3.memoizedState = o3, e3.baseState = s3, e3.baseQueue = l3, r3.lastRenderedState = o3;
    }
    return a3 === null && (r3.lanes = 0), [e3.memoizedState, r3.dispatch];
  }
  function Ro(e3) {
    var t3 = Ao(), n3 = t3.queue;
    if (n3 === null) throw Error(i2(311));
    n3.lastRenderedReducer = e3;
    var r3 = n3.dispatch, a3 = n3.pending, o3 = t3.memoizedState;
    if (a3 !== null) {
      n3.pending = null;
      var s3 = a3 = a3.next;
      do
        o3 = e3(o3, s3.action), s3 = s3.next;
      while (s3 !== a3);
      Cr2(o3, t3.memoizedState) || (rc = true), t3.memoizedState = o3, t3.baseQueue === null && (t3.baseState = o3), n3.lastRenderedState = o3;
    }
    return [o3, r3];
  }
  function zo(e3, t3, n3) {
    var r3 = H, a3 = Ao(), o3 = B2;
    if (o3) {
      if (n3 === void 0) throw Error(i2(407));
      n3 = n3();
    } else n3 = t3();
    var s3 = !Cr2((U || a3).memoizedState, n3);
    if (s3 && (a3.memoizedState = n3, rc = true), a3 = a3.queue, us(Ho.bind(null, r3, a3, e3), [e3]), a3.getSnapshot !== t3 || s3 || fo !== null && fo.memoizedState.tag & 1) {
      if (r3.flags |= 2048, as(9, { destroy: void 0 }, Vo.bind(null, r3, a3, n3, t3), null), q === null) throw Error(i2(349));
      o3 || uo & 127 || Bo(r3, t3, n3);
    }
    return n3;
  }
  function Bo(e3, t3, n3) {
    e3.flags |= 16384, e3 = { getSnapshot: t3, value: n3 }, t3 = H.updateQueue, t3 === null ? (t3 = jo(), H.updateQueue = t3, t3.stores = [e3]) : (n3 = t3.stores, n3 === null ? t3.stores = [e3] : n3.push(e3));
  }
  function Vo(e3, t3, n3, r3) {
    t3.value = n3, t3.getSnapshot = r3, Uo(t3) && Wo(e3);
  }
  function Ho(e3, t3, n3) {
    return n3(function() {
      Uo(t3) && Wo(e3);
    });
  }
  function Uo(e3) {
    var t3 = e3.getSnapshot;
    e3 = e3.value;
    try {
      var n3 = t3();
      return !Cr2(e3, n3);
    } catch {
      return true;
    }
  }
  function Wo(e3) {
    var t3 = ri2(e3, 2);
    t3 !== null && hu(t3, e3, 2);
  }
  function Go(e3) {
    var t3 = ko();
    if (typeof e3 == `function`) {
      var n3 = e3;
      if (e3 = n3(), ho) {
        He2(true);
        try {
          n3();
        } finally {
          He2(false);
        }
      }
    }
    return t3.memoizedState = t3.baseState = e3, t3.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Fo, lastRenderedState: e3 }, t3;
  }
  function Ko(e3, t3, n3, r3) {
    return e3.baseState = n3, Lo(e3, U, typeof r3 == `function` ? r3 : Fo);
  }
  function qo(e3, t3, n3, r3, a3) {
    if (Fs(e3)) throw Error(i2(485));
    if (e3 = t3.action, e3 !== null) {
      var o3 = { payload: a3, action: e3, next: null, isTransition: true, status: `pending`, value: null, reason: null, listeners: [], then: function(e4) {
        o3.listeners.push(e4);
      } };
      D2.T === null ? o3.isTransition = false : n3(true), r3(o3), n3 = t3.pending, n3 === null ? (o3.next = t3.pending = o3, Jo(t3, o3)) : (o3.next = n3.next, t3.pending = n3.next = o3);
    }
  }
  function Jo(e3, t3) {
    var n3 = t3.action, r3 = t3.payload, i3 = e3.state;
    if (t3.isTransition) {
      var a3 = D2.T, o3 = {};
      D2.T = o3;
      try {
        var s3 = n3(i3, r3), c3 = D2.S;
        c3 !== null && c3(o3, s3), Yo(e3, t3, s3);
      } catch (n4) {
        Zo(e3, t3, n4);
      } finally {
        a3 !== null && o3.types !== null && (a3.types = o3.types), D2.T = a3;
      }
    } else try {
      a3 = n3(i3, r3), Yo(e3, t3, a3);
    } catch (n4) {
      Zo(e3, t3, n4);
    }
  }
  function Yo(e3, t3, n3) {
    typeof n3 == `object` && n3 && typeof n3.then == `function` ? n3.then(function(n4) {
      Xo(e3, t3, n4);
    }, function(n4) {
      return Zo(e3, t3, n4);
    }) : Xo(e3, t3, n3);
  }
  function Xo(e3, t3, n3) {
    t3.status = `fulfilled`, t3.value = n3, Qo(t3), e3.state = n3, t3 = e3.pending, t3 !== null && (n3 = t3.next, n3 === t3 ? e3.pending = null : (n3 = n3.next, t3.next = n3, Jo(e3, n3)));
  }
  function Zo(e3, t3, n3) {
    var r3 = e3.pending;
    if (e3.pending = null, r3 !== null) {
      r3 = r3.next;
      do
        t3.status = `rejected`, t3.reason = n3, Qo(t3), t3 = t3.next;
      while (t3 !== r3);
    }
    e3.action = null;
  }
  function Qo(e3) {
    e3 = e3.listeners;
    for (var t3 = 0; t3 < e3.length; t3++) (0, e3[t3])();
  }
  function $o(e3, t3) {
    return t3;
  }
  function es(e3, t3) {
    if (B2) {
      var n3 = q.formState;
      if (n3 !== null) {
        a: {
          var r3 = H;
          if (B2) {
            if (z2) {
              b: {
                for (var i3 = z2, a3 = Fi2; i3.nodeType !== 8; ) {
                  if (!a3) {
                    i3 = null;
                    break b;
                  }
                  if (i3 = cf(i3.nextSibling), i3 === null) {
                    i3 = null;
                    break b;
                  }
                }
                a3 = i3.data, i3 = a3 === `F!` || a3 === `F` ? i3 : null;
              }
              if (i3) {
                z2 = cf(i3.nextSibling), r3 = i3.data === `F!`;
                break a;
              }
            }
            Li2(r3);
          }
          r3 = false;
        }
        r3 && (t3 = n3[0]);
      }
    }
    return n3 = ko(), n3.memoizedState = n3.baseState = t3, r3 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: $o, lastRenderedState: t3 }, n3.queue = r3, n3 = Ms.bind(null, H, r3), r3.dispatch = n3, r3 = Go(false), a3 = Ps.bind(null, H, false, r3.queue), r3 = ko(), i3 = { state: t3, dispatch: null, action: e3, pending: null }, r3.queue = i3, n3 = qo.bind(null, H, i3, a3, n3), i3.dispatch = n3, r3.memoizedState = e3, [t3, n3, false];
  }
  function ts(e3) {
    return ns(Ao(), U, e3);
  }
  function ns(e3, t3, n3) {
    if (t3 = Lo(e3, t3, $o)[0], e3 = Io(Fo)[0], typeof t3 == `object` && t3 && typeof t3.then == `function`) try {
      var r3 = Mo(t3);
    } catch (e4) {
      throw e4 === ba2 ? Sa2 : e4;
    }
    else r3 = t3;
    t3 = Ao();
    var i3 = t3.queue, a3 = i3.dispatch;
    return n3 !== t3.memoizedState && (H.flags |= 2048, as(9, { destroy: void 0 }, rs.bind(null, i3, n3), null)), [r3, a3, e3];
  }
  function rs(e3, t3) {
    e3.action = t3;
  }
  function is(e3) {
    var t3 = Ao(), n3 = U;
    if (n3 !== null) return ns(t3, n3, e3);
    Ao(), t3 = t3.memoizedState, n3 = Ao();
    var r3 = n3.queue.dispatch;
    return n3.memoizedState = e3, [t3, r3, false];
  }
  function as(e3, t3, n3, r3) {
    return e3 = { tag: e3, create: n3, deps: r3, inst: t3, next: null }, t3 = H.updateQueue, t3 === null && (t3 = jo(), H.updateQueue = t3), n3 = t3.lastEffect, n3 === null ? t3.lastEffect = e3.next = e3 : (r3 = n3.next, n3.next = e3, e3.next = r3, t3.lastEffect = e3), e3;
  }
  function os() {
    return Ao().memoizedState;
  }
  function ss(e3, t3, n3, r3) {
    var i3 = ko();
    H.flags |= e3, i3.memoizedState = as(1 | t3, { destroy: void 0 }, n3, r3 === void 0 ? null : r3);
  }
  function cs(e3, t3, n3, r3) {
    var i3 = Ao();
    r3 = r3 === void 0 ? null : r3;
    var a3 = i3.memoizedState.inst;
    U !== null && r3 !== null && xo(r3, U.memoizedState.deps) ? i3.memoizedState = as(t3, a3, n3, r3) : (H.flags |= e3, i3.memoizedState = as(1 | t3, a3, n3, r3));
  }
  function ls(e3, t3) {
    ss(8390656, 8, e3, t3);
  }
  function us(e3, t3) {
    cs(2048, 8, e3, t3);
  }
  function ds(e3) {
    H.flags |= 4;
    var t3 = H.updateQueue;
    if (t3 === null) t3 = jo(), H.updateQueue = t3, t3.events = [e3];
    else {
      var n3 = t3.events;
      n3 === null ? t3.events = [e3] : n3.push(e3);
    }
  }
  function fs(e3) {
    var t3 = Ao().memoizedState;
    return ds({ ref: t3, nextImpl: e3 }), function() {
      if (K & 2) throw Error(i2(440));
      return t3.impl.apply(void 0, arguments);
    };
  }
  function ps(e3, t3) {
    return cs(4, 2, e3, t3);
  }
  function ms(e3, t3) {
    return cs(4, 4, e3, t3);
  }
  function hs(e3, t3) {
    if (typeof t3 == `function`) {
      e3 = e3();
      var n3 = t3(e3);
      return function() {
        typeof n3 == `function` ? n3() : t3(null);
      };
    }
    if (t3 != null) return e3 = e3(), t3.current = e3, function() {
      t3.current = null;
    };
  }
  function gs(e3, t3, n3) {
    n3 = n3 == null ? null : n3.concat([e3]), cs(4, 4, hs.bind(null, t3, e3), n3);
  }
  function _s() {
  }
  function vs(e3, t3) {
    var n3 = Ao();
    t3 = t3 === void 0 ? null : t3;
    var r3 = n3.memoizedState;
    return t3 !== null && xo(t3, r3[1]) ? r3[0] : (n3.memoizedState = [e3, t3], e3);
  }
  function ys(e3, t3) {
    var n3 = Ao();
    t3 = t3 === void 0 ? null : t3;
    var r3 = n3.memoizedState;
    if (t3 !== null && xo(t3, r3[1])) return r3[0];
    if (r3 = e3(), ho) {
      He2(true);
      try {
        e3();
      } finally {
        He2(false);
      }
    }
    return n3.memoizedState = [r3, t3], r3;
  }
  function bs(e3, t3, n3) {
    return n3 === void 0 || uo & 1073741824 && !(Y & 261930) ? e3.memoizedState = t3 : (e3.memoizedState = n3, e3 = mu(), H.lanes |= e3, Gl |= e3, n3);
  }
  function xs(e3, t3, n3, r3) {
    return Cr2(n3, t3) ? n3 : Xa2.current === null ? !(uo & 42) || uo & 1073741824 && !(Y & 261930) ? (rc = true, e3.memoizedState = n3) : (e3 = mu(), H.lanes |= e3, Gl |= e3, t3) : (e3 = bs(e3, n3, r3), Cr2(e3, t3) || (rc = true), e3);
  }
  function Ss(e3, t3, n3, r3, i3) {
    var a3 = O2.p;
    O2.p = a3 !== 0 && 8 > a3 ? a3 : 8;
    var o3 = D2.T, s3 = {};
    D2.T = s3, Ps(e3, false, t3, n3);
    try {
      var c3 = i3(), l3 = D2.S;
      l3 !== null && l3(s3, c3), typeof c3 == `object` && c3 && typeof c3.then == `function` ? Ns(e3, t3, ma2(c3, r3), pu(e3)) : Ns(e3, t3, r3, pu(e3));
    } catch (n4) {
      Ns(e3, t3, { then: function() {
      }, status: `rejected`, reason: n4 }, pu());
    } finally {
      O2.p = a3, o3 !== null && s3.types !== null && (o3.types = s3.types), D2.T = o3;
    }
  }
  function Cs() {
  }
  function ws(e3, t3, n3, r3) {
    if (e3.tag !== 5) throw Error(i2(476));
    var a3 = Ts(e3).queue;
    Ss(e3, a3, t3, le2, n3 === null ? Cs : function() {
      return Es(e3), n3(r3);
    });
  }
  function Ts(e3) {
    var t3 = e3.memoizedState;
    if (t3 !== null) return t3;
    t3 = { memoizedState: le2, baseState: le2, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Fo, lastRenderedState: le2 }, next: null };
    var n3 = {};
    return t3.next = { memoizedState: n3, baseState: n3, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Fo, lastRenderedState: n3 }, next: null }, e3.memoizedState = t3, e3 = e3.alternate, e3 !== null && (e3.memoizedState = t3), t3;
  }
  function Es(e3) {
    var t3 = Ts(e3);
    t3.next === null && (t3 = e3.alternate.memoizedState), Ns(e3, t3.next.queue, {}, pu());
  }
  function Ds() {
    return $i2(Qf);
  }
  function Os() {
    return Ao().memoizedState;
  }
  function ks() {
    return Ao().memoizedState;
  }
  function As(e3) {
    for (var t3 = e3.return; t3 !== null; ) {
      switch (t3.tag) {
        case 24:
        case 3:
          var n3 = pu();
          e3 = Va2(n3);
          var r3 = Ha2(t3, e3, n3);
          r3 !== null && (hu(r3, t3, n3), Ua2(r3, t3, n3)), t3 = { cache: oa2() }, e3.payload = t3;
          return;
      }
      t3 = t3.return;
    }
  }
  function js(e3, t3, n3) {
    var r3 = pu();
    n3 = { lane: r3, revertLane: 0, gesture: null, action: n3, hasEagerState: false, eagerState: null, next: null }, Fs(e3) ? Is(t3, n3) : (n3 = ni2(e3, t3, n3, r3), n3 !== null && (hu(n3, e3, r3), Ls(n3, t3, r3)));
  }
  function Ms(e3, t3, n3) {
    Ns(e3, t3, n3, pu());
  }
  function Ns(e3, t3, n3, r3) {
    var i3 = { lane: r3, revertLane: 0, gesture: null, action: n3, hasEagerState: false, eagerState: null, next: null };
    if (Fs(e3)) Is(t3, i3);
    else {
      var a3 = e3.alternate;
      if (e3.lanes === 0 && (a3 === null || a3.lanes === 0) && (a3 = t3.lastRenderedReducer, a3 !== null)) try {
        var o3 = t3.lastRenderedState, s3 = a3(o3, n3);
        if (i3.hasEagerState = true, i3.eagerState = s3, Cr2(s3, o3)) return ti2(e3, t3, i3, 0), q === null && ei2(), false;
      } catch {
      }
      if (n3 = ni2(e3, t3, i3, r3), n3 !== null) return hu(n3, e3, r3), Ls(n3, t3, r3), true;
    }
    return false;
  }
  function Ps(e3, t3, n3, r3) {
    if (r3 = { lane: 2, revertLane: dd(), gesture: null, action: r3, hasEagerState: false, eagerState: null, next: null }, Fs(e3)) {
      if (t3) throw Error(i2(479));
    } else t3 = ni2(e3, n3, r3, 2), t3 !== null && hu(t3, e3, 2);
  }
  function Fs(e3) {
    var t3 = e3.alternate;
    return e3 === H || t3 !== null && t3 === H;
  }
  function Is(e3, t3) {
    mo = po = true;
    var n3 = e3.pending;
    n3 === null ? t3.next = t3 : (t3.next = n3.next, n3.next = t3), e3.pending = t3;
  }
  function Ls(e3, t3, n3) {
    if (n3 & 4194048) {
      var r3 = t3.lanes;
      r3 &= e3.pendingLanes, n3 |= r3, t3.lanes = n3, at2(e3, n3);
    }
  }
  var Rs = { readContext: $i2, use: No, useCallback: bo, useContext: bo, useEffect: bo, useImperativeHandle: bo, useLayoutEffect: bo, useInsertionEffect: bo, useMemo: bo, useReducer: bo, useRef: bo, useState: bo, useDebugValue: bo, useDeferredValue: bo, useTransition: bo, useSyncExternalStore: bo, useId: bo, useHostTransitionStatus: bo, useFormState: bo, useActionState: bo, useOptimistic: bo, useMemoCache: bo, useCacheRefresh: bo };
  Rs.useEffectEvent = bo;
  var zs = { readContext: $i2, use: No, useCallback: function(e3, t3) {
    return ko().memoizedState = [e3, t3 === void 0 ? null : t3], e3;
  }, useContext: $i2, useEffect: ls, useImperativeHandle: function(e3, t3, n3) {
    n3 = n3 == null ? null : n3.concat([e3]), ss(4194308, 4, hs.bind(null, t3, e3), n3);
  }, useLayoutEffect: function(e3, t3) {
    return ss(4194308, 4, e3, t3);
  }, useInsertionEffect: function(e3, t3) {
    ss(4, 2, e3, t3);
  }, useMemo: function(e3, t3) {
    var n3 = ko();
    t3 = t3 === void 0 ? null : t3;
    var r3 = e3();
    if (ho) {
      He2(true);
      try {
        e3();
      } finally {
        He2(false);
      }
    }
    return n3.memoizedState = [r3, t3], r3;
  }, useReducer: function(e3, t3, n3) {
    var r3 = ko();
    if (n3 !== void 0) {
      var i3 = n3(t3);
      if (ho) {
        He2(true);
        try {
          n3(t3);
        } finally {
          He2(false);
        }
      }
    } else i3 = t3;
    return r3.memoizedState = r3.baseState = i3, e3 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e3, lastRenderedState: i3 }, r3.queue = e3, e3 = e3.dispatch = js.bind(null, H, e3), [r3.memoizedState, e3];
  }, useRef: function(e3) {
    var t3 = ko();
    return e3 = { current: e3 }, t3.memoizedState = e3;
  }, useState: function(e3) {
    e3 = Go(e3);
    var t3 = e3.queue, n3 = Ms.bind(null, H, t3);
    return t3.dispatch = n3, [e3.memoizedState, n3];
  }, useDebugValue: _s, useDeferredValue: function(e3, t3) {
    return bs(ko(), e3, t3);
  }, useTransition: function() {
    var e3 = Go(false);
    return e3 = Ss.bind(null, H, e3.queue, true, false), ko().memoizedState = e3, [false, e3];
  }, useSyncExternalStore: function(e3, t3, n3) {
    var r3 = H, a3 = ko();
    if (B2) {
      if (n3 === void 0) throw Error(i2(407));
      n3 = n3();
    } else {
      if (n3 = t3(), q === null) throw Error(i2(349));
      Y & 127 || Bo(r3, t3, n3);
    }
    a3.memoizedState = n3;
    var o3 = { value: n3, getSnapshot: t3 };
    return a3.queue = o3, ls(Ho.bind(null, r3, o3, e3), [e3]), r3.flags |= 2048, as(9, { destroy: void 0 }, Vo.bind(null, r3, o3, n3, t3), null), n3;
  }, useId: function() {
    var e3 = ko(), t3 = q.identifierPrefix;
    if (B2) {
      var n3 = Di2, r3 = Ei2;
      n3 = (r3 & ~(1 << 32 - Ue2(r3) - 1)).toString(32) + n3, t3 = `_` + t3 + `R_` + n3, n3 = go++, 0 < n3 && (t3 += `H` + n3.toString(32)), t3 += `_`;
    } else n3 = yo++, t3 = `_` + t3 + `r_` + n3.toString(32) + `_`;
    return e3.memoizedState = t3;
  }, useHostTransitionStatus: Ds, useFormState: es, useActionState: es, useOptimistic: function(e3) {
    var t3 = ko();
    t3.memoizedState = t3.baseState = e3;
    var n3 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
    return t3.queue = n3, t3 = Ps.bind(null, H, true, n3), n3.dispatch = t3, [e3, t3];
  }, useMemoCache: Po, useCacheRefresh: function() {
    return ko().memoizedState = As.bind(null, H);
  }, useEffectEvent: function(e3) {
    var t3 = ko(), n3 = { impl: e3 };
    return t3.memoizedState = n3, function() {
      if (K & 2) throw Error(i2(440));
      return n3.impl.apply(void 0, arguments);
    };
  } }, Bs = { readContext: $i2, use: No, useCallback: vs, useContext: $i2, useEffect: us, useImperativeHandle: gs, useInsertionEffect: ps, useLayoutEffect: ms, useMemo: ys, useReducer: Io, useRef: os, useState: function() {
    return Io(Fo);
  }, useDebugValue: _s, useDeferredValue: function(e3, t3) {
    return xs(Ao(), U.memoizedState, e3, t3);
  }, useTransition: function() {
    var e3 = Io(Fo)[0], t3 = Ao().memoizedState;
    return [typeof e3 == `boolean` ? e3 : Mo(e3), t3];
  }, useSyncExternalStore: zo, useId: Os, useHostTransitionStatus: Ds, useFormState: ts, useActionState: ts, useOptimistic: function(e3, t3) {
    return Ko(Ao(), U, e3, t3);
  }, useMemoCache: Po, useCacheRefresh: ks };
  Bs.useEffectEvent = fs;
  var Vs = { readContext: $i2, use: No, useCallback: vs, useContext: $i2, useEffect: us, useImperativeHandle: gs, useInsertionEffect: ps, useLayoutEffect: ms, useMemo: ys, useReducer: Ro, useRef: os, useState: function() {
    return Ro(Fo);
  }, useDebugValue: _s, useDeferredValue: function(e3, t3) {
    var n3 = Ao();
    return U === null ? bs(n3, e3, t3) : xs(n3, U.memoizedState, e3, t3);
  }, useTransition: function() {
    var e3 = Ro(Fo)[0], t3 = Ao().memoizedState;
    return [typeof e3 == `boolean` ? e3 : Mo(e3), t3];
  }, useSyncExternalStore: zo, useId: Os, useHostTransitionStatus: Ds, useFormState: is, useActionState: is, useOptimistic: function(e3, t3) {
    var n3 = Ao();
    return U === null ? (n3.baseState = e3, [e3, n3.queue.dispatch]) : Ko(n3, U, e3, t3);
  }, useMemoCache: Po, useCacheRefresh: ks };
  Vs.useEffectEvent = fs;
  function Hs(e3, t3, n3, r3) {
    t3 = e3.memoizedState, n3 = n3(r3, t3), n3 = n3 == null ? t3 : h2({}, t3, n3), e3.memoizedState = n3, e3.lanes === 0 && (e3.updateQueue.baseState = n3);
  }
  var Us = { enqueueSetState: function(e3, t3, n3) {
    e3 = e3._reactInternals;
    var r3 = pu(), i3 = Va2(r3);
    i3.payload = t3, n3 != null && (i3.callback = n3), t3 = Ha2(e3, i3, r3), t3 !== null && (hu(t3, e3, r3), Ua2(t3, e3, r3));
  }, enqueueReplaceState: function(e3, t3, n3) {
    e3 = e3._reactInternals;
    var r3 = pu(), i3 = Va2(r3);
    i3.tag = 1, i3.payload = t3, n3 != null && (i3.callback = n3), t3 = Ha2(e3, i3, r3), t3 !== null && (hu(t3, e3, r3), Ua2(t3, e3, r3));
  }, enqueueForceUpdate: function(e3, t3) {
    e3 = e3._reactInternals;
    var n3 = pu(), r3 = Va2(n3);
    r3.tag = 2, t3 != null && (r3.callback = t3), t3 = Ha2(e3, r3, n3), t3 !== null && (hu(t3, e3, n3), Ua2(t3, e3, n3));
  } };
  function Ws(e3, t3, n3, r3, i3, a3, o3) {
    return e3 = e3.stateNode, typeof e3.shouldComponentUpdate == `function` ? e3.shouldComponentUpdate(r3, a3, o3) : t3.prototype && t3.prototype.isPureReactComponent ? !wr2(n3, r3) || !wr2(i3, a3) : true;
  }
  function Gs(e3, t3, n3, r3) {
    e3 = t3.state, typeof t3.componentWillReceiveProps == `function` && t3.componentWillReceiveProps(n3, r3), typeof t3.UNSAFE_componentWillReceiveProps == `function` && t3.UNSAFE_componentWillReceiveProps(n3, r3), t3.state !== e3 && Us.enqueueReplaceState(t3, t3.state, null);
  }
  function Ks(e3, t3) {
    var n3 = t3;
    if (`ref` in t3) for (var r3 in n3 = {}, t3) r3 !== `ref` && (n3[r3] = t3[r3]);
    if (e3 = e3.defaultProps) for (var i3 in n3 === t3 && (n3 = h2({}, n3)), e3) n3[i3] === void 0 && (n3[i3] = e3[i3]);
    return n3;
  }
  function qs(e3) {
    Xr2(e3);
  }
  function Js(e3) {
    console.error(e3);
  }
  function Ys(e3) {
    Xr2(e3);
  }
  function Xs(e3, t3) {
    try {
      var n3 = e3.onUncaughtError;
      n3(t3.value, { componentStack: t3.stack });
    } catch (e4) {
      setTimeout(function() {
        throw e4;
      });
    }
  }
  function Zs(e3, t3, n3) {
    try {
      var r3 = e3.onCaughtError;
      r3(n3.value, { componentStack: n3.stack, errorBoundary: t3.tag === 1 ? t3.stateNode : null });
    } catch (e4) {
      setTimeout(function() {
        throw e4;
      });
    }
  }
  function Qs(e3, t3, n3) {
    return n3 = Va2(n3), n3.tag = 3, n3.payload = { element: null }, n3.callback = function() {
      Xs(e3, t3);
    }, n3;
  }
  function $s(e3) {
    return e3 = Va2(e3), e3.tag = 3, e3;
  }
  function ec(e3, t3, n3, r3) {
    var i3 = n3.type.getDerivedStateFromError;
    if (typeof i3 == `function`) {
      var a3 = r3.value;
      e3.payload = function() {
        return i3(a3);
      }, e3.callback = function() {
        Zs(t3, n3, r3);
      };
    }
    var o3 = n3.stateNode;
    o3 !== null && typeof o3.componentDidCatch == `function` && (e3.callback = function() {
      Zs(t3, n3, r3), typeof i3 != `function` && (ru === null ? ru = /* @__PURE__ */ new Set([this]) : ru.add(this));
      var e4 = r3.stack;
      this.componentDidCatch(r3.value, { componentStack: e4 === null ? `` : e4 });
    });
  }
  function tc(e3, t3, n3, r3, a3) {
    if (n3.flags |= 32768, typeof r3 == `object` && r3 && typeof r3.then == `function`) {
      if (t3 = n3.alternate, t3 !== null && Xi2(t3, n3, a3, true), n3 = to2.current, n3 !== null) {
        switch (n3.tag) {
          case 31:
          case 13:
            return no2 === null ? Du() : n3.alternate === null && Wl === 0 && (Wl = 3), n3.flags &= -257, n3.flags |= 65536, n3.lanes = a3, r3 === Ca2 ? n3.flags |= 16384 : (t3 = n3.updateQueue, t3 === null ? n3.updateQueue = /* @__PURE__ */ new Set([r3]) : t3.add(r3), Gu(e3, r3, a3)), false;
          case 22:
            return n3.flags |= 65536, r3 === Ca2 ? n3.flags |= 16384 : (t3 = n3.updateQueue, t3 === null ? (t3 = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([r3]) }, n3.updateQueue = t3) : (n3 = t3.retryQueue, n3 === null ? t3.retryQueue = /* @__PURE__ */ new Set([r3]) : n3.add(r3)), Gu(e3, r3, a3)), false;
        }
        throw Error(i2(435, n3.tag));
      }
      return Gu(e3, r3, a3), Du(), false;
    }
    if (B2) return t3 = to2.current, t3 === null ? (r3 !== Ii2 && (t3 = Error(i2(423), { cause: r3 }), Ui2(vi2(t3, n3))), e3 = e3.current.alternate, e3.flags |= 65536, a3 &= -a3, e3.lanes |= a3, r3 = vi2(r3, n3), a3 = Qs(e3.stateNode, r3, a3), Wa2(e3, a3), Wl !== 4 && (Wl = 2)) : (!(t3.flags & 65536) && (t3.flags |= 256), t3.flags |= 65536, t3.lanes = a3, r3 !== Ii2 && (e3 = Error(i2(422), { cause: r3 }), Ui2(vi2(e3, n3)))), false;
    var o3 = Error(i2(520), { cause: r3 });
    if (o3 = vi2(o3, n3), Xl === null ? Xl = [o3] : Xl.push(o3), Wl !== 4 && (Wl = 2), t3 === null) return true;
    r3 = vi2(r3, n3), n3 = t3;
    do {
      switch (n3.tag) {
        case 3:
          return n3.flags |= 65536, e3 = a3 & -a3, n3.lanes |= e3, e3 = Qs(n3.stateNode, r3, e3), Wa2(n3, e3), false;
        case 1:
          if (t3 = n3.type, o3 = n3.stateNode, !(n3.flags & 128) && (typeof t3.getDerivedStateFromError == `function` || o3 !== null && typeof o3.componentDidCatch == `function` && (ru === null || !ru.has(o3)))) return n3.flags |= 65536, a3 &= -a3, n3.lanes |= a3, a3 = $s(a3), ec(a3, e3, n3, r3), Wa2(n3, a3), false;
      }
      n3 = n3.return;
    } while (n3 !== null);
    return false;
  }
  var nc = Error(i2(461)), rc = false;
  function ic(e3, t3, n3, r3) {
    t3.child = e3 === null ? La2(t3, null, n3, r3) : Ia2(t3, e3.child, n3, r3);
  }
  function ac(e3, t3, n3, r3, i3) {
    n3 = n3.render;
    var a3 = t3.ref;
    if (`ref` in r3) {
      var o3 = {};
      for (var s3 in r3) s3 !== `ref` && (o3[s3] = r3[s3]);
    } else o3 = r3;
    return Qi2(t3), r3 = So(e3, t3, n3, o3, a3, i3), s3 = Eo(), e3 !== null && !rc ? (Do(e3, t3, i3), kc(e3, t3, i3)) : (B2 && s3 && Ai2(t3), t3.flags |= 1, ic(e3, t3, r3, i3), t3.child);
  }
  function oc(e3, t3, n3, r3, i3) {
    if (e3 === null) {
      var a3 = n3.type;
      return typeof a3 == `function` && !li2(a3) && a3.defaultProps === void 0 && n3.compare === null ? (t3.tag = 15, t3.type = a3, sc(e3, t3, a3, r3, i3)) : (e3 = fi2(n3.type, null, r3, t3, t3.mode, i3), e3.ref = t3.ref, e3.return = t3, t3.child = e3);
    }
    if (a3 = e3.child, !Ac(e3, i3)) {
      var o3 = a3.memoizedProps;
      if (n3 = n3.compare, n3 = n3 === null ? wr2 : n3, n3(o3, r3) && e3.ref === t3.ref) return kc(e3, t3, i3);
    }
    return t3.flags |= 1, e3 = ui2(a3, r3), e3.ref = t3.ref, e3.return = t3, t3.child = e3;
  }
  function sc(e3, t3, n3, r3, i3) {
    if (e3 !== null) {
      var a3 = e3.memoizedProps;
      if (wr2(a3, r3) && e3.ref === t3.ref) {
        if (rc = false, t3.pendingProps = r3 = a3, Ac(e3, i3)) e3.flags & 131072 && (rc = true);
        else return t3.lanes = e3.lanes, kc(e3, t3, i3);
      }
    }
    return hc(e3, t3, n3, r3, i3);
  }
  function cc(e3, t3, n3, r3) {
    var i3 = r3.children, a3 = e3 === null ? null : e3.memoizedState;
    if (e3 === null && t3.stateNode === null && (t3.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), r3.mode === `hidden`) {
      if (t3.flags & 128) {
        if (a3 = a3 === null ? n3 : a3.baseLanes | n3, e3 !== null) {
          for (r3 = t3.child = e3.child, i3 = 0; r3 !== null; ) i3 = i3 | r3.lanes | r3.childLanes, r3 = r3.sibling;
          r3 = i3 & ~a3;
        } else r3 = 0, t3.child = null;
        return uc(e3, t3, a3, n3, r3);
      }
      if (n3 & 536870912) t3.memoizedState = { baseLanes: 0, cachePool: null }, e3 !== null && va2(t3, a3 === null ? null : a3.cachePool), a3 === null ? $a2() : Qa2(t3, a3), ao(t3);
      else return r3 = t3.lanes = 536870912, uc(e3, t3, a3 === null ? n3 : a3.baseLanes | n3, n3, r3);
    } else a3 === null ? (e3 !== null && va2(t3, null), $a2(), oo(t3)) : (va2(t3, a3.cachePool), Qa2(t3, a3), oo(t3), t3.memoizedState = null);
    return ic(e3, t3, i3, n3), t3.child;
  }
  function lc(e3, t3) {
    return e3 !== null && e3.tag === 22 || t3.stateNode !== null || (t3.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t3.sibling;
  }
  function uc(e3, t3, n3, r3, i3) {
    var a3 = _a2();
    return a3 = a3 === null ? null : { parent: aa2._currentValue, pool: a3 }, t3.memoizedState = { baseLanes: n3, cachePool: a3 }, e3 !== null && va2(t3, null), $a2(), ao(t3), e3 !== null && Xi2(e3, t3, r3, true), t3.childLanes = i3, null;
  }
  function dc(e3, t3) {
    return t3 = wc({ mode: t3.mode, children: t3.children }, e3.mode), t3.ref = e3.ref, e3.child = t3, t3.return = e3, t3;
  }
  function fc(e3, t3, n3) {
    return Ia2(t3, e3.child, null, n3), e3 = dc(t3, t3.pendingProps), e3.flags |= 2, so(t3), t3.memoizedState = null, e3;
  }
  function pc(e3, t3, n3) {
    var r3 = t3.pendingProps, a3 = !!(t3.flags & 128);
    if (t3.flags &= -129, e3 === null) {
      if (B2) {
        if (r3.mode === `hidden`) return e3 = dc(t3, r3), t3.lanes = 536870912, lc(null, e3);
        if (io(t3), (e3 = z2) ? (e3 = rf(e3, Fi2), e3 = e3 !== null && e3.data === `&` ? e3 : null, e3 !== null && (t3.memoizedState = { dehydrated: e3, treeContext: Ti2 === null ? null : { id: Ei2, overflow: Di2 }, retryLane: 536870912, hydrationErrors: null }, n3 = hi2(e3), n3.return = t3, t3.child = n3, Ni2 = t3, z2 = null)) : e3 = null, e3 === null) throw Li2(t3);
        return t3.lanes = 536870912, null;
      }
      return dc(t3, r3);
    }
    var o3 = e3.memoizedState;
    if (o3 !== null) {
      var s3 = o3.dehydrated;
      if (io(t3), a3) {
        if (t3.flags & 256) t3.flags &= -257, t3 = fc(e3, t3, n3);
        else if (t3.memoizedState !== null) t3.child = e3.child, t3.flags |= 128, t3 = null;
        else throw Error(i2(558));
      } else if (rc || Xi2(e3, t3, n3, false), a3 = (n3 & e3.childLanes) !== 0, rc || a3) {
        if (r3 = q, r3 !== null && (s3 = ot2(r3, n3), s3 !== 0 && s3 !== o3.retryLane)) throw o3.retryLane = s3, ri2(e3, s3), hu(r3, e3, s3), nc;
        Du(), t3 = fc(e3, t3, n3);
      } else e3 = o3.treeContext, z2 = cf(s3.nextSibling), Ni2 = t3, B2 = true, Pi2 = null, Fi2 = false, e3 !== null && Mi2(t3, e3), t3 = dc(t3, r3), t3.flags |= 4096;
      return t3;
    }
    return e3 = ui2(e3.child, { mode: r3.mode, children: r3.children }), e3.ref = t3.ref, t3.child = e3, e3.return = t3, e3;
  }
  function mc(e3, t3) {
    var n3 = t3.ref;
    if (n3 === null) e3 !== null && e3.ref !== null && (t3.flags |= 4194816);
    else {
      if (typeof n3 != `function` && typeof n3 != `object`) throw Error(i2(284));
      (e3 === null || e3.ref !== n3) && (t3.flags |= 4194816);
    }
  }
  function hc(e3, t3, n3, r3, i3) {
    return Qi2(t3), n3 = So(e3, t3, n3, r3, void 0, i3), r3 = Eo(), e3 !== null && !rc ? (Do(e3, t3, i3), kc(e3, t3, i3)) : (B2 && r3 && Ai2(t3), t3.flags |= 1, ic(e3, t3, n3, i3), t3.child);
  }
  function gc(e3, t3, n3, r3, i3, a3) {
    return Qi2(t3), t3.updateQueue = null, n3 = wo(t3, r3, n3, i3), Co(e3), r3 = Eo(), e3 !== null && !rc ? (Do(e3, t3, a3), kc(e3, t3, a3)) : (B2 && r3 && Ai2(t3), t3.flags |= 1, ic(e3, t3, n3, a3), t3.child);
  }
  function _c(e3, t3, n3, r3, i3) {
    if (Qi2(t3), t3.stateNode === null) {
      var a3 = oi2, o3 = n3.contextType;
      typeof o3 == `object` && o3 && (a3 = $i2(o3)), a3 = new n3(r3, a3), t3.memoizedState = a3.state !== null && a3.state !== void 0 ? a3.state : null, a3.updater = Us, t3.stateNode = a3, a3._reactInternals = t3, a3 = t3.stateNode, a3.props = r3, a3.state = t3.memoizedState, a3.refs = {}, za2(t3), o3 = n3.contextType, a3.context = typeof o3 == `object` && o3 ? $i2(o3) : oi2, a3.state = t3.memoizedState, o3 = n3.getDerivedStateFromProps, typeof o3 == `function` && (Hs(t3, n3, o3, r3), a3.state = t3.memoizedState), typeof n3.getDerivedStateFromProps == `function` || typeof a3.getSnapshotBeforeUpdate == `function` || typeof a3.UNSAFE_componentWillMount != `function` && typeof a3.componentWillMount != `function` || (o3 = a3.state, typeof a3.componentWillMount == `function` && a3.componentWillMount(), typeof a3.UNSAFE_componentWillMount == `function` && a3.UNSAFE_componentWillMount(), o3 !== a3.state && Us.enqueueReplaceState(a3, a3.state, null), qa2(t3, r3, a3, i3), Ka2(), a3.state = t3.memoizedState), typeof a3.componentDidMount == `function` && (t3.flags |= 4194308), r3 = true;
    } else if (e3 === null) {
      a3 = t3.stateNode;
      var s3 = t3.memoizedProps, c3 = Ks(n3, s3);
      a3.props = c3;
      var l3 = a3.context, u2 = n3.contextType;
      o3 = oi2, typeof u2 == `object` && u2 && (o3 = $i2(u2));
      var d3 = n3.getDerivedStateFromProps;
      u2 = typeof d3 == `function` || typeof a3.getSnapshotBeforeUpdate == `function`, s3 = t3.pendingProps !== s3, u2 || typeof a3.UNSAFE_componentWillReceiveProps != `function` && typeof a3.componentWillReceiveProps != `function` || (s3 || l3 !== o3) && Gs(t3, a3, r3, o3), Ra2 = false;
      var f2 = t3.memoizedState;
      a3.state = f2, qa2(t3, r3, a3, i3), Ka2(), l3 = t3.memoizedState, s3 || f2 !== l3 || Ra2 ? (typeof d3 == `function` && (Hs(t3, n3, d3, r3), l3 = t3.memoizedState), (c3 = Ra2 || Ws(t3, n3, c3, r3, f2, l3, o3)) ? (u2 || typeof a3.UNSAFE_componentWillMount != `function` && typeof a3.componentWillMount != `function` || (typeof a3.componentWillMount == `function` && a3.componentWillMount(), typeof a3.UNSAFE_componentWillMount == `function` && a3.UNSAFE_componentWillMount()), typeof a3.componentDidMount == `function` && (t3.flags |= 4194308)) : (typeof a3.componentDidMount == `function` && (t3.flags |= 4194308), t3.memoizedProps = r3, t3.memoizedState = l3), a3.props = r3, a3.state = l3, a3.context = o3, r3 = c3) : (typeof a3.componentDidMount == `function` && (t3.flags |= 4194308), r3 = false);
    } else {
      a3 = t3.stateNode, Ba2(e3, t3), o3 = t3.memoizedProps, u2 = Ks(n3, o3), a3.props = u2, d3 = t3.pendingProps, f2 = a3.context, l3 = n3.contextType, c3 = oi2, typeof l3 == `object` && l3 && (c3 = $i2(l3)), s3 = n3.getDerivedStateFromProps, (l3 = typeof s3 == `function` || typeof a3.getSnapshotBeforeUpdate == `function`) || typeof a3.UNSAFE_componentWillReceiveProps != `function` && typeof a3.componentWillReceiveProps != `function` || (o3 !== d3 || f2 !== c3) && Gs(t3, a3, r3, c3), Ra2 = false, f2 = t3.memoizedState, a3.state = f2, qa2(t3, r3, a3, i3), Ka2();
      var p3 = t3.memoizedState;
      o3 !== d3 || f2 !== p3 || Ra2 || e3 !== null && e3.dependencies !== null && Zi2(e3.dependencies) ? (typeof s3 == `function` && (Hs(t3, n3, s3, r3), p3 = t3.memoizedState), (u2 = Ra2 || Ws(t3, n3, u2, r3, f2, p3, c3) || e3 !== null && e3.dependencies !== null && Zi2(e3.dependencies)) ? (l3 || typeof a3.UNSAFE_componentWillUpdate != `function` && typeof a3.componentWillUpdate != `function` || (typeof a3.componentWillUpdate == `function` && a3.componentWillUpdate(r3, p3, c3), typeof a3.UNSAFE_componentWillUpdate == `function` && a3.UNSAFE_componentWillUpdate(r3, p3, c3)), typeof a3.componentDidUpdate == `function` && (t3.flags |= 4), typeof a3.getSnapshotBeforeUpdate == `function` && (t3.flags |= 1024)) : (typeof a3.componentDidUpdate != `function` || o3 === e3.memoizedProps && f2 === e3.memoizedState || (t3.flags |= 4), typeof a3.getSnapshotBeforeUpdate != `function` || o3 === e3.memoizedProps && f2 === e3.memoizedState || (t3.flags |= 1024), t3.memoizedProps = r3, t3.memoizedState = p3), a3.props = r3, a3.state = p3, a3.context = c3, r3 = u2) : (typeof a3.componentDidUpdate != `function` || o3 === e3.memoizedProps && f2 === e3.memoizedState || (t3.flags |= 4), typeof a3.getSnapshotBeforeUpdate != `function` || o3 === e3.memoizedProps && f2 === e3.memoizedState || (t3.flags |= 1024), r3 = false);
    }
    return a3 = r3, mc(e3, t3), r3 = !!(t3.flags & 128), a3 || r3 ? (a3 = t3.stateNode, n3 = r3 && typeof n3.getDerivedStateFromError != `function` ? null : a3.render(), t3.flags |= 1, e3 !== null && r3 ? (t3.child = Ia2(t3, e3.child, null, i3), t3.child = Ia2(t3, null, n3, i3)) : ic(e3, t3, n3, i3), t3.memoizedState = a3.state, e3 = t3.child) : e3 = kc(e3, t3, i3), e3;
  }
  function vc(e3, t3, n3, r3) {
    return Vi2(), t3.flags |= 256, ic(e3, t3, n3, r3), t3.child;
  }
  var yc = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function bc(e3) {
    return { baseLanes: e3, cachePool: ya2() };
  }
  function xc(e3, t3, n3) {
    return e3 = e3 === null ? 0 : e3.childLanes & ~n3, t3 && (e3 |= Jl), e3;
  }
  function Sc(e3, t3, n3) {
    var r3 = t3.pendingProps, a3 = false, o3 = !!(t3.flags & 128), s3;
    if ((s3 = o3) || (s3 = e3 !== null && e3.memoizedState === null ? false : !!(co.current & 2)), s3 && (a3 = true, t3.flags &= -129), s3 = !!(t3.flags & 32), t3.flags &= -33, e3 === null) {
      if (B2) {
        if (a3 ? ro(t3) : oo(t3), (e3 = z2) ? (e3 = rf(e3, Fi2), e3 = e3 !== null && e3.data !== `&` ? e3 : null, e3 !== null && (t3.memoizedState = { dehydrated: e3, treeContext: Ti2 === null ? null : { id: Ei2, overflow: Di2 }, retryLane: 536870912, hydrationErrors: null }, n3 = hi2(e3), n3.return = t3, t3.child = n3, Ni2 = t3, z2 = null)) : e3 = null, e3 === null) throw Li2(t3);
        return of(e3) ? t3.lanes = 32 : t3.lanes = 536870912, null;
      }
      var c3 = r3.children;
      return r3 = r3.fallback, a3 ? (oo(t3), a3 = t3.mode, c3 = wc({ mode: `hidden`, children: c3 }, a3), r3 = pi2(r3, a3, n3, null), c3.return = t3, r3.return = t3, c3.sibling = r3, t3.child = c3, r3 = t3.child, r3.memoizedState = bc(n3), r3.childLanes = xc(e3, s3, n3), t3.memoizedState = yc, lc(null, r3)) : (ro(t3), Cc(t3, c3));
    }
    var l3 = e3.memoizedState;
    if (l3 !== null && (c3 = l3.dehydrated, c3 !== null)) {
      if (o3) t3.flags & 256 ? (ro(t3), t3.flags &= -257, t3 = Tc(e3, t3, n3)) : t3.memoizedState === null ? (oo(t3), c3 = r3.fallback, a3 = t3.mode, r3 = wc({ mode: `visible`, children: r3.children }, a3), c3 = pi2(c3, a3, n3, null), c3.flags |= 2, r3.return = t3, c3.return = t3, r3.sibling = c3, t3.child = r3, Ia2(t3, e3.child, null, n3), r3 = t3.child, r3.memoizedState = bc(n3), r3.childLanes = xc(e3, s3, n3), t3.memoizedState = yc, t3 = lc(null, r3)) : (oo(t3), t3.child = e3.child, t3.flags |= 128, t3 = null);
      else if (ro(t3), of(c3)) {
        if (s3 = c3.nextSibling && c3.nextSibling.dataset, s3) var u2 = s3.dgst;
        s3 = u2, r3 = Error(i2(419)), r3.stack = ``, r3.digest = s3, Ui2({ value: r3, source: null, stack: null }), t3 = Tc(e3, t3, n3);
      } else if (rc || Xi2(e3, t3, n3, false), s3 = (n3 & e3.childLanes) !== 0, rc || s3) {
        if (s3 = q, s3 !== null && (r3 = ot2(s3, n3), r3 !== 0 && r3 !== l3.retryLane)) throw l3.retryLane = r3, ri2(e3, r3), hu(s3, e3, r3), nc;
        af(c3) || Du(), t3 = Tc(e3, t3, n3);
      } else af(c3) ? (t3.flags |= 192, t3.child = e3.child, t3 = null) : (e3 = l3.treeContext, z2 = cf(c3.nextSibling), Ni2 = t3, B2 = true, Pi2 = null, Fi2 = false, e3 !== null && Mi2(t3, e3), t3 = Cc(t3, r3.children), t3.flags |= 4096);
      return t3;
    }
    return a3 ? (oo(t3), c3 = r3.fallback, a3 = t3.mode, l3 = e3.child, u2 = l3.sibling, r3 = ui2(l3, { mode: `hidden`, children: r3.children }), r3.subtreeFlags = l3.subtreeFlags & 65011712, u2 === null ? (c3 = pi2(c3, a3, n3, null), c3.flags |= 2) : c3 = ui2(u2, c3), c3.return = t3, r3.return = t3, r3.sibling = c3, t3.child = r3, lc(null, r3), r3 = t3.child, c3 = e3.child.memoizedState, c3 === null ? c3 = bc(n3) : (a3 = c3.cachePool, a3 === null ? a3 = ya2() : (l3 = aa2._currentValue, a3 = a3.parent === l3 ? a3 : { parent: l3, pool: l3 }), c3 = { baseLanes: c3.baseLanes | n3, cachePool: a3 }), r3.memoizedState = c3, r3.childLanes = xc(e3, s3, n3), t3.memoizedState = yc, lc(e3.child, r3)) : (ro(t3), n3 = e3.child, e3 = n3.sibling, n3 = ui2(n3, { mode: `visible`, children: r3.children }), n3.return = t3, n3.sibling = null, e3 !== null && (s3 = t3.deletions, s3 === null ? (t3.deletions = [e3], t3.flags |= 16) : s3.push(e3)), t3.child = n3, t3.memoizedState = null, n3);
  }
  function Cc(e3, t3) {
    return t3 = wc({ mode: `visible`, children: t3 }, e3.mode), t3.return = e3, e3.child = t3;
  }
  function wc(e3, t3) {
    return e3 = ci2(22, e3, null, t3), e3.lanes = 0, e3;
  }
  function Tc(e3, t3, n3) {
    return Ia2(t3, e3.child, null, n3), e3 = Cc(t3, t3.pendingProps.children), e3.flags |= 2, t3.memoizedState = null, e3;
  }
  function Ec(e3, t3, n3) {
    e3.lanes |= t3;
    var r3 = e3.alternate;
    r3 !== null && (r3.lanes |= t3), V2(e3.return, t3, n3);
  }
  function Dc(e3, t3, n3, r3, i3, a3) {
    var o3 = e3.memoizedState;
    o3 === null ? e3.memoizedState = { isBackwards: t3, rendering: null, renderingStartTime: 0, last: r3, tail: n3, tailMode: i3, treeForkCount: a3 } : (o3.isBackwards = t3, o3.rendering = null, o3.renderingStartTime = 0, o3.last = r3, o3.tail = n3, o3.tailMode = i3, o3.treeForkCount = a3);
  }
  function Oc(e3, t3, n3) {
    var r3 = t3.pendingProps, i3 = r3.revealOrder, a3 = r3.tail;
    r3 = r3.children;
    var o3 = co.current, s3 = !!(o3 & 2);
    if (s3 ? (o3 = o3 & 1 | 2, t3.flags |= 128) : o3 &= 1, j2(co, o3), ic(e3, t3, r3, n3), r3 = B2 ? Si2 : 0, !s3 && e3 !== null && e3.flags & 128) a: for (e3 = t3.child; e3 !== null; ) {
      if (e3.tag === 13) e3.memoizedState !== null && Ec(e3, n3, t3);
      else if (e3.tag === 19) Ec(e3, n3, t3);
      else if (e3.child !== null) {
        e3.child.return = e3, e3 = e3.child;
        continue;
      }
      if (e3 === t3) break a;
      for (; e3.sibling === null; ) {
        if (e3.return === null || e3.return === t3) break a;
        e3 = e3.return;
      }
      e3.sibling.return = e3.return, e3 = e3.sibling;
    }
    switch (i3) {
      case `forwards`:
        for (n3 = t3.child, i3 = null; n3 !== null; ) e3 = n3.alternate, e3 !== null && lo(e3) === null && (i3 = n3), n3 = n3.sibling;
        n3 = i3, n3 === null ? (i3 = t3.child, t3.child = null) : (i3 = n3.sibling, n3.sibling = null), Dc(t3, false, i3, n3, a3, r3);
        break;
      case `backwards`:
      case `unstable_legacy-backwards`:
        for (n3 = null, i3 = t3.child, t3.child = null; i3 !== null; ) {
          if (e3 = i3.alternate, e3 !== null && lo(e3) === null) {
            t3.child = i3;
            break;
          }
          e3 = i3.sibling, i3.sibling = n3, n3 = i3, i3 = e3;
        }
        Dc(t3, true, n3, null, a3, r3);
        break;
      case `together`:
        Dc(t3, false, null, null, void 0, r3);
        break;
      default:
        t3.memoizedState = null;
    }
    return t3.child;
  }
  function kc(e3, t3, n3) {
    if (e3 !== null && (t3.dependencies = e3.dependencies), Gl |= t3.lanes, (n3 & t3.childLanes) === 0) {
      if (e3 !== null) {
        if (Xi2(e3, t3, n3, false), (n3 & t3.childLanes) === 0) return null;
      } else return null;
    }
    if (e3 !== null && t3.child !== e3.child) throw Error(i2(153));
    if (t3.child !== null) {
      for (e3 = t3.child, n3 = ui2(e3, e3.pendingProps), t3.child = n3, n3.return = t3; e3.sibling !== null; ) e3 = e3.sibling, n3 = n3.sibling = ui2(e3, e3.pendingProps), n3.return = t3;
      n3.sibling = null;
    }
    return t3.child;
  }
  function Ac(e3, t3) {
    return (e3.lanes & t3) !== 0 || (e3 = e3.dependencies, !!(e3 !== null && Zi2(e3)));
  }
  function jc(e3, t3, n3) {
    switch (t3.tag) {
      case 3:
        he2(t3, t3.stateNode.containerInfo), qi2(t3, aa2, e3.memoizedState.cache), Vi2();
        break;
      case 27:
      case 5:
        _e2(t3);
        break;
      case 4:
        he2(t3, t3.stateNode.containerInfo);
        break;
      case 10:
        qi2(t3, t3.type, t3.memoizedProps.value);
        break;
      case 31:
        if (t3.memoizedState !== null) return t3.flags |= 128, io(t3), null;
        break;
      case 13:
        var r3 = t3.memoizedState;
        if (r3 !== null) return r3.dehydrated === null ? (n3 & t3.child.childLanes) === 0 ? (ro(t3), e3 = kc(e3, t3, n3), e3 === null ? null : e3.sibling) : Sc(e3, t3, n3) : (ro(t3), t3.flags |= 128, null);
        ro(t3);
        break;
      case 19:
        var i3 = !!(e3.flags & 128);
        if (r3 = (n3 & t3.childLanes) !== 0, r3 ||= (Xi2(e3, t3, n3, false), (n3 & t3.childLanes) !== 0), i3) {
          if (r3) return Oc(e3, t3, n3);
          t3.flags |= 128;
        }
        if (i3 = t3.memoizedState, i3 !== null && (i3.rendering = null, i3.tail = null, i3.lastEffect = null), j2(co, co.current), r3) break;
        return null;
      case 22:
        return t3.lanes = 0, cc(e3, t3, n3, t3.pendingProps);
      case 24:
        qi2(t3, aa2, e3.memoizedState.cache);
    }
    return kc(e3, t3, n3);
  }
  function Mc(e3, t3, n3) {
    if (e3 !== null) {
      if (e3.memoizedProps !== t3.pendingProps) rc = true;
      else {
        if (!Ac(e3, n3) && !(t3.flags & 128)) return rc = false, jc(e3, t3, n3);
        rc = !!(e3.flags & 131072);
      }
    } else rc = false, B2 && t3.flags & 1048576 && ki2(t3, Si2, t3.index);
    switch (t3.lanes = 0, t3.tag) {
      case 16:
        a: {
          var r3 = t3.pendingProps;
          if (e3 = Ea2(t3.elementType), t3.type = e3, typeof e3 == `function`) li2(e3) ? (r3 = Ks(e3, r3), t3.tag = 1, t3 = _c(null, t3, e3, r3, n3)) : (t3.tag = 0, t3 = hc(null, t3, e3, r3, n3));
          else {
            if (e3 != null) {
              var a3 = e3.$$typeof;
              if (a3 === C2) {
                t3.tag = 11, t3 = ac(null, t3, e3, r3, n3);
                break a;
              }
              if (a3 === w2) {
                t3.tag = 14, t3 = oc(null, t3, e3, r3, n3);
                break a;
              }
            }
            throw t3 = se2(e3) || e3, Error(i2(306, t3, ``));
          }
        }
        return t3;
      case 0:
        return hc(e3, t3, t3.type, t3.pendingProps, n3);
      case 1:
        return r3 = t3.type, a3 = Ks(r3, t3.pendingProps), _c(e3, t3, r3, a3, n3);
      case 3:
        a: {
          if (he2(t3, t3.stateNode.containerInfo), e3 === null) throw Error(i2(387));
          r3 = t3.pendingProps;
          var o3 = t3.memoizedState;
          a3 = o3.element, Ba2(e3, t3), qa2(t3, r3, null, n3);
          var s3 = t3.memoizedState;
          if (r3 = s3.cache, qi2(t3, aa2, r3), r3 !== o3.cache && Yi2(t3, [aa2], n3, true), Ka2(), r3 = s3.element, o3.isDehydrated) {
            if (o3 = { element: r3, isDehydrated: false, cache: s3.cache }, t3.updateQueue.baseState = o3, t3.memoizedState = o3, t3.flags & 256) {
              t3 = vc(e3, t3, r3, n3);
              break a;
            }
            if (r3 !== a3) {
              a3 = vi2(Error(i2(424)), t3), Ui2(a3), t3 = vc(e3, t3, r3, n3);
              break a;
            }
            switch (e3 = t3.stateNode.containerInfo, e3.nodeType) {
              case 9:
                e3 = e3.body;
                break;
              default:
                e3 = e3.nodeName === `HTML` ? e3.ownerDocument.body : e3;
            }
            for (z2 = cf(e3.firstChild), Ni2 = t3, B2 = true, Pi2 = null, Fi2 = true, n3 = La2(t3, null, r3, n3), t3.child = n3; n3; ) n3.flags = n3.flags & -3 | 4096, n3 = n3.sibling;
          } else {
            if (Vi2(), r3 === a3) {
              t3 = kc(e3, t3, n3);
              break a;
            }
            ic(e3, t3, r3, n3);
          }
          t3 = t3.child;
        }
        return t3;
      case 26:
        return mc(e3, t3), e3 === null ? (n3 = kf(t3.type, null, t3.pendingProps, null)) ? t3.memoizedState = n3 : B2 || (n3 = t3.type, e3 = t3.pendingProps, r3 = Bd(pe2.current).createElement(n3), r3[ft2] = t3, r3[pt2] = e3, Pd(r3, n3, e3), Tt2(r3), t3.stateNode = r3) : t3.memoizedState = kf(t3.type, e3.memoizedProps, t3.pendingProps, e3.memoizedState), null;
      case 27:
        return _e2(t3), e3 === null && B2 && (r3 = t3.stateNode = ff(t3.type, t3.pendingProps, pe2.current), Ni2 = t3, Fi2 = true, a3 = z2, Zd(t3.type) ? (lf = a3, z2 = cf(r3.firstChild)) : z2 = a3), ic(e3, t3, t3.pendingProps.children, n3), mc(e3, t3), e3 === null && (t3.flags |= 4194304), t3.child;
      case 5:
        return e3 === null && B2 && ((a3 = r3 = z2) && (r3 = tf(r3, t3.type, t3.pendingProps, Fi2), r3 === null ? a3 = false : (t3.stateNode = r3, Ni2 = t3, z2 = cf(r3.firstChild), Fi2 = false, a3 = true)), a3 || Li2(t3)), _e2(t3), a3 = t3.type, o3 = t3.pendingProps, s3 = e3 === null ? null : e3.memoizedProps, r3 = o3.children, Ud(a3, o3) ? r3 = null : s3 !== null && Ud(a3, s3) && (t3.flags |= 32), t3.memoizedState !== null && (a3 = So(e3, t3, To, null, null, n3), Qf._currentValue = a3), mc(e3, t3), ic(e3, t3, r3, n3), t3.child;
      case 6:
        return e3 === null && B2 && ((e3 = n3 = z2) && (n3 = nf(n3, t3.pendingProps, Fi2), n3 === null ? e3 = false : (t3.stateNode = n3, Ni2 = t3, z2 = null, e3 = true)), e3 || Li2(t3)), null;
      case 13:
        return Sc(e3, t3, n3);
      case 4:
        return he2(t3, t3.stateNode.containerInfo), r3 = t3.pendingProps, e3 === null ? t3.child = Ia2(t3, null, r3, n3) : ic(e3, t3, r3, n3), t3.child;
      case 11:
        return ac(e3, t3, t3.type, t3.pendingProps, n3);
      case 7:
        return ic(e3, t3, t3.pendingProps, n3), t3.child;
      case 8:
        return ic(e3, t3, t3.pendingProps.children, n3), t3.child;
      case 12:
        return ic(e3, t3, t3.pendingProps.children, n3), t3.child;
      case 10:
        return r3 = t3.pendingProps, qi2(t3, t3.type, r3.value), ic(e3, t3, r3.children, n3), t3.child;
      case 9:
        return a3 = t3.type._context, r3 = t3.pendingProps.children, Qi2(t3), a3 = $i2(a3), r3 = r3(a3), t3.flags |= 1, ic(e3, t3, r3, n3), t3.child;
      case 14:
        return oc(e3, t3, t3.type, t3.pendingProps, n3);
      case 15:
        return sc(e3, t3, t3.type, t3.pendingProps, n3);
      case 19:
        return Oc(e3, t3, n3);
      case 31:
        return pc(e3, t3, n3);
      case 22:
        return cc(e3, t3, n3, t3.pendingProps);
      case 24:
        return Qi2(t3), r3 = $i2(aa2), e3 === null ? (a3 = _a2(), a3 === null && (a3 = q, o3 = oa2(), a3.pooledCache = o3, o3.refCount++, o3 !== null && (a3.pooledCacheLanes |= n3), a3 = o3), t3.memoizedState = { parent: r3, cache: a3 }, za2(t3), qi2(t3, aa2, a3)) : ((e3.lanes & n3) !== 0 && (Ba2(e3, t3), qa2(t3, null, null, n3), Ka2()), a3 = e3.memoizedState, o3 = t3.memoizedState, a3.parent === r3 ? (r3 = o3.cache, qi2(t3, aa2, r3), r3 !== a3.cache && Yi2(t3, [aa2], n3, true)) : (a3 = { parent: r3, cache: r3 }, t3.memoizedState = a3, t3.lanes === 0 && (t3.memoizedState = t3.updateQueue.baseState = a3), qi2(t3, aa2, r3))), ic(e3, t3, t3.pendingProps.children, n3), t3.child;
      case 29:
        throw t3.pendingProps;
    }
    throw Error(i2(156, t3.tag));
  }
  function Nc(e3) {
    e3.flags |= 4;
  }
  function Pc(e3, t3, n3, r3, i3) {
    if ((t3 = !!(e3.mode & 32)) && (t3 = false), t3) {
      if (e3.flags |= 16777216, (i3 & 335544128) === i3) {
        if (e3.stateNode.complete) e3.flags |= 8192;
        else if (wu()) e3.flags |= 8192;
        else throw Da2 = Ca2, xa2;
      }
    } else e3.flags &= -16777217;
  }
  function Fc(e3, t3) {
    if (t3.type !== `stylesheet` || t3.state.loading & 4) e3.flags &= -16777217;
    else if (e3.flags |= 16777216, !Wf(t3)) {
      if (wu()) e3.flags |= 8192;
      else throw Da2 = Ca2, xa2;
    }
  }
  function Ic(e3, t3) {
    t3 !== null && (e3.flags |= 4), e3.flags & 16384 && (t3 = e3.tag === 22 ? 536870912 : et2(), e3.lanes |= t3, Yl |= t3);
  }
  function Lc(e3, t3) {
    if (!B2) switch (e3.tailMode) {
      case `hidden`:
        t3 = e3.tail;
        for (var n3 = null; t3 !== null; ) t3.alternate !== null && (n3 = t3), t3 = t3.sibling;
        n3 === null ? e3.tail = null : n3.sibling = null;
        break;
      case `collapsed`:
        n3 = e3.tail;
        for (var r3 = null; n3 !== null; ) n3.alternate !== null && (r3 = n3), n3 = n3.sibling;
        r3 === null ? t3 || e3.tail === null ? e3.tail = null : e3.tail.sibling = null : r3.sibling = null;
    }
  }
  function W(e3) {
    var t3 = e3.alternate !== null && e3.alternate.child === e3.child, n3 = 0, r3 = 0;
    if (t3) for (var i3 = e3.child; i3 !== null; ) n3 |= i3.lanes | i3.childLanes, r3 |= i3.subtreeFlags & 65011712, r3 |= i3.flags & 65011712, i3.return = e3, i3 = i3.sibling;
    else for (i3 = e3.child; i3 !== null; ) n3 |= i3.lanes | i3.childLanes, r3 |= i3.subtreeFlags, r3 |= i3.flags, i3.return = e3, i3 = i3.sibling;
    return e3.subtreeFlags |= r3, e3.childLanes = n3, t3;
  }
  function Rc(e3, t3, n3) {
    var r3 = t3.pendingProps;
    switch (ji2(t3), t3.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return W(t3), null;
      case 1:
        return W(t3), null;
      case 3:
        return n3 = t3.stateNode, r3 = null, e3 !== null && (r3 = e3.memoizedState.cache), t3.memoizedState.cache !== r3 && (t3.flags |= 2048), Ji2(aa2), ge2(), n3.pendingContext && (n3.context = n3.pendingContext, n3.pendingContext = null), (e3 === null || e3.child === null) && (Bi2(t3) ? Nc(t3) : e3 === null || e3.memoizedState.isDehydrated && !(t3.flags & 256) || (t3.flags |= 1024, Hi2())), W(t3), null;
      case 26:
        var a3 = t3.type, o3 = t3.memoizedState;
        return e3 === null ? (Nc(t3), o3 === null ? (W(t3), Pc(t3, a3, null, r3, n3)) : (W(t3), Fc(t3, o3))) : o3 ? o3 === e3.memoizedState ? (W(t3), t3.flags &= -16777217) : (Nc(t3), W(t3), Fc(t3, o3)) : (e3 = e3.memoizedProps, e3 !== r3 && Nc(t3), W(t3), Pc(t3, a3, e3, r3, n3)), null;
      case 27:
        if (ve2(t3), n3 = pe2.current, a3 = t3.type, e3 !== null && t3.stateNode != null) e3.memoizedProps !== r3 && Nc(t3);
        else {
          if (!r3) {
            if (t3.stateNode === null) throw Error(i2(166));
            return W(t3), null;
          }
          e3 = fe2.current, Bi2(t3) ? Ri2(t3, e3) : (e3 = ff(a3, r3, n3), t3.stateNode = e3, Nc(t3));
        }
        return W(t3), null;
      case 5:
        if (ve2(t3), a3 = t3.type, e3 !== null && t3.stateNode != null) e3.memoizedProps !== r3 && Nc(t3);
        else {
          if (!r3) {
            if (t3.stateNode === null) throw Error(i2(166));
            return W(t3), null;
          }
          if (o3 = fe2.current, Bi2(t3)) Ri2(t3, o3);
          else {
            var s3 = Bd(pe2.current);
            switch (o3) {
              case 1:
                o3 = s3.createElementNS(`http://www.w3.org/2000/svg`, a3);
                break;
              case 2:
                o3 = s3.createElementNS(`http://www.w3.org/1998/Math/MathML`, a3);
                break;
              default:
                switch (a3) {
                  case `svg`:
                    o3 = s3.createElementNS(`http://www.w3.org/2000/svg`, a3);
                    break;
                  case `math`:
                    o3 = s3.createElementNS(`http://www.w3.org/1998/Math/MathML`, a3);
                    break;
                  case `script`:
                    o3 = s3.createElement(`div`), o3.innerHTML = `<script><\/script>`, o3 = o3.removeChild(o3.firstChild);
                    break;
                  case `select`:
                    o3 = typeof r3.is == `string` ? s3.createElement(`select`, { is: r3.is }) : s3.createElement(`select`), r3.multiple ? o3.multiple = true : r3.size && (o3.size = r3.size);
                    break;
                  default:
                    o3 = typeof r3.is == `string` ? s3.createElement(a3, { is: r3.is }) : s3.createElement(a3);
                }
            }
            o3[ft2] = t3, o3[pt2] = r3;
            a: for (s3 = t3.child; s3 !== null; ) {
              if (s3.tag === 5 || s3.tag === 6) o3.appendChild(s3.stateNode);
              else if (s3.tag !== 4 && s3.tag !== 27 && s3.child !== null) {
                s3.child.return = s3, s3 = s3.child;
                continue;
              }
              if (s3 === t3) break a;
              for (; s3.sibling === null; ) {
                if (s3.return === null || s3.return === t3) break a;
                s3 = s3.return;
              }
              s3.sibling.return = s3.return, s3 = s3.sibling;
            }
            t3.stateNode = o3;
            a: switch (Pd(o3, a3, r3), a3) {
              case `button`:
              case `input`:
              case `select`:
              case `textarea`:
                r3 = !!r3.autoFocus;
                break a;
              case `img`:
                r3 = true;
                break a;
              default:
                r3 = false;
            }
            r3 && Nc(t3);
          }
        }
        return W(t3), Pc(t3, t3.type, e3 === null ? null : e3.memoizedProps, t3.pendingProps, n3), null;
      case 6:
        if (e3 && t3.stateNode != null) e3.memoizedProps !== r3 && Nc(t3);
        else {
          if (typeof r3 != `string` && t3.stateNode === null) throw Error(i2(166));
          if (e3 = pe2.current, Bi2(t3)) {
            if (e3 = t3.stateNode, n3 = t3.memoizedProps, r3 = null, a3 = Ni2, a3 !== null) switch (a3.tag) {
              case 27:
              case 5:
                r3 = a3.memoizedProps;
            }
            e3[ft2] = t3, e3 = !!(e3.nodeValue === n3 || r3 !== null && true === r3.suppressHydrationWarning || Md(e3.nodeValue, n3)), e3 || Li2(t3, true);
          } else e3 = Bd(e3).createTextNode(r3), e3[ft2] = t3, t3.stateNode = e3;
        }
        return W(t3), null;
      case 31:
        if (n3 = t3.memoizedState, e3 === null || e3.memoizedState !== null) {
          if (r3 = Bi2(t3), n3 !== null) {
            if (e3 === null) {
              if (!r3) throw Error(i2(318));
              if (e3 = t3.memoizedState, e3 = e3 === null ? null : e3.dehydrated, !e3) throw Error(i2(557));
              e3[ft2] = t3;
            } else Vi2(), !(t3.flags & 128) && (t3.memoizedState = null), t3.flags |= 4;
            W(t3), e3 = false;
          } else n3 = Hi2(), e3 !== null && e3.memoizedState !== null && (e3.memoizedState.hydrationErrors = n3), e3 = true;
          if (!e3) return t3.flags & 256 ? (so(t3), t3) : (so(t3), null);
          if (t3.flags & 128) throw Error(i2(558));
        }
        return W(t3), null;
      case 13:
        if (r3 = t3.memoizedState, e3 === null || e3.memoizedState !== null && e3.memoizedState.dehydrated !== null) {
          if (a3 = Bi2(t3), r3 !== null && r3.dehydrated !== null) {
            if (e3 === null) {
              if (!a3) throw Error(i2(318));
              if (a3 = t3.memoizedState, a3 = a3 === null ? null : a3.dehydrated, !a3) throw Error(i2(317));
              a3[ft2] = t3;
            } else Vi2(), !(t3.flags & 128) && (t3.memoizedState = null), t3.flags |= 4;
            W(t3), a3 = false;
          } else a3 = Hi2(), e3 !== null && e3.memoizedState !== null && (e3.memoizedState.hydrationErrors = a3), a3 = true;
          if (!a3) return t3.flags & 256 ? (so(t3), t3) : (so(t3), null);
        }
        return so(t3), t3.flags & 128 ? (t3.lanes = n3, t3) : (n3 = r3 !== null, e3 = e3 !== null && e3.memoizedState !== null, n3 && (r3 = t3.child, a3 = null, r3.alternate !== null && r3.alternate.memoizedState !== null && r3.alternate.memoizedState.cachePool !== null && (a3 = r3.alternate.memoizedState.cachePool.pool), o3 = null, r3.memoizedState !== null && r3.memoizedState.cachePool !== null && (o3 = r3.memoizedState.cachePool.pool), o3 !== a3 && (r3.flags |= 2048)), n3 !== e3 && n3 && (t3.child.flags |= 8192), Ic(t3, t3.updateQueue), W(t3), null);
      case 4:
        return ge2(), e3 === null && Sd(t3.stateNode.containerInfo), W(t3), null;
      case 10:
        return Ji2(t3.type), W(t3), null;
      case 19:
        if (A2(co), r3 = t3.memoizedState, r3 === null) return W(t3), null;
        if (a3 = !!(t3.flags & 128), o3 = r3.rendering, o3 === null) {
          if (a3) Lc(r3, false);
          else {
            if (Wl !== 0 || e3 !== null && e3.flags & 128) for (e3 = t3.child; e3 !== null; ) {
              if (o3 = lo(e3), o3 !== null) {
                for (t3.flags |= 128, Lc(r3, false), e3 = o3.updateQueue, t3.updateQueue = e3, Ic(t3, e3), t3.subtreeFlags = 0, e3 = n3, n3 = t3.child; n3 !== null; ) di2(n3, e3), n3 = n3.sibling;
                return j2(co, co.current & 1 | 2), B2 && Oi2(t3, r3.treeForkCount), t3.child;
              }
              e3 = e3.sibling;
            }
            r3.tail !== null && je2() > tu && (t3.flags |= 128, a3 = true, Lc(r3, false), t3.lanes = 4194304);
          }
        } else {
          if (!a3) {
            if (e3 = lo(o3), e3 !== null) {
              if (t3.flags |= 128, a3 = true, e3 = e3.updateQueue, t3.updateQueue = e3, Ic(t3, e3), Lc(r3, true), r3.tail === null && r3.tailMode === `hidden` && !o3.alternate && !B2) return W(t3), null;
            } else 2 * je2() - r3.renderingStartTime > tu && n3 !== 536870912 && (t3.flags |= 128, a3 = true, Lc(r3, false), t3.lanes = 4194304);
          }
          r3.isBackwards ? (o3.sibling = t3.child, t3.child = o3) : (e3 = r3.last, e3 === null ? t3.child = o3 : e3.sibling = o3, r3.last = o3);
        }
        return r3.tail === null ? (W(t3), null) : (e3 = r3.tail, r3.rendering = e3, r3.tail = e3.sibling, r3.renderingStartTime = je2(), e3.sibling = null, n3 = co.current, j2(co, a3 ? n3 & 1 | 2 : n3 & 1), B2 && Oi2(t3, r3.treeForkCount), e3);
      case 22:
      case 23:
        return so(t3), eo2(), r3 = t3.memoizedState !== null, e3 === null ? r3 && (t3.flags |= 8192) : e3.memoizedState !== null !== r3 && (t3.flags |= 8192), r3 ? n3 & 536870912 && !(t3.flags & 128) && (W(t3), t3.subtreeFlags & 6 && (t3.flags |= 8192)) : W(t3), n3 = t3.updateQueue, n3 !== null && Ic(t3, n3.retryQueue), n3 = null, e3 !== null && e3.memoizedState !== null && e3.memoizedState.cachePool !== null && (n3 = e3.memoizedState.cachePool.pool), r3 = null, t3.memoizedState !== null && t3.memoizedState.cachePool !== null && (r3 = t3.memoizedState.cachePool.pool), r3 !== n3 && (t3.flags |= 2048), e3 !== null && A2(ga2), null;
      case 24:
        return n3 = null, e3 !== null && (n3 = e3.memoizedState.cache), t3.memoizedState.cache !== n3 && (t3.flags |= 2048), Ji2(aa2), W(t3), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(i2(156, t3.tag));
  }
  function zc(e3, t3) {
    switch (ji2(t3), t3.tag) {
      case 1:
        return e3 = t3.flags, e3 & 65536 ? (t3.flags = e3 & -65537 | 128, t3) : null;
      case 3:
        return Ji2(aa2), ge2(), e3 = t3.flags, e3 & 65536 && !(e3 & 128) ? (t3.flags = e3 & -65537 | 128, t3) : null;
      case 26:
      case 27:
      case 5:
        return ve2(t3), null;
      case 31:
        if (t3.memoizedState !== null) {
          if (so(t3), t3.alternate === null) throw Error(i2(340));
          Vi2();
        }
        return e3 = t3.flags, e3 & 65536 ? (t3.flags = e3 & -65537 | 128, t3) : null;
      case 13:
        if (so(t3), e3 = t3.memoizedState, e3 !== null && e3.dehydrated !== null) {
          if (t3.alternate === null) throw Error(i2(340));
          Vi2();
        }
        return e3 = t3.flags, e3 & 65536 ? (t3.flags = e3 & -65537 | 128, t3) : null;
      case 19:
        return A2(co), null;
      case 4:
        return ge2(), null;
      case 10:
        return Ji2(t3.type), null;
      case 22:
      case 23:
        return so(t3), eo2(), e3 !== null && A2(ga2), e3 = t3.flags, e3 & 65536 ? (t3.flags = e3 & -65537 | 128, t3) : null;
      case 24:
        return Ji2(aa2), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Bc(e3, t3) {
    switch (ji2(t3), t3.tag) {
      case 3:
        Ji2(aa2), ge2();
        break;
      case 26:
      case 27:
      case 5:
        ve2(t3);
        break;
      case 4:
        ge2();
        break;
      case 31:
        t3.memoizedState !== null && so(t3);
        break;
      case 13:
        so(t3);
        break;
      case 19:
        A2(co);
        break;
      case 10:
        Ji2(t3.type);
        break;
      case 22:
      case 23:
        so(t3), eo2(), e3 !== null && A2(ga2);
        break;
      case 24:
        Ji2(aa2);
    }
  }
  function Vc(e3, t3) {
    try {
      var n3 = t3.updateQueue, r3 = n3 === null ? null : n3.lastEffect;
      if (r3 !== null) {
        var i3 = r3.next;
        n3 = i3;
        do {
          if ((n3.tag & e3) === e3) {
            r3 = void 0;
            var a3 = n3.create, o3 = n3.inst;
            r3 = a3(), o3.destroy = r3;
          }
          n3 = n3.next;
        } while (n3 !== i3);
      }
    } catch (e4) {
      Z(t3, t3.return, e4);
    }
  }
  function Hc(e3, t3, n3) {
    try {
      var r3 = t3.updateQueue, i3 = r3 === null ? null : r3.lastEffect;
      if (i3 !== null) {
        var a3 = i3.next;
        r3 = a3;
        do {
          if ((r3.tag & e3) === e3) {
            var o3 = r3.inst, s3 = o3.destroy;
            if (s3 !== void 0) {
              o3.destroy = void 0, i3 = t3;
              var c3 = n3, l3 = s3;
              try {
                l3();
              } catch (e4) {
                Z(i3, c3, e4);
              }
            }
          }
          r3 = r3.next;
        } while (r3 !== a3);
      }
    } catch (e4) {
      Z(t3, t3.return, e4);
    }
  }
  function Uc(e3) {
    var t3 = e3.updateQueue;
    if (t3 !== null) {
      var n3 = e3.stateNode;
      try {
        Ya2(t3, n3);
      } catch (t4) {
        Z(e3, e3.return, t4);
      }
    }
  }
  function Wc(e3, t3, n3) {
    n3.props = Ks(e3.type, e3.memoizedProps), n3.state = e3.memoizedState;
    try {
      n3.componentWillUnmount();
    } catch (n4) {
      Z(e3, t3, n4);
    }
  }
  function Gc(e3, t3) {
    try {
      var n3 = e3.ref;
      if (n3 !== null) {
        switch (e3.tag) {
          case 26:
          case 27:
          case 5:
            var r3 = e3.stateNode;
            break;
          case 30:
            r3 = e3.stateNode;
            break;
          default:
            r3 = e3.stateNode;
        }
        typeof n3 == `function` ? e3.refCleanup = n3(r3) : n3.current = r3;
      }
    } catch (n4) {
      Z(e3, t3, n4);
    }
  }
  function Kc(e3, t3) {
    var n3 = e3.ref, r3 = e3.refCleanup;
    if (n3 !== null) {
      if (typeof r3 == `function`) try {
        r3();
      } catch (n4) {
        Z(e3, t3, n4);
      } finally {
        e3.refCleanup = null, e3 = e3.alternate, e3 != null && (e3.refCleanup = null);
      }
      else if (typeof n3 == `function`) try {
        n3(null);
      } catch (n4) {
        Z(e3, t3, n4);
      }
      else n3.current = null;
    }
  }
  function qc(e3) {
    var t3 = e3.type, n3 = e3.memoizedProps, r3 = e3.stateNode;
    try {
      a: switch (t3) {
        case `button`:
        case `input`:
        case `select`:
        case `textarea`:
          n3.autoFocus && r3.focus();
          break a;
        case `img`:
          n3.src ? r3.src = n3.src : n3.srcSet && (r3.srcset = n3.srcSet);
      }
    } catch (t4) {
      Z(e3, e3.return, t4);
    }
  }
  function Jc(e3, t3, n3) {
    try {
      var r3 = e3.stateNode;
      Fd(r3, e3.type, n3, t3), r3[pt2] = t3;
    } catch (t4) {
      Z(e3, e3.return, t4);
    }
  }
  function Yc(e3) {
    return e3.tag === 5 || e3.tag === 3 || e3.tag === 26 || e3.tag === 27 && Zd(e3.type) || e3.tag === 4;
  }
  function Xc(e3) {
    a: for (; ; ) {
      for (; e3.sibling === null; ) {
        if (e3.return === null || Yc(e3.return)) return null;
        e3 = e3.return;
      }
      for (e3.sibling.return = e3.return, e3 = e3.sibling; e3.tag !== 5 && e3.tag !== 6 && e3.tag !== 18; ) {
        if (e3.tag === 27 && Zd(e3.type) || e3.flags & 2 || e3.child === null || e3.tag === 4) continue a;
        e3.child.return = e3, e3 = e3.child;
      }
      if (!(e3.flags & 2)) return e3.stateNode;
    }
  }
  function Zc(e3, t3, n3) {
    var r3 = e3.tag;
    if (r3 === 5 || r3 === 6) e3 = e3.stateNode, t3 ? (n3.nodeType === 9 ? n3.body : n3.nodeName === `HTML` ? n3.ownerDocument.body : n3).insertBefore(e3, t3) : (t3 = n3.nodeType === 9 ? n3.body : n3.nodeName === `HTML` ? n3.ownerDocument.body : n3, t3.appendChild(e3), n3 = n3._reactRootContainer, n3 != null || t3.onclick !== null || (t3.onclick = I2));
    else if (r3 !== 4 && (r3 === 27 && Zd(e3.type) && (n3 = e3.stateNode, t3 = null), e3 = e3.child, e3 !== null)) for (Zc(e3, t3, n3), e3 = e3.sibling; e3 !== null; ) Zc(e3, t3, n3), e3 = e3.sibling;
  }
  function Qc(e3, t3, n3) {
    var r3 = e3.tag;
    if (r3 === 5 || r3 === 6) e3 = e3.stateNode, t3 ? n3.insertBefore(e3, t3) : n3.appendChild(e3);
    else if (r3 !== 4 && (r3 === 27 && Zd(e3.type) && (n3 = e3.stateNode), e3 = e3.child, e3 !== null)) for (Qc(e3, t3, n3), e3 = e3.sibling; e3 !== null; ) Qc(e3, t3, n3), e3 = e3.sibling;
  }
  function $c(e3) {
    var t3 = e3.stateNode, n3 = e3.memoizedProps;
    try {
      for (var r3 = e3.type, i3 = t3.attributes; i3.length; ) t3.removeAttributeNode(i3[0]);
      Pd(t3, r3, n3), t3[ft2] = e3, t3[pt2] = n3;
    } catch (t4) {
      Z(e3, e3.return, t4);
    }
  }
  var el = false, tl = false, nl = false, rl = typeof WeakSet == `function` ? WeakSet : Set, il = null;
  function al(e3, t3) {
    if (e3 = e3.containerInfo, Rd = sp, e3 = Dr2(e3), Or2(e3)) {
      if (`selectionStart` in e3) var n3 = { start: e3.selectionStart, end: e3.selectionEnd };
      else a: {
        n3 = (n3 = e3.ownerDocument) && n3.defaultView || window;
        var r3 = n3.getSelection && n3.getSelection();
        if (r3 && r3.rangeCount !== 0) {
          n3 = r3.anchorNode;
          var a3 = r3.anchorOffset, o3 = r3.focusNode;
          r3 = r3.focusOffset;
          try {
            n3.nodeType, o3.nodeType;
          } catch {
            n3 = null;
            break a;
          }
          var s3 = 0, c3 = -1, l3 = -1, u2 = 0, d3 = 0, f2 = e3, p3 = null;
          b: for (; ; ) {
            for (var m2; f2 !== n3 || a3 !== 0 && f2.nodeType !== 3 || (c3 = s3 + a3), f2 !== o3 || r3 !== 0 && f2.nodeType !== 3 || (l3 = s3 + r3), f2.nodeType === 3 && (s3 += f2.nodeValue.length), (m2 = f2.firstChild) !== null; ) p3 = f2, f2 = m2;
            for (; ; ) {
              if (f2 === e3) break b;
              if (p3 === n3 && ++u2 === a3 && (c3 = s3), p3 === o3 && ++d3 === r3 && (l3 = s3), (m2 = f2.nextSibling) !== null) break;
              f2 = p3, p3 = f2.parentNode;
            }
            f2 = m2;
          }
          n3 = c3 === -1 || l3 === -1 ? null : { start: c3, end: l3 };
        } else n3 = null;
      }
      n3 ||= { start: 0, end: 0 };
    } else n3 = null;
    for (zd = { focusedElem: e3, selectionRange: n3 }, sp = false, il = t3; il !== null; ) if (t3 = il, e3 = t3.child, t3.subtreeFlags & 1028 && e3 !== null) e3.return = t3, il = e3;
    else for (; il !== null; ) {
      switch (t3 = il, o3 = t3.alternate, e3 = t3.flags, t3.tag) {
        case 0:
          if (e3 & 4 && (e3 = t3.updateQueue, e3 = e3 === null ? null : e3.events, e3 !== null)) for (n3 = 0; n3 < e3.length; n3++) a3 = e3[n3], a3.ref.impl = a3.nextImpl;
          break;
        case 11:
        case 15:
          break;
        case 1:
          if (e3 & 1024 && o3 !== null) {
            e3 = void 0, n3 = t3, a3 = o3.memoizedProps, o3 = o3.memoizedState, r3 = n3.stateNode;
            try {
              var h3 = Ks(n3.type, a3);
              e3 = r3.getSnapshotBeforeUpdate(h3, o3), r3.__reactInternalSnapshotBeforeUpdate = e3;
            } catch (e4) {
              Z(n3, n3.return, e4);
            }
          }
          break;
        case 3:
          if (e3 & 1024) {
            if (e3 = t3.stateNode.containerInfo, n3 = e3.nodeType, n3 === 9) ef(e3);
            else if (n3 === 1) switch (e3.nodeName) {
              case `HEAD`:
              case `HTML`:
              case `BODY`:
                ef(e3);
                break;
              default:
                e3.textContent = ``;
            }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        default:
          if (e3 & 1024) throw Error(i2(163));
      }
      if (e3 = t3.sibling, e3 !== null) {
        e3.return = t3.return, il = e3;
        break;
      }
      il = t3.return;
    }
  }
  function ol(e3, t3, n3) {
    var r3 = n3.flags;
    switch (n3.tag) {
      case 0:
      case 11:
      case 15:
        bl(e3, n3), r3 & 4 && Vc(5, n3);
        break;
      case 1:
        if (bl(e3, n3), r3 & 4) {
          if (e3 = n3.stateNode, t3 === null) try {
            e3.componentDidMount();
          } catch (e4) {
            Z(n3, n3.return, e4);
          }
          else {
            var i3 = Ks(n3.type, t3.memoizedProps);
            t3 = t3.memoizedState;
            try {
              e3.componentDidUpdate(i3, t3, e3.__reactInternalSnapshotBeforeUpdate);
            } catch (e4) {
              Z(n3, n3.return, e4);
            }
          }
        }
        r3 & 64 && Uc(n3), r3 & 512 && Gc(n3, n3.return);
        break;
      case 3:
        if (bl(e3, n3), r3 & 64 && (e3 = n3.updateQueue, e3 !== null)) {
          if (t3 = null, n3.child !== null) switch (n3.child.tag) {
            case 27:
            case 5:
              t3 = n3.child.stateNode;
              break;
            case 1:
              t3 = n3.child.stateNode;
          }
          try {
            Ya2(e3, t3);
          } catch (e4) {
            Z(n3, n3.return, e4);
          }
        }
        break;
      case 27:
        t3 === null && r3 & 4 && $c(n3);
      case 26:
      case 5:
        bl(e3, n3), t3 === null && r3 & 4 && qc(n3), r3 & 512 && Gc(n3, n3.return);
        break;
      case 12:
        bl(e3, n3);
        break;
      case 31:
        bl(e3, n3), r3 & 4 && dl(e3, n3);
        break;
      case 13:
        bl(e3, n3), r3 & 4 && fl(e3, n3), r3 & 64 && (e3 = n3.memoizedState, e3 !== null && (e3 = e3.dehydrated, e3 !== null && (n3 = Ju.bind(null, n3), sf(e3, n3))));
        break;
      case 22:
        if (r3 = n3.memoizedState !== null || el, !r3) {
          t3 = t3 !== null && t3.memoizedState !== null || tl, i3 = el;
          var a3 = tl;
          el = r3, (tl = t3) && !a3 ? Sl(e3, n3, !!(n3.subtreeFlags & 8772)) : bl(e3, n3), el = i3, tl = a3;
        }
        break;
      case 30:
        break;
      default:
        bl(e3, n3);
    }
  }
  function sl(e3) {
    var t3 = e3.alternate;
    t3 !== null && (e3.alternate = null, sl(t3)), e3.child = null, e3.deletions = null, e3.sibling = null, e3.tag === 5 && (t3 = e3.stateNode, t3 !== null && bt2(t3)), e3.stateNode = null, e3.return = null, e3.dependencies = null, e3.memoizedProps = null, e3.memoizedState = null, e3.pendingProps = null, e3.stateNode = null, e3.updateQueue = null;
  }
  var G = null, cl = false;
  function ll(e3, t3, n3) {
    for (n3 = n3.child; n3 !== null; ) ul(e3, t3, n3), n3 = n3.sibling;
  }
  function ul(e3, t3, n3) {
    if (Ve2 && typeof Ve2.onCommitFiberUnmount == `function`) try {
      Ve2.onCommitFiberUnmount(Be2, n3);
    } catch {
    }
    switch (n3.tag) {
      case 26:
        tl || Kc(n3, t3), ll(e3, t3, n3), n3.memoizedState ? n3.memoizedState.count-- : n3.stateNode && (n3 = n3.stateNode, n3.parentNode.removeChild(n3));
        break;
      case 27:
        tl || Kc(n3, t3);
        var r3 = G, i3 = cl;
        Zd(n3.type) && (G = n3.stateNode, cl = false), ll(e3, t3, n3), pf(n3.stateNode), G = r3, cl = i3;
        break;
      case 5:
        tl || Kc(n3, t3);
      case 6:
        if (r3 = G, i3 = cl, G = null, ll(e3, t3, n3), G = r3, cl = i3, G !== null) {
          if (cl) try {
            (G.nodeType === 9 ? G.body : G.nodeName === `HTML` ? G.ownerDocument.body : G).removeChild(n3.stateNode);
          } catch (e4) {
            Z(n3, t3, e4);
          }
          else try {
            G.removeChild(n3.stateNode);
          } catch (e4) {
            Z(n3, t3, e4);
          }
        }
        break;
      case 18:
        G !== null && (cl ? (e3 = G, Qd(e3.nodeType === 9 ? e3.body : e3.nodeName === `HTML` ? e3.ownerDocument.body : e3, n3.stateNode), Np(e3)) : Qd(G, n3.stateNode));
        break;
      case 4:
        r3 = G, i3 = cl, G = n3.stateNode.containerInfo, cl = true, ll(e3, t3, n3), G = r3, cl = i3;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Hc(2, n3, t3), tl || Hc(4, n3, t3), ll(e3, t3, n3);
        break;
      case 1:
        tl || (Kc(n3, t3), r3 = n3.stateNode, typeof r3.componentWillUnmount == `function` && Wc(n3, t3, r3)), ll(e3, t3, n3);
        break;
      case 21:
        ll(e3, t3, n3);
        break;
      case 22:
        tl = (r3 = tl) || n3.memoizedState !== null, ll(e3, t3, n3), tl = r3;
        break;
      default:
        ll(e3, t3, n3);
    }
  }
  function dl(e3, t3) {
    if (t3.memoizedState === null && (e3 = t3.alternate, e3 !== null && (e3 = e3.memoizedState, e3 !== null))) {
      e3 = e3.dehydrated;
      try {
        Np(e3);
      } catch (e4) {
        Z(t3, t3.return, e4);
      }
    }
  }
  function fl(e3, t3) {
    if (t3.memoizedState === null && (e3 = t3.alternate, e3 !== null && (e3 = e3.memoizedState, e3 !== null && (e3 = e3.dehydrated, e3 !== null)))) try {
      Np(e3);
    } catch (e4) {
      Z(t3, t3.return, e4);
    }
  }
  function pl(e3) {
    switch (e3.tag) {
      case 31:
      case 13:
      case 19:
        var t3 = e3.stateNode;
        return t3 === null && (t3 = e3.stateNode = new rl()), t3;
      case 22:
        return e3 = e3.stateNode, t3 = e3._retryCache, t3 === null && (t3 = e3._retryCache = new rl()), t3;
      default:
        throw Error(i2(435, e3.tag));
    }
  }
  function ml(e3, t3) {
    var n3 = pl(e3);
    t3.forEach(function(t4) {
      if (!n3.has(t4)) {
        n3.add(t4);
        var r3 = Yu.bind(null, e3, t4);
        t4.then(r3, r3);
      }
    });
  }
  function hl(e3, t3) {
    var n3 = t3.deletions;
    if (n3 !== null) for (var r3 = 0; r3 < n3.length; r3++) {
      var a3 = n3[r3], o3 = e3, s3 = t3, c3 = s3;
      a: for (; c3 !== null; ) {
        switch (c3.tag) {
          case 27:
            if (Zd(c3.type)) {
              G = c3.stateNode, cl = false;
              break a;
            }
            break;
          case 5:
            G = c3.stateNode, cl = false;
            break a;
          case 3:
          case 4:
            G = c3.stateNode.containerInfo, cl = true;
            break a;
        }
        c3 = c3.return;
      }
      if (G === null) throw Error(i2(160));
      ul(o3, s3, a3), G = null, cl = false, o3 = a3.alternate, o3 !== null && (o3.return = null), a3.return = null;
    }
    if (t3.subtreeFlags & 13886) for (t3 = t3.child; t3 !== null; ) _l(t3, e3), t3 = t3.sibling;
  }
  var gl = null;
  function _l(e3, t3) {
    var n3 = e3.alternate, r3 = e3.flags;
    switch (e3.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        hl(t3, e3), vl(e3), r3 & 4 && (Hc(3, e3, e3.return), Vc(3, e3), Hc(5, e3, e3.return));
        break;
      case 1:
        hl(t3, e3), vl(e3), r3 & 512 && (tl || n3 === null || Kc(n3, n3.return)), r3 & 64 && el && (e3 = e3.updateQueue, e3 !== null && (r3 = e3.callbacks, r3 !== null && (n3 = e3.shared.hiddenCallbacks, e3.shared.hiddenCallbacks = n3 === null ? r3 : n3.concat(r3))));
        break;
      case 26:
        var a3 = gl;
        if (hl(t3, e3), vl(e3), r3 & 512 && (tl || n3 === null || Kc(n3, n3.return)), r3 & 4) {
          var o3 = n3 === null ? null : n3.memoizedState;
          if (r3 = e3.memoizedState, n3 === null) {
            if (r3 === null) {
              if (e3.stateNode === null) {
                a: {
                  r3 = e3.type, n3 = e3.memoizedProps, a3 = a3.ownerDocument || a3;
                  b: switch (r3) {
                    case `title`:
                      o3 = a3.getElementsByTagName(`title`)[0], (!o3 || o3[yt2] || o3[ft2] || o3.namespaceURI === `http://www.w3.org/2000/svg` || o3.hasAttribute(`itemprop`)) && (o3 = a3.createElement(r3), a3.head.insertBefore(o3, a3.querySelector(`head > title`))), Pd(o3, r3, n3), o3[ft2] = e3, Tt2(o3), r3 = o3;
                      break a;
                    case `link`:
                      var s3 = Vf(`link`, `href`, a3).get(r3 + (n3.href || ``));
                      if (s3) {
                        for (var c3 = 0; c3 < s3.length; c3++) if (o3 = s3[c3], o3.getAttribute(`href`) === (n3.href == null || n3.href === `` ? null : n3.href) && o3.getAttribute(`rel`) === (n3.rel == null ? null : n3.rel) && o3.getAttribute(`title`) === (n3.title == null ? null : n3.title) && o3.getAttribute(`crossorigin`) === (n3.crossOrigin == null ? null : n3.crossOrigin)) {
                          s3.splice(c3, 1);
                          break b;
                        }
                      }
                      o3 = a3.createElement(r3), Pd(o3, r3, n3), a3.head.appendChild(o3);
                      break;
                    case `meta`:
                      if (s3 = Vf(`meta`, `content`, a3).get(r3 + (n3.content || ``))) {
                        for (c3 = 0; c3 < s3.length; c3++) if (o3 = s3[c3], o3.getAttribute(`content`) === (n3.content == null ? null : `` + n3.content) && o3.getAttribute(`name`) === (n3.name == null ? null : n3.name) && o3.getAttribute(`property`) === (n3.property == null ? null : n3.property) && o3.getAttribute(`http-equiv`) === (n3.httpEquiv == null ? null : n3.httpEquiv) && o3.getAttribute(`charset`) === (n3.charSet == null ? null : n3.charSet)) {
                          s3.splice(c3, 1);
                          break b;
                        }
                      }
                      o3 = a3.createElement(r3), Pd(o3, r3, n3), a3.head.appendChild(o3);
                      break;
                    default:
                      throw Error(i2(468, r3));
                  }
                  o3[ft2] = e3, Tt2(o3), r3 = o3;
                }
                e3.stateNode = r3;
              } else Hf(a3, e3.type, e3.stateNode);
            } else e3.stateNode = If(a3, r3, e3.memoizedProps);
          } else o3 === r3 ? r3 === null && e3.stateNode !== null && Jc(e3, e3.memoizedProps, n3.memoizedProps) : (o3 === null ? n3.stateNode !== null && (n3 = n3.stateNode, n3.parentNode.removeChild(n3)) : o3.count--, r3 === null ? Hf(a3, e3.type, e3.stateNode) : If(a3, r3, e3.memoizedProps));
        }
        break;
      case 27:
        hl(t3, e3), vl(e3), r3 & 512 && (tl || n3 === null || Kc(n3, n3.return)), n3 !== null && r3 & 4 && Jc(e3, e3.memoizedProps, n3.memoizedProps);
        break;
      case 5:
        if (hl(t3, e3), vl(e3), r3 & 512 && (tl || n3 === null || Kc(n3, n3.return)), e3.flags & 32) {
          a3 = e3.stateNode;
          try {
            F2(a3, ``);
          } catch (t4) {
            Z(e3, e3.return, t4);
          }
        }
        r3 & 4 && e3.stateNode != null && (a3 = e3.memoizedProps, Jc(e3, a3, n3 === null ? a3 : n3.memoizedProps)), r3 & 1024 && (nl = true);
        break;
      case 6:
        if (hl(t3, e3), vl(e3), r3 & 4) {
          if (e3.stateNode === null) throw Error(i2(162));
          r3 = e3.memoizedProps, n3 = e3.stateNode;
          try {
            n3.nodeValue = r3;
          } catch (t4) {
            Z(e3, e3.return, t4);
          }
        }
        break;
      case 3:
        if (Bf = null, a3 = gl, gl = gf(t3.containerInfo), hl(t3, e3), gl = a3, vl(e3), r3 & 4 && n3 !== null && n3.memoizedState.isDehydrated) try {
          Np(t3.containerInfo);
        } catch (t4) {
          Z(e3, e3.return, t4);
        }
        nl && (nl = false, yl(e3));
        break;
      case 4:
        r3 = gl, gl = gf(e3.stateNode.containerInfo), hl(t3, e3), vl(e3), gl = r3;
        break;
      case 12:
        hl(t3, e3), vl(e3);
        break;
      case 31:
        hl(t3, e3), vl(e3), r3 & 4 && (r3 = e3.updateQueue, r3 !== null && (e3.updateQueue = null, ml(e3, r3)));
        break;
      case 13:
        hl(t3, e3), vl(e3), e3.child.flags & 8192 && e3.memoizedState !== null != (n3 !== null && n3.memoizedState !== null) && ($l = je2()), r3 & 4 && (r3 = e3.updateQueue, r3 !== null && (e3.updateQueue = null, ml(e3, r3)));
        break;
      case 22:
        a3 = e3.memoizedState !== null;
        var l3 = n3 !== null && n3.memoizedState !== null, u2 = el, d3 = tl;
        if (el = u2 || a3, tl = d3 || l3, hl(t3, e3), tl = d3, el = u2, vl(e3), r3 & 8192) a: for (t3 = e3.stateNode, t3._visibility = a3 ? t3._visibility & -2 : t3._visibility | 1, a3 && (n3 === null || l3 || el || tl || xl(e3)), n3 = null, t3 = e3; ; ) {
          if (t3.tag === 5 || t3.tag === 26) {
            if (n3 === null) {
              l3 = n3 = t3;
              try {
                if (o3 = l3.stateNode, a3) s3 = o3.style, typeof s3.setProperty == `function` ? s3.setProperty(`display`, `none`, `important`) : s3.display = `none`;
                else {
                  c3 = l3.stateNode;
                  var f2 = l3.memoizedProps.style, p3 = f2 != null && f2.hasOwnProperty(`display`) ? f2.display : null;
                  c3.style.display = p3 == null || typeof p3 == `boolean` ? `` : (`` + p3).trim();
                }
              } catch (e4) {
                Z(l3, l3.return, e4);
              }
            }
          } else if (t3.tag === 6) {
            if (n3 === null) {
              l3 = t3;
              try {
                l3.stateNode.nodeValue = a3 ? `` : l3.memoizedProps;
              } catch (e4) {
                Z(l3, l3.return, e4);
              }
            }
          } else if (t3.tag === 18) {
            if (n3 === null) {
              l3 = t3;
              try {
                var m2 = l3.stateNode;
                a3 ? $d(m2, true) : $d(l3.stateNode, false);
              } catch (e4) {
                Z(l3, l3.return, e4);
              }
            }
          } else if ((t3.tag !== 22 && t3.tag !== 23 || t3.memoizedState === null || t3 === e3) && t3.child !== null) {
            t3.child.return = t3, t3 = t3.child;
            continue;
          }
          if (t3 === e3) break a;
          for (; t3.sibling === null; ) {
            if (t3.return === null || t3.return === e3) break a;
            n3 === t3 && (n3 = null), t3 = t3.return;
          }
          n3 === t3 && (n3 = null), t3.sibling.return = t3.return, t3 = t3.sibling;
        }
        r3 & 4 && (r3 = e3.updateQueue, r3 !== null && (n3 = r3.retryQueue, n3 !== null && (r3.retryQueue = null, ml(e3, n3))));
        break;
      case 19:
        hl(t3, e3), vl(e3), r3 & 4 && (r3 = e3.updateQueue, r3 !== null && (e3.updateQueue = null, ml(e3, r3)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        hl(t3, e3), vl(e3);
    }
  }
  function vl(e3) {
    var t3 = e3.flags;
    if (t3 & 2) {
      try {
        for (var n3, r3 = e3.return; r3 !== null; ) {
          if (Yc(r3)) {
            n3 = r3;
            break;
          }
          r3 = r3.return;
        }
        if (n3 == null) throw Error(i2(160));
        switch (n3.tag) {
          case 27:
            var a3 = n3.stateNode;
            Qc(e3, Xc(e3), a3);
            break;
          case 5:
            var o3 = n3.stateNode;
            n3.flags & 32 && (F2(o3, ``), n3.flags &= -33), Qc(e3, Xc(e3), o3);
            break;
          case 3:
          case 4:
            var s3 = n3.stateNode.containerInfo;
            Zc(e3, Xc(e3), s3);
            break;
          default:
            throw Error(i2(161));
        }
      } catch (t4) {
        Z(e3, e3.return, t4);
      }
      e3.flags &= -3;
    }
    t3 & 4096 && (e3.flags &= -4097);
  }
  function yl(e3) {
    if (e3.subtreeFlags & 1024) for (e3 = e3.child; e3 !== null; ) {
      var t3 = e3;
      yl(t3), t3.tag === 5 && t3.flags & 1024 && t3.stateNode.reset(), e3 = e3.sibling;
    }
  }
  function bl(e3, t3) {
    if (t3.subtreeFlags & 8772) for (t3 = t3.child; t3 !== null; ) ol(e3, t3.alternate, t3), t3 = t3.sibling;
  }
  function xl(e3) {
    for (e3 = e3.child; e3 !== null; ) {
      var t3 = e3;
      switch (t3.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Hc(4, t3, t3.return), xl(t3);
          break;
        case 1:
          Kc(t3, t3.return);
          var n3 = t3.stateNode;
          typeof n3.componentWillUnmount == `function` && Wc(t3, t3.return, n3), xl(t3);
          break;
        case 27:
          pf(t3.stateNode);
        case 26:
        case 5:
          Kc(t3, t3.return), xl(t3);
          break;
        case 22:
          t3.memoizedState === null && xl(t3);
          break;
        case 30:
          xl(t3);
          break;
        default:
          xl(t3);
      }
      e3 = e3.sibling;
    }
  }
  function Sl(e3, t3, n3) {
    for (n3 &&= !!(t3.subtreeFlags & 8772), t3 = t3.child; t3 !== null; ) {
      var r3 = t3.alternate, i3 = e3, a3 = t3, o3 = a3.flags;
      switch (a3.tag) {
        case 0:
        case 11:
        case 15:
          Sl(i3, a3, n3), Vc(4, a3);
          break;
        case 1:
          if (Sl(i3, a3, n3), r3 = a3, i3 = r3.stateNode, typeof i3.componentDidMount == `function`) try {
            i3.componentDidMount();
          } catch (e4) {
            Z(r3, r3.return, e4);
          }
          if (r3 = a3, i3 = r3.updateQueue, i3 !== null) {
            var s3 = r3.stateNode;
            try {
              var c3 = i3.shared.hiddenCallbacks;
              if (c3 !== null) for (i3.shared.hiddenCallbacks = null, i3 = 0; i3 < c3.length; i3++) Ja2(c3[i3], s3);
            } catch (e4) {
              Z(r3, r3.return, e4);
            }
          }
          n3 && o3 & 64 && Uc(a3), Gc(a3, a3.return);
          break;
        case 27:
          $c(a3);
        case 26:
        case 5:
          Sl(i3, a3, n3), n3 && r3 === null && o3 & 4 && qc(a3), Gc(a3, a3.return);
          break;
        case 12:
          Sl(i3, a3, n3);
          break;
        case 31:
          Sl(i3, a3, n3), n3 && o3 & 4 && dl(i3, a3);
          break;
        case 13:
          Sl(i3, a3, n3), n3 && o3 & 4 && fl(i3, a3);
          break;
        case 22:
          a3.memoizedState === null && Sl(i3, a3, n3), Gc(a3, a3.return);
          break;
        case 30:
          break;
        default:
          Sl(i3, a3, n3);
      }
      t3 = t3.sibling;
    }
  }
  function Cl(e3, t3) {
    var n3 = null;
    e3 !== null && e3.memoizedState !== null && e3.memoizedState.cachePool !== null && (n3 = e3.memoizedState.cachePool.pool), e3 = null, t3.memoizedState !== null && t3.memoizedState.cachePool !== null && (e3 = t3.memoizedState.cachePool.pool), e3 !== n3 && (e3 != null && e3.refCount++, n3 != null && sa2(n3));
  }
  function wl(e3, t3) {
    e3 = null, t3.alternate !== null && (e3 = t3.alternate.memoizedState.cache), t3 = t3.memoizedState.cache, t3 !== e3 && (t3.refCount++, e3 != null && sa2(e3));
  }
  function Tl(e3, t3, n3, r3) {
    if (t3.subtreeFlags & 10256) for (t3 = t3.child; t3 !== null; ) El(e3, t3, n3, r3), t3 = t3.sibling;
  }
  function El(e3, t3, n3, r3) {
    var i3 = t3.flags;
    switch (t3.tag) {
      case 0:
      case 11:
      case 15:
        Tl(e3, t3, n3, r3), i3 & 2048 && Vc(9, t3);
        break;
      case 1:
        Tl(e3, t3, n3, r3);
        break;
      case 3:
        Tl(e3, t3, n3, r3), i3 & 2048 && (e3 = null, t3.alternate !== null && (e3 = t3.alternate.memoizedState.cache), t3 = t3.memoizedState.cache, t3 !== e3 && (t3.refCount++, e3 != null && sa2(e3)));
        break;
      case 12:
        if (i3 & 2048) {
          Tl(e3, t3, n3, r3), e3 = t3.stateNode;
          try {
            var a3 = t3.memoizedProps, o3 = a3.id, s3 = a3.onPostCommit;
            typeof s3 == `function` && s3(o3, t3.alternate === null ? `mount` : `update`, e3.passiveEffectDuration, -0);
          } catch (e4) {
            Z(t3, t3.return, e4);
          }
        } else Tl(e3, t3, n3, r3);
        break;
      case 31:
        Tl(e3, t3, n3, r3);
        break;
      case 13:
        Tl(e3, t3, n3, r3);
        break;
      case 23:
        break;
      case 22:
        a3 = t3.stateNode, o3 = t3.alternate, t3.memoizedState === null ? a3._visibility & 2 ? Tl(e3, t3, n3, r3) : (a3._visibility |= 2, Dl(e3, t3, n3, r3, !!(t3.subtreeFlags & 10256) || false)) : a3._visibility & 2 ? Tl(e3, t3, n3, r3) : Ol(e3, t3), i3 & 2048 && Cl(o3, t3);
        break;
      case 24:
        Tl(e3, t3, n3, r3), i3 & 2048 && wl(t3.alternate, t3);
        break;
      default:
        Tl(e3, t3, n3, r3);
    }
  }
  function Dl(e3, t3, n3, r3, i3) {
    for (i3 &&= !!(t3.subtreeFlags & 10256) || false, t3 = t3.child; t3 !== null; ) {
      var a3 = e3, o3 = t3, s3 = n3, c3 = r3, l3 = o3.flags;
      switch (o3.tag) {
        case 0:
        case 11:
        case 15:
          Dl(a3, o3, s3, c3, i3), Vc(8, o3);
          break;
        case 23:
          break;
        case 22:
          var u2 = o3.stateNode;
          o3.memoizedState === null ? (u2._visibility |= 2, Dl(a3, o3, s3, c3, i3)) : u2._visibility & 2 ? Dl(a3, o3, s3, c3, i3) : Ol(a3, o3), i3 && l3 & 2048 && Cl(o3.alternate, o3);
          break;
        case 24:
          Dl(a3, o3, s3, c3, i3), i3 && l3 & 2048 && wl(o3.alternate, o3);
          break;
        default:
          Dl(a3, o3, s3, c3, i3);
      }
      t3 = t3.sibling;
    }
  }
  function Ol(e3, t3) {
    if (t3.subtreeFlags & 10256) for (t3 = t3.child; t3 !== null; ) {
      var n3 = e3, r3 = t3, i3 = r3.flags;
      switch (r3.tag) {
        case 22:
          Ol(n3, r3), i3 & 2048 && Cl(r3.alternate, r3);
          break;
        case 24:
          Ol(n3, r3), i3 & 2048 && wl(r3.alternate, r3);
          break;
        default:
          Ol(n3, r3);
      }
      t3 = t3.sibling;
    }
  }
  var kl = 8192;
  function Al(e3, t3, n3) {
    if (e3.subtreeFlags & kl) for (e3 = e3.child; e3 !== null; ) jl(e3, t3, n3), e3 = e3.sibling;
  }
  function jl(e3, t3, n3) {
    switch (e3.tag) {
      case 26:
        Al(e3, t3, n3), e3.flags & kl && e3.memoizedState !== null && Gf(n3, gl, e3.memoizedState, e3.memoizedProps);
        break;
      case 5:
        Al(e3, t3, n3);
        break;
      case 3:
      case 4:
        var r3 = gl;
        gl = gf(e3.stateNode.containerInfo), Al(e3, t3, n3), gl = r3;
        break;
      case 22:
        e3.memoizedState === null && (r3 = e3.alternate, r3 !== null && r3.memoizedState !== null ? (r3 = kl, kl = 16777216, Al(e3, t3, n3), kl = r3) : Al(e3, t3, n3));
        break;
      default:
        Al(e3, t3, n3);
    }
  }
  function Ml(e3) {
    var t3 = e3.alternate;
    if (t3 !== null && (e3 = t3.child, e3 !== null)) {
      t3.child = null;
      do
        t3 = e3.sibling, e3.sibling = null, e3 = t3;
      while (e3 !== null);
    }
  }
  function Nl(e3) {
    var t3 = e3.deletions;
    if (e3.flags & 16) {
      if (t3 !== null) for (var n3 = 0; n3 < t3.length; n3++) {
        var r3 = t3[n3];
        il = r3, Il(r3, e3);
      }
      Ml(e3);
    }
    if (e3.subtreeFlags & 10256) for (e3 = e3.child; e3 !== null; ) Pl(e3), e3 = e3.sibling;
  }
  function Pl(e3) {
    switch (e3.tag) {
      case 0:
      case 11:
      case 15:
        Nl(e3), e3.flags & 2048 && Hc(9, e3, e3.return);
        break;
      case 3:
        Nl(e3);
        break;
      case 12:
        Nl(e3);
        break;
      case 22:
        var t3 = e3.stateNode;
        e3.memoizedState !== null && t3._visibility & 2 && (e3.return === null || e3.return.tag !== 13) ? (t3._visibility &= -3, Fl(e3)) : Nl(e3);
        break;
      default:
        Nl(e3);
    }
  }
  function Fl(e3) {
    var t3 = e3.deletions;
    if (e3.flags & 16) {
      if (t3 !== null) for (var n3 = 0; n3 < t3.length; n3++) {
        var r3 = t3[n3];
        il = r3, Il(r3, e3);
      }
      Ml(e3);
    }
    for (e3 = e3.child; e3 !== null; ) {
      switch (t3 = e3, t3.tag) {
        case 0:
        case 11:
        case 15:
          Hc(8, t3, t3.return), Fl(t3);
          break;
        case 22:
          n3 = t3.stateNode, n3._visibility & 2 && (n3._visibility &= -3, Fl(t3));
          break;
        default:
          Fl(t3);
      }
      e3 = e3.sibling;
    }
  }
  function Il(e3, t3) {
    for (; il !== null; ) {
      var n3 = il;
      switch (n3.tag) {
        case 0:
        case 11:
        case 15:
          Hc(8, n3, t3);
          break;
        case 23:
        case 22:
          if (n3.memoizedState !== null && n3.memoizedState.cachePool !== null) {
            var r3 = n3.memoizedState.cachePool.pool;
            r3 != null && r3.refCount++;
          }
          break;
        case 24:
          sa2(n3.memoizedState.cache);
      }
      if (r3 = n3.child, r3 !== null) r3.return = n3, il = r3;
      else a: for (n3 = e3; il !== null; ) {
        r3 = il;
        var i3 = r3.sibling, a3 = r3.return;
        if (sl(r3), r3 === n3) {
          il = null;
          break a;
        }
        if (i3 !== null) {
          i3.return = a3, il = i3;
          break a;
        }
        il = a3;
      }
    }
  }
  var Ll = { getCacheForType: function(e3) {
    var t3 = $i2(aa2), n3 = t3.data.get(e3);
    return n3 === void 0 && (n3 = e3(), t3.data.set(e3, n3)), n3;
  }, cacheSignal: function() {
    return $i2(aa2).controller.signal;
  } }, Rl = typeof WeakMap == `function` ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, zl = null, Bl = false, Vl = false, Hl = false, Ul = 0, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = 0, Yl = 0, Xl = null, Zl = null, Ql = false, $l = 0, eu = 0, tu = 1 / 0, nu = null, ru = null, iu = 0, au = null, ou = null, su = 0, cu = 0, lu = null, uu = null, du = 0, fu = null;
  function pu() {
    return K & 2 && Y !== 0 ? Y & -Y : D2.T === null ? lt2() : dd();
  }
  function mu() {
    if (Jl === 0) {
      if (!(Y & 536870912) || B2) {
        var e3 = Je2;
        Je2 <<= 1, !(Je2 & 3932160) && (Je2 = 262144), Jl = e3;
      } else Jl = 536870912;
    }
    return e3 = to2.current, e3 !== null && (e3.flags |= 32), Jl;
  }
  function hu(e3, t3, n3) {
    (e3 === q && (X === 2 || X === 9) || e3.cancelPendingCommit !== null) && (Su(e3, 0), yu(e3, Y, Jl, false)), nt2(e3, n3), (!(K & 2) || e3 !== q) && (e3 === q && (!(K & 2) && (Kl |= n3), Wl === 4 && yu(e3, Y, Jl, false)), rd(e3));
  }
  function gu(e3, t3, n3) {
    if (K & 6) throw Error(i2(327));
    var r3 = !n3 && !(t3 & 127) && (t3 & e3.expiredLanes) === 0 || Qe2(e3, t3), a3 = r3 ? Au(e3, t3) : Ou(e3, t3, true), o3 = r3;
    do {
      if (a3 === 0) {
        Vl && !r3 && yu(e3, t3, 0, false);
        break;
      }
      if (n3 = e3.current.alternate, o3 && !vu(n3)) {
        a3 = Ou(e3, t3, false), o3 = false;
        continue;
      }
      if (a3 === 2) {
        if (o3 = t3, e3.errorRecoveryDisabledLanes & o3) var s3 = 0;
        else s3 = e3.pendingLanes & -536870913, s3 = s3 === 0 ? s3 & 536870912 ? 536870912 : 0 : s3;
        if (s3 !== 0) {
          t3 = s3;
          a: {
            var c3 = e3;
            a3 = Xl;
            var l3 = c3.current.memoizedState.isDehydrated;
            if (l3 && (Su(c3, s3).flags |= 256), s3 = Ou(c3, s3, false), s3 !== 2) {
              if (Hl && !l3) {
                c3.errorRecoveryDisabledLanes |= o3, Kl |= o3, a3 = 4;
                break a;
              }
              o3 = Zl, Zl = a3, o3 !== null && (Zl === null ? Zl = o3 : Zl.push.apply(Zl, o3));
            }
            a3 = s3;
          }
          if (o3 = false, a3 !== 2) continue;
        }
      }
      if (a3 === 1) {
        Su(e3, 0), yu(e3, t3, 0, true);
        break;
      }
      a: {
        switch (r3 = e3, o3 = a3, o3) {
          case 0:
          case 1:
            throw Error(i2(345));
          case 4:
            if ((t3 & 4194048) !== t3) break;
          case 6:
            yu(r3, t3, Jl, !Bl);
            break a;
          case 2:
            Zl = null;
            break;
          case 3:
          case 5:
            break;
          default:
            throw Error(i2(329));
        }
        if ((t3 & 62914560) === t3 && (a3 = $l + 300 - je2(), 10 < a3)) {
          if (yu(r3, t3, Jl, !Bl), Ze2(r3, 0, true) !== 0) break a;
          su = t3, r3.timeoutHandle = Kd(_u.bind(null, r3, n3, Zl, nu, Ql, t3, Jl, Kl, Yl, Bl, o3, `Throttled`, -0, 0), a3);
          break a;
        }
        _u(r3, n3, Zl, nu, Ql, t3, Jl, Kl, Yl, Bl, o3, null, -0, 0);
      }
      break;
    } while (1);
    rd(e3);
  }
  function _u(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u2, d3, f2, p3) {
    if (e3.timeoutHandle = -1, d3 = t3.subtreeFlags, d3 & 8192 || (d3 & 16785408) == 16785408) {
      d3 = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: I2 }, jl(t3, a3, d3);
      var m2 = (a3 & 62914560) === a3 ? $l - je2() : (a3 & 4194048) === a3 ? eu - je2() : 0;
      if (m2 = qf(d3, m2), m2 !== null) {
        su = a3, e3.cancelPendingCommit = m2(Lu.bind(null, e3, t3, a3, n3, r3, i3, o3, s3, c3, u2, d3, null, f2, p3)), yu(e3, a3, o3, !l3);
        return;
      }
    }
    Lu(e3, t3, a3, n3, r3, i3, o3, s3, c3);
  }
  function vu(e3) {
    for (var t3 = e3; ; ) {
      var n3 = t3.tag;
      if ((n3 === 0 || n3 === 11 || n3 === 15) && t3.flags & 16384 && (n3 = t3.updateQueue, n3 !== null && (n3 = n3.stores, n3 !== null))) for (var r3 = 0; r3 < n3.length; r3++) {
        var i3 = n3[r3], a3 = i3.getSnapshot;
        i3 = i3.value;
        try {
          if (!Cr2(a3(), i3)) return false;
        } catch {
          return false;
        }
      }
      if (n3 = t3.child, t3.subtreeFlags & 16384 && n3 !== null) n3.return = t3, t3 = n3;
      else {
        if (t3 === e3) break;
        for (; t3.sibling === null; ) {
          if (t3.return === null || t3.return === e3) return true;
          t3 = t3.return;
        }
        t3.sibling.return = t3.return, t3 = t3.sibling;
      }
    }
    return true;
  }
  function yu(e3, t3, n3, r3) {
    t3 &= ~ql, t3 &= ~Kl, e3.suspendedLanes |= t3, e3.pingedLanes &= ~t3, r3 && (e3.warmLanes |= t3), r3 = e3.expirationTimes;
    for (var i3 = t3; 0 < i3; ) {
      var a3 = 31 - Ue2(i3), o3 = 1 << a3;
      r3[a3] = -1, i3 &= ~o3;
    }
    n3 !== 0 && it2(e3, n3, t3);
  }
  function bu() {
    return K & 6 ? true : (id(0, false), false);
  }
  function xu() {
    if (J !== null) {
      if (X === 0) var e3 = J.return;
      else e3 = J, Ki2 = Gi2 = null, Oo(e3), Aa2 = null, ja2 = 0, e3 = J;
      for (; e3 !== null; ) Bc(e3.alternate, e3), e3 = e3.return;
      J = null;
    }
  }
  function Su(e3, t3) {
    var n3 = e3.timeoutHandle;
    n3 !== -1 && (e3.timeoutHandle = -1, qd(n3)), n3 = e3.cancelPendingCommit, n3 !== null && (e3.cancelPendingCommit = null, n3()), su = 0, xu(), q = e3, J = n3 = ui2(e3.current, null), Y = t3, X = 0, zl = null, Bl = false, Vl = Qe2(e3, t3), Hl = false, Yl = Jl = ql = Kl = Gl = Wl = 0, Zl = Xl = null, Ql = false, t3 & 8 && (t3 |= t3 & 32);
    var r3 = e3.entangledLanes;
    if (r3 !== 0) for (e3 = e3.entanglements, r3 &= t3; 0 < r3; ) {
      var i3 = 31 - Ue2(r3), a3 = 1 << i3;
      t3 |= e3[i3], r3 &= ~a3;
    }
    return Ul = t3, ei2(), n3;
  }
  function Cu(e3, t3) {
    H = null, D2.H = Rs, t3 === ba2 || t3 === Sa2 ? (t3 = Oa2(), X = 3) : t3 === xa2 ? (t3 = Oa2(), X = 4) : X = t3 === nc ? 8 : typeof t3 == `object` && t3 && typeof t3.then == `function` ? 6 : 1, zl = t3, J === null && (Wl = 1, Xs(e3, vi2(t3, e3.current)));
  }
  function wu() {
    var e3 = to2.current;
    return e3 === null ? true : (Y & 4194048) === Y ? no2 === null : (Y & 62914560) === Y || Y & 536870912 ? e3 === no2 : false;
  }
  function Tu() {
    var e3 = D2.H;
    return D2.H = Rs, e3 === null ? Rs : e3;
  }
  function Eu() {
    var e3 = D2.A;
    return D2.A = Ll, e3;
  }
  function Du() {
    Wl = 4, Bl || (Y & 4194048) !== Y && to2.current !== null || (Vl = true), !(Gl & 134217727) && !(Kl & 134217727) || q === null || yu(q, Y, Jl, false);
  }
  function Ou(e3, t3, n3) {
    var r3 = K;
    K |= 2;
    var i3 = Tu(), a3 = Eu();
    (q !== e3 || Y !== t3) && (nu = null, Su(e3, t3)), t3 = false;
    var o3 = Wl;
    a: do
      try {
        if (X !== 0 && J !== null) {
          var s3 = J, c3 = zl;
          switch (X) {
            case 8:
              xu(), o3 = 6;
              break a;
            case 3:
            case 2:
            case 9:
            case 6:
              to2.current === null && (t3 = true);
              var l3 = X;
              if (X = 0, zl = null, Pu(e3, s3, c3, l3), n3 && Vl) {
                o3 = 0;
                break a;
              }
              break;
            default:
              l3 = X, X = 0, zl = null, Pu(e3, s3, c3, l3);
          }
        }
        ku(), o3 = Wl;
        break;
      } catch (t4) {
        Cu(e3, t4);
      }
    while (1);
    return t3 && e3.shellSuspendCounter++, Ki2 = Gi2 = null, K = r3, D2.H = i3, D2.A = a3, J === null && (q = null, Y = 0, ei2()), o3;
  }
  function ku() {
    for (; J !== null; ) Mu(J);
  }
  function Au(e3, t3) {
    var n3 = K;
    K |= 2;
    var r3 = Tu(), a3 = Eu();
    q !== e3 || Y !== t3 ? (nu = null, tu = je2() + 500, Su(e3, t3)) : Vl = Qe2(e3, t3);
    a: do
      try {
        if (X !== 0 && J !== null) {
          t3 = J;
          var o3 = zl;
          b: switch (X) {
            case 1:
              X = 0, zl = null, Pu(e3, t3, o3, 1);
              break;
            case 2:
            case 9:
              if (wa2(o3)) {
                X = 0, zl = null, Nu(t3);
                break;
              }
              t3 = function() {
                X !== 2 && X !== 9 || q !== e3 || (X = 7), rd(e3);
              }, o3.then(t3, t3);
              break a;
            case 3:
              X = 7;
              break a;
            case 4:
              X = 5;
              break a;
            case 7:
              wa2(o3) ? (X = 0, zl = null, Nu(t3)) : (X = 0, zl = null, Pu(e3, t3, o3, 7));
              break;
            case 5:
              var s3 = null;
              switch (J.tag) {
                case 26:
                  s3 = J.memoizedState;
                case 5:
                case 27:
                  var c3 = J;
                  if (s3 ? Wf(s3) : c3.stateNode.complete) {
                    X = 0, zl = null;
                    var l3 = c3.sibling;
                    if (l3 !== null) J = l3;
                    else {
                      var u2 = c3.return;
                      u2 === null ? J = null : (J = u2, Fu(u2));
                    }
                    break b;
                  }
              }
              X = 0, zl = null, Pu(e3, t3, o3, 5);
              break;
            case 6:
              X = 0, zl = null, Pu(e3, t3, o3, 6);
              break;
            case 8:
              xu(), Wl = 6;
              break a;
            default:
              throw Error(i2(462));
          }
        }
        ju();
        break;
      } catch (t4) {
        Cu(e3, t4);
      }
    while (1);
    return Ki2 = Gi2 = null, D2.H = r3, D2.A = a3, K = n3, J === null ? (q = null, Y = 0, ei2(), Wl) : 0;
  }
  function ju() {
    for (; J !== null && !ke2(); ) Mu(J);
  }
  function Mu(e3) {
    var t3 = Mc(e3.alternate, e3, Ul);
    e3.memoizedProps = e3.pendingProps, t3 === null ? Fu(e3) : J = t3;
  }
  function Nu(e3) {
    var t3 = e3, n3 = t3.alternate;
    switch (t3.tag) {
      case 15:
      case 0:
        t3 = gc(n3, t3, t3.pendingProps, t3.type, void 0, Y);
        break;
      case 11:
        t3 = gc(n3, t3, t3.pendingProps, t3.type.render, t3.ref, Y);
        break;
      case 5:
        Oo(t3);
      default:
        Bc(n3, t3), t3 = J = di2(t3, Ul), t3 = Mc(n3, t3, Ul);
    }
    e3.memoizedProps = e3.pendingProps, t3 === null ? Fu(e3) : J = t3;
  }
  function Pu(e3, t3, n3, r3) {
    Ki2 = Gi2 = null, Oo(t3), Aa2 = null, ja2 = 0;
    var i3 = t3.return;
    try {
      if (tc(e3, i3, t3, n3, Y)) {
        Wl = 1, Xs(e3, vi2(n3, e3.current)), J = null;
        return;
      }
    } catch (t4) {
      if (i3 !== null) throw J = i3, t4;
      Wl = 1, Xs(e3, vi2(n3, e3.current)), J = null;
      return;
    }
    t3.flags & 32768 ? (B2 || r3 === 1 ? e3 = true : Vl || Y & 536870912 ? e3 = false : (Bl = e3 = true, (r3 === 2 || r3 === 9 || r3 === 3 || r3 === 6) && (r3 = to2.current, r3 !== null && r3.tag === 13 && (r3.flags |= 16384))), Iu(t3, e3)) : Fu(t3);
  }
  function Fu(e3) {
    var t3 = e3;
    do {
      if (t3.flags & 32768) {
        Iu(t3, Bl);
        return;
      }
      e3 = t3.return;
      var n3 = Rc(t3.alternate, t3, Ul);
      if (n3 !== null) {
        J = n3;
        return;
      }
      if (t3 = t3.sibling, t3 !== null) {
        J = t3;
        return;
      }
      J = t3 = e3;
    } while (t3 !== null);
    Wl === 0 && (Wl = 5);
  }
  function Iu(e3, t3) {
    do {
      var n3 = zc(e3.alternate, e3);
      if (n3 !== null) {
        n3.flags &= 32767, J = n3;
        return;
      }
      if (n3 = e3.return, n3 !== null && (n3.flags |= 32768, n3.subtreeFlags = 0, n3.deletions = null), !t3 && (e3 = e3.sibling, e3 !== null)) {
        J = e3;
        return;
      }
      J = e3 = n3;
    } while (e3 !== null);
    Wl = 6, J = null;
  }
  function Lu(e3, t3, n3, r3, a3, o3, s3, c3, l3) {
    e3.cancelPendingCommit = null;
    do
      Hu();
    while (iu !== 0);
    if (K & 6) throw Error(i2(327));
    if (t3 !== null) {
      if (t3 === e3.current) throw Error(i2(177));
      if (o3 = t3.lanes | t3.childLanes, o3 |= $r2, rt2(e3, n3, o3, s3, c3, l3), e3 === q && (J = q = null, Y = 0), ou = t3, au = e3, su = n3, cu = o3, lu = a3, uu = r3, t3.subtreeFlags & 10256 || t3.flags & 10256 ? (e3.callbackNode = null, e3.callbackPriority = 0, Xu(Fe2, function() {
        return Uu(), null;
      })) : (e3.callbackNode = null, e3.callbackPriority = 0), r3 = !!(t3.flags & 13878), t3.subtreeFlags & 13878 || r3) {
        r3 = D2.T, D2.T = null, a3 = O2.p, O2.p = 2, s3 = K, K |= 4;
        try {
          al(e3, t3, n3);
        } finally {
          K = s3, O2.p = a3, D2.T = r3;
        }
      }
      iu = 1, Ru(), zu(), Bu();
    }
  }
  function Ru() {
    if (iu === 1) {
      iu = 0;
      var e3 = au, t3 = ou, n3 = !!(t3.flags & 13878);
      if (t3.subtreeFlags & 13878 || n3) {
        n3 = D2.T, D2.T = null;
        var r3 = O2.p;
        O2.p = 2;
        var i3 = K;
        K |= 4;
        try {
          _l(t3, e3);
          var a3 = zd, o3 = Dr2(e3.containerInfo), s3 = a3.focusedElem, c3 = a3.selectionRange;
          if (o3 !== s3 && s3 && s3.ownerDocument && Er2(s3.ownerDocument.documentElement, s3)) {
            if (c3 !== null && Or2(s3)) {
              var l3 = c3.start, u2 = c3.end;
              if (u2 === void 0 && (u2 = l3), `selectionStart` in s3) s3.selectionStart = l3, s3.selectionEnd = Math.min(u2, s3.value.length);
              else {
                var d3 = s3.ownerDocument || document, f2 = d3 && d3.defaultView || window;
                if (f2.getSelection) {
                  var p3 = f2.getSelection(), m2 = s3.textContent.length, h3 = Math.min(c3.start, m2), g3 = c3.end === void 0 ? h3 : Math.min(c3.end, m2);
                  !p3.extend && h3 > g3 && (o3 = g3, g3 = h3, h3 = o3);
                  var _3 = R2(s3, h3), v3 = R2(s3, g3);
                  if (_3 && v3 && (p3.rangeCount !== 1 || p3.anchorNode !== _3.node || p3.anchorOffset !== _3.offset || p3.focusNode !== v3.node || p3.focusOffset !== v3.offset)) {
                    var y3 = d3.createRange();
                    y3.setStart(_3.node, _3.offset), p3.removeAllRanges(), h3 > g3 ? (p3.addRange(y3), p3.extend(v3.node, v3.offset)) : (y3.setEnd(v3.node, v3.offset), p3.addRange(y3));
                  }
                }
              }
            }
            for (d3 = [], p3 = s3; p3 = p3.parentNode; ) p3.nodeType === 1 && d3.push({ element: p3, left: p3.scrollLeft, top: p3.scrollTop });
            for (typeof s3.focus == `function` && s3.focus(), s3 = 0; s3 < d3.length; s3++) {
              var b3 = d3[s3];
              b3.element.scrollLeft = b3.left, b3.element.scrollTop = b3.top;
            }
          }
          sp = !!Rd, zd = Rd = null;
        } finally {
          K = i3, O2.p = r3, D2.T = n3;
        }
      }
      e3.current = t3, iu = 2;
    }
  }
  function zu() {
    if (iu === 2) {
      iu = 0;
      var e3 = au, t3 = ou, n3 = !!(t3.flags & 8772);
      if (t3.subtreeFlags & 8772 || n3) {
        n3 = D2.T, D2.T = null;
        var r3 = O2.p;
        O2.p = 2;
        var i3 = K;
        K |= 4;
        try {
          ol(e3, t3.alternate, t3);
        } finally {
          K = i3, O2.p = r3, D2.T = n3;
        }
      }
      iu = 3;
    }
  }
  function Bu() {
    if (iu === 4 || iu === 3) {
      iu = 0, Ae2();
      var e3 = au, t3 = ou, n3 = su, r3 = uu;
      t3.subtreeFlags & 10256 || t3.flags & 10256 ? iu = 5 : (iu = 0, ou = au = null, Vu(e3, e3.pendingLanes));
      var i3 = e3.pendingLanes;
      if (i3 === 0 && (ru = null), ct2(n3), t3 = t3.stateNode, Ve2 && typeof Ve2.onCommitFiberRoot == `function`) try {
        Ve2.onCommitFiberRoot(Be2, t3, void 0, (t3.current.flags & 128) == 128);
      } catch {
      }
      if (r3 !== null) {
        t3 = D2.T, i3 = O2.p, O2.p = 2, D2.T = null;
        try {
          for (var a3 = e3.onRecoverableError, o3 = 0; o3 < r3.length; o3++) {
            var s3 = r3[o3];
            a3(s3.value, { componentStack: s3.stack });
          }
        } finally {
          D2.T = t3, O2.p = i3;
        }
      }
      su & 3 && Hu(), rd(e3), i3 = e3.pendingLanes, n3 & 261930 && i3 & 42 ? e3 === fu ? du++ : (du = 0, fu = e3) : du = 0, id(0, false);
    }
  }
  function Vu(e3, t3) {
    (e3.pooledCacheLanes &= t3) === 0 && (t3 = e3.pooledCache, t3 != null && (e3.pooledCache = null, sa2(t3)));
  }
  function Hu() {
    return Ru(), zu(), Bu(), Uu();
  }
  function Uu() {
    if (iu !== 5) return false;
    var e3 = au, t3 = cu;
    cu = 0;
    var n3 = ct2(su), r3 = D2.T, a3 = O2.p;
    try {
      O2.p = 32 > n3 ? 32 : n3, D2.T = null, n3 = lu, lu = null;
      var o3 = au, s3 = su;
      if (iu = 0, ou = au = null, su = 0, K & 6) throw Error(i2(331));
      var c3 = K;
      if (K |= 4, Pl(o3.current), El(o3, o3.current, s3, n3), K = c3, id(0, false), Ve2 && typeof Ve2.onPostCommitFiberRoot == `function`) try {
        Ve2.onPostCommitFiberRoot(Be2, o3);
      } catch {
      }
      return true;
    } finally {
      O2.p = a3, D2.T = r3, Vu(e3, t3);
    }
  }
  function Wu(e3, t3, n3) {
    t3 = vi2(n3, t3), t3 = Qs(e3.stateNode, t3, 2), e3 = Ha2(e3, t3, 2), e3 !== null && (nt2(e3, 2), rd(e3));
  }
  function Z(e3, t3, n3) {
    if (e3.tag === 3) Wu(e3, e3, n3);
    else for (; t3 !== null; ) {
      if (t3.tag === 3) {
        Wu(t3, e3, n3);
        break;
      }
      if (t3.tag === 1) {
        var r3 = t3.stateNode;
        if (typeof t3.type.getDerivedStateFromError == `function` || typeof r3.componentDidCatch == `function` && (ru === null || !ru.has(r3))) {
          e3 = vi2(n3, e3), n3 = $s(2), r3 = Ha2(t3, n3, 2), r3 !== null && (ec(n3, r3, t3, e3), nt2(r3, 2), rd(r3));
          break;
        }
      }
      t3 = t3.return;
    }
  }
  function Gu(e3, t3, n3) {
    var r3 = e3.pingCache;
    if (r3 === null) {
      r3 = e3.pingCache = new Rl();
      var i3 = /* @__PURE__ */ new Set();
      r3.set(t3, i3);
    } else i3 = r3.get(t3), i3 === void 0 && (i3 = /* @__PURE__ */ new Set(), r3.set(t3, i3));
    i3.has(n3) || (Hl = true, i3.add(n3), e3 = Ku.bind(null, e3, t3, n3), t3.then(e3, e3));
  }
  function Ku(e3, t3, n3) {
    var r3 = e3.pingCache;
    r3 !== null && r3.delete(t3), e3.pingedLanes |= e3.suspendedLanes & n3, e3.warmLanes &= ~n3, q === e3 && (Y & n3) === n3 && (Wl === 4 || Wl === 3 && (Y & 62914560) === Y && 300 > je2() - $l ? !(K & 2) && Su(e3, 0) : ql |= n3, Yl === Y && (Yl = 0)), rd(e3);
  }
  function qu(e3, t3) {
    t3 === 0 && (t3 = et2()), e3 = ri2(e3, t3), e3 !== null && (nt2(e3, t3), rd(e3));
  }
  function Ju(e3) {
    var t3 = e3.memoizedState, n3 = 0;
    t3 !== null && (n3 = t3.retryLane), qu(e3, n3);
  }
  function Yu(e3, t3) {
    var n3 = 0;
    switch (e3.tag) {
      case 31:
      case 13:
        var r3 = e3.stateNode, a3 = e3.memoizedState;
        a3 !== null && (n3 = a3.retryLane);
        break;
      case 19:
        r3 = e3.stateNode;
        break;
      case 22:
        r3 = e3.stateNode._retryCache;
        break;
      default:
        throw Error(i2(314));
    }
    r3 !== null && r3.delete(t3), qu(e3, n3);
  }
  function Xu(e3, t3) {
    return De2(e3, t3);
  }
  var Zu = null, Qu = null, $u = false, ed = false, td = false, nd = 0;
  function rd(e3) {
    e3 !== Qu && e3.next === null && (Qu === null ? Zu = Qu = e3 : Qu = Qu.next = e3), ed = true, $u || ($u = true, ud());
  }
  function id(e3, t3) {
    if (!td && ed) {
      td = true;
      do
        for (var n3 = false, r3 = Zu; r3 !== null; ) {
          if (!t3) {
            if (e3 !== 0) {
              var i3 = r3.pendingLanes;
              if (i3 === 0) var a3 = 0;
              else {
                var o3 = r3.suspendedLanes, s3 = r3.pingedLanes;
                a3 = (1 << 31 - Ue2(42 | e3) + 1) - 1, a3 &= i3 & ~(o3 & ~s3), a3 = a3 & 201326741 ? a3 & 201326741 | 1 : a3 ? a3 | 2 : 0;
              }
              a3 !== 0 && (n3 = true, ld(r3, a3));
            } else a3 = Y, a3 = Ze2(r3, r3 === q ? a3 : 0, r3.cancelPendingCommit !== null || r3.timeoutHandle !== -1), !(a3 & 3) || Qe2(r3, a3) || (n3 = true, ld(r3, a3));
          }
          r3 = r3.next;
        }
      while (n3);
      td = false;
    }
  }
  function ad() {
    od();
  }
  function od() {
    ed = $u = false;
    var e3 = 0;
    nd !== 0 && Gd() && (e3 = nd);
    for (var t3 = je2(), n3 = null, r3 = Zu; r3 !== null; ) {
      var i3 = r3.next, a3 = sd(r3, t3);
      a3 === 0 ? (r3.next = null, n3 === null ? Zu = i3 : n3.next = i3, i3 === null && (Qu = n3)) : (n3 = r3, (e3 !== 0 || a3 & 3) && (ed = true)), r3 = i3;
    }
    iu !== 0 && iu !== 5 || id(e3, false), nd !== 0 && (nd = 0);
  }
  function sd(e3, t3) {
    for (var n3 = e3.suspendedLanes, r3 = e3.pingedLanes, i3 = e3.expirationTimes, a3 = e3.pendingLanes & -62914561; 0 < a3; ) {
      var o3 = 31 - Ue2(a3), s3 = 1 << o3, c3 = i3[o3];
      c3 === -1 ? ((s3 & n3) === 0 || (s3 & r3) !== 0) && (i3[o3] = $e2(s3, t3)) : c3 <= t3 && (e3.expiredLanes |= s3), a3 &= ~s3;
    }
    if (t3 = q, n3 = Y, n3 = Ze2(e3, e3 === t3 ? n3 : 0, e3.cancelPendingCommit !== null || e3.timeoutHandle !== -1), r3 = e3.callbackNode, n3 === 0 || e3 === t3 && (X === 2 || X === 9) || e3.cancelPendingCommit !== null) return r3 !== null && r3 !== null && Oe2(r3), e3.callbackNode = null, e3.callbackPriority = 0;
    if (!(n3 & 3) || Qe2(e3, n3)) {
      if (t3 = n3 & -n3, t3 === e3.callbackPriority) return t3;
      switch (r3 !== null && Oe2(r3), ct2(n3)) {
        case 2:
        case 8:
          n3 = Pe2;
          break;
        case 32:
          n3 = Fe2;
          break;
        case 268435456:
          n3 = Le2;
          break;
        default:
          n3 = Fe2;
      }
      return r3 = cd.bind(null, e3), n3 = De2(n3, r3), e3.callbackPriority = t3, e3.callbackNode = n3, t3;
    }
    return r3 !== null && r3 !== null && Oe2(r3), e3.callbackPriority = 2, e3.callbackNode = null, 2;
  }
  function cd(e3, t3) {
    if (iu !== 0 && iu !== 5) return e3.callbackNode = null, e3.callbackPriority = 0, null;
    var n3 = e3.callbackNode;
    if (Hu() && e3.callbackNode !== n3) return null;
    var r3 = Y;
    return r3 = Ze2(e3, e3 === q ? r3 : 0, e3.cancelPendingCommit !== null || e3.timeoutHandle !== -1), r3 === 0 ? null : (gu(e3, r3, t3), sd(e3, je2()), e3.callbackNode != null && e3.callbackNode === n3 ? cd.bind(null, e3) : null);
  }
  function ld(e3, t3) {
    if (Hu()) return null;
    gu(e3, t3, true);
  }
  function ud() {
    Yd(function() {
      K & 6 ? De2(Ne2, ad) : od();
    });
  }
  function dd() {
    if (nd === 0) {
      var e3 = ua2;
      e3 === 0 && (e3 = qe2, qe2 <<= 1, !(qe2 & 261888) && (qe2 = 256)), nd = e3;
    }
    return nd;
  }
  function fd(e3) {
    return e3 == null || typeof e3 == `symbol` || typeof e3 == `boolean` ? null : typeof e3 == `function` ? e3 : tn2(`` + e3);
  }
  function pd(e3, t3) {
    var n3 = t3.ownerDocument.createElement(`input`);
    return n3.name = t3.name, n3.value = t3.value, e3.id && n3.setAttribute(`form`, e3.id), t3.parentNode.insertBefore(n3, t3), e3 = new FormData(e3), n3.parentNode.removeChild(n3), e3;
  }
  function md(e3, t3, n3, r3, i3) {
    if (t3 === `submit` && n3 && n3.stateNode === i3) {
      var a3 = fd((i3[pt2] || null).action), o3 = r3.submitter;
      o3 && (t3 = (t3 = o3[pt2] || null) ? fd(t3.formAction) : o3.getAttribute(`formAction`), t3 !== null && (a3 = t3, o3 = null));
      var s3 = new Sn2(`action`, `action`, null, r3, i3);
      e3.push({ event: s3, listeners: [{ instance: null, listener: function() {
        if (r3.defaultPrevented) {
          if (nd !== 0) {
            var e4 = o3 ? pd(i3, o3) : new FormData(i3);
            ws(n3, { pending: true, data: e4, method: i3.method, action: a3 }, null, e4);
          }
        } else typeof a3 == `function` && (s3.preventDefault(), e4 = o3 ? pd(i3, o3) : new FormData(i3), ws(n3, { pending: true, data: e4, method: i3.method, action: a3 }, a3, e4));
      }, currentTarget: i3 }] });
    }
  }
  for (var hd = 0; hd < Jr2.length; hd++) {
    var gd = Jr2[hd];
    Yr2(gd.toLowerCase(), `on` + (gd[0].toUpperCase() + gd.slice(1)));
  }
  Yr2(Br2, `onAnimationEnd`), Yr2(Vr2, `onAnimationIteration`), Yr2(Hr2, `onAnimationStart`), Yr2(`dblclick`, `onDoubleClick`), Yr2(`focusin`, `onFocus`), Yr2(`focusout`, `onBlur`), Yr2(Ur2, `onTransitionRun`), Yr2(Wr2, `onTransitionStart`), Yr2(Gr2, `onTransitionCancel`), Yr2(Kr2, `onTransitionEnd`), N2(`onMouseEnter`, [`mouseout`, `mouseover`]), N2(`onMouseLeave`, [`mouseout`, `mouseover`]), N2(`onPointerEnter`, [`pointerout`, `pointerover`]), N2(`onPointerLeave`, [`pointerout`, `pointerover`]), Ot2(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), Ot2(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), Ot2(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]), Ot2(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), Ot2(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), Ot2(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
  var _d = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `), vd = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));
  function yd(e3, t3) {
    t3 = !!(t3 & 4);
    for (var n3 = 0; n3 < e3.length; n3++) {
      var r3 = e3[n3], i3 = r3.event;
      r3 = r3.listeners;
      a: {
        var a3 = void 0;
        if (t3) for (var o3 = r3.length - 1; 0 <= o3; o3--) {
          var s3 = r3[o3], c3 = s3.instance, l3 = s3.currentTarget;
          if (s3 = s3.listener, c3 !== a3 && i3.isPropagationStopped()) break a;
          a3 = s3, i3.currentTarget = l3;
          try {
            a3(i3);
          } catch (e4) {
            Xr2(e4);
          }
          i3.currentTarget = null, a3 = c3;
        }
        else for (o3 = 0; o3 < r3.length; o3++) {
          if (s3 = r3[o3], c3 = s3.instance, l3 = s3.currentTarget, s3 = s3.listener, c3 !== a3 && i3.isPropagationStopped()) break a;
          a3 = s3, i3.currentTarget = l3;
          try {
            a3(i3);
          } catch (e4) {
            Xr2(e4);
          }
          i3.currentTarget = null, a3 = c3;
        }
      }
    }
  }
  function Q(e3, t3) {
    var n3 = t3[ht2];
    n3 === void 0 && (n3 = t3[ht2] = /* @__PURE__ */ new Set());
    var r3 = e3 + `__bubble`;
    n3.has(r3) || (Cd(t3, e3, 2, false), n3.add(r3));
  }
  function bd(e3, t3, n3) {
    var r3 = 0;
    t3 && (r3 |= 4), Cd(n3, e3, r3, t3);
  }
  var xd = `_reactListening` + Math.random().toString(36).slice(2);
  function Sd(e3) {
    if (!e3[xd]) {
      e3[xd] = true, Et2.forEach(function(t4) {
        t4 !== `selectionchange` && (vd.has(t4) || bd(t4, false, e3), bd(t4, true, e3));
      });
      var t3 = e3.nodeType === 9 ? e3 : e3.ownerDocument;
      t3 === null || t3[xd] || (t3[xd] = true, bd(`selectionchange`, false, t3));
    }
  }
  function Cd(e3, t3, n3, r3) {
    switch (mp(t3)) {
      case 2:
        var i3 = cp;
        break;
      case 8:
        i3 = lp;
        break;
      default:
        i3 = up;
    }
    n3 = i3.bind(null, t3, n3, e3), i3 = void 0, !fn2 || t3 !== `touchstart` && t3 !== `touchmove` && t3 !== `wheel` || (i3 = true), r3 ? i3 === void 0 ? e3.addEventListener(t3, n3, true) : e3.addEventListener(t3, n3, { capture: true, passive: i3 }) : i3 === void 0 ? e3.addEventListener(t3, n3, false) : e3.addEventListener(t3, n3, { passive: i3 });
  }
  function wd(e3, t3, n3, r3, i3) {
    var a3 = r3;
    if (!(t3 & 1) && !(t3 & 2) && r3 !== null) a: for (; ; ) {
      if (r3 === null) return;
      var s3 = r3.tag;
      if (s3 === 3 || s3 === 4) {
        var c3 = r3.stateNode.containerInfo;
        if (c3 === i3) break;
        if (s3 === 4) for (s3 = r3.return; s3 !== null; ) {
          var l3 = s3.tag;
          if ((l3 === 3 || l3 === 4) && s3.stateNode.containerInfo === i3) return;
          s3 = s3.return;
        }
        for (; c3 !== null; ) {
          if (s3 = xt2(c3), s3 === null) return;
          if (l3 = s3.tag, l3 === 5 || l3 === 6 || l3 === 26 || l3 === 27) {
            r3 = a3 = s3;
            continue a;
          }
          c3 = c3.parentNode;
        }
      }
      r3 = r3.return;
    }
    ln2(function() {
      var r4 = a3, i4 = rn2(n3), s4 = [];
      a: {
        var c4 = qr2.get(e3);
        if (c4 !== void 0) {
          var l4 = Sn2, u2 = e3;
          switch (e3) {
            case `keypress`:
              if (vn2(n3) === 0) break a;
            case `keydown`:
            case `keyup`:
              l4 = Bn2;
              break;
            case `focusin`:
              u2 = `focus`, l4 = jn2;
              break;
            case `focusout`:
              u2 = `blur`, l4 = jn2;
              break;
            case `beforeblur`:
            case `afterblur`:
              l4 = jn2;
              break;
            case `click`:
              if (n3.button === 2) break a;
            case `auxclick`:
            case `dblclick`:
            case `mousedown`:
            case `mousemove`:
            case `mouseup`:
            case `mouseout`:
            case `mouseover`:
            case `contextmenu`:
              l4 = kn2;
              break;
            case `drag`:
            case `dragend`:
            case `dragenter`:
            case `dragexit`:
            case `dragleave`:
            case `dragover`:
            case `dragstart`:
            case `drop`:
              l4 = An2;
              break;
            case `touchcancel`:
            case `touchend`:
            case `touchmove`:
            case `touchstart`:
              l4 = Hn2;
              break;
            case Br2:
            case Vr2:
            case Hr2:
              l4 = Mn2;
              break;
            case Kr2:
              l4 = Un2;
              break;
            case `scroll`:
            case `scrollend`:
              l4 = wn2;
              break;
            case `wheel`:
              l4 = Wn2;
              break;
            case `copy`:
            case `cut`:
            case `paste`:
              l4 = Nn2;
              break;
            case `gotpointercapture`:
            case `lostpointercapture`:
            case `pointercancel`:
            case `pointerdown`:
            case `pointermove`:
            case `pointerout`:
            case `pointerover`:
            case `pointerup`:
              l4 = Vn2;
              break;
            case `toggle`:
            case `beforetoggle`:
              l4 = Gn2;
          }
          var d3 = !!(t3 & 4), f2 = !d3 && (e3 === `scroll` || e3 === `scrollend`), p3 = d3 ? c4 === null ? null : c4 + `Capture` : c4;
          d3 = [];
          for (var m2 = r4, h3; m2 !== null; ) {
            var g3 = m2;
            if (h3 = g3.stateNode, g3 = g3.tag, g3 !== 5 && g3 !== 26 && g3 !== 27 || h3 === null || p3 === null || (g3 = un2(m2, p3), g3 != null && d3.push(Td(m2, g3, h3))), f2) break;
            m2 = m2.return;
          }
          0 < d3.length && (c4 = new l4(c4, u2, null, n3, i4), s4.push({ event: c4, listeners: d3 }));
        }
      }
      if (!(t3 & 7)) {
        a: {
          if (c4 = e3 === `mouseover` || e3 === `pointerover`, l4 = e3 === `mouseout` || e3 === `pointerout`, c4 && n3 !== nn2 && (u2 = n3.relatedTarget || n3.fromElement) && (xt2(u2) || u2[mt2])) break a;
          if ((l4 || c4) && (c4 = i4.window === i4 ? i4 : (c4 = i4.ownerDocument) ? c4.defaultView || c4.parentWindow : window, l4 ? (u2 = n3.relatedTarget || n3.toElement, l4 = r4, u2 = u2 ? xt2(u2) : null, u2 !== null && (f2 = o2(u2), d3 = u2.tag, u2 !== f2 || d3 !== 5 && d3 !== 27 && d3 !== 6) && (u2 = null)) : (l4 = null, u2 = r4), l4 !== u2)) {
            if (d3 = kn2, g3 = `onMouseLeave`, p3 = `onMouseEnter`, m2 = `mouse`, (e3 === `pointerout` || e3 === `pointerover`) && (d3 = Vn2, g3 = `onPointerLeave`, p3 = `onPointerEnter`, m2 = `pointer`), f2 = l4 == null ? c4 : Ct2(l4), h3 = u2 == null ? c4 : Ct2(u2), c4 = new d3(g3, m2 + `leave`, l4, n3, i4), c4.target = f2, c4.relatedTarget = h3, g3 = null, xt2(i4) === r4 && (d3 = new d3(p3, m2 + `enter`, u2, n3, i4), d3.target = h3, d3.relatedTarget = f2, g3 = d3), f2 = g3, l4 && u2) b: {
              for (d3 = Dd, p3 = l4, m2 = u2, h3 = 0, g3 = p3; g3; g3 = d3(g3)) h3++;
              g3 = 0;
              for (var _3 = m2; _3; _3 = d3(_3)) g3++;
              for (; 0 < h3 - g3; ) p3 = d3(p3), h3--;
              for (; 0 < g3 - h3; ) m2 = d3(m2), g3--;
              for (; h3--; ) {
                if (p3 === m2 || m2 !== null && p3 === m2.alternate) {
                  d3 = p3;
                  break b;
                }
                p3 = d3(p3), m2 = d3(m2);
              }
              d3 = null;
            }
            else d3 = null;
            l4 !== null && Od(s4, c4, l4, d3, false), u2 !== null && f2 !== null && Od(s4, f2, u2, d3, true);
          }
        }
        a: {
          if (c4 = r4 ? Ct2(r4) : window, l4 = c4.nodeName && c4.nodeName.toLowerCase(), l4 === `select` || l4 === `input` && c4.type === `file`) var v3 = dr2;
          else if (ar2(c4)) {
            if (fr2) v3 = xr2;
            else {
              v3 = yr2;
              var y3 = vr2;
            }
          } else l4 = c4.nodeName, !l4 || l4.toLowerCase() !== `input` || c4.type !== `checkbox` && c4.type !== `radio` ? r4 && Qt2(r4.elementType) && (v3 = dr2) : v3 = br2;
          if (v3 &&= v3(e3, r4)) {
            or2(s4, v3, n3, i4);
            break a;
          }
          y3 && y3(e3, c4, r4), e3 === `focusout` && r4 && c4.type === `number` && r4.memoizedProps.value != null && Gt2(c4, `number`, c4.value);
        }
        switch (y3 = r4 ? Ct2(r4) : window, e3) {
          case `focusin`:
            (ar2(y3) || y3.contentEditable === `true`) && (Ar2 = y3, jr2 = r4, Mr2 = null);
            break;
          case `focusout`:
            Mr2 = jr2 = Ar2 = null;
            break;
          case `mousedown`:
            Nr2 = true;
            break;
          case `contextmenu`:
          case `mouseup`:
          case `dragend`:
            Nr2 = false, Pr2(s4, n3, i4);
            break;
          case `selectionchange`:
            if (kr2) break;
          case `keydown`:
          case `keyup`:
            Pr2(s4, n3, i4);
        }
        var b3;
        if (qn2) b: {
          switch (e3) {
            case `compositionstart`:
              var x3 = `onCompositionStart`;
              break b;
            case `compositionend`:
              x3 = `onCompositionEnd`;
              break b;
            case `compositionupdate`:
              x3 = `onCompositionUpdate`;
              break b;
          }
          x3 = void 0;
        }
        else tr2 ? $n2(e3, n3) && (x3 = `onCompositionEnd`) : e3 === `keydown` && n3.keyCode === 229 && (x3 = `onCompositionStart`);
        x3 && (Xn2 && n3.locale !== `ko` && (tr2 || x3 !== `onCompositionStart` ? x3 === `onCompositionEnd` && tr2 && (b3 = _n2()) : (mn2 = i4, hn2 = `value` in mn2 ? mn2.value : mn2.textContent, tr2 = true)), y3 = Ed(r4, x3), 0 < y3.length && (x3 = new Pn2(x3, e3, null, n3, i4), s4.push({ event: x3, listeners: y3 }), b3 ? x3.data = b3 : (b3 = er2(n3), b3 !== null && (x3.data = b3)))), (b3 = Yn2 ? nr2(e3, n3) : rr2(e3, n3)) && (x3 = Ed(r4, `onBeforeInput`), 0 < x3.length && (y3 = new Pn2(`onBeforeInput`, `beforeinput`, null, n3, i4), s4.push({ event: y3, listeners: x3 }), y3.data = b3)), md(s4, e3, r4, n3, i4);
      }
      yd(s4, t3);
    });
  }
  function Td(e3, t3, n3) {
    return { instance: e3, listener: t3, currentTarget: n3 };
  }
  function Ed(e3, t3) {
    for (var n3 = t3 + `Capture`, r3 = []; e3 !== null; ) {
      var i3 = e3, a3 = i3.stateNode;
      if (i3 = i3.tag, i3 !== 5 && i3 !== 26 && i3 !== 27 || a3 === null || (i3 = un2(e3, n3), i3 != null && r3.unshift(Td(e3, i3, a3)), i3 = un2(e3, t3), i3 != null && r3.push(Td(e3, i3, a3))), e3.tag === 3) return r3;
      e3 = e3.return;
    }
    return [];
  }
  function Dd(e3) {
    if (e3 === null) return null;
    do
      e3 = e3.return;
    while (e3 && e3.tag !== 5 && e3.tag !== 27);
    return e3 || null;
  }
  function Od(e3, t3, n3, r3, i3) {
    for (var a3 = t3._reactName, o3 = []; n3 !== null && n3 !== r3; ) {
      var s3 = n3, c3 = s3.alternate, l3 = s3.stateNode;
      if (s3 = s3.tag, c3 !== null && c3 === r3) break;
      s3 !== 5 && s3 !== 26 && s3 !== 27 || l3 === null || (c3 = l3, i3 ? (l3 = un2(n3, a3), l3 != null && o3.unshift(Td(n3, l3, c3))) : i3 || (l3 = un2(n3, a3), l3 != null && o3.push(Td(n3, l3, c3)))), n3 = n3.return;
    }
    o3.length !== 0 && e3.push({ event: t3, listeners: o3 });
  }
  var kd = /\r\n?/g, Ad = /\u0000|\uFFFD/g;
  function jd(e3) {
    return (typeof e3 == `string` ? e3 : `` + e3).replace(kd, `
`).replace(Ad, ``);
  }
  function Md(e3, t3) {
    return t3 = jd(t3), jd(e3) === t3;
  }
  function $(e3, t3, n3, r3, a3, o3) {
    switch (n3) {
      case `children`:
        typeof r3 == `string` ? t3 === `body` || t3 === `textarea` && r3 === `` || F2(e3, r3) : (typeof r3 == `number` || typeof r3 == `bigint`) && t3 !== `body` && F2(e3, `` + r3);
        break;
      case `className`:
        Pt2(e3, `class`, r3);
        break;
      case `tabIndex`:
        Pt2(e3, `tabindex`, r3);
        break;
      case `dir`:
      case `role`:
      case `viewBox`:
      case `width`:
      case `height`:
        Pt2(e3, n3, r3);
        break;
      case `style`:
        Zt2(e3, r3, o3);
        break;
      case `data`:
        if (t3 !== `object`) {
          Pt2(e3, `data`, r3);
          break;
        }
      case `src`:
      case `href`:
        if (r3 === `` && (t3 !== `a` || n3 !== `href`)) {
          e3.removeAttribute(n3);
          break;
        }
        if (r3 == null || typeof r3 == `function` || typeof r3 == `symbol` || typeof r3 == `boolean`) {
          e3.removeAttribute(n3);
          break;
        }
        r3 = tn2(`` + r3), e3.setAttribute(n3, r3);
        break;
      case `action`:
      case `formAction`:
        if (typeof r3 == `function`) {
          e3.setAttribute(n3, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
          break;
        }
        if (typeof o3 == `function` && (n3 === `formAction` ? (t3 !== `input` && $(e3, t3, `name`, a3.name, a3, null), $(e3, t3, `formEncType`, a3.formEncType, a3, null), $(e3, t3, `formMethod`, a3.formMethod, a3, null), $(e3, t3, `formTarget`, a3.formTarget, a3, null)) : ($(e3, t3, `encType`, a3.encType, a3, null), $(e3, t3, `method`, a3.method, a3, null), $(e3, t3, `target`, a3.target, a3, null))), r3 == null || typeof r3 == `symbol` || typeof r3 == `boolean`) {
          e3.removeAttribute(n3);
          break;
        }
        r3 = tn2(`` + r3), e3.setAttribute(n3, r3);
        break;
      case `onClick`:
        r3 != null && (e3.onclick = I2);
        break;
      case `onScroll`:
        r3 != null && Q(`scroll`, e3);
        break;
      case `onScrollEnd`:
        r3 != null && Q(`scrollend`, e3);
        break;
      case `dangerouslySetInnerHTML`:
        if (r3 != null) {
          if (typeof r3 != `object` || !(`__html` in r3)) throw Error(i2(61));
          if (n3 = r3.__html, n3 != null) {
            if (a3.children != null) throw Error(i2(60));
            e3.innerHTML = n3;
          }
        }
        break;
      case `multiple`:
        e3.multiple = r3 && typeof r3 != `function` && typeof r3 != `symbol`;
        break;
      case `muted`:
        e3.muted = r3 && typeof r3 != `function` && typeof r3 != `symbol`;
        break;
      case `suppressContentEditableWarning`:
      case `suppressHydrationWarning`:
      case `defaultValue`:
      case `defaultChecked`:
      case `innerHTML`:
      case `ref`:
        break;
      case `autoFocus`:
        break;
      case `xlinkHref`:
        if (r3 == null || typeof r3 == `function` || typeof r3 == `boolean` || typeof r3 == `symbol`) {
          e3.removeAttribute(`xlink:href`);
          break;
        }
        n3 = tn2(`` + r3), e3.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n3);
        break;
      case `contentEditable`:
      case `spellCheck`:
      case `draggable`:
      case `value`:
      case `autoReverse`:
      case `externalResourcesRequired`:
      case `focusable`:
      case `preserveAlpha`:
        r3 != null && typeof r3 != `function` && typeof r3 != `symbol` ? e3.setAttribute(n3, `` + r3) : e3.removeAttribute(n3);
        break;
      case `inert`:
      case `allowFullScreen`:
      case `async`:
      case `autoPlay`:
      case `controls`:
      case `default`:
      case `defer`:
      case `disabled`:
      case `disablePictureInPicture`:
      case `disableRemotePlayback`:
      case `formNoValidate`:
      case `hidden`:
      case `loop`:
      case `noModule`:
      case `noValidate`:
      case `open`:
      case `playsInline`:
      case `readOnly`:
      case `required`:
      case `reversed`:
      case `scoped`:
      case `seamless`:
      case `itemScope`:
        r3 && typeof r3 != `function` && typeof r3 != `symbol` ? e3.setAttribute(n3, ``) : e3.removeAttribute(n3);
        break;
      case `capture`:
      case `download`:
        true === r3 ? e3.setAttribute(n3, ``) : false !== r3 && r3 != null && typeof r3 != `function` && typeof r3 != `symbol` ? e3.setAttribute(n3, r3) : e3.removeAttribute(n3);
        break;
      case `cols`:
      case `rows`:
      case `size`:
      case `span`:
        r3 != null && typeof r3 != `function` && typeof r3 != `symbol` && !isNaN(r3) && 1 <= r3 ? e3.setAttribute(n3, r3) : e3.removeAttribute(n3);
        break;
      case `rowSpan`:
      case `start`:
        r3 == null || typeof r3 == `function` || typeof r3 == `symbol` || isNaN(r3) ? e3.removeAttribute(n3) : e3.setAttribute(n3, r3);
        break;
      case `popover`:
        Q(`beforetoggle`, e3), Q(`toggle`, e3), Nt2(e3, `popover`, r3);
        break;
      case `xlinkActuate`:
        Ft2(e3, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r3);
        break;
      case `xlinkArcrole`:
        Ft2(e3, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r3);
        break;
      case `xlinkRole`:
        Ft2(e3, `http://www.w3.org/1999/xlink`, `xlink:role`, r3);
        break;
      case `xlinkShow`:
        Ft2(e3, `http://www.w3.org/1999/xlink`, `xlink:show`, r3);
        break;
      case `xlinkTitle`:
        Ft2(e3, `http://www.w3.org/1999/xlink`, `xlink:title`, r3);
        break;
      case `xlinkType`:
        Ft2(e3, `http://www.w3.org/1999/xlink`, `xlink:type`, r3);
        break;
      case `xmlBase`:
        Ft2(e3, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r3);
        break;
      case `xmlLang`:
        Ft2(e3, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r3);
        break;
      case `xmlSpace`:
        Ft2(e3, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r3);
        break;
      case `is`:
        Nt2(e3, `is`, r3);
        break;
      case `innerText`:
      case `textContent`:
        break;
      default:
        (!(2 < n3.length) || n3[0] !== `o` && n3[0] !== `O` || n3[1] !== `n` && n3[1] !== `N`) && (n3 = $t2.get(n3) || n3, Nt2(e3, n3, r3));
    }
  }
  function Nd(e3, t3, n3, r3, a3, o3) {
    switch (n3) {
      case `style`:
        Zt2(e3, r3, o3);
        break;
      case `dangerouslySetInnerHTML`:
        if (r3 != null) {
          if (typeof r3 != `object` || !(`__html` in r3)) throw Error(i2(61));
          if (n3 = r3.__html, n3 != null) {
            if (a3.children != null) throw Error(i2(60));
            e3.innerHTML = n3;
          }
        }
        break;
      case `children`:
        typeof r3 == `string` ? F2(e3, r3) : (typeof r3 == `number` || typeof r3 == `bigint`) && F2(e3, `` + r3);
        break;
      case `onScroll`:
        r3 != null && Q(`scroll`, e3);
        break;
      case `onScrollEnd`:
        r3 != null && Q(`scrollend`, e3);
        break;
      case `onClick`:
        r3 != null && (e3.onclick = I2);
        break;
      case `suppressContentEditableWarning`:
      case `suppressHydrationWarning`:
      case `innerHTML`:
      case `ref`:
        break;
      case `innerText`:
      case `textContent`:
        break;
      default:
        if (!Dt2.hasOwnProperty(n3)) a: {
          if (n3[0] === `o` && n3[1] === `n` && (a3 = n3.endsWith(`Capture`), t3 = n3.slice(2, a3 ? n3.length - 7 : void 0), o3 = e3[pt2] || null, o3 = o3 == null ? null : o3[n3], typeof o3 == `function` && e3.removeEventListener(t3, o3, a3), typeof r3 == `function`)) {
            typeof o3 != `function` && o3 !== null && (n3 in e3 ? e3[n3] = null : e3.hasAttribute(n3) && e3.removeAttribute(n3)), e3.addEventListener(t3, r3, a3);
            break a;
          }
          n3 in e3 ? e3[n3] = r3 : true === r3 ? e3.setAttribute(n3, ``) : Nt2(e3, n3, r3);
        }
    }
  }
  function Pd(e3, t3, n3) {
    switch (t3) {
      case `div`:
      case `span`:
      case `svg`:
      case `path`:
      case `a`:
      case `g`:
      case `p`:
      case `li`:
        break;
      case `img`:
        Q(`error`, e3), Q(`load`, e3);
        var r3 = false, a3 = false, o3;
        for (o3 in n3) if (n3.hasOwnProperty(o3)) {
          var s3 = n3[o3];
          if (s3 != null) switch (o3) {
            case `src`:
              r3 = true;
              break;
            case `srcSet`:
              a3 = true;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              throw Error(i2(137, t3));
            default:
              $(e3, t3, o3, s3, n3, null);
          }
        }
        a3 && $(e3, t3, `srcSet`, n3.srcSet, n3, null), r3 && $(e3, t3, `src`, n3.src, n3, null);
        return;
      case `input`:
        Q(`invalid`, e3);
        var c3 = o3 = s3 = a3 = null, l3 = null, u2 = null;
        for (r3 in n3) if (n3.hasOwnProperty(r3)) {
          var d3 = n3[r3];
          if (d3 != null) switch (r3) {
            case `name`:
              a3 = d3;
              break;
            case `type`:
              s3 = d3;
              break;
            case `checked`:
              l3 = d3;
              break;
            case `defaultChecked`:
              u2 = d3;
              break;
            case `value`:
              o3 = d3;
              break;
            case `defaultValue`:
              c3 = d3;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              if (d3 != null) throw Error(i2(137, t3));
              break;
            default:
              $(e3, t3, r3, d3, n3, null);
          }
        }
        Wt2(e3, o3, c3, l3, u2, s3, a3, false);
        return;
      case `select`:
        for (a3 in Q(`invalid`, e3), r3 = s3 = o3 = null, n3) if (n3.hasOwnProperty(a3) && (c3 = n3[a3], c3 != null)) switch (a3) {
          case `value`:
            o3 = c3;
            break;
          case `defaultValue`:
            s3 = c3;
            break;
          case `multiple`:
            r3 = c3;
          default:
            $(e3, t3, a3, c3, n3, null);
        }
        t3 = o3, n3 = s3, e3.multiple = !!r3, t3 == null ? n3 != null && Kt2(e3, !!r3, n3, true) : Kt2(e3, !!r3, t3, false);
        return;
      case `textarea`:
        for (s3 in Q(`invalid`, e3), o3 = a3 = r3 = null, n3) if (n3.hasOwnProperty(s3) && (c3 = n3[s3], c3 != null)) switch (s3) {
          case `value`:
            r3 = c3;
            break;
          case `defaultValue`:
            a3 = c3;
            break;
          case `children`:
            o3 = c3;
            break;
          case `dangerouslySetInnerHTML`:
            if (c3 != null) throw Error(i2(91));
            break;
          default:
            $(e3, t3, s3, c3, n3, null);
        }
        Jt2(e3, r3, a3, o3);
        return;
      case `option`:
        for (l3 in n3) if (n3.hasOwnProperty(l3) && (r3 = n3[l3], r3 != null)) switch (l3) {
          case `selected`:
            e3.selected = r3 && typeof r3 != `function` && typeof r3 != `symbol`;
            break;
          default:
            $(e3, t3, l3, r3, n3, null);
        }
        return;
      case `dialog`:
        Q(`beforetoggle`, e3), Q(`toggle`, e3), Q(`cancel`, e3), Q(`close`, e3);
        break;
      case `iframe`:
      case `object`:
        Q(`load`, e3);
        break;
      case `video`:
      case `audio`:
        for (r3 = 0; r3 < _d.length; r3++) Q(_d[r3], e3);
        break;
      case `image`:
        Q(`error`, e3), Q(`load`, e3);
        break;
      case `details`:
        Q(`toggle`, e3);
        break;
      case `embed`:
      case `source`:
      case `link`:
        Q(`error`, e3), Q(`load`, e3);
      case `area`:
      case `base`:
      case `br`:
      case `col`:
      case `hr`:
      case `keygen`:
      case `meta`:
      case `param`:
      case `track`:
      case `wbr`:
      case `menuitem`:
        for (u2 in n3) if (n3.hasOwnProperty(u2) && (r3 = n3[u2], r3 != null)) switch (u2) {
          case `children`:
          case `dangerouslySetInnerHTML`:
            throw Error(i2(137, t3));
          default:
            $(e3, t3, u2, r3, n3, null);
        }
        return;
      default:
        if (Qt2(t3)) {
          for (d3 in n3) n3.hasOwnProperty(d3) && (r3 = n3[d3], r3 !== void 0 && Nd(e3, t3, d3, r3, n3, void 0));
          return;
        }
    }
    for (c3 in n3) n3.hasOwnProperty(c3) && (r3 = n3[c3], r3 != null && $(e3, t3, c3, r3, n3, null));
  }
  function Fd(e3, t3, n3, r3) {
    switch (t3) {
      case `div`:
      case `span`:
      case `svg`:
      case `path`:
      case `a`:
      case `g`:
      case `p`:
      case `li`:
        break;
      case `input`:
        var a3 = null, o3 = null, s3 = null, c3 = null, l3 = null, u2 = null, d3 = null;
        for (m2 in n3) {
          var f2 = n3[m2];
          if (n3.hasOwnProperty(m2) && f2 != null) switch (m2) {
            case `checked`:
              break;
            case `value`:
              break;
            case `defaultValue`:
              l3 = f2;
            default:
              r3.hasOwnProperty(m2) || $(e3, t3, m2, null, r3, f2);
          }
        }
        for (var p3 in r3) {
          var m2 = r3[p3];
          if (f2 = n3[p3], r3.hasOwnProperty(p3) && (m2 != null || f2 != null)) switch (p3) {
            case `type`:
              o3 = m2;
              break;
            case `name`:
              a3 = m2;
              break;
            case `checked`:
              u2 = m2;
              break;
            case `defaultChecked`:
              d3 = m2;
              break;
            case `value`:
              s3 = m2;
              break;
            case `defaultValue`:
              c3 = m2;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              if (m2 != null) throw Error(i2(137, t3));
              break;
            default:
              m2 !== f2 && $(e3, t3, p3, m2, r3, f2);
          }
        }
        Ut2(e3, s3, c3, l3, u2, d3, o3, a3);
        return;
      case `select`:
        for (o3 in m2 = s3 = c3 = p3 = null, n3) if (l3 = n3[o3], n3.hasOwnProperty(o3) && l3 != null) switch (o3) {
          case `value`:
            break;
          case `multiple`:
            m2 = l3;
          default:
            r3.hasOwnProperty(o3) || $(e3, t3, o3, null, r3, l3);
        }
        for (a3 in r3) if (o3 = r3[a3], l3 = n3[a3], r3.hasOwnProperty(a3) && (o3 != null || l3 != null)) switch (a3) {
          case `value`:
            p3 = o3;
            break;
          case `defaultValue`:
            c3 = o3;
            break;
          case `multiple`:
            s3 = o3;
          default:
            o3 !== l3 && $(e3, t3, a3, o3, r3, l3);
        }
        t3 = c3, n3 = s3, r3 = m2, p3 == null ? !!r3 != !!n3 && (t3 == null ? Kt2(e3, !!n3, n3 ? [] : ``, false) : Kt2(e3, !!n3, t3, true)) : Kt2(e3, !!n3, p3, false);
        return;
      case `textarea`:
        for (c3 in m2 = p3 = null, n3) if (a3 = n3[c3], n3.hasOwnProperty(c3) && a3 != null && !r3.hasOwnProperty(c3)) switch (c3) {
          case `value`:
            break;
          case `children`:
            break;
          default:
            $(e3, t3, c3, null, r3, a3);
        }
        for (s3 in r3) if (a3 = r3[s3], o3 = n3[s3], r3.hasOwnProperty(s3) && (a3 != null || o3 != null)) switch (s3) {
          case `value`:
            p3 = a3;
            break;
          case `defaultValue`:
            m2 = a3;
            break;
          case `children`:
            break;
          case `dangerouslySetInnerHTML`:
            if (a3 != null) throw Error(i2(91));
            break;
          default:
            a3 !== o3 && $(e3, t3, s3, a3, r3, o3);
        }
        qt2(e3, p3, m2);
        return;
      case `option`:
        for (var h3 in n3) if (p3 = n3[h3], n3.hasOwnProperty(h3) && p3 != null && !r3.hasOwnProperty(h3)) switch (h3) {
          case `selected`:
            e3.selected = false;
            break;
          default:
            $(e3, t3, h3, null, r3, p3);
        }
        for (l3 in r3) if (p3 = r3[l3], m2 = n3[l3], r3.hasOwnProperty(l3) && p3 !== m2 && (p3 != null || m2 != null)) switch (l3) {
          case `selected`:
            e3.selected = p3 && typeof p3 != `function` && typeof p3 != `symbol`;
            break;
          default:
            $(e3, t3, l3, p3, r3, m2);
        }
        return;
      case `img`:
      case `link`:
      case `area`:
      case `base`:
      case `br`:
      case `col`:
      case `embed`:
      case `hr`:
      case `keygen`:
      case `meta`:
      case `param`:
      case `source`:
      case `track`:
      case `wbr`:
      case `menuitem`:
        for (var g3 in n3) p3 = n3[g3], n3.hasOwnProperty(g3) && p3 != null && !r3.hasOwnProperty(g3) && $(e3, t3, g3, null, r3, p3);
        for (u2 in r3) if (p3 = r3[u2], m2 = n3[u2], r3.hasOwnProperty(u2) && p3 !== m2 && (p3 != null || m2 != null)) switch (u2) {
          case `children`:
          case `dangerouslySetInnerHTML`:
            if (p3 != null) throw Error(i2(137, t3));
            break;
          default:
            $(e3, t3, u2, p3, r3, m2);
        }
        return;
      default:
        if (Qt2(t3)) {
          for (var _3 in n3) p3 = n3[_3], n3.hasOwnProperty(_3) && p3 !== void 0 && !r3.hasOwnProperty(_3) && Nd(e3, t3, _3, void 0, r3, p3);
          for (d3 in r3) p3 = r3[d3], m2 = n3[d3], !r3.hasOwnProperty(d3) || p3 === m2 || p3 === void 0 && m2 === void 0 || Nd(e3, t3, d3, p3, r3, m2);
          return;
        }
    }
    for (var v3 in n3) p3 = n3[v3], n3.hasOwnProperty(v3) && p3 != null && !r3.hasOwnProperty(v3) && $(e3, t3, v3, null, r3, p3);
    for (f2 in r3) p3 = r3[f2], m2 = n3[f2], !r3.hasOwnProperty(f2) || p3 === m2 || p3 == null && m2 == null || $(e3, t3, f2, p3, r3, m2);
  }
  function Id(e3) {
    switch (e3) {
      case `css`:
      case `script`:
      case `font`:
      case `img`:
      case `image`:
      case `input`:
      case `link`:
        return true;
      default:
        return false;
    }
  }
  function Ld() {
    if (typeof performance.getEntriesByType == `function`) {
      for (var e3 = 0, t3 = 0, n3 = performance.getEntriesByType(`resource`), r3 = 0; r3 < n3.length; r3++) {
        var i3 = n3[r3], a3 = i3.transferSize, o3 = i3.initiatorType, s3 = i3.duration;
        if (a3 && s3 && Id(o3)) {
          for (o3 = 0, s3 = i3.responseEnd, r3 += 1; r3 < n3.length; r3++) {
            var c3 = n3[r3], l3 = c3.startTime;
            if (l3 > s3) break;
            var u2 = c3.transferSize, d3 = c3.initiatorType;
            u2 && Id(d3) && (c3 = c3.responseEnd, o3 += u2 * (c3 < s3 ? 1 : (s3 - l3) / (c3 - l3)));
          }
          if (--r3, t3 += 8 * (a3 + o3) / (i3.duration / 1e3), e3++, 10 < e3) break;
        }
      }
      if (0 < e3) return t3 / e3 / 1e6;
    }
    return navigator.connection && (e3 = navigator.connection.downlink, typeof e3 == `number`) ? e3 : 5;
  }
  var Rd = null, zd = null;
  function Bd(e3) {
    return e3.nodeType === 9 ? e3 : e3.ownerDocument;
  }
  function Vd(e3) {
    switch (e3) {
      case `http://www.w3.org/2000/svg`:
        return 1;
      case `http://www.w3.org/1998/Math/MathML`:
        return 2;
      default:
        return 0;
    }
  }
  function Hd(e3, t3) {
    if (e3 === 0) switch (t3) {
      case `svg`:
        return 1;
      case `math`:
        return 2;
      default:
        return 0;
    }
    return e3 === 1 && t3 === `foreignObject` ? 0 : e3;
  }
  function Ud(e3, t3) {
    return e3 === `textarea` || e3 === `noscript` || typeof t3.children == `string` || typeof t3.children == `number` || typeof t3.children == `bigint` || typeof t3.dangerouslySetInnerHTML == `object` && t3.dangerouslySetInnerHTML !== null && t3.dangerouslySetInnerHTML.__html != null;
  }
  var Wd = null;
  function Gd() {
    var e3 = window.event;
    return e3 && e3.type === `popstate` ? e3 !== Wd && (Wd = e3, true) : (Wd = null, false);
  }
  var Kd = typeof setTimeout == `function` ? setTimeout : void 0, qd = typeof clearTimeout == `function` ? clearTimeout : void 0, Jd = typeof Promise == `function` ? Promise : void 0, Yd = typeof queueMicrotask == `function` ? queueMicrotask : Jd === void 0 ? Kd : function(e3) {
    return Jd.resolve(null).then(e3).catch(Xd);
  };
  function Xd(e3) {
    setTimeout(function() {
      throw e3;
    });
  }
  function Zd(e3) {
    return e3 === `head`;
  }
  function Qd(e3, t3) {
    var n3 = t3, r3 = 0;
    do {
      var i3 = n3.nextSibling;
      if (e3.removeChild(n3), i3 && i3.nodeType === 8) {
        if (n3 = i3.data, n3 === `/$` || n3 === `/&`) {
          if (r3 === 0) {
            e3.removeChild(i3), Np(t3);
            return;
          }
          r3--;
        } else if (n3 === `$` || n3 === `$?` || n3 === `$~` || n3 === `$!` || n3 === `&`) r3++;
        else if (n3 === `html`) pf(e3.ownerDocument.documentElement);
        else if (n3 === `head`) {
          n3 = e3.ownerDocument.head, pf(n3);
          for (var a3 = n3.firstChild; a3; ) {
            var o3 = a3.nextSibling, s3 = a3.nodeName;
            a3[yt2] || s3 === `SCRIPT` || s3 === `STYLE` || s3 === `LINK` && a3.rel.toLowerCase() === `stylesheet` || n3.removeChild(a3), a3 = o3;
          }
        } else n3 === `body` && pf(e3.ownerDocument.body);
      }
      n3 = i3;
    } while (n3);
    Np(t3);
  }
  function $d(e3, t3) {
    var n3 = e3;
    e3 = 0;
    do {
      var r3 = n3.nextSibling;
      if (n3.nodeType === 1 ? t3 ? (n3._stashedDisplay = n3.style.display, n3.style.display = `none`) : (n3.style.display = n3._stashedDisplay || ``, n3.getAttribute(`style`) === `` && n3.removeAttribute(`style`)) : n3.nodeType === 3 && (t3 ? (n3._stashedText = n3.nodeValue, n3.nodeValue = ``) : n3.nodeValue = n3._stashedText || ``), r3 && r3.nodeType === 8) {
        if (n3 = r3.data, n3 === `/$`) {
          if (e3 === 0) break;
          e3--;
        } else n3 !== `$` && n3 !== `$?` && n3 !== `$~` && n3 !== `$!` || e3++;
      }
      n3 = r3;
    } while (n3);
  }
  function ef(e3) {
    var t3 = e3.firstChild;
    for (t3 && t3.nodeType === 10 && (t3 = t3.nextSibling); t3; ) {
      var n3 = t3;
      switch (t3 = t3.nextSibling, n3.nodeName) {
        case `HTML`:
        case `HEAD`:
        case `BODY`:
          ef(n3), bt2(n3);
          continue;
        case `SCRIPT`:
        case `STYLE`:
          continue;
        case `LINK`:
          if (n3.rel.toLowerCase() === `stylesheet`) continue;
      }
      e3.removeChild(n3);
    }
  }
  function tf(e3, t3, n3, r3) {
    for (; e3.nodeType === 1; ) {
      var i3 = n3;
      if (e3.nodeName.toLowerCase() !== t3.toLowerCase()) {
        if (!r3 && (e3.nodeName !== `INPUT` || e3.type !== `hidden`)) break;
      } else if (!r3) {
        if (t3 === `input` && e3.type === `hidden`) {
          var a3 = i3.name == null ? null : `` + i3.name;
          if (i3.type === `hidden` && e3.getAttribute(`name`) === a3) return e3;
        } else return e3;
      } else if (!e3[yt2]) switch (t3) {
        case `meta`:
          if (!e3.hasAttribute(`itemprop`)) break;
          return e3;
        case `link`:
          if (a3 = e3.getAttribute(`rel`), a3 === `stylesheet` && e3.hasAttribute(`data-precedence`) || a3 !== i3.rel || e3.getAttribute(`href`) !== (i3.href == null || i3.href === `` ? null : i3.href) || e3.getAttribute(`crossorigin`) !== (i3.crossOrigin == null ? null : i3.crossOrigin) || e3.getAttribute(`title`) !== (i3.title == null ? null : i3.title)) break;
          return e3;
        case `style`:
          if (e3.hasAttribute(`data-precedence`)) break;
          return e3;
        case `script`:
          if (a3 = e3.getAttribute(`src`), (a3 !== (i3.src == null ? null : i3.src) || e3.getAttribute(`type`) !== (i3.type == null ? null : i3.type) || e3.getAttribute(`crossorigin`) !== (i3.crossOrigin == null ? null : i3.crossOrigin)) && a3 && e3.hasAttribute(`async`) && !e3.hasAttribute(`itemprop`)) break;
          return e3;
        default:
          return e3;
      }
      if (e3 = cf(e3.nextSibling), e3 === null) break;
    }
    return null;
  }
  function nf(e3, t3, n3) {
    if (t3 === ``) return null;
    for (; e3.nodeType !== 3; ) if ((e3.nodeType !== 1 || e3.nodeName !== `INPUT` || e3.type !== `hidden`) && !n3 || (e3 = cf(e3.nextSibling), e3 === null)) return null;
    return e3;
  }
  function rf(e3, t3) {
    for (; e3.nodeType !== 8; ) if ((e3.nodeType !== 1 || e3.nodeName !== `INPUT` || e3.type !== `hidden`) && !t3 || (e3 = cf(e3.nextSibling), e3 === null)) return null;
    return e3;
  }
  function af(e3) {
    return e3.data === `$?` || e3.data === `$~`;
  }
  function of(e3) {
    return e3.data === `$!` || e3.data === `$?` && e3.ownerDocument.readyState !== `loading`;
  }
  function sf(e3, t3) {
    var n3 = e3.ownerDocument;
    if (e3.data === `$~`) e3._reactRetry = t3;
    else if (e3.data !== `$?` || n3.readyState !== `loading`) t3();
    else {
      var r3 = function() {
        t3(), n3.removeEventListener(`DOMContentLoaded`, r3);
      };
      n3.addEventListener(`DOMContentLoaded`, r3), e3._reactRetry = r3;
    }
  }
  function cf(e3) {
    for (; e3 != null; e3 = e3.nextSibling) {
      var t3 = e3.nodeType;
      if (t3 === 1 || t3 === 3) break;
      if (t3 === 8) {
        if (t3 = e3.data, t3 === `$` || t3 === `$!` || t3 === `$?` || t3 === `$~` || t3 === `&` || t3 === `F!` || t3 === `F`) break;
        if (t3 === `/$` || t3 === `/&`) return null;
      }
    }
    return e3;
  }
  var lf = null;
  function uf(e3) {
    e3 = e3.nextSibling;
    for (var t3 = 0; e3; ) {
      if (e3.nodeType === 8) {
        var n3 = e3.data;
        if (n3 === `/$` || n3 === `/&`) {
          if (t3 === 0) return cf(e3.nextSibling);
          t3--;
        } else n3 !== `$` && n3 !== `$!` && n3 !== `$?` && n3 !== `$~` && n3 !== `&` || t3++;
      }
      e3 = e3.nextSibling;
    }
    return null;
  }
  function df(e3) {
    e3 = e3.previousSibling;
    for (var t3 = 0; e3; ) {
      if (e3.nodeType === 8) {
        var n3 = e3.data;
        if (n3 === `$` || n3 === `$!` || n3 === `$?` || n3 === `$~` || n3 === `&`) {
          if (t3 === 0) return e3;
          t3--;
        } else n3 !== `/$` && n3 !== `/&` || t3++;
      }
      e3 = e3.previousSibling;
    }
    return null;
  }
  function ff(e3, t3, n3) {
    switch (t3 = Bd(n3), e3) {
      case `html`:
        if (e3 = t3.documentElement, !e3) throw Error(i2(452));
        return e3;
      case `head`:
        if (e3 = t3.head, !e3) throw Error(i2(453));
        return e3;
      case `body`:
        if (e3 = t3.body, !e3) throw Error(i2(454));
        return e3;
      default:
        throw Error(i2(451));
    }
  }
  function pf(e3) {
    for (var t3 = e3.attributes; t3.length; ) e3.removeAttributeNode(t3[0]);
    bt2(e3);
  }
  var mf = /* @__PURE__ */ new Map(), hf = /* @__PURE__ */ new Set();
  function gf(e3) {
    return typeof e3.getRootNode == `function` ? e3.getRootNode() : e3.nodeType === 9 ? e3 : e3.ownerDocument;
  }
  var _f = O2.d;
  O2.d = { f: vf, r: yf, D: Sf, C: Cf, L: wf, m: Tf, X: Df, S: Ef, M: Of };
  function vf() {
    var e3 = _f.f(), t3 = bu();
    return e3 || t3;
  }
  function yf(e3) {
    var t3 = St2(e3);
    t3 !== null && t3.tag === 5 && t3.type === `form` ? Es(t3) : _f.r(e3);
  }
  var bf = typeof document > `u` ? null : document;
  function xf(e3, t3, n3) {
    var r3 = bf;
    if (r3 && typeof t3 == `string` && t3) {
      var i3 = Ht2(t3);
      i3 = `link[rel="` + e3 + `"][href="` + i3 + `"]`, typeof n3 == `string` && (i3 += `[crossorigin="` + n3 + `"]`), hf.has(i3) || (hf.add(i3), e3 = { rel: e3, crossOrigin: n3, href: t3 }, r3.querySelector(i3) === null && (t3 = r3.createElement(`link`), Pd(t3, `link`, e3), Tt2(t3), r3.head.appendChild(t3)));
    }
  }
  function Sf(e3) {
    _f.D(e3), xf(`dns-prefetch`, e3, null);
  }
  function Cf(e3, t3) {
    _f.C(e3, t3), xf(`preconnect`, e3, t3);
  }
  function wf(e3, t3, n3) {
    _f.L(e3, t3, n3);
    var r3 = bf;
    if (r3 && e3 && t3) {
      var i3 = `link[rel="preload"][as="` + Ht2(t3) + `"]`;
      t3 === `image` && n3 && n3.imageSrcSet ? (i3 += `[imagesrcset="` + Ht2(n3.imageSrcSet) + `"]`, typeof n3.imageSizes == `string` && (i3 += `[imagesizes="` + Ht2(n3.imageSizes) + `"]`)) : i3 += `[href="` + Ht2(e3) + `"]`;
      var a3 = i3;
      switch (t3) {
        case `style`:
          a3 = Af(e3);
          break;
        case `script`:
          a3 = Pf(e3);
      }
      mf.has(a3) || (e3 = h2({ rel: `preload`, href: t3 === `image` && n3 && n3.imageSrcSet ? void 0 : e3, as: t3 }, n3), mf.set(a3, e3), r3.querySelector(i3) !== null || t3 === `style` && r3.querySelector(jf(a3)) || t3 === `script` && r3.querySelector(Ff(a3)) || (t3 = r3.createElement(`link`), Pd(t3, `link`, e3), Tt2(t3), r3.head.appendChild(t3)));
    }
  }
  function Tf(e3, t3) {
    _f.m(e3, t3);
    var n3 = bf;
    if (n3 && e3) {
      var r3 = t3 && typeof t3.as == `string` ? t3.as : `script`, i3 = `link[rel="modulepreload"][as="` + Ht2(r3) + `"][href="` + Ht2(e3) + `"]`, a3 = i3;
      switch (r3) {
        case `audioworklet`:
        case `paintworklet`:
        case `serviceworker`:
        case `sharedworker`:
        case `worker`:
        case `script`:
          a3 = Pf(e3);
      }
      if (!mf.has(a3) && (e3 = h2({ rel: `modulepreload`, href: e3 }, t3), mf.set(a3, e3), n3.querySelector(i3) === null)) {
        switch (r3) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            if (n3.querySelector(Ff(a3))) return;
        }
        r3 = n3.createElement(`link`), Pd(r3, `link`, e3), Tt2(r3), n3.head.appendChild(r3);
      }
    }
  }
  function Ef(e3, t3, n3) {
    _f.S(e3, t3, n3);
    var r3 = bf;
    if (r3 && e3) {
      var i3 = wt2(r3).hoistableStyles, a3 = Af(e3);
      t3 ||= `default`;
      var o3 = i3.get(a3);
      if (!o3) {
        var s3 = { loading: 0, preload: null };
        if (o3 = r3.querySelector(jf(a3))) s3.loading = 5;
        else {
          e3 = h2({ rel: `stylesheet`, href: e3, "data-precedence": t3 }, n3), (n3 = mf.get(a3)) && Rf(e3, n3);
          var c3 = o3 = r3.createElement(`link`);
          Tt2(c3), Pd(c3, `link`, e3), c3._p = new Promise(function(e4, t4) {
            c3.onload = e4, c3.onerror = t4;
          }), c3.addEventListener(`load`, function() {
            s3.loading |= 1;
          }), c3.addEventListener(`error`, function() {
            s3.loading |= 2;
          }), s3.loading |= 4, Lf(o3, t3, r3);
        }
        o3 = { type: `stylesheet`, instance: o3, count: 1, state: s3 }, i3.set(a3, o3);
      }
    }
  }
  function Df(e3, t3) {
    _f.X(e3, t3);
    var n3 = bf;
    if (n3 && e3) {
      var r3 = wt2(n3).hoistableScripts, i3 = Pf(e3), a3 = r3.get(i3);
      a3 || (a3 = n3.querySelector(Ff(i3)), a3 || (e3 = h2({ src: e3, async: true }, t3), (t3 = mf.get(i3)) && zf(e3, t3), a3 = n3.createElement(`script`), Tt2(a3), Pd(a3, `link`, e3), n3.head.appendChild(a3)), a3 = { type: `script`, instance: a3, count: 1, state: null }, r3.set(i3, a3));
    }
  }
  function Of(e3, t3) {
    _f.M(e3, t3);
    var n3 = bf;
    if (n3 && e3) {
      var r3 = wt2(n3).hoistableScripts, i3 = Pf(e3), a3 = r3.get(i3);
      a3 || (a3 = n3.querySelector(Ff(i3)), a3 || (e3 = h2({ src: e3, async: true, type: `module` }, t3), (t3 = mf.get(i3)) && zf(e3, t3), a3 = n3.createElement(`script`), Tt2(a3), Pd(a3, `link`, e3), n3.head.appendChild(a3)), a3 = { type: `script`, instance: a3, count: 1, state: null }, r3.set(i3, a3));
    }
  }
  function kf(e3, t3, n3, r3) {
    var a3 = (a3 = pe2.current) ? gf(a3) : null;
    if (!a3) throw Error(i2(446));
    switch (e3) {
      case `meta`:
      case `title`:
        return null;
      case `style`:
        return typeof n3.precedence == `string` && typeof n3.href == `string` ? (t3 = Af(n3.href), n3 = wt2(a3).hoistableStyles, r3 = n3.get(t3), r3 || (r3 = { type: `style`, instance: null, count: 0, state: null }, n3.set(t3, r3)), r3) : { type: `void`, instance: null, count: 0, state: null };
      case `link`:
        if (n3.rel === `stylesheet` && typeof n3.href == `string` && typeof n3.precedence == `string`) {
          e3 = Af(n3.href);
          var o3 = wt2(a3).hoistableStyles, s3 = o3.get(e3);
          if (s3 || (a3 = a3.ownerDocument || a3, s3 = { type: `stylesheet`, instance: null, count: 0, state: { loading: 0, preload: null } }, o3.set(e3, s3), (o3 = a3.querySelector(jf(e3))) && !o3._p && (s3.instance = o3, s3.state.loading = 5), mf.has(e3) || (n3 = { rel: `preload`, as: `style`, href: n3.href, crossOrigin: n3.crossOrigin, integrity: n3.integrity, media: n3.media, hrefLang: n3.hrefLang, referrerPolicy: n3.referrerPolicy }, mf.set(e3, n3), o3 || Nf(a3, e3, n3, s3.state))), t3 && r3 === null) throw Error(i2(528, ``));
          return s3;
        }
        if (t3 && r3 !== null) throw Error(i2(529, ``));
        return null;
      case `script`:
        return t3 = n3.async, n3 = n3.src, typeof n3 == `string` && t3 && typeof t3 != `function` && typeof t3 != `symbol` ? (t3 = Pf(n3), n3 = wt2(a3).hoistableScripts, r3 = n3.get(t3), r3 || (r3 = { type: `script`, instance: null, count: 0, state: null }, n3.set(t3, r3)), r3) : { type: `void`, instance: null, count: 0, state: null };
      default:
        throw Error(i2(444, e3));
    }
  }
  function Af(e3) {
    return `href="` + Ht2(e3) + `"`;
  }
  function jf(e3) {
    return `link[rel="stylesheet"][` + e3 + `]`;
  }
  function Mf(e3) {
    return h2({}, e3, { "data-precedence": e3.precedence, precedence: null });
  }
  function Nf(e3, t3, n3, r3) {
    e3.querySelector(`link[rel="preload"][as="style"][` + t3 + `]`) ? r3.loading = 1 : (t3 = e3.createElement(`link`), r3.preload = t3, t3.addEventListener(`load`, function() {
      return r3.loading |= 1;
    }), t3.addEventListener(`error`, function() {
      return r3.loading |= 2;
    }), Pd(t3, `link`, n3), Tt2(t3), e3.head.appendChild(t3));
  }
  function Pf(e3) {
    return `[src="` + Ht2(e3) + `"]`;
  }
  function Ff(e3) {
    return `script[async]` + e3;
  }
  function If(e3, t3, n3) {
    if (t3.count++, t3.instance === null) switch (t3.type) {
      case `style`:
        var r3 = e3.querySelector(`style[data-href~="` + Ht2(n3.href) + `"]`);
        if (r3) return t3.instance = r3, Tt2(r3), r3;
        var a3 = h2({}, n3, { "data-href": n3.href, "data-precedence": n3.precedence, href: null, precedence: null });
        return r3 = (e3.ownerDocument || e3).createElement(`style`), Tt2(r3), Pd(r3, `style`, a3), Lf(r3, n3.precedence, e3), t3.instance = r3;
      case `stylesheet`:
        a3 = Af(n3.href);
        var o3 = e3.querySelector(jf(a3));
        if (o3) return t3.state.loading |= 4, t3.instance = o3, Tt2(o3), o3;
        r3 = Mf(n3), (a3 = mf.get(a3)) && Rf(r3, a3), o3 = (e3.ownerDocument || e3).createElement(`link`), Tt2(o3);
        var s3 = o3;
        return s3._p = new Promise(function(e4, t4) {
          s3.onload = e4, s3.onerror = t4;
        }), Pd(o3, `link`, r3), t3.state.loading |= 4, Lf(o3, n3.precedence, e3), t3.instance = o3;
      case `script`:
        return o3 = Pf(n3.src), (a3 = e3.querySelector(Ff(o3))) ? (t3.instance = a3, Tt2(a3), a3) : (r3 = n3, (a3 = mf.get(o3)) && (r3 = h2({}, n3), zf(r3, a3)), e3 = e3.ownerDocument || e3, a3 = e3.createElement(`script`), Tt2(a3), Pd(a3, `link`, r3), e3.head.appendChild(a3), t3.instance = a3);
      case `void`:
        return null;
      default:
        throw Error(i2(443, t3.type));
    }
    else t3.type === `stylesheet` && !(t3.state.loading & 4) && (r3 = t3.instance, t3.state.loading |= 4, Lf(r3, n3.precedence, e3));
    return t3.instance;
  }
  function Lf(e3, t3, n3) {
    for (var r3 = n3.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i3 = r3.length ? r3[r3.length - 1] : null, a3 = i3, o3 = 0; o3 < r3.length; o3++) {
      var s3 = r3[o3];
      if (s3.dataset.precedence === t3) a3 = s3;
      else if (a3 !== i3) break;
    }
    a3 ? a3.parentNode.insertBefore(e3, a3.nextSibling) : (t3 = n3.nodeType === 9 ? n3.head : n3, t3.insertBefore(e3, t3.firstChild));
  }
  function Rf(e3, t3) {
    e3.crossOrigin ??= t3.crossOrigin, e3.referrerPolicy ??= t3.referrerPolicy, e3.title ??= t3.title;
  }
  function zf(e3, t3) {
    e3.crossOrigin ??= t3.crossOrigin, e3.referrerPolicy ??= t3.referrerPolicy, e3.integrity ??= t3.integrity;
  }
  var Bf = null;
  function Vf(e3, t3, n3) {
    if (Bf === null) {
      var r3 = /* @__PURE__ */ new Map(), i3 = Bf = /* @__PURE__ */ new Map();
      i3.set(n3, r3);
    } else i3 = Bf, r3 = i3.get(n3), r3 || (r3 = /* @__PURE__ */ new Map(), i3.set(n3, r3));
    if (r3.has(e3)) return r3;
    for (r3.set(e3, null), n3 = n3.getElementsByTagName(e3), i3 = 0; i3 < n3.length; i3++) {
      var a3 = n3[i3];
      if (!(a3[yt2] || a3[ft2] || e3 === `link` && a3.getAttribute(`rel`) === `stylesheet`) && a3.namespaceURI !== `http://www.w3.org/2000/svg`) {
        var o3 = a3.getAttribute(t3) || ``;
        o3 = e3 + o3;
        var s3 = r3.get(o3);
        s3 ? s3.push(a3) : r3.set(o3, [a3]);
      }
    }
    return r3;
  }
  function Hf(e3, t3, n3) {
    e3 = e3.ownerDocument || e3, e3.head.insertBefore(n3, t3 === `title` ? e3.querySelector(`head > title`) : null);
  }
  function Uf(e3, t3, n3) {
    if (n3 === 1 || t3.itemProp != null) return false;
    switch (e3) {
      case `meta`:
      case `title`:
        return true;
      case `style`:
        if (typeof t3.precedence != `string` || typeof t3.href != `string` || t3.href === ``) break;
        return true;
      case `link`:
        if (typeof t3.rel != `string` || typeof t3.href != `string` || t3.href === `` || t3.onLoad || t3.onError) break;
        switch (t3.rel) {
          case `stylesheet`:
            return e3 = t3.disabled, typeof t3.precedence == `string` && e3 == null;
          default:
            return true;
        }
      case `script`:
        if (t3.async && typeof t3.async != `function` && typeof t3.async != `symbol` && !t3.onLoad && !t3.onError && t3.src && typeof t3.src == `string`) return true;
    }
    return false;
  }
  function Wf(e3) {
    return !(e3.type === `stylesheet` && !(e3.state.loading & 3));
  }
  function Gf(e3, t3, n3, r3) {
    if (n3.type === `stylesheet` && (typeof r3.media != `string` || false !== matchMedia(r3.media).matches) && !(n3.state.loading & 4)) {
      if (n3.instance === null) {
        var i3 = Af(r3.href), a3 = t3.querySelector(jf(i3));
        if (a3) {
          t3 = a3._p, typeof t3 == `object` && t3 && typeof t3.then == `function` && (e3.count++, e3 = Jf.bind(e3), t3.then(e3, e3)), n3.state.loading |= 4, n3.instance = a3, Tt2(a3);
          return;
        }
        a3 = t3.ownerDocument || t3, r3 = Mf(r3), (i3 = mf.get(i3)) && Rf(r3, i3), a3 = a3.createElement(`link`), Tt2(a3);
        var o3 = a3;
        o3._p = new Promise(function(e4, t4) {
          o3.onload = e4, o3.onerror = t4;
        }), Pd(a3, `link`, r3), n3.instance = a3;
      }
      e3.stylesheets === null && (e3.stylesheets = /* @__PURE__ */ new Map()), e3.stylesheets.set(n3, t3), (t3 = n3.state.preload) && !(n3.state.loading & 3) && (e3.count++, n3 = Jf.bind(e3), t3.addEventListener(`load`, n3), t3.addEventListener(`error`, n3));
    }
  }
  var Kf = 0;
  function qf(e3, t3) {
    return e3.stylesheets && e3.count === 0 && Xf(e3, e3.stylesheets), 0 < e3.count || 0 < e3.imgCount ? function(n3) {
      var r3 = setTimeout(function() {
        if (e3.stylesheets && Xf(e3, e3.stylesheets), e3.unsuspend) {
          var t4 = e3.unsuspend;
          e3.unsuspend = null, t4();
        }
      }, 6e4 + t3);
      0 < e3.imgBytes && Kf === 0 && (Kf = 62500 * Ld());
      var i3 = setTimeout(function() {
        if (e3.waitingForImages = false, e3.count === 0 && (e3.stylesheets && Xf(e3, e3.stylesheets), e3.unsuspend)) {
          var t4 = e3.unsuspend;
          e3.unsuspend = null, t4();
        }
      }, (e3.imgBytes > Kf ? 50 : 800) + t3);
      return e3.unsuspend = n3, function() {
        e3.unsuspend = null, clearTimeout(r3), clearTimeout(i3);
      };
    } : null;
  }
  function Jf() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Xf(this, this.stylesheets);
      else if (this.unsuspend) {
        var e3 = this.unsuspend;
        this.unsuspend = null, e3();
      }
    }
  }
  var Yf = null;
  function Xf(e3, t3) {
    e3.stylesheets = null, e3.unsuspend !== null && (e3.count++, Yf = /* @__PURE__ */ new Map(), t3.forEach(Zf, e3), Yf = null, Jf.call(e3));
  }
  function Zf(e3, t3) {
    if (!(t3.state.loading & 4)) {
      var n3 = Yf.get(e3);
      if (n3) var r3 = n3.get(null);
      else {
        n3 = /* @__PURE__ */ new Map(), Yf.set(e3, n3);
        for (var i3 = e3.querySelectorAll(`link[data-precedence],style[data-precedence]`), a3 = 0; a3 < i3.length; a3++) {
          var o3 = i3[a3];
          (o3.nodeName === `LINK` || o3.getAttribute(`media`) !== `not all`) && (n3.set(o3.dataset.precedence, o3), r3 = o3);
        }
        r3 && n3.set(null, r3);
      }
      i3 = t3.instance, o3 = i3.getAttribute(`data-precedence`), a3 = n3.get(o3) || r3, a3 === r3 && n3.set(null, i3), n3.set(o3, i3), this.count++, r3 = Jf.bind(this), i3.addEventListener(`load`, r3), i3.addEventListener(`error`, r3), a3 ? a3.parentNode.insertBefore(i3, a3.nextSibling) : (e3 = e3.nodeType === 9 ? e3.head : e3, e3.insertBefore(i3, e3.firstChild)), t3.state.loading |= 4;
    }
  }
  var Qf = { $$typeof: S2, Provider: null, Consumer: null, _currentValue: le2, _currentValue2: le2, _threadCount: 0 };
  function $f(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
    this.tag = 1, this.containerInfo = e3, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = tt2(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = tt2(0), this.hiddenUpdates = tt2(null), this.identifierPrefix = r3, this.onUncaughtError = i3, this.onCaughtError = a3, this.onRecoverableError = o3, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c3, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ep(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u2, d3) {
    return e3 = new $f(e3, t3, n3, o3, c3, l3, u2, d3, s3), t3 = 1, true === a3 && (t3 |= 24), a3 = ci2(3, null, null, t3), e3.current = a3, a3.stateNode = e3, t3 = oa2(), t3.refCount++, e3.pooledCache = t3, t3.refCount++, a3.memoizedState = { element: r3, isDehydrated: n3, cache: t3 }, za2(a3), e3;
  }
  function tp(e3) {
    return e3 ? (e3 = oi2, e3) : oi2;
  }
  function np(e3, t3, n3, r3, i3, a3) {
    i3 = tp(i3), r3.context === null ? r3.context = i3 : r3.pendingContext = i3, r3 = Va2(t3), r3.payload = { element: n3 }, a3 = a3 === void 0 ? null : a3, a3 !== null && (r3.callback = a3), n3 = Ha2(e3, r3, t3), n3 !== null && (hu(n3, e3, t3), Ua2(n3, e3, t3));
  }
  function rp(e3, t3) {
    if (e3 = e3.memoizedState, e3 !== null && e3.dehydrated !== null) {
      var n3 = e3.retryLane;
      e3.retryLane = n3 !== 0 && n3 < t3 ? n3 : t3;
    }
  }
  function ip(e3, t3) {
    rp(e3, t3), (e3 = e3.alternate) && rp(e3, t3);
  }
  function ap(e3) {
    if (e3.tag === 13 || e3.tag === 31) {
      var t3 = ri2(e3, 67108864);
      t3 !== null && hu(t3, e3, 67108864), ip(e3, 67108864);
    }
  }
  function op(e3) {
    if (e3.tag === 13 || e3.tag === 31) {
      var t3 = pu();
      t3 = st2(t3);
      var n3 = ri2(e3, t3);
      n3 !== null && hu(n3, e3, t3), ip(e3, t3);
    }
  }
  var sp = true;
  function cp(e3, t3, n3, r3) {
    var i3 = D2.T;
    D2.T = null;
    var a3 = O2.p;
    try {
      O2.p = 2, up(e3, t3, n3, r3);
    } finally {
      O2.p = a3, D2.T = i3;
    }
  }
  function lp(e3, t3, n3, r3) {
    var i3 = D2.T;
    D2.T = null;
    var a3 = O2.p;
    try {
      O2.p = 8, up(e3, t3, n3, r3);
    } finally {
      O2.p = a3, D2.T = i3;
    }
  }
  function up(e3, t3, n3, r3) {
    if (sp) {
      var i3 = dp(r3);
      if (i3 === null) wd(e3, t3, r3, fp, n3), Cp(e3, r3);
      else if (Tp(i3, e3, t3, n3, r3)) r3.stopPropagation();
      else if (Cp(e3, r3), t3 & 4 && -1 < Sp.indexOf(e3)) {
        for (; i3 !== null; ) {
          var a3 = St2(i3);
          if (a3 !== null) switch (a3.tag) {
            case 3:
              if (a3 = a3.stateNode, a3.current.memoizedState.isDehydrated) {
                var o3 = Xe2(a3.pendingLanes);
                if (o3 !== 0) {
                  var s3 = a3;
                  for (s3.pendingLanes |= 2, s3.entangledLanes |= 2; o3; ) {
                    var c3 = 1 << 31 - Ue2(o3);
                    s3.entanglements[1] |= c3, o3 &= ~c3;
                  }
                  rd(a3), !(K & 6) && (tu = je2() + 500, id(0, false));
                }
              }
              break;
            case 31:
            case 13:
              s3 = ri2(a3, 2), s3 !== null && hu(s3, a3, 2), bu(), ip(a3, 2);
          }
          if (a3 = dp(r3), a3 === null && wd(e3, t3, r3, fp, n3), a3 === i3) break;
          i3 = a3;
        }
        i3 !== null && r3.stopPropagation();
      } else wd(e3, t3, r3, null, n3);
    }
  }
  function dp(e3) {
    return e3 = rn2(e3), pp(e3);
  }
  var fp = null;
  function pp(e3) {
    if (fp = null, e3 = xt2(e3), e3 !== null) {
      var t3 = o2(e3);
      if (t3 === null) e3 = null;
      else {
        var n3 = t3.tag;
        if (n3 === 13) {
          if (e3 = s2(t3), e3 !== null) return e3;
          e3 = null;
        } else if (n3 === 31) {
          if (e3 = c2(t3), e3 !== null) return e3;
          e3 = null;
        } else if (n3 === 3) {
          if (t3.stateNode.current.memoizedState.isDehydrated) return t3.tag === 3 ? t3.stateNode.containerInfo : null;
          e3 = null;
        } else t3 !== e3 && (e3 = null);
      }
    }
    return fp = e3, null;
  }
  function mp(e3) {
    switch (e3) {
      case `beforetoggle`:
      case `cancel`:
      case `click`:
      case `close`:
      case `contextmenu`:
      case `copy`:
      case `cut`:
      case `auxclick`:
      case `dblclick`:
      case `dragend`:
      case `dragstart`:
      case `drop`:
      case `focusin`:
      case `focusout`:
      case `input`:
      case `invalid`:
      case `keydown`:
      case `keypress`:
      case `keyup`:
      case `mousedown`:
      case `mouseup`:
      case `paste`:
      case `pause`:
      case `play`:
      case `pointercancel`:
      case `pointerdown`:
      case `pointerup`:
      case `ratechange`:
      case `reset`:
      case `resize`:
      case `seeked`:
      case `submit`:
      case `toggle`:
      case `touchcancel`:
      case `touchend`:
      case `touchstart`:
      case `volumechange`:
      case `change`:
      case `selectionchange`:
      case `textInput`:
      case `compositionstart`:
      case `compositionend`:
      case `compositionupdate`:
      case `beforeblur`:
      case `afterblur`:
      case `beforeinput`:
      case `blur`:
      case `fullscreenchange`:
      case `focus`:
      case `hashchange`:
      case `popstate`:
      case `select`:
      case `selectstart`:
        return 2;
      case `drag`:
      case `dragenter`:
      case `dragexit`:
      case `dragleave`:
      case `dragover`:
      case `mousemove`:
      case `mouseout`:
      case `mouseover`:
      case `pointermove`:
      case `pointerout`:
      case `pointerover`:
      case `scroll`:
      case `touchmove`:
      case `wheel`:
      case `mouseenter`:
      case `mouseleave`:
      case `pointerenter`:
      case `pointerleave`:
        return 8;
      case `message`:
        switch (Me2()) {
          case Ne2:
            return 2;
          case Pe2:
            return 8;
          case Fe2:
          case Ie2:
            return 32;
          case Le2:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var hp = false, gp = null, _p = null, vp = null, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = [], Sp = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);
  function Cp(e3, t3) {
    switch (e3) {
      case `focusin`:
      case `focusout`:
        gp = null;
        break;
      case `dragenter`:
      case `dragleave`:
        _p = null;
        break;
      case `mouseover`:
      case `mouseout`:
        vp = null;
        break;
      case `pointerover`:
      case `pointerout`:
        yp.delete(t3.pointerId);
        break;
      case `gotpointercapture`:
      case `lostpointercapture`:
        bp.delete(t3.pointerId);
    }
  }
  function wp(e3, t3, n3, r3, i3, a3) {
    return e3 === null || e3.nativeEvent !== a3 ? (e3 = { blockedOn: t3, domEventName: n3, eventSystemFlags: r3, nativeEvent: a3, targetContainers: [i3] }, t3 !== null && (t3 = St2(t3), t3 !== null && ap(t3)), e3) : (e3.eventSystemFlags |= r3, t3 = e3.targetContainers, i3 !== null && t3.indexOf(i3) === -1 && t3.push(i3), e3);
  }
  function Tp(e3, t3, n3, r3, i3) {
    switch (t3) {
      case `focusin`:
        return gp = wp(gp, e3, t3, n3, r3, i3), true;
      case `dragenter`:
        return _p = wp(_p, e3, t3, n3, r3, i3), true;
      case `mouseover`:
        return vp = wp(vp, e3, t3, n3, r3, i3), true;
      case `pointerover`:
        var a3 = i3.pointerId;
        return yp.set(a3, wp(yp.get(a3) || null, e3, t3, n3, r3, i3)), true;
      case `gotpointercapture`:
        return a3 = i3.pointerId, bp.set(a3, wp(bp.get(a3) || null, e3, t3, n3, r3, i3)), true;
    }
    return false;
  }
  function Ep(e3) {
    var t3 = xt2(e3.target);
    if (t3 !== null) {
      var n3 = o2(t3);
      if (n3 !== null) {
        if (t3 = n3.tag, t3 === 13) {
          if (t3 = s2(n3), t3 !== null) {
            e3.blockedOn = t3, ut2(e3.priority, function() {
              op(n3);
            });
            return;
          }
        } else if (t3 === 31) {
          if (t3 = c2(n3), t3 !== null) {
            e3.blockedOn = t3, ut2(e3.priority, function() {
              op(n3);
            });
            return;
          }
        } else if (t3 === 3 && n3.stateNode.current.memoizedState.isDehydrated) {
          e3.blockedOn = n3.tag === 3 ? n3.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e3.blockedOn = null;
  }
  function Dp(e3) {
    if (e3.blockedOn !== null) return false;
    for (var t3 = e3.targetContainers; 0 < t3.length; ) {
      var n3 = dp(e3.nativeEvent);
      if (n3 === null) {
        n3 = e3.nativeEvent;
        var r3 = new n3.constructor(n3.type, n3);
        nn2 = r3, n3.target.dispatchEvent(r3), nn2 = null;
      } else return t3 = St2(n3), t3 !== null && ap(t3), e3.blockedOn = n3, false;
      t3.shift();
    }
    return true;
  }
  function Op(e3, t3, n3) {
    Dp(e3) && n3.delete(t3);
  }
  function kp() {
    hp = false, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
  }
  function Ap(e3, n3) {
    e3.blockedOn === n3 && (e3.blockedOn = null, hp || (hp = true, t2.unstable_scheduleCallback(t2.unstable_NormalPriority, kp)));
  }
  var jp = null;
  function Mp(e3) {
    jp !== e3 && (jp = e3, t2.unstable_scheduleCallback(t2.unstable_NormalPriority, function() {
      jp === e3 && (jp = null);
      for (var t3 = 0; t3 < e3.length; t3 += 3) {
        var n3 = e3[t3], r3 = e3[t3 + 1], i3 = e3[t3 + 2];
        if (typeof r3 != `function`) {
          if (pp(r3 || n3) === null) continue;
          break;
        }
        var a3 = St2(n3);
        a3 !== null && (e3.splice(t3, 3), t3 -= 3, ws(a3, { pending: true, data: i3, method: n3.method, action: r3 }, r3, i3));
      }
    }));
  }
  function Np(e3) {
    function t3(t4) {
      return Ap(t4, e3);
    }
    gp !== null && Ap(gp, e3), _p !== null && Ap(_p, e3), vp !== null && Ap(vp, e3), yp.forEach(t3), bp.forEach(t3);
    for (var n3 = 0; n3 < xp.length; n3++) {
      var r3 = xp[n3];
      r3.blockedOn === e3 && (r3.blockedOn = null);
    }
    for (; 0 < xp.length && (n3 = xp[0], n3.blockedOn === null); ) Ep(n3), n3.blockedOn === null && xp.shift();
    if (n3 = (e3.ownerDocument || e3).$$reactFormReplay, n3 != null) for (r3 = 0; r3 < n3.length; r3 += 3) {
      var i3 = n3[r3], a3 = n3[r3 + 1], o3 = i3[pt2] || null;
      if (typeof a3 == `function`) o3 || Mp(n3);
      else if (o3) {
        var s3 = null;
        if (a3 && a3.hasAttribute(`formAction`)) {
          if (i3 = a3, o3 = a3[pt2] || null) s3 = o3.formAction;
          else if (pp(i3) !== null) continue;
        } else s3 = o3.action;
        typeof s3 == `function` ? n3[r3 + 1] = s3 : (n3.splice(r3, 3), r3 -= 3), Mp(n3);
      }
    }
  }
  function Pp() {
    function e3(e4) {
      e4.canIntercept && e4.info === `react-transition` && e4.intercept({ handler: function() {
        return new Promise(function(e5) {
          return i3 = e5;
        });
      }, focusReset: `manual`, scroll: `manual` });
    }
    function t3() {
      i3 !== null && (i3(), i3 = null), r3 || setTimeout(n3, 20);
    }
    function n3() {
      if (!r3 && !navigation.transition) {
        var e4 = navigation.currentEntry;
        e4 && e4.url != null && navigation.navigate(e4.url, { state: e4.getState(), info: `react-transition`, history: `replace` });
      }
    }
    if (typeof navigation == `object`) {
      var r3 = false, i3 = null;
      return navigation.addEventListener(`navigate`, e3), navigation.addEventListener(`navigatesuccess`, t3), navigation.addEventListener(`navigateerror`, t3), setTimeout(n3, 100), function() {
        r3 = true, navigation.removeEventListener(`navigate`, e3), navigation.removeEventListener(`navigatesuccess`, t3), navigation.removeEventListener(`navigateerror`, t3), i3 !== null && (i3(), i3 = null);
      };
    }
  }
  function Fp(e3) {
    this._internalRoot = e3;
  }
  Ip.prototype.render = Fp.prototype.render = function(e3) {
    var t3 = this._internalRoot;
    if (t3 === null) throw Error(i2(409));
    var n3 = t3.current;
    np(n3, pu(), e3, t3, null, null);
  }, Ip.prototype.unmount = Fp.prototype.unmount = function() {
    var e3 = this._internalRoot;
    if (e3 !== null) {
      this._internalRoot = null;
      var t3 = e3.containerInfo;
      np(e3.current, 2, null, e3, null, null), bu(), t3[mt2] = null;
    }
  };
  function Ip(e3) {
    this._internalRoot = e3;
  }
  Ip.prototype.unstable_scheduleHydration = function(e3) {
    if (e3) {
      var t3 = lt2();
      e3 = { blockedOn: null, target: e3, priority: t3 };
      for (var n3 = 0; n3 < xp.length && t3 !== 0 && t3 < xp[n3].priority; n3++) ;
      xp.splice(n3, 0, e3), n3 === 0 && Ep(e3);
    }
  };
  var Lp = n2.version;
  if (Lp !== `19.2.8`) throw Error(i2(527, Lp, `19.2.8`));
  O2.findDOMNode = function(e3) {
    var t3 = e3._reactInternals;
    if (t3 === void 0) throw typeof e3.render == `function` ? Error(i2(188)) : (e3 = Object.keys(e3).join(`,`), Error(i2(268, e3)));
    return e3 = d2(t3), e3 = e3 === null ? null : p2(e3), e3 = e3 === null ? null : e3.stateNode, e3;
  };
  var Rp = { bundleType: 0, version: `19.2.8`, rendererPackageName: `react-dom`, currentDispatcherRef: D2, reconcilerVersion: `19.2.8` };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
    var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!zp.isDisabled && zp.supportsFiber) try {
      Be2 = zp.inject(Rp), Ve2 = zp;
    } catch {
    }
  }
  e2.createRoot = function(e3, t3) {
    if (!a2(e3)) throw Error(i2(299));
    var n3 = false, r3 = ``, o3 = qs, s3 = Js, c3 = Ys;
    return t3 != null && (true === t3.unstable_strictMode && (n3 = true), t3.identifierPrefix !== void 0 && (r3 = t3.identifierPrefix), t3.onUncaughtError !== void 0 && (o3 = t3.onUncaughtError), t3.onCaughtError !== void 0 && (s3 = t3.onCaughtError), t3.onRecoverableError !== void 0 && (c3 = t3.onRecoverableError)), t3 = ep(e3, 1, false, null, null, n3, r3, null, o3, s3, c3, Pp), e3[mt2] = t3.current, Sd(e3), new Fp(t3);
  };
})), g = o(((e2, t2) => {
  function n2() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`)) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n2);
    } catch (e3) {
      console.error(e3);
    }
  }
  n2(), t2.exports = h();
})), _ = (...e2) => e2.filter((e3, t2, n2) => !!e3 && e3.trim() !== `` && n2.indexOf(e3) === t2).join(` `).trim(), v = (e2) => e2.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(), y = (e2) => e2.replace(/^([A-Z])|[\s-_]+(\w)/g, (e3, t2, n2) => n2 ? n2.toUpperCase() : t2.toLowerCase()), b = (e2) => {
  let t2 = y(e2);
  return t2.charAt(0).toUpperCase() + t2.slice(1);
}, x = { xmlns: `http://www.w3.org/2000/svg`, width: 24, height: 24, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: 2, strokeLinecap: `round`, strokeLinejoin: `round` }, ee = (e2) => {
  for (let t2 in e2) if (t2.startsWith(`aria-`) || t2 === `role` || t2 === `title`) return true;
  return false;
}, S = c(u(), 1), C = (0, S.createContext)({}), te = () => (0, S.useContext)(C), ne = (0, S.forwardRef)(({ color: e2, size: t2, strokeWidth: n2, absoluteStrokeWidth: r2, className: i2 = ``, children: a2, iconNode: o2, ...s2 }, c2) => {
  let { size: l2 = 24, strokeWidth: u2 = 2, absoluteStrokeWidth: d2 = false, color: f2 = `currentColor`, className: p2 = `` } = te() ?? {}, m2 = r2 ?? d2 ? Number(n2 ?? u2) * 24 / Number(t2 ?? l2) : n2 ?? u2;
  return (0, S.createElement)(`svg`, { ref: c2, ...x, width: t2 ?? l2 ?? x.width, height: t2 ?? l2 ?? x.height, stroke: e2 ?? f2, strokeWidth: m2, className: _(`lucide`, p2, i2), ...!a2 && !ee(s2) && { "aria-hidden": `true` }, ...s2 }, [...o2.map(([e3, t3]) => (0, S.createElement)(e3, t3)), ...Array.isArray(a2) ? a2 : [a2]]);
}), w = (e2, t2) => {
  let n2 = (0, S.forwardRef)(({ className: n3, ...r2 }, i2) => (0, S.createElement)(ne, { ref: i2, iconNode: t2, className: _(`lucide-${v(b(e2))}`, `lucide-${e2}`, n3), ...r2 }));
  return n2.displayName = b(e2), n2;
}, T = w(`activity`, [[`path`, { d: `M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`, key: `169zse` }]]), re = w(`arrow-down-up`, [[`path`, { d: `m3 16 4 4 4-4`, key: `1co6wj` }], [`path`, { d: `M7 20V4`, key: `1yoxec` }], [`path`, { d: `m21 8-4-4-4 4`, key: `1c9v7m` }], [`path`, { d: `M17 4v16`, key: `7dpous` }]]), ie = w(`arrow-down`, [[`path`, { d: `M12 5v14`, key: `s699le` }], [`path`, { d: `m19 12-7 7-7-7`, key: `1idqje` }]]), E = w(`arrow-up`, [[`path`, { d: `m5 12 7-7 7 7`, key: `hav0vg` }], [`path`, { d: `M12 19V5`, key: `x0mq9r` }]]), ae = w(`calendar-clock`, [[`path`, { d: `M16 14v2.2l1.6 1`, key: `fo4ql5` }], [`path`, { d: `M16 2v3`, key: `otl347` }], [`path`, { d: `M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338`, key: `7hb8p4` }], [`path`, { d: `M3 9h5.859`, key: `numkqi` }], [`path`, { d: `M8 2v3`, key: `1ioesn` }], [`circle`, { cx: `16`, cy: `16`, r: `6`, key: `qoo3c4` }]]), oe = w(`calendar-days`, [[`path`, { d: `M8 2v3`, key: `1ioesn` }], [`path`, { d: `M16 2v3`, key: `otl347` }], [`rect`, { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2`, key: `h1oib` }], [`path`, { d: `M3 9h18`, key: `1pudct` }], [`path`, { d: `M8 13h.01`, key: `1sbv64` }], [`path`, { d: `M12 13h.01`, key: `y0uutt` }], [`path`, { d: `M16 13h.01`, key: `wip0gl` }], [`path`, { d: `M8 17h.01`, key: `p3bg7i` }], [`path`, { d: `M12 17h.01`, key: `p32p05` }], [`path`, { d: `M16 17h.01`, key: `ql8jdd` }]]), se = w(`check`, [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]]), ce = w(`chevron-down`, [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]]), D = w(`chevron-right`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]), O = w(`cpu`, [[`path`, { d: `M12 20v2`, key: `1lh1kg` }], [`path`, { d: `M12 2v2`, key: `tus03m` }], [`path`, { d: `M17 20v2`, key: `1rnc9c` }], [`path`, { d: `M17 2v2`, key: `11trls` }], [`path`, { d: `M2 12h2`, key: `1t8f8n` }], [`path`, { d: `M2 17h2`, key: `7oei6x` }], [`path`, { d: `M2 7h2`, key: `asdhe0` }], [`path`, { d: `M20 12h2`, key: `1q8mjw` }], [`path`, { d: `M20 17h2`, key: `1fpfkl` }], [`path`, { d: `M20 7h2`, key: `1o8tra` }], [`path`, { d: `M7 20v2`, key: `4gnj0m` }], [`path`, { d: `M7 2v2`, key: `1i4yhu` }], [`rect`, { x: `4`, y: `4`, width: `16`, height: `16`, rx: `2`, key: `1vbyd7` }], [`rect`, { x: `8`, y: `8`, width: `8`, height: `8`, rx: `1`, key: `z9xiuo` }]]), le = w(`grid-2x2`, [[`path`, { d: `M12 3v18`, key: `108xh3` }], [`path`, { d: `M3 12h18`, key: `1i2n21` }], [`rect`, { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2`, key: `h1oib` }]]), ue = w(`hard-drive`, [[`path`, { d: `M10 16h.01`, key: `1bzywj` }], [`path`, { d: `M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z`, key: `18tbho` }], [`path`, { d: `M21.946 12.013H2.054`, key: `zqlbp7` }], [`path`, { d: `M6 16h.01`, key: `1pmjb7` }]]), de = w(`info`, [[`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }], [`path`, { d: `M12 16v-4`, key: `1dtifu` }], [`path`, { d: `M12 8h.01`, key: `e9boi3` }]]), k = w(`layout-grid`, [[`rect`, { width: `7`, height: `7`, x: `3`, y: `3`, rx: `1`, key: `1g98yp` }], [`rect`, { width: `7`, height: `7`, x: `14`, y: `3`, rx: `1`, key: `6d4xhi` }], [`rect`, { width: `7`, height: `7`, x: `14`, y: `14`, rx: `1`, key: `nxv5o0` }], [`rect`, { width: `7`, height: `7`, x: `3`, y: `14`, rx: `1`, key: `1bb6yr` }]]), A = w(`lock`, [[`rect`, { width: `18`, height: `11`, x: `3`, y: `11`, rx: `2`, ry: `2`, key: `1w4ew1` }], [`path`, { d: `M7 11V7a5 5 0 0 1 10 0v4`, key: `fwvmzm` }]]), j = w(`memory-stick`, [[`path`, { d: `M12 12v-2`, key: `fwoke6` }], [`path`, { d: `M12 18v-2`, key: `qj6yno` }], [`path`, { d: `M16 12v-2`, key: `heuere` }], [`path`, { d: `M16 18v-2`, key: `s1ct0w` }], [`path`, { d: `M2 11h1.5`, key: `15p63e` }], [`path`, { d: `M20 18v-2`, key: `12ehxp` }], [`path`, { d: `M20.5 11H22`, key: `khsy7a` }], [`path`, { d: `M4 18v-2`, key: `1c3oqr` }], [`path`, { d: `M8 12v-2`, key: `1mwtfd` }], [`path`, { d: `M8 18v-2`, key: `qcmpov` }], [`rect`, { x: `2`, y: `6`, width: `20`, height: `10`, rx: `2`, key: `1qcswk` }]]), fe = w(`moon`, [[`path`, { d: `M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`, key: `kfwtm` }]]), M = w(`rectangle-horizontal`, [[`rect`, { width: `20`, height: `12`, x: `2`, y: `6`, rx: `2`, key: `9lu3g6` }]]), pe = w(`rows-3`, [[`rect`, { width: `18`, height: `18`, x: `3`, y: `3`, rx: `2`, key: `afitv7` }], [`path`, { d: `M21 9H3`, key: `1338ky` }], [`path`, { d: `M21 15H3`, key: `9uk58r` }]]), me = w(`search`, [[`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }], [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }]]), he = w(`sun`, [[`circle`, { cx: `12`, cy: `12`, r: `4`, key: `4exip2` }], [`path`, { d: `M12 2v2`, key: `tus03m` }], [`path`, { d: `M12 20v2`, key: `1lh1kg` }], [`path`, { d: `m4.93 4.93 1.41 1.41`, key: `149t6j` }], [`path`, { d: `m17.66 17.66 1.41 1.41`, key: `ptbguv` }], [`path`, { d: `M2 12h2`, key: `1t8f8n` }], [`path`, { d: `M20 12h2`, key: `1q8mjw` }], [`path`, { d: `m6.34 17.66-1.41 1.41`, key: `1m8zz5` }], [`path`, { d: `m19.07 4.93-1.41 1.41`, key: `1shlcs` }]]), ge = w(`table`, [[`path`, { d: `M12 3v18`, key: `108xh3` }], [`rect`, { width: `18`, height: `18`, x: `3`, y: `3`, rx: `2`, key: `afitv7` }], [`path`, { d: `M3 9h18`, key: `1pudct` }], [`path`, { d: `M3 15h18`, key: `5xshup` }]]), _e = w(`text-align-justify`, [[`path`, { d: `M3 5h18`, key: `1u36vt` }], [`path`, { d: `M3 12h18`, key: `1i2n21` }], [`path`, { d: `M3 19h18`, key: `awlh7x` }]]), ve = w(`wrench`, [[`path`, { d: `M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`, key: `1ngwbx` }]]), ye = w(`x`, [[`path`, { d: `M18 6 6 18`, key: `1bl5f8` }], [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }]]), be = c(m(), 1), xe = g();
function Se(e2) {
  var t2, n2, r2 = ``;
  if (typeof e2 == `string` || typeof e2 == `number`) r2 += e2;
  else if (typeof e2 == `object`) {
    if (Array.isArray(e2)) {
      var i2 = e2.length;
      for (t2 = 0; t2 < i2; t2++) e2[t2] && (n2 = Se(e2[t2])) && (r2 && (r2 += ` `), r2 += n2);
    } else for (n2 in e2) e2[n2] && (r2 && (r2 += ` `), r2 += n2);
  }
  return r2;
}
function Ce() {
  for (var e2, t2, n2 = 0, r2 = ``, i2 = arguments.length; n2 < i2; n2++) (e2 = arguments[n2]) && (t2 = Se(e2)) && (r2 && (r2 += ` `), r2 += t2);
  return r2;
}
var we = (e2) => typeof e2 == `boolean` ? `${e2}` : e2 === 0 ? `0` : e2, Te = Ce, Ee = (e2, t2) => (n2) => {
  if (t2?.variants == null) return Te(e2, n2?.class, n2?.className);
  let { variants: r2, defaultVariants: i2 } = t2, a2 = Object.keys(r2).map((e3) => {
    let t3 = n2?.[e3], a3 = i2?.[e3];
    if (t3 === null) return null;
    let o3 = we(t3) || we(a3);
    return r2[e3][o3];
  }), o2 = n2 && Object.entries(n2).reduce((e3, t3) => {
    let [n3, r3] = t3;
    return r3 === void 0 || (e3[n3] = r3), e3;
  }, {});
  return Te(e2, a2, t2?.compoundVariants?.reduce((e3, t3) => {
    let { class: n3, className: r3, ...a3 } = t3;
    return Object.entries(a3).every((e4) => {
      let [t4, n4] = e4;
      return Array.isArray(n4) ? n4.includes({ ...i2, ...o2 }[t4]) : { ...i2, ...o2 }[t4] === n4;
    }) ? [...e3, n3, r3] : e3;
  }, []), n2?.class, n2?.className);
}, De = Object.defineProperty, Oe = (e2, t2) => De(e2, `name`, { value: t2, configurable: true });
function ke(e2, t2) {
  if (typeof e2 == `function`) return e2(t2);
  e2 != null && (e2.current = t2);
}
Oe(ke, `setRef`);
function Ae(...e2) {
  return (t2) => {
    let n2 = false, r2 = e2.map((e3) => {
      let r3 = ke(e3, t2);
      return !n2 && typeof r3 == `function` && (n2 = true), r3;
    });
    if (n2) return () => {
      for (let t3 = 0; t3 < r2.length; t3++) {
        let n3 = r2[t3];
        typeof n3 == `function` ? n3() : ke(e2[t3], null);
      }
    };
  };
}
Oe(Ae, `composeRefs`);
function je(...e2) {
  return S.useCallback(Ae(...e2), e2);
}
Oe(je, `useComposedRefs`);
var Me = Object.defineProperty, Ne = (e2, t2) => Me(e2, `name`, { value: t2, configurable: true });
function Pe(e2) {
  let t2 = S.forwardRef((t3, n2) => {
    let { children: r2, ...i2 } = t3, a2 = null, o2 = false, s2 = [];
    Ue(r2) && typeof qe == `function` && (r2 = qe(r2._payload)), S.Children.forEach(r2, (e3) => {
      if (Ve(e3)) {
        o2 = true;
        let t4 = e3, n3 = `child` in t4.props ? t4.props.child : t4.props.children;
        Ue(n3) && typeof qe == `function` && (n3 = qe(n3._payload)), a2 = Re(t4, n3), s2.push(a2?.props?.children);
      } else s2.push(e3);
    }), a2 ? a2 = S.cloneElement(a2, void 0, s2) : !o2 && S.Children.count(r2) === 1 && S.isValidElement(r2) && (a2 = r2);
    let c2 = a2 ? Be(a2) : void 0, l2 = je(n2, c2);
    if (!a2) {
      if (r2 || r2 === 0) throw Error(o2 ? Ke(e2) : Ge(e2));
      return r2;
    }
    let u2 = ze(i2, a2.props ?? {});
    return a2.type !== S.Fragment && (u2.ref = n2 ? l2 : c2), S.cloneElement(a2, u2);
  });
  return t2.displayName = `${e2}.Slot`, t2;
}
Ne(Pe, `createSlot`);
var Fe = Pe(`Slot`), Ie = Symbol.for(`radix.slottable`);
function Le(e2) {
  let t2 = Ne((e3) => `child` in e3 ? e3.children(e3.child) : e3.children, `Slottable`);
  return t2.displayName = `${e2}.Slottable`, t2.__radixId = Ie, t2;
}
Ne(Le, `createSlottable`);
var Re = Ne((e2, t2) => {
  if (`child` in e2.props) {
    let t3 = e2.props.child;
    return S.isValidElement(t3) ? S.cloneElement(t3, void 0, e2.props.children(t3.props.children)) : null;
  }
  return S.isValidElement(t2) ? t2 : null;
}, `getSlottableElementFromSlottable`);
function ze(e2, t2) {
  let n2 = { ...t2 };
  for (let r2 in t2) {
    let i2 = e2[r2], a2 = t2[r2];
    /^on[A-Z]/.test(r2) ? i2 && a2 ? n2[r2] = (...e3) => {
      let t3 = a2(...e3);
      return i2(...e3), t3;
    } : i2 && (n2[r2] = i2) : r2 === `style` ? n2[r2] = { ...i2, ...a2 } : r2 === `className` && (n2[r2] = [i2, a2].filter(Boolean).join(` `));
  }
  return { ...e2, ...n2 };
}
Ne(ze, `mergeProps`);
function Be(e2) {
  let t2 = Object.getOwnPropertyDescriptor(e2.props, `ref`)?.get, n2 = t2 && `isReactWarning` in t2 && t2.isReactWarning;
  return n2 ? e2.ref : (t2 = Object.getOwnPropertyDescriptor(e2, `ref`)?.get, n2 = t2 && `isReactWarning` in t2 && t2.isReactWarning, n2 ? e2.props.ref : e2.props.ref || e2.ref);
}
Ne(Be, `getElementRef`);
function Ve(e2) {
  return S.isValidElement(e2) && typeof e2.type == `function` && `__radixId` in e2.type && e2.type.__radixId === Ie;
}
Ne(Ve, `isSlottable`);
var He = Symbol.for(`react.lazy`);
function Ue(e2) {
  return typeof e2 == `object` && !!e2 && `$$typeof` in e2 && e2.$$typeof === He && `_payload` in e2 && We(e2._payload);
}
Ne(Ue, `isLazyComponent`);
function We(e2) {
  return typeof e2 == `object` && !!e2 && `then` in e2;
}
Ne(We, `isPromiseLike`);
var Ge = Ne((e2) => `${e2} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, `createSlotError`), Ke = Ne((e2) => `${e2} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, `createSlottableError`), qe = S.use, Je = o(((e2) => {
  var t2 = Symbol.for(`react.transitional.element`), n2 = Symbol.for(`react.fragment`);
  function r2(e3, n3, r3) {
    var i2 = null;
    if (r3 !== void 0 && (i2 = `` + r3), n3.key !== void 0 && (i2 = `` + n3.key), `key` in n3) for (var a2 in r3 = {}, n3) a2 !== `key` && (r3[a2] = n3[a2]);
    else r3 = n3;
    return n3 = r3.ref, { $$typeof: t2, type: e3, key: i2, ref: n3 === void 0 ? null : n3, props: r3 };
  }
  e2.Fragment = n2, e2.jsx = r2, e2.jsxs = r2;
})), Ye = o(((e2, t2) => {
  t2.exports = Je();
})), Xe = (e2, t2) => {
  let n2 = Array(e2.length + t2.length);
  for (let t3 = 0; t3 < e2.length; t3++) n2[t3] = e2[t3];
  for (let r2 = 0; r2 < t2.length; r2++) n2[e2.length + r2] = t2[r2];
  return n2;
}, Ze = (e2, t2) => ({ classGroupId: e2, validator: t2 }), Qe = (e2 = /* @__PURE__ */ new Map(), t2 = null, n2) => ({ nextPart: e2, validators: t2, classGroupId: n2 }), $e = `-`, et = [], tt = `arbitrary..`, nt = (e2) => {
  let t2 = at(e2), { conflictingClassGroups: n2, conflictingClassGroupModifiers: r2 } = e2;
  return { getClassGroupId: (e3) => {
    if (e3.startsWith(`[`) && e3.endsWith(`]`)) return it(e3);
    let n3 = e3.split($e);
    return rt(n3, +(n3[0] === `` && n3.length > 1), t2);
  }, getConflictingClassGroupIds: (e3, t3) => {
    if (t3) {
      let t4 = r2[e3], i2 = n2[e3];
      return t4 ? i2 ? Xe(i2, t4) : t4 : i2 || et;
    }
    return n2[e3] || et;
  } };
}, rt = (e2, t2, n2) => {
  if (e2.length - t2 === 0) return n2.classGroupId;
  let r2 = e2[t2], i2 = n2.nextPart.get(r2);
  if (i2) {
    let n3 = rt(e2, t2 + 1, i2);
    if (n3) return n3;
  }
  let a2 = n2.validators;
  if (a2 === null) return;
  let o2 = t2 === 0 ? e2.join($e) : e2.slice(t2).join($e), s2 = a2.length;
  for (let e3 = 0; e3 < s2; e3++) {
    let t3 = a2[e3];
    if (t3.validator(o2)) return t3.classGroupId;
  }
}, it = (e2) => e2.slice(1, -1).indexOf(`:`) === -1 ? void 0 : (() => {
  let t2 = e2.slice(1, -1), n2 = t2.indexOf(`:`), r2 = t2.slice(0, n2);
  return r2 ? tt + r2 : void 0;
})(), at = (e2) => {
  let { theme: t2, classGroups: n2 } = e2;
  return ot(n2, t2);
}, ot = (e2, t2) => {
  let n2 = Qe();
  for (let r2 in e2) {
    let i2 = e2[r2];
    st(i2, n2, r2, t2);
  }
  return n2;
}, st = (e2, t2, n2, r2) => {
  let i2 = e2.length;
  for (let a2 = 0; a2 < i2; a2++) {
    let i3 = e2[a2];
    ct(i3, t2, n2, r2);
  }
}, ct = (e2, t2, n2, r2) => {
  if (typeof e2 == `string`) {
    lt(e2, t2, n2);
    return;
  }
  if (typeof e2 == `function`) {
    ut(e2, t2, n2, r2);
    return;
  }
  dt(e2, t2, n2, r2);
}, lt = (e2, t2, n2) => {
  let r2 = e2 === `` ? t2 : ft(t2, e2);
  r2.classGroupId = n2;
}, ut = (e2, t2, n2, r2) => {
  if (pt(e2)) {
    st(e2(r2), t2, n2, r2);
    return;
  }
  t2.validators === null && (t2.validators = []), t2.validators.push(Ze(n2, e2));
}, dt = (e2, t2, n2, r2) => {
  let i2 = Object.entries(e2), a2 = i2.length;
  for (let e3 = 0; e3 < a2; e3++) {
    let [a3, o2] = i2[e3];
    st(o2, ft(t2, a3), n2, r2);
  }
}, ft = (e2, t2) => {
  let n2 = e2, r2 = t2.split($e), i2 = r2.length;
  for (let e3 = 0; e3 < i2; e3++) {
    let t3 = r2[e3], i3 = n2.nextPart.get(t3);
    i3 || (i3 = Qe(), n2.nextPart.set(t3, i3)), n2 = i3;
  }
  return n2;
}, pt = (e2) => `isThemeGetter` in e2 && e2.isThemeGetter === true, mt = (e2) => {
  if (e2 < 1) return { get: () => void 0, set: () => {
  } };
  let t2 = 0, n2 = /* @__PURE__ */ Object.create(null), r2 = /* @__PURE__ */ Object.create(null), i2 = (i3, a2) => {
    n2[i3] = a2, t2++, t2 > e2 && (t2 = 0, r2 = n2, n2 = /* @__PURE__ */ Object.create(null));
  };
  return { get(e3) {
    let t3 = n2[e3];
    if (t3 !== void 0) return t3;
    if ((t3 = r2[e3]) !== void 0) return i2(e3, t3), t3;
  }, set(e3, t3) {
    e3 in n2 ? n2[e3] = t3 : i2(e3, t3);
  } };
}, ht = `!`, gt = `:`, _t = [], vt = (e2, t2, n2, r2, i2) => ({ modifiers: e2, hasImportantModifier: t2, baseClassName: n2, maybePostfixModifierPosition: r2, isExternal: i2 }), yt = (e2) => {
  let { prefix: t2, experimentalParseClassName: n2 } = e2, r2 = (e3) => {
    let t3 = [], n3 = 0, r3 = 0, i2 = 0, a2, o2 = e3.length;
    for (let s3 = 0; s3 < o2; s3++) {
      let o3 = e3[s3];
      if (n3 === 0 && r3 === 0) {
        if (o3 === gt) {
          t3.push(e3.slice(i2, s3)), i2 = s3 + 1;
          continue;
        }
        if (o3 === `/`) {
          a2 = s3;
          continue;
        }
      }
      o3 === `[` ? n3++ : o3 === `]` ? n3-- : o3 === `(` ? r3++ : o3 === `)` && r3--;
    }
    let s2 = t3.length === 0 ? e3 : e3.slice(i2), c2 = s2, l2 = false;
    s2.endsWith(ht) ? (c2 = s2.slice(0, -1), l2 = true) : s2.startsWith(ht) && (c2 = s2.slice(1), l2 = true);
    let u2 = a2 && a2 > i2 ? a2 - i2 : void 0;
    return vt(t3, l2, c2, u2);
  };
  if (t2) {
    let e3 = t2 + gt, n3 = r2;
    r2 = (t3) => t3.startsWith(e3) ? n3(t3.slice(e3.length)) : vt(_t, false, t3, void 0, true);
  }
  if (n2) {
    let e3 = r2;
    r2 = (t3) => n2({ className: t3, parseClassName: e3 });
  }
  return r2;
}, bt = (e2) => {
  let t2 = /* @__PURE__ */ new Map();
  return e2.orderSensitiveModifiers.forEach((e3, n2) => {
    t2.set(e3, 1e6 + n2);
  }), (e3) => {
    let n2 = [], r2 = [];
    for (let i2 = 0; i2 < e3.length; i2++) {
      let a2 = e3[i2], o2 = a2[0] === `[`, s2 = t2.has(a2);
      o2 || s2 ? (r2.length > 0 && (r2.sort(), n2.push(...r2), r2 = []), n2.push(a2)) : r2.push(a2);
    }
    return r2.length > 0 && (r2.sort(), n2.push(...r2)), n2;
  };
}, xt = (e2) => ({ cache: mt(e2.cacheSize), parseClassName: yt(e2), sortModifiers: bt(e2), postfixLookupClassGroupIds: St(e2), ...nt(e2) }), St = (e2) => {
  let t2 = /* @__PURE__ */ Object.create(null), n2 = e2.postfixLookupClassGroups;
  if (n2) for (let e3 = 0; e3 < n2.length; e3++) t2[n2[e3]] = true;
  return t2;
}, Ct = /\s+/, wt = (e2, t2) => {
  let { parseClassName: n2, getClassGroupId: r2, getConflictingClassGroupIds: i2, sortModifiers: a2, postfixLookupClassGroupIds: o2 } = t2, s2 = [], c2 = e2.trim().split(Ct), l2 = ``;
  for (let e3 = c2.length - 1; e3 >= 0; --e3) {
    let t3 = c2[e3], { isExternal: u2, modifiers: d2, hasImportantModifier: f2, baseClassName: p2, maybePostfixModifierPosition: m2 } = n2(t3);
    if (u2) {
      l2 = t3 + (l2.length > 0 ? ` ` + l2 : l2);
      continue;
    }
    let h2 = !!m2, g2;
    if (h2) {
      g2 = r2(p2.substring(0, m2));
      let e4 = g2 && o2[g2] ? r2(p2) : void 0;
      e4 && e4 !== g2 && (g2 = e4, h2 = false);
    } else g2 = r2(p2);
    if (!g2) {
      if (!h2) {
        l2 = t3 + (l2.length > 0 ? ` ` + l2 : l2);
        continue;
      }
      if (g2 = r2(p2), !g2) {
        l2 = t3 + (l2.length > 0 ? ` ` + l2 : l2);
        continue;
      }
      h2 = false;
    }
    let _2 = d2.length === 0 ? `` : d2.length === 1 ? d2[0] : a2(d2).join(`:`), v2 = f2 ? _2 + ht : _2, y2 = v2 + g2;
    if (s2.indexOf(y2) > -1) continue;
    s2.push(y2);
    let b2 = i2(g2, h2);
    for (let e4 = 0; e4 < b2.length; ++e4) {
      let t4 = b2[e4];
      s2.push(v2 + t4);
    }
    l2 = t3 + (l2.length > 0 ? ` ` + l2 : l2);
  }
  return l2;
}, Tt = (...e2) => {
  let t2 = 0, n2, r2, i2 = ``;
  for (; t2 < e2.length; ) (n2 = e2[t2++]) && (r2 = Et(n2)) && (i2 && (i2 += ` `), i2 += r2);
  return i2;
}, Et = (e2) => {
  if (typeof e2 == `string`) return e2;
  let t2, n2 = ``;
  for (let r2 = 0; r2 < e2.length; r2++) e2[r2] && (t2 = Et(e2[r2])) && (n2 && (n2 += ` `), n2 += t2);
  return n2;
}, Dt = (e2, ...t2) => {
  let n2, r2, i2, a2, o2 = (o3) => (n2 = xt(t2.reduce((e3, t3) => t3(e3), e2())), r2 = n2.cache.get, i2 = n2.cache.set, a2 = s2, s2(o3)), s2 = (e3) => {
    let t3 = r2(e3);
    if (t3) return t3;
    let a3 = wt(e3, n2);
    return i2(e3, a3), a3;
  };
  return a2 = o2, (...e3) => a2(Tt(...e3));
}, Ot = [], N = (e2) => {
  let t2 = (t3) => t3[e2] || Ot;
  return t2.isThemeGetter = true, t2;
}, kt = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, At = /^\((?:(\w[\w-]*):)?(.+)\)$/i, jt = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Mt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Nt = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Pt = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Ft = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, It = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Lt = (e2) => jt.test(e2), P = (e2) => !!e2 && !Number.isNaN(Number(e2)), Rt = (e2) => !!e2 && Number.isInteger(Number(e2)), zt = (e2) => e2.endsWith(`%`) && P(e2.slice(0, -1)), Bt = (e2) => Mt.test(e2), Vt = () => true, Ht = (e2) => Nt.test(e2) && !Pt.test(e2), Ut = () => false, Wt = (e2) => Ft.test(e2), Gt = (e2) => It.test(e2), Kt = (e2) => !F(e2) && !I(e2), qt = (e2) => e2.startsWith(`@container`) && (e2[10] === `/` && e2[11] !== void 0 || e2[11] === `s` && e2[16] !== void 0 && e2.startsWith(`-size/`, 10) || e2[11] === `n` && e2[18] !== void 0 && e2.startsWith(`-normal/`, 10)), Jt = (e2) => un(e2, mn, Ut), F = (e2) => kt.test(e2), Yt = (e2) => un(e2, hn, Ht), Xt = (e2) => un(e2, gn, P), Zt = (e2) => un(e2, vn, Vt), Qt = (e2) => un(e2, _n, Ut), $t = (e2) => un(e2, fn, Ut), en = (e2) => un(e2, pn, Gt), tn = (e2) => un(e2, yn, Wt), I = (e2) => At.test(e2), nn = (e2) => dn(e2, hn), rn = (e2) => dn(e2, _n), an = (e2) => dn(e2, fn), on = (e2) => dn(e2, mn), sn = (e2) => dn(e2, pn), cn = (e2) => dn(e2, yn, true), ln = (e2) => dn(e2, vn, true), un = (e2, t2, n2) => {
  let r2 = kt.exec(e2);
  return r2 ? r2[1] ? t2(r2[1]) : n2(r2[2]) : false;
}, dn = (e2, t2, n2 = false) => {
  let r2 = At.exec(e2);
  return r2 ? r2[1] ? t2(r2[1]) : n2 : false;
}, fn = (e2) => e2 === `position` || e2 === `percentage`, pn = (e2) => e2 === `image` || e2 === `url`, mn = (e2) => e2 === `length` || e2 === `size` || e2 === `bg-size`, hn = (e2) => e2 === `length`, gn = (e2) => e2 === `number`, _n = (e2) => e2 === `family-name`, vn = (e2) => e2 === `number` || e2 === `weight`, yn = (e2) => e2 === `shadow`, bn = Dt(() => {
  let e2 = N(`color`), t2 = N(`font`), n2 = N(`text`), r2 = N(`font-weight`), i2 = N(`tracking`), a2 = N(`leading`), o2 = N(`breakpoint`), s2 = N(`container`), c2 = N(`spacing`), l2 = N(`radius`), u2 = N(`shadow`), d2 = N(`inset-shadow`), f2 = N(`text-shadow`), p2 = N(`drop-shadow`), m2 = N(`blur`), h2 = N(`perspective`), g2 = N(`aspect`), _2 = N(`ease`), v2 = N(`animate`), y2 = () => [`auto`, `avoid`, `all`, `avoid-page`, `page`, `left`, `right`, `column`], b2 = () => [`center`, `top`, `bottom`, `left`, `right`, `top-left`, `left-top`, `top-right`, `right-top`, `bottom-right`, `right-bottom`, `bottom-left`, `left-bottom`], x2 = () => [...b2(), I, F], ee2 = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`], S2 = () => [`auto`, `contain`, `none`], C2 = () => [I, F, c2], te2 = () => [Lt, `full`, `auto`, ...C2()], ne2 = () => [Rt, `none`, `subgrid`, I, F], w2 = () => [`auto`, { span: [`full`, Rt, I, F] }, Rt, I, F], T2 = () => [Rt, `auto`, I, F], re2 = () => [`auto`, `min`, `max`, `fr`, I, F], ie2 = () => [`start`, `end`, `center`, `between`, `around`, `evenly`, `stretch`, `baseline`, `center-safe`, `end-safe`], E2 = () => [`start`, `end`, `center`, `stretch`, `center-safe`, `end-safe`], ae2 = () => [`auto`, ...C2()], oe2 = () => [Lt, `auto`, `full`, `dvw`, `dvh`, `lvw`, `lvh`, `svw`, `svh`, `min`, `max`, `fit`, ...C2()], se2 = () => [Lt, `screen`, `full`, `dvw`, `lvw`, `svw`, `min`, `max`, `fit`, ...C2()], ce2 = () => [Lt, `screen`, `full`, `lh`, `dvh`, `lvh`, `svh`, `min`, `max`, `fit`, ...C2()], D2 = () => [e2, I, F], O2 = () => [...b2(), an, $t, { position: [I, F] }], le2 = () => [`no-repeat`, { repeat: [``, `x`, `y`, `space`, `round`] }], ue2 = () => [`auto`, `cover`, `contain`, on, Jt, { size: [I, F] }], de2 = () => [zt, nn, Yt], k2 = () => [``, `none`, `full`, l2, I, F], A2 = () => [``, P, nn, Yt], j2 = () => [`solid`, `dashed`, `dotted`, `double`], fe2 = () => [`normal`, `multiply`, `screen`, `overlay`, `darken`, `lighten`, `color-dodge`, `color-burn`, `hard-light`, `soft-light`, `difference`, `exclusion`, `hue`, `saturation`, `color`, `luminosity`], M2 = () => [P, zt, an, $t], pe2 = () => [``, `none`, m2, I, F], me2 = () => [`none`, P, I, F], he2 = () => [`none`, P, I, F], ge2 = () => [P, I, F], _e2 = () => [Lt, `full`, ...C2()];
  return { cacheSize: 500, theme: { animate: [`spin`, `ping`, `pulse`, `bounce`], aspect: [`video`], blur: [Bt], breakpoint: [Bt], color: [Vt], container: [Bt], "drop-shadow": [Bt], ease: [`in`, `out`, `in-out`], font: [Kt], "font-weight": [`thin`, `extralight`, `light`, `normal`, `medium`, `semibold`, `bold`, `extrabold`, `black`], "inset-shadow": [Bt], leading: [`none`, `tight`, `snug`, `normal`, `relaxed`, `loose`], perspective: [`dramatic`, `near`, `normal`, `midrange`, `distant`, `none`], radius: [Bt], shadow: [Bt], spacing: [`px`, P], text: [Bt], "text-shadow": [Bt], tracking: [`tighter`, `tight`, `normal`, `wide`, `wider`, `widest`] }, classGroups: { aspect: [{ aspect: [`auto`, `square`, Lt, F, I, g2] }], container: [`container`], "container-type": [{ "@container": [``, `normal`, `size`, I, F] }], "container-named": [qt], columns: [{ columns: [P, F, I, s2] }], "break-after": [{ "break-after": y2() }], "break-before": [{ "break-before": y2() }], "break-inside": [{ "break-inside": [`auto`, `avoid`, `avoid-page`, `avoid-column`] }], "box-decoration": [{ "box-decoration": [`slice`, `clone`] }], box: [{ box: [`border`, `content`] }], display: [`block`, `inline-block`, `inline`, `flex`, `inline-flex`, `table`, `inline-table`, `table-caption`, `table-cell`, `table-column`, `table-column-group`, `table-footer-group`, `table-header-group`, `table-row-group`, `table-row`, `flow-root`, `grid`, `inline-grid`, `contents`, `list-item`, `hidden`], sr: [`sr-only`, `not-sr-only`], float: [{ float: [`right`, `left`, `none`, `start`, `end`] }], clear: [{ clear: [`left`, `right`, `both`, `none`, `start`, `end`] }], isolation: [`isolate`, `isolation-auto`], "object-fit": [{ object: [`contain`, `cover`, `fill`, `none`, `scale-down`] }], "object-position": [{ object: x2() }], overflow: [{ overflow: ee2() }], "overflow-x": [{ "overflow-x": ee2() }], "overflow-y": [{ "overflow-y": ee2() }], overscroll: [{ overscroll: S2() }], "overscroll-x": [{ "overscroll-x": S2() }], "overscroll-y": [{ "overscroll-y": S2() }], position: [`static`, `fixed`, `absolute`, `relative`, `sticky`], inset: [{ inset: te2() }], "inset-x": [{ "inset-x": te2() }], "inset-y": [{ "inset-y": te2() }], start: [{ "inset-s": te2(), start: te2() }], end: [{ "inset-e": te2(), end: te2() }], "inset-bs": [{ "inset-bs": te2() }], "inset-be": [{ "inset-be": te2() }], top: [{ top: te2() }], right: [{ right: te2() }], bottom: [{ bottom: te2() }], left: [{ left: te2() }], visibility: [`visible`, `invisible`, `collapse`], z: [{ z: [Rt, `auto`, I, F] }], basis: [{ basis: [Lt, `full`, `auto`, s2, ...C2()] }], "flex-direction": [{ flex: [`row`, `row-reverse`, `col`, `col-reverse`] }], "flex-wrap": [{ flex: [`nowrap`, `wrap`, `wrap-reverse`] }], flex: [{ flex: [P, Lt, `auto`, `initial`, `none`, F] }], grow: [{ grow: [``, P, I, F] }], shrink: [{ shrink: [``, P, I, F] }], order: [{ order: [Rt, `first`, `last`, `none`, I, F] }], "grid-cols": [{ "grid-cols": ne2() }], "col-start-end": [{ col: w2() }], "col-start": [{ "col-start": T2() }], "col-end": [{ "col-end": T2() }], "grid-rows": [{ "grid-rows": ne2() }], "row-start-end": [{ row: w2() }], "row-start": [{ "row-start": T2() }], "row-end": [{ "row-end": T2() }], "grid-flow": [{ "grid-flow": [`row`, `col`, `dense`, `row-dense`, `col-dense`] }], "auto-cols": [{ "auto-cols": re2() }], "auto-rows": [{ "auto-rows": re2() }], gap: [{ gap: C2() }], "gap-x": [{ "gap-x": C2() }], "gap-y": [{ "gap-y": C2() }], "justify-content": [{ justify: [...ie2(), `normal`] }], "justify-items": [{ "justify-items": [...E2(), `normal`] }], "justify-self": [{ "justify-self": [`auto`, ...E2()] }], "align-content": [{ content: [`normal`, ...ie2()] }], "align-items": [{ items: [...E2(), { baseline: [``, `last`] }] }], "align-self": [{ self: [`auto`, ...E2(), { baseline: [``, `last`] }] }], "place-content": [{ "place-content": ie2() }], "place-items": [{ "place-items": [...E2(), `baseline`] }], "place-self": [{ "place-self": [`auto`, ...E2()] }], p: [{ p: C2() }], px: [{ px: C2() }], py: [{ py: C2() }], ps: [{ ps: C2() }], pe: [{ pe: C2() }], pbs: [{ pbs: C2() }], pbe: [{ pbe: C2() }], pt: [{ pt: C2() }], pr: [{ pr: C2() }], pb: [{ pb: C2() }], pl: [{ pl: C2() }], m: [{ m: ae2() }], mx: [{ mx: ae2() }], my: [{ my: ae2() }], ms: [{ ms: ae2() }], me: [{ me: ae2() }], mbs: [{ mbs: ae2() }], mbe: [{ mbe: ae2() }], mt: [{ mt: ae2() }], mr: [{ mr: ae2() }], mb: [{ mb: ae2() }], ml: [{ ml: ae2() }], "space-x": [{ "space-x": C2() }], "space-x-reverse": [`space-x-reverse`], "space-y": [{ "space-y": C2() }], "space-y-reverse": [`space-y-reverse`], size: [{ size: oe2() }], "inline-size": [{ inline: [`auto`, ...se2()] }], "min-inline-size": [{ "min-inline": [`auto`, ...se2()] }], "max-inline-size": [{ "max-inline": [`none`, ...se2()] }], "block-size": [{ block: [`auto`, ...ce2()] }], "min-block-size": [{ "min-block": [`auto`, ...ce2()] }], "max-block-size": [{ "max-block": [`none`, ...ce2()] }], w: [{ w: [s2, `screen`, ...oe2()] }], "min-w": [{ "min-w": [s2, `screen`, `none`, ...oe2()] }], "max-w": [{ "max-w": [s2, `screen`, `none`, `prose`, { screen: [o2] }, ...oe2()] }], h: [{ h: [`screen`, `lh`, ...oe2()] }], "min-h": [{ "min-h": [`screen`, `lh`, `none`, ...oe2()] }], "max-h": [{ "max-h": [`screen`, `lh`, ...oe2()] }], "font-size": [{ text: [`base`, n2, nn, Yt] }], "font-smoothing": [`antialiased`, `subpixel-antialiased`], "font-style": [`italic`, `not-italic`], "font-weight": [{ font: [r2, ln, Zt] }], "font-stretch": [{ "font-stretch": [`ultra-condensed`, `extra-condensed`, `condensed`, `semi-condensed`, `normal`, `semi-expanded`, `expanded`, `extra-expanded`, `ultra-expanded`, zt, F] }], "font-family": [{ font: [rn, Qt, t2] }], "font-features": [{ "font-features": [F] }], "fvn-normal": [`normal-nums`], "fvn-ordinal": [`ordinal`], "fvn-slashed-zero": [`slashed-zero`], "fvn-figure": [`lining-nums`, `oldstyle-nums`], "fvn-spacing": [`proportional-nums`, `tabular-nums`], "fvn-fraction": [`diagonal-fractions`, `stacked-fractions`], tracking: [{ tracking: [i2, I, F] }], "line-clamp": [{ "line-clamp": [P, `none`, I, Xt] }], leading: [{ leading: [a2, ...C2()] }], "list-image": [{ "list-image": [`none`, I, F] }], "list-style-position": [{ list: [`inside`, `outside`] }], "list-style-type": [{ list: [`disc`, `decimal`, `none`, I, F] }], "text-alignment": [{ text: [`left`, `center`, `right`, `justify`, `start`, `end`] }], "placeholder-color": [{ placeholder: D2() }], "text-color": [{ text: D2() }], "text-decoration": [`underline`, `overline`, `line-through`, `no-underline`], "text-decoration-style": [{ decoration: [...j2(), `wavy`] }], "text-decoration-thickness": [{ decoration: [P, `from-font`, `auto`, I, Yt] }], "text-decoration-color": [{ decoration: D2() }], "underline-offset": [{ "underline-offset": [P, `auto`, I, F] }], "text-transform": [`uppercase`, `lowercase`, `capitalize`, `normal-case`], "text-overflow": [`truncate`, `text-ellipsis`, `text-clip`], "text-wrap": [{ text: [`wrap`, `nowrap`, `balance`, `pretty`] }], indent: [{ indent: C2() }], "tab-size": [{ tab: [Rt, I, F] }], "vertical-align": [{ align: [`baseline`, `top`, `middle`, `bottom`, `text-top`, `text-bottom`, `sub`, `super`, I, F] }], whitespace: [{ whitespace: [`normal`, `nowrap`, `pre`, `pre-line`, `pre-wrap`, `break-spaces`] }], break: [{ break: [`normal`, `words`, `all`, `keep`] }], wrap: [{ wrap: [`break-word`, `anywhere`, `normal`] }], hyphens: [{ hyphens: [`none`, `manual`, `auto`] }], content: [{ content: [`none`, I, F] }], "bg-attachment": [{ bg: [`fixed`, `local`, `scroll`] }], "bg-clip": [{ "bg-clip": [`border`, `padding`, `content`, `text`] }], "bg-origin": [{ "bg-origin": [`border`, `padding`, `content`] }], "bg-position": [{ bg: O2() }], "bg-repeat": [{ bg: le2() }], "bg-size": [{ bg: ue2() }], "bg-image": [{ bg: [`none`, { linear: [{ to: [`t`, `tr`, `r`, `br`, `b`, `bl`, `l`, `tl`] }, Rt, I, F], radial: [``, I, F], conic: [Rt, I, F] }, sn, en] }], "bg-color": [{ bg: D2() }], "gradient-from-pos": [{ from: de2() }], "gradient-via-pos": [{ via: de2() }], "gradient-to-pos": [{ to: de2() }], "gradient-from": [{ from: D2() }], "gradient-via": [{ via: D2() }], "gradient-to": [{ to: D2() }], rounded: [{ rounded: k2() }], "rounded-s": [{ "rounded-s": k2() }], "rounded-e": [{ "rounded-e": k2() }], "rounded-t": [{ "rounded-t": k2() }], "rounded-r": [{ "rounded-r": k2() }], "rounded-b": [{ "rounded-b": k2() }], "rounded-l": [{ "rounded-l": k2() }], "rounded-ss": [{ "rounded-ss": k2() }], "rounded-se": [{ "rounded-se": k2() }], "rounded-ee": [{ "rounded-ee": k2() }], "rounded-es": [{ "rounded-es": k2() }], "rounded-tl": [{ "rounded-tl": k2() }], "rounded-tr": [{ "rounded-tr": k2() }], "rounded-br": [{ "rounded-br": k2() }], "rounded-bl": [{ "rounded-bl": k2() }], "border-w": [{ border: A2() }], "border-w-x": [{ "border-x": A2() }], "border-w-y": [{ "border-y": A2() }], "border-w-s": [{ "border-s": A2() }], "border-w-e": [{ "border-e": A2() }], "border-w-bs": [{ "border-bs": A2() }], "border-w-be": [{ "border-be": A2() }], "border-w-t": [{ "border-t": A2() }], "border-w-r": [{ "border-r": A2() }], "border-w-b": [{ "border-b": A2() }], "border-w-l": [{ "border-l": A2() }], "divide-x": [{ "divide-x": A2() }], "divide-x-reverse": [`divide-x-reverse`], "divide-y": [{ "divide-y": A2() }], "divide-y-reverse": [`divide-y-reverse`], "border-style": [{ border: [...j2(), `hidden`, `none`] }], "divide-style": [{ divide: [...j2(), `hidden`, `none`] }], "border-color": [{ border: D2() }], "border-color-x": [{ "border-x": D2() }], "border-color-y": [{ "border-y": D2() }], "border-color-s": [{ "border-s": D2() }], "border-color-e": [{ "border-e": D2() }], "border-color-bs": [{ "border-bs": D2() }], "border-color-be": [{ "border-be": D2() }], "border-color-t": [{ "border-t": D2() }], "border-color-r": [{ "border-r": D2() }], "border-color-b": [{ "border-b": D2() }], "border-color-l": [{ "border-l": D2() }], "divide-color": [{ divide: D2() }], "outline-style": [{ outline: [...j2(), `none`, `hidden`] }], "outline-offset": [{ "outline-offset": [P, I, F] }], "outline-w": [{ outline: [``, P, nn, Yt] }], "outline-color": [{ outline: D2() }], shadow: [{ shadow: [``, `none`, u2, cn, tn] }], "shadow-color": [{ shadow: D2() }], "inset-shadow": [{ "inset-shadow": [`none`, d2, cn, tn] }], "inset-shadow-color": [{ "inset-shadow": D2() }], "ring-w": [{ ring: A2() }], "ring-w-inset": [`ring-inset`], "ring-color": [{ ring: D2() }], "ring-offset-w": [{ "ring-offset": [P, Yt] }], "ring-offset-color": [{ "ring-offset": D2() }], "inset-ring-w": [{ "inset-ring": A2() }], "inset-ring-color": [{ "inset-ring": D2() }], "text-shadow": [{ "text-shadow": [`none`, f2, cn, tn] }], "text-shadow-color": [{ "text-shadow": D2() }], opacity: [{ opacity: [P, I, F] }], "mix-blend": [{ "mix-blend": [...fe2(), `plus-darker`, `plus-lighter`] }], "bg-blend": [{ "bg-blend": fe2() }], "mask-clip": [{ "mask-clip": [`border`, `padding`, `content`, `fill`, `stroke`, `view`] }, `mask-no-clip`], "mask-composite": [{ mask: [`add`, `subtract`, `intersect`, `exclude`] }], "mask-image-linear-pos": [{ "mask-linear": [P] }], "mask-image-linear-from-pos": [{ "mask-linear-from": M2() }], "mask-image-linear-to-pos": [{ "mask-linear-to": M2() }], "mask-image-linear-from-color": [{ "mask-linear-from": D2() }], "mask-image-linear-to-color": [{ "mask-linear-to": D2() }], "mask-image-t-from-pos": [{ "mask-t-from": M2() }], "mask-image-t-to-pos": [{ "mask-t-to": M2() }], "mask-image-t-from-color": [{ "mask-t-from": D2() }], "mask-image-t-to-color": [{ "mask-t-to": D2() }], "mask-image-r-from-pos": [{ "mask-r-from": M2() }], "mask-image-r-to-pos": [{ "mask-r-to": M2() }], "mask-image-r-from-color": [{ "mask-r-from": D2() }], "mask-image-r-to-color": [{ "mask-r-to": D2() }], "mask-image-b-from-pos": [{ "mask-b-from": M2() }], "mask-image-b-to-pos": [{ "mask-b-to": M2() }], "mask-image-b-from-color": [{ "mask-b-from": D2() }], "mask-image-b-to-color": [{ "mask-b-to": D2() }], "mask-image-l-from-pos": [{ "mask-l-from": M2() }], "mask-image-l-to-pos": [{ "mask-l-to": M2() }], "mask-image-l-from-color": [{ "mask-l-from": D2() }], "mask-image-l-to-color": [{ "mask-l-to": D2() }], "mask-image-x-from-pos": [{ "mask-x-from": M2() }], "mask-image-x-to-pos": [{ "mask-x-to": M2() }], "mask-image-x-from-color": [{ "mask-x-from": D2() }], "mask-image-x-to-color": [{ "mask-x-to": D2() }], "mask-image-y-from-pos": [{ "mask-y-from": M2() }], "mask-image-y-to-pos": [{ "mask-y-to": M2() }], "mask-image-y-from-color": [{ "mask-y-from": D2() }], "mask-image-y-to-color": [{ "mask-y-to": D2() }], "mask-image-radial": [{ "mask-radial": [I, F] }], "mask-image-radial-from-pos": [{ "mask-radial-from": M2() }], "mask-image-radial-to-pos": [{ "mask-radial-to": M2() }], "mask-image-radial-from-color": [{ "mask-radial-from": D2() }], "mask-image-radial-to-color": [{ "mask-radial-to": D2() }], "mask-image-radial-shape": [{ "mask-radial": [`circle`, `ellipse`] }], "mask-image-radial-size": [{ "mask-radial": [{ closest: [`side`, `corner`], farthest: [`side`, `corner`] }] }], "mask-image-radial-pos": [{ "mask-radial-at": b2() }], "mask-image-conic-pos": [{ "mask-conic": [P] }], "mask-image-conic-from-pos": [{ "mask-conic-from": M2() }], "mask-image-conic-to-pos": [{ "mask-conic-to": M2() }], "mask-image-conic-from-color": [{ "mask-conic-from": D2() }], "mask-image-conic-to-color": [{ "mask-conic-to": D2() }], "mask-mode": [{ mask: [`alpha`, `luminance`, `match`] }], "mask-origin": [{ "mask-origin": [`border`, `padding`, `content`, `fill`, `stroke`, `view`] }], "mask-position": [{ mask: O2() }], "mask-repeat": [{ mask: le2() }], "mask-size": [{ mask: ue2() }], "mask-type": [{ "mask-type": [`alpha`, `luminance`] }], "mask-image": [{ mask: [`none`, I, F] }], filter: [{ filter: [``, `none`, I, F] }], blur: [{ blur: pe2() }], brightness: [{ brightness: [P, I, F] }], contrast: [{ contrast: [P, I, F] }], "drop-shadow": [{ "drop-shadow": [``, `none`, p2, cn, tn] }], "drop-shadow-color": [{ "drop-shadow": D2() }], grayscale: [{ grayscale: [``, P, I, F] }], "hue-rotate": [{ "hue-rotate": [P, I, F] }], invert: [{ invert: [``, P, I, F] }], saturate: [{ saturate: [P, I, F] }], sepia: [{ sepia: [``, P, I, F] }], "backdrop-filter": [{ "backdrop-filter": [``, `none`, I, F] }], "backdrop-blur": [{ "backdrop-blur": pe2() }], "backdrop-brightness": [{ "backdrop-brightness": [P, I, F] }], "backdrop-contrast": [{ "backdrop-contrast": [P, I, F] }], "backdrop-grayscale": [{ "backdrop-grayscale": [``, P, I, F] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [P, I, F] }], "backdrop-invert": [{ "backdrop-invert": [``, P, I, F] }], "backdrop-opacity": [{ "backdrop-opacity": [P, I, F] }], "backdrop-saturate": [{ "backdrop-saturate": [P, I, F] }], "backdrop-sepia": [{ "backdrop-sepia": [``, P, I, F] }], "border-collapse": [{ border: [`collapse`, `separate`] }], "border-spacing": [{ "border-spacing": C2() }], "border-spacing-x": [{ "border-spacing-x": C2() }], "border-spacing-y": [{ "border-spacing-y": C2() }], "table-layout": [{ table: [`auto`, `fixed`] }], caption: [{ caption: [`top`, `bottom`] }], transition: [{ transition: [``, `all`, `colors`, `opacity`, `shadow`, `transform`, `none`, I, F] }], "transition-behavior": [{ transition: [`normal`, `discrete`] }], duration: [{ duration: [P, `initial`, I, F] }], ease: [{ ease: [`linear`, `initial`, _2, I, F] }], delay: [{ delay: [P, I, F] }], animate: [{ animate: [`none`, v2, I, F] }], backface: [{ backface: [`hidden`, `visible`] }], perspective: [{ perspective: [h2, I, F] }], "perspective-origin": [{ "perspective-origin": x2() }], rotate: [{ rotate: me2() }], "rotate-x": [{ "rotate-x": me2() }], "rotate-y": [{ "rotate-y": me2() }], "rotate-z": [{ "rotate-z": me2() }], scale: [{ scale: he2() }], "scale-x": [{ "scale-x": he2() }], "scale-y": [{ "scale-y": he2() }], "scale-z": [{ "scale-z": he2() }], "scale-3d": [`scale-3d`], skew: [{ skew: ge2() }], "skew-x": [{ "skew-x": ge2() }], "skew-y": [{ "skew-y": ge2() }], transform: [{ transform: [I, F, ``, `none`, `gpu`, `cpu`] }], "transform-origin": [{ origin: x2() }], "transform-style": [{ transform: [`3d`, `flat`] }], translate: [{ translate: _e2() }], "translate-x": [{ "translate-x": _e2() }], "translate-y": [{ "translate-y": _e2() }], "translate-z": [{ "translate-z": _e2() }], "translate-none": [`translate-none`], zoom: [{ zoom: [Rt, I, F] }], accent: [{ accent: D2() }], appearance: [{ appearance: [`none`, `auto`] }], "caret-color": [{ caret: D2() }], "color-scheme": [{ scheme: [`normal`, `dark`, `light`, `light-dark`, `only-dark`, `only-light`] }], cursor: [{ cursor: [`auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `not-allowed`, `none`, `context-menu`, `progress`, `cell`, `crosshair`, `vertical-text`, `alias`, `copy`, `no-drop`, `grab`, `grabbing`, `all-scroll`, `col-resize`, `row-resize`, `n-resize`, `e-resize`, `s-resize`, `w-resize`, `ne-resize`, `nw-resize`, `se-resize`, `sw-resize`, `ew-resize`, `ns-resize`, `nesw-resize`, `nwse-resize`, `zoom-in`, `zoom-out`, I, F] }], "field-sizing": [{ "field-sizing": [`fixed`, `content`] }], "pointer-events": [{ "pointer-events": [`auto`, `none`] }], resize: [{ resize: [`none`, ``, `y`, `x`] }], "scroll-behavior": [{ scroll: [`auto`, `smooth`] }], "scrollbar-thumb-color": [{ "scrollbar-thumb": D2() }], "scrollbar-track-color": [{ "scrollbar-track": D2() }], "scrollbar-gutter": [{ "scrollbar-gutter": [`auto`, `stable`, `both`] }], "scrollbar-w": [{ scrollbar: [`auto`, `thin`, `none`] }], "scroll-m": [{ "scroll-m": C2() }], "scroll-mx": [{ "scroll-mx": C2() }], "scroll-my": [{ "scroll-my": C2() }], "scroll-ms": [{ "scroll-ms": C2() }], "scroll-me": [{ "scroll-me": C2() }], "scroll-mbs": [{ "scroll-mbs": C2() }], "scroll-mbe": [{ "scroll-mbe": C2() }], "scroll-mt": [{ "scroll-mt": C2() }], "scroll-mr": [{ "scroll-mr": C2() }], "scroll-mb": [{ "scroll-mb": C2() }], "scroll-ml": [{ "scroll-ml": C2() }], "scroll-p": [{ "scroll-p": C2() }], "scroll-px": [{ "scroll-px": C2() }], "scroll-py": [{ "scroll-py": C2() }], "scroll-ps": [{ "scroll-ps": C2() }], "scroll-pe": [{ "scroll-pe": C2() }], "scroll-pbs": [{ "scroll-pbs": C2() }], "scroll-pbe": [{ "scroll-pbe": C2() }], "scroll-pt": [{ "scroll-pt": C2() }], "scroll-pr": [{ "scroll-pr": C2() }], "scroll-pb": [{ "scroll-pb": C2() }], "scroll-pl": [{ "scroll-pl": C2() }], "snap-align": [{ snap: [`start`, `end`, `center`, `align-none`] }], "snap-stop": [{ snap: [`normal`, `always`] }], "snap-type": [{ snap: [`none`, `x`, `y`, `both`] }], "snap-strictness": [{ snap: [`mandatory`, `proximity`] }], touch: [{ touch: [`auto`, `none`, `manipulation`] }], "touch-x": [{ "touch-pan": [`x`, `left`, `right`] }], "touch-y": [{ "touch-pan": [`y`, `up`, `down`] }], "touch-pz": [`touch-pinch-zoom`], select: [{ select: [`none`, `text`, `all`, `auto`] }], "will-change": [{ "will-change": [`auto`, `scroll`, `contents`, `transform`, I, F] }], fill: [{ fill: [`none`, ...D2()] }], "stroke-w": [{ stroke: [P, nn, Yt, Xt] }], stroke: [{ stroke: [`none`, ...D2()] }], "forced-color-adjust": [{ "forced-color-adjust": [`auto`, `none`] }] }, conflictingClassGroups: { "container-named": [`container-type`], overflow: [`overflow-x`, `overflow-y`], overscroll: [`overscroll-x`, `overscroll-y`], inset: [`inset-x`, `inset-y`, `inset-bs`, `inset-be`, `start`, `end`, `top`, `right`, `bottom`, `left`], "inset-x": [`right`, `left`], "inset-y": [`top`, `bottom`], flex: [`basis`, `grow`, `shrink`], gap: [`gap-x`, `gap-y`], p: [`px`, `py`, `ps`, `pe`, `pbs`, `pbe`, `pt`, `pr`, `pb`, `pl`], px: [`pr`, `pl`], py: [`pt`, `pb`], m: [`mx`, `my`, `ms`, `me`, `mbs`, `mbe`, `mt`, `mr`, `mb`, `ml`], mx: [`mr`, `ml`], my: [`mt`, `mb`], size: [`w`, `h`], "font-size": [`leading`], "fvn-normal": [`fvn-ordinal`, `fvn-slashed-zero`, `fvn-figure`, `fvn-spacing`, `fvn-fraction`], "fvn-ordinal": [`fvn-normal`], "fvn-slashed-zero": [`fvn-normal`], "fvn-figure": [`fvn-normal`], "fvn-spacing": [`fvn-normal`], "fvn-fraction": [`fvn-normal`], "line-clamp": [`display`, `overflow`], rounded: [`rounded-s`, `rounded-e`, `rounded-t`, `rounded-r`, `rounded-b`, `rounded-l`, `rounded-ss`, `rounded-se`, `rounded-ee`, `rounded-es`, `rounded-tl`, `rounded-tr`, `rounded-br`, `rounded-bl`], "rounded-s": [`rounded-ss`, `rounded-es`], "rounded-e": [`rounded-se`, `rounded-ee`], "rounded-t": [`rounded-tl`, `rounded-tr`], "rounded-r": [`rounded-tr`, `rounded-br`], "rounded-b": [`rounded-br`, `rounded-bl`], "rounded-l": [`rounded-tl`, `rounded-bl`], "border-spacing": [`border-spacing-x`, `border-spacing-y`], "border-w": [`border-w-x`, `border-w-y`, `border-w-s`, `border-w-e`, `border-w-bs`, `border-w-be`, `border-w-t`, `border-w-r`, `border-w-b`, `border-w-l`], "border-w-x": [`border-w-r`, `border-w-l`], "border-w-y": [`border-w-t`, `border-w-b`], "border-color": [`border-color-x`, `border-color-y`, `border-color-s`, `border-color-e`, `border-color-bs`, `border-color-be`, `border-color-t`, `border-color-r`, `border-color-b`, `border-color-l`], "border-color-x": [`border-color-r`, `border-color-l`], "border-color-y": [`border-color-t`, `border-color-b`], translate: [`translate-x`, `translate-y`, `translate-none`], "translate-none": [`translate`, `translate-x`, `translate-y`, `translate-z`], "scroll-m": [`scroll-mx`, `scroll-my`, `scroll-ms`, `scroll-me`, `scroll-mbs`, `scroll-mbe`, `scroll-mt`, `scroll-mr`, `scroll-mb`, `scroll-ml`], "scroll-mx": [`scroll-mr`, `scroll-ml`], "scroll-my": [`scroll-mt`, `scroll-mb`], "scroll-p": [`scroll-px`, `scroll-py`, `scroll-ps`, `scroll-pe`, `scroll-pbs`, `scroll-pbe`, `scroll-pt`, `scroll-pr`, `scroll-pb`, `scroll-pl`], "scroll-px": [`scroll-pr`, `scroll-pl`], "scroll-py": [`scroll-pt`, `scroll-pb`], touch: [`touch-x`, `touch-y`, `touch-pz`], "touch-x": [`touch`], "touch-y": [`touch`], "touch-pz": [`touch`] }, conflictingClassGroupModifiers: { "font-size": [`leading`] }, postfixLookupClassGroups: [`container-type`], orderSensitiveModifiers: [`*`, `**`, `after`, `backdrop`, `before`, `details-content`, `file`, `first-letter`, `first-line`, `marker`, `placeholder`, `selection`] };
});
function xn(...e2) {
  return bn(Ce(e2));
}
var L = Ye(), Sn = Ee(`inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`, { variants: { variant: { default: `bg-primary text-primary-foreground hover:bg-primary/90`, destructive: `bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40`, outline: `border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50`, secondary: `bg-secondary text-secondary-foreground hover:bg-secondary/80`, ghost: `hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50`, link: `text-primary underline-offset-4 hover:underline` }, size: { default: `h-9 px-4 py-2 has-[>svg]:px-3`, xs: `h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3`, sm: `h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5`, lg: `h-10 rounded-md px-6 has-[>svg]:px-4`, icon: `size-9 tap tap-9`, "icon-xs": `size-6 rounded-md [&_svg:not([class*='size-'])]:size-3`, "icon-sm": `size-8`, "icon-lg": `size-10` } }, defaultVariants: { variant: `default`, size: `default` } });
function Cn({ className: e2, variant: t2 = `default`, size: n2 = `default`, asChild: r2 = false, ...i2 }) {
  let a2 = r2 ? Fe : `button`;
  return (0, L.jsx)(a2, { "data-slot": `button`, "data-variant": t2, "data-size": n2, className: xn(Sn({ variant: t2, size: n2, className: e2 })), ...i2 });
}
var wn = [{ value: `classic`, label: `\u7ECF\u5178`, hint: `\u901F\u7387\u4E0E\u603B\u91CF\u5404\u4E00\u884C\uFF0C\u5E95\u90E8\u662F 2\xD72 \u56DB\u683C\uFF1B\u5EF6\u8FDF\u6536\u5728\u53F3\u4E0A\u89D2\u7684\u6D6E\u5C42\u91CC`, Icon: le }, { value: `plain`, label: `\u7B80\u7EA6`, hint: `\u7F51\u7EDC\u5408\u6210\u4E00\u884C\uFF0C\u6807\u7B7E\u63D0\u4EAE\u3001\u8FDB\u5EA6\u6761\u66F4\u7EC6\uFF0C\u4E0D\u542B\u5EF6\u8FDF`, Icon: pe }, { value: `latency`, label: `\u5EF6\u8FDF`, hint: `\u7F51\u7EDC\u4E00\u884C\uFF0C\u4E0B\u65B9\u5E26\u4E09\u7F51\u5EF6\u8FDF`, Icon: T }, { value: `detailed`, label: `\u8BE6\u7EC6`, hint: `\u5728\u5EF6\u8FDF\u4E4B\u4E0A\u518D\u52A0\u5728\u7EBF\u65F6\u957F\u3001\u4EF7\u683C\u4E0E\u5230\u671F`, Icon: _e }, { value: `wide`, label: `\u5BBD\u5361`, hint: `\u4E00\u884C\u4E24\u5F20\u7684\u5BBD\u5361\uFF1A\u56DB\u683C\u8BFB\u6570\u3001\u4E0A\u4F20\u4E0B\u8F7D\u4E24\u680F\u4E0E\u603B\u6D41\u91CF\u6761\uFF0C\u5E95\u6CE8\u644A\u4EF7\u683C\u4E0E\u5907\u6CE8`, Icon: M }, { value: `compact`, label: `\u7D27\u51D1`, hint: `\u4E00\u884C\u4E00\u53F0\u7684\u8868\u683C\uFF0C\u5BC6\u5EA6\u6700\u9AD8`, Icon: ge }];
function Tn({ value: e2, siteDefault: t2, onPick: n2 }) {
  let [r2, i2] = (0, S.useState)(false), a2 = (0, S.useRef)(null), o2 = (0, S.useRef)(null), [s2, c2] = (0, S.useState)(null);
  return (0, S.useLayoutEffect)(() => {
    if (!r2) return;
    let e3 = () => {
      let e4 = a2.current?.getBoundingClientRect(), t4 = a2.current?.closest(`header`), n3 = t4?.getBoundingClientRect();
      e4 && t4 && n3 && c2({ host: t4, top: e4.bottom - n3.top + 4, right: n3.right - e4.right });
    };
    e3();
    let t3 = a2.current?.closest(`.header-tools`);
    return window.addEventListener(`resize`, e3), t3?.addEventListener(`scroll`, e3), () => {
      window.removeEventListener(`resize`, e3), t3?.removeEventListener(`scroll`, e3);
    };
  }, [r2]), (0, S.useEffect)(() => {
    if (!r2) return;
    let e3 = (e4) => {
      let t4 = e4.target;
      (!(t4 instanceof HTMLElement) || !(a2.current?.contains(t4) || o2.current?.contains(t4))) && i2(false);
    }, t3 = (e4) => {
      e4.key === `Escape` && i2(false);
    };
    return document.addEventListener(`pointerdown`, e3), document.addEventListener(`keydown`, t3), () => {
      document.removeEventListener(`pointerdown`, e3), document.removeEventListener(`keydown`, t3);
    };
  }, [r2]), (0, L.jsxs)(`span`, { className: `relative inline-flex`, ref: a2, children: [(0, L.jsx)(Cn, { variant: `ghost`, size: `icon`, className: `card-style-toggle`, "aria-haspopup": `menu`, "aria-expanded": r2, "aria-label": `\u5361\u7247\u5F62\u6001`, title: `\u5361\u7247\u5F62\u6001`, onClick: () => i2((e3) => !e3), children: (0, L.jsx)(k, {}) }), r2 && s2 && (0, be.createPortal)((0, L.jsx)(`span`, { ref: o2, role: `menu`, "aria-label": `\u5361\u7247\u5F62\u6001`, "data-style-menu": ``, style: { top: s2.top, right: s2.right }, className: `absolute z-20 block w-36 overflow-hidden rounded-md border bg-popover py-1 text-sm shadow-md`, children: wn.map(({ value: r3, label: a3, hint: o3, Icon: s3 }) => (0, L.jsxs)(`button`, { type: `button`, role: `menuitemradio`, "aria-checked": r3 === e2, "data-style-option": r3, title: o3, className: `flex w-full items-center gap-2 px-2.5 py-1.5 text-left hover:bg-accent`, onClick: () => {
    n2(r3), i2(false);
  }, children: [(0, L.jsx)(s3, { className: `size-4 shrink-0 text-muted-foreground` }), (0, L.jsx)(`span`, { className: `flex-1 truncate`, children: a3 }), r3 === t2 && (0, L.jsx)(`span`, { className: `shrink-0 text-[10px] text-muted-foreground`, children: `\u9ED8\u8BA4` }), r3 === e2 && (0, L.jsx)(se, { className: `size-3.5 shrink-0` })] }, r3)) }), s2.host)] });
}
var En = Ee(`inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3`, { variants: { variant: { default: `bg-primary text-primary-foreground [a&]:hover:bg-primary/90`, secondary: `bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90`, destructive: `bg-destructive text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40 [a&]:hover:bg-destructive/90`, outline: `border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground`, ghost: `[a&]:hover:bg-accent [a&]:hover:text-accent-foreground`, link: `text-primary underline-offset-4 [a&]:hover:underline` } }, defaultVariants: { variant: `default` } });
function Dn({ className: e2, variant: t2 = `default`, asChild: n2 = false, ...r2 }) {
  let i2 = n2 ? Fe : `span`;
  return (0, L.jsx)(i2, { "data-slot": `badge`, "data-variant": t2, className: xn(En({ variant: t2 }), e2), ...r2 });
}
function On({ className: e2, ...t2 }) {
  return (0, L.jsx)(`div`, { "data-slot": `card`, className: xn(`flex flex-col gap-6 rounded-lg border bg-card py-6 text-card-foreground`, e2), ...t2 });
}
function kn(e2) {
  return [...new Set(e2.map((e3) => e3.group ?? ``).filter(Boolean))];
}
function An(e2, t2, n2) {
  let r2 = kn(e2), i2 = e2.filter((e3) => !e3.group).length, a2 = n2 && (t2 === null || (t2 === `` ? i2 > 0 : r2.includes(t2))) ? t2 : null;
  return { groups: r2, ungrouped: i2, current: a2, shown: a2 === null ? e2 : e2.filter((e3) => (e3.group ?? ``) === a2), tabs: [[null, `\u5168\u90E8`, e2.length], ...r2.map((t3) => [t3, t3, e2.filter((e3) => e3.group === t3).length]), ...i2 ? [[``, `\u672A\u5206\u7EC4`, i2]] : []], total: e2.length, showTabs: n2 };
}
const jn = ApiError;
const Mn = themeApi;
var Nn = 60, Pn = /* @__PURE__ */ new Map();
function Fn(e2) {
  let t2 = /* @__PURE__ */ new Map();
  for (let n2 of e2) for (let e3 of [null, n2.group ?? ``]) {
    let r2 = t2.get(e3) ?? { rx: 0, tx: 0 };
    n2.online && n2.metrics && (r2.rx += n2.metrics.net_rx, r2.tx += n2.metrics.net_tx), t2.set(e3, r2);
  }
  for (let e3 of Pn.keys()) t2.has(e3) || Pn.delete(e3);
  for (let [e3, n2] of t2) {
    let t3 = Pn.get(e3) ?? [];
    t3.push(n2), t3.length > Nn && t3.shift(), Pn.set(e3, t3);
  }
}
function In(e2) {
  let t2 = (e3) => typeof e3 == `number` && Number.isFinite(e3) && e3 >= 0, n2 = [`uptime`, `cpu`, `mem_total`, `mem_used`, `swap_total`, `swap_used`, `disk_total`, `disk_used`, `net_rx`, `net_tx`, `total_rx`, `total_tx`, `month_rx`, `month_tx`, `tcp`, `udp`, `procs`];
  return e2.map((e3) => {
    let r2 = e3.metrics;
    return !r2 || n2.every((e4) => t2(r2[e4])) && Array.isArray(r2.load) && r2.load.length === 3 && r2.load.every(t2) ? e3 : { ...e3, metrics: null };
  });
}
function Ln() {
  const [nodes, setNodes] = S.useState(null);
  const [error, setError] = S.useState(null);
  const [closed, setClosed] = S.useState(false);
  S.useEffect(() => watchNodes(
    (next) => {
      const valid = In(next);
      Fn(valid);
      setNodes(valid);
      setError(null);
      setClosed(false);
    },
    (failure) => {
      setError(failure.message);
      setClosed(failure.status === 401);
    }
  ), []);
  return { nodes, error, closed };
}
var Rn = 3, zn = 0, Bn = [];
function Vn() {
  return zn < Rn ? (zn++, Promise.resolve()) : new Promise((e2) => Bn.push(() => {
    zn++, e2();
  }));
}
function Hn() {
  zn--, Bn.shift()?.();
}
function Un(e2) {
  let t2 = e2.ping ?? [], n2 = e2.probes ?? {}, r2 = e2.loss ?? {};
  return [...new Set(t2.map((e3) => e3.task_id))].map((e3) => ({ id: e3, name: n2[String(e3)] ?? `\u63A2\u6D4B ${e3}`, points: t2.filter((t3) => t3.task_id === e3).sort((e4, t3) => e4.ts - t3.ts), loss: r2[String(e3)] ?? null })).filter((e3) => e3.points.length > 0);
}
var Wn = 6e4;
function Gn(e2) {
  let [t2, n2] = (0, S.useState)(null);
  return (0, S.useEffect)(() => {
    let t3 = true, r2 = false, i2 = 0, a2 = () => {
      r2 || Date.now() - i2 < Wn || (r2 = true, i2 = Date.now(), Vn().then(() => {
        if (!t3) {
          r2 = false, Hn();
          return;
        }
        Mn(`/nodes/${e2}/metrics?hours=1&points=40&series=ping`).then((e3) => {
          t3 && n2(Un(e3));
        }).catch(() => {
          t3 && n2([]);
        }).finally(() => {
          r2 = false, Hn();
        });
      }));
    }, o2 = () => {
      document.visibilityState === `visible` && a2();
    };
    a2();
    let s2 = window.setInterval(o2, Wn);
    return document.addEventListener(`visibilitychange`, o2), () => {
      t3 = false, window.clearInterval(s2), document.removeEventListener(`visibilitychange`, o2);
    };
  }, [e2]), t2;
}
var Kn = 100, qn = 200;
function Jn(e2, t2) {
  return e2 === null ? `none` : t2 >= 5 || e2 >= qn ? `bad` : t2 > 0 || e2 >= Kn ? `warn` : `ok`;
}
var Yn = (e2) => e2 === `bad` ? `text-foreground` : e2 === `warn` ? `text-foreground/70` : `text-muted-foreground`, Xn = 100, Zn = 20;
function Qn(props) {
  return L.jsx(_LatencyBlocks, props);
}
function $n(e2, t2) {
  let n2 = e2 ?? [], r2 = [...new Set(t2.split(`
`).map((e3) => e3.trim()).filter(Boolean))];
  if (r2.length === 0) return n2.slice(0, 3);
  let i2 = /* @__PURE__ */ new Map();
  for (let e3 of n2) i2.has(e3.name) || i2.set(e3.name, e3);
  return r2.map((e3) => i2.get(e3)).filter((e3) => e3 !== void 0).slice(0, 3);
}
function er({ node: e2, lines: t2, onOpen: n2, adaptive: r2 = false }) {
  let i2 = Gn(e2.id), a2 = (0, S.useMemo)(() => $n(i2, t2), [i2, t2]);
  return a2.length === 0 ? null : (0, L.jsx)(`div`, { "data-latency": ``, className: r2 ? `mt-4 grid grid-cols-[max-content_max-content_minmax(0,1fr)_2.5rem] items-center gap-x-2 gap-y-1.5 border-t pt-4` : `mt-4 space-y-1.5 border-t pt-4`, children: a2.map((e3) => {
    let t3 = [...e3.points].reverse().find((e4) => e4.latency !== null)?.latency ?? null, i3 = Yn(Jn(t3, e3.loss));
    return (0, L.jsxs)(`div`, { className: r2 ? `group col-span-4 grid grid-cols-subgrid items-center gap-x-2 text-xs ${n2 ? `cursor-pointer` : ``}` : `group flex items-center gap-2 text-xs ${n2 ? `cursor-pointer` : ``}`, onClick: n2 ? (e4) => {
      e4.stopPropagation(), n2();
    } : void 0, title: n2 ? `\u6253\u5F00\u8BE6\u60C5 \xB7 \u7F51\u7EDC\u5EF6\u8FDF` : void 0, children: [(0, L.jsx)(`span`, { "data-probe-name": ``, className: `${r2 ? `max-w-20` : `w-20 shrink-0`} truncate text-muted-foreground ${n2 ? `transition-colors group-hover:text-foreground` : ``}`, title: e3.name, children: e3.name }), (0, L.jsx)(`span`, { className: r2 ? `tnum text-right font-medium ${i3}` : `tnum w-14 shrink-0 text-right font-medium ${i3}`, children: t3 === null ? `\u8D85\u65F6` : `${t3} ms` }), (0, L.jsx)(Qn, { values: e3.points.map((e4) => e4.latency), className: i3 }), (0, L.jsx)(`span`, { className: r2 ? `tnum text-right text-muted-foreground` : `tnum w-10 shrink-0 text-right text-muted-foreground`, children: e3.loss === null ? "—" : `${e3.loss.toFixed(1)}%` })] }, e3.id);
  }) });
}
function tr({ node: e2, lines: t2, onOpen: n2 }) {
  let r2 = Gn(e2.id), i2 = (0, S.useMemo)(() => $n(r2, t2), [r2, t2]);
  return i2.length === 0 ? null : (0, L.jsx)(`span`, { "data-peek-latency": ``, className: `grid grid-cols-[max-content_max-content_minmax(0,1fr)_2.25rem] items-center gap-x-2 gap-y-1 border-t pt-2`, children: i2.map((e3) => {
    let t3 = [...e3.points].reverse().find((e4) => e4.latency !== null)?.latency ?? null, r3 = Yn(Jn(t3, e3.loss));
    return (0, L.jsxs)(`span`, { className: `group col-span-4 grid grid-cols-subgrid items-center gap-x-2 ${n2 ? `cursor-pointer` : ``}`, onClick: n2 ? (e4) => {
      e4.stopPropagation(), n2();
    } : void 0, title: n2 ? `\u6253\u5F00\u8BE6\u60C5 \xB7 \u7F51\u7EDC\u5EF6\u8FDF` : void 0, children: [(0, L.jsx)(`span`, { "data-probe-name": ``, className: `max-w-[4.5rem] truncate text-muted-foreground ${n2 ? `transition-colors group-hover:text-foreground` : ``}`, title: e3.name, children: e3.name }), (0, L.jsx)(`span`, { className: `tnum text-right font-medium ${r3}`, children: t3 === null ? `\u8D85\u65F6` : `${t3} ms` }), (0, L.jsx)(Qn, { values: e3.points.map((e4) => e4.latency), className: r3 }), (0, L.jsx)(`span`, { className: `tnum text-right text-muted-foreground`, children: e3.loss === null ? "—" : `${e3.loss.toFixed(1)}%` })] }, e3.id);
  }) });
}
var nr = { HK: [114.2, 22.3], JP: [139.7, 35.7], DE: [8.7, 50.1], NL: [4.9, 52.4], US: [-98.6, 39.8], TW: [121, 23.7], AU: [134.5, -25.7], SG: [103.82, 1.35], KR: [127.8, 36.3], GB: [-2.5, 54.5], FR: [2.2, 46.2], CN: [104.2, 35.8], IE: [-6.26, 53.35], SE: [18.07, 59.33], CH: [8.54, 47.38], FI: [24.94, 60.17], NO: [10.75, 59.91], DK: [12.57, 55.68], BE: [4.35, 50.85], AT: [16.37, 48.21], CZ: [14.44, 50.08], PL: [21.01, 52.23], UA: [30.52, 50.45], RO: [26.1, 44.43], BG: [23.32, 42.7], HU: [19.04, 47.5], SK: [17.11, 48.15], SI: [14.51, 46.06], HR: [15.98, 45.81], RS: [20.45, 44.79], GR: [23.73, 37.98], PT: [-9.14, 38.72], IT: [9.19, 45.46], ES: [-3.7, 40.42], EE: [24.75, 59.44], LV: [24.11, 56.95], LT: [25.28, 54.69], IS: [-21.94, 64.15], LU: [6.13, 49.61], MD: [28.86, 47.01], CY: [33.37, 35.19], MT: [14.51, 35.9], BY: [27.57, 53.9], RU: [37.62, 55.76], TR: [28.98, 41.01], CA: [-79.38, 43.65], MX: [-99.13, 19.43], BR: [-46.63, -23.55], AR: [-58.38, -34.6], CL: [-70.67, -33.45], CO: [-74.07, 4.71], PE: [-77.04, -12.05], EC: [-78.47, -0.18], PA: [-79.52, 8.98], PR: [-66.11, 18.47], IN: [72.88, 19.08], PK: [67, 24.86], BD: [90.41, 23.81], LK: [79.86, 6.93], NP: [85.32, 27.72], MY: [101.69, 3.14], TH: [100.5, 13.76], VN: [105.83, 21.03], ID: [106.85, -6.21], PH: [120.98, 14.6], KH: [104.92, 11.56], MO: [113.54, 22.2], AE: [55.27, 25.2], SA: [46.72, 24.71], QA: [51.53, 25.29], KW: [47.98, 29.38], BH: [50.59, 26.23], OM: [58.41, 23.59], IL: [34.78, 32.09], JO: [35.91, 31.95], GE: [44.83, 41.72], AM: [44.51, 40.18], AZ: [49.87, 40.41], KZ: [76.89, 43.24], UZ: [69.24, 41.31], MN: [106.92, 47.89], ZA: [28.05, -26.2], EG: [31.24, 30.04], MA: [-7.59, 33.57], NG: [3.38, 6.52], KE: [36.82, -1.29], NZ: [174.76, -36.85] }, rr = { HK: `Hong Kong`, JP: `Japan`, DE: `Germany`, NL: `Netherlands`, US: `United States`, TW: `Taiwan`, AU: `Australia`, SG: `Singapore`, KR: `Korea`, GB: `United Kingdom`, FR: `France`, CN: `China`, IE: `Ireland`, SE: `Sweden`, CH: `Switzerland`, FI: `Finland`, NO: `Norway`, DK: `Denmark`, BE: `Belgium`, AT: `Austria`, CZ: `Czech Republic`, PL: `Poland`, UA: `Ukraine`, RO: `Romania`, BG: `Bulgaria`, HU: `Hungary`, SK: `Slovakia`, SI: `Slovenia`, HR: `Croatia`, RS: `Serbia`, GR: `Greece`, PT: `Portugal`, IT: `Italy`, ES: `Spain`, EE: `Estonia`, LV: `Latvia`, LT: `Lithuania`, IS: `Iceland`, LU: `Luxembourg`, MD: `Moldova`, CY: `Cyprus`, MT: `Malta`, BY: `Belarus`, RU: `Russia`, TR: `Turkey`, CA: `Canada`, MX: `Mexico`, BR: `Brazil`, AR: `Argentina`, CL: `Chile`, CO: `Colombia`, PE: `Peru`, EC: `Ecuador`, PA: `Panama`, PR: `Puerto Rico`, IN: `India`, PK: `Pakistan`, BD: `Bangladesh`, LK: `Sri Lanka`, NP: `Nepal`, MY: `Malaysia`, TH: `Thailand`, VN: `Vietnam`, ID: `Indonesia`, PH: `Philippines`, KH: `Cambodia`, MO: `Macau`, AE: `United Arab Emirates`, SA: `Saudi Arabia`, QA: `Qatar`, KW: `Kuwait`, BH: `Bahrain`, OM: `Oman`, IL: `Israel`, JO: `Jordan`, GE: `Georgia`, AM: `Armenia`, AZ: `Azerbaijan`, KZ: `Kazakhstan`, UZ: `Uzbekistan`, MN: `Mongolia`, ZA: `South Africa`, EG: `Egypt`, MA: `Morocco`, NG: `Nigeria`, KE: `Kenya`, NZ: `New Zealand` }, ir = [{ match: /\b(SJC|SAN JOSE)\b|圣何塞/i, ll: [-121.8863, 37.3382], name: `San Jose` }, { match: /\b(LAX|LOS ANGELES)\b|洛杉矶/i, ll: [-118.2437, 34.0522], name: `Los Angeles` }, { match: /\b(NYC|NEW YORK)\b|纽约/i, ll: [-74.006, 40.7128], name: `New York` }, { match: /\b(ORD|CHICAGO)\b|芝加哥/i, ll: [-87.6298, 41.8781], name: `Chicago` }, { match: /\b(SEA|SEATTLE)\b|西雅图/i, ll: [-122.3321, 47.6062], name: `Seattle` }, { match: /\b(DAL|DFW|DALLAS)\b|达拉斯/i, ll: [-96.797, 32.7767], name: `Dallas` }, { match: /\b(HKG|HONG KONG|HK)\b|香港/i, ll: [114.1694, 22.3193], name: `Hong Kong` }, { match: /\b(TYO|TOKYO)\b|东京|東京/i, ll: [139.6917, 35.6895], name: `Tokyo` }, { match: /\b(OSA|OSAKA)\b|大阪/i, ll: [135.5023, 34.6937], name: `Osaka` }, { match: /\b(SEL|SEOUL)\b|首尔|首爾|서울/i, ll: [126.978, 37.5665], name: `Seoul` }, { match: /\b(SIN|SINGAPORE|SG)\b|新加坡/i, ll: [103.8198, 1.3521], name: `Singapore` }, { match: /\b(TPE|TAIPEI)\b|台北|臺北/i, ll: [121.5654, 25.033], name: `Taipei` }, { match: /\b(AMS|AMSTERDAM)\b|阿姆斯特丹/i, ll: [4.9041, 52.3676], name: `Amsterdam` }, { match: /\b(FRA|FRANKFURT)\b|法兰克福|法蘭克福/i, ll: [8.6821, 50.1109], name: `Frankfurt am Main` }, { match: /\b(LON|LONDON)\b|伦敦|倫敦/i, ll: [-0.1276, 51.5072], name: `London` }, { match: /\b(PAR|PARIS)\b|巴黎/i, ll: [2.3522, 48.8566], name: `Paris` }, { match: /\b(SYD|SYDNEY)\b|悉尼|雪梨/i, ll: [151.2093, -33.8688], name: `Sydney` }, { match: /\b(SHA|SHANGHAI)\b|上海/i, ll: [121.4737, 31.2304], name: `Shanghai` }, { match: /\b(PEK|BEIJING)\b|北京/i, ll: [116.4074, 39.9042], name: `Beijing` }, { match: /\b(CAN|GUANGZHOU)\b|广州|廣州/i, ll: [113.2644, 23.1291], name: `Guangzhou` }, { match: /\b(TXG|TAICHUNG)\b|台中|臺中/i, ll: [120.6736, 24.1477], name: `Taichung` }, { match: /\b(ASHBURN|IAD)\b|阿什本/i, ll: [-77.4874, 39.0438], name: `Ashburn` }, { match: /\b(PHOENIX|PHX)\b|凤凰城|鳳凰城/i, ll: [-112.074, 33.4484], name: `Phoenix` }, { match: /\b(SALT LAKE|SLC)\b|盐湖城|鹽湖城/i, ll: [-111.891, 40.7608], name: `Salt Lake City` }, { match: /\b(MIAMI|MIA)\b|迈阿密|邁阿密/i, ll: [-80.1918, 25.7617], name: `Miami` }, { match: /\b(ATLANTA|ATL)\b|亚特兰大|亞特蘭大/i, ll: [-84.388, 33.749], name: `Atlanta` }, { match: /\b(LAS VEGAS|LAS)\b|拉斯维加斯|拉斯維加斯/i, ll: [-115.1398, 36.1699], name: `Las Vegas` }, { match: /\b(PORTLAND|PDX|HILLSBORO)\b|波特兰|波特蘭/i, ll: [-122.6765, 45.5231], name: `Portland` }, { match: /\b(DENVER|DEN)\b|丹佛/i, ll: [-104.9903, 39.7392], name: `Denver` }, { match: /\b(FREMONT)\b|弗里蒙特/i, ll: [-121.9886, 37.5485], name: `Fremont` }, { match: /\b(SAN FRANCISCO|SFO)\b|旧金山|舊金山|三藩市/i, ll: [-122.4194, 37.7749], name: `San Francisco` }, { match: /\bSANTA CLARA\b|圣克拉拉|聖克拉拉/i, ll: [-121.9552, 37.3541], name: `Santa Clara` }, { match: /\b(TORONTO|YYZ)\b|多伦多|多倫多/i, ll: [-79.3832, 43.6532], name: `Toronto` }, { match: /\b(MONTREAL|YUL)\b|蒙特利尔|蒙特利爾/i, ll: [-73.5674, 45.5019], name: `Montreal` }, { match: /\b(VANCOUVER|YVR)\b|温哥华|溫哥華/i, ll: [-123.1207, 49.2827], name: `Vancouver` }, { match: /\b(SAO PAULO|SÃO PAULO|GRU)\b|圣保罗|聖保羅/i, ll: [-46.6333, -23.5505], name: `Sao Paulo` }, { match: /\b(BUENOS AIRES|EZE)\b|布宜诺斯艾利斯|布宜諾斯艾利斯/i, ll: [-58.3816, -34.6037], name: `Buenos Aires` }, { match: /\b(SANTIAGO|SCL)\b/i, ll: [-70.6693, -33.4489], name: `Santiago` }, { match: /\b(BOGOTA|BOGOTÁ|BOG)\b|波哥大/i, ll: [-74.0721, 4.711], name: `Bogota` }, { match: /\b(LIMA|LIM)\b|利马|利馬/i, ll: [-77.0428, -12.0464], name: `Lima` }, { match: /\b(MEXICO CITY|CDMX|MEX)\b|墨西哥城/i, ll: [-99.1332, 19.4326], name: `Mexico City` }, { match: /\b(MACAU|MACAO|MFM)\b|澳门|澳門/i, ll: [113.5439, 22.1987], name: `Macau` }, { match: /\b(BANGKOK|BKK)\b|曼谷/i, ll: [100.5018, 13.7563], name: `Bangkok` }, { match: /\b(KUALA LUMPUR|KUL)\b|吉隆坡/i, ll: [101.6869, 3.139], name: `Kuala Lumpur` }, { match: /\b(JAKARTA|CGK)\b|雅加达|雅加達/i, ll: [106.8456, -6.2088], name: `Jakarta` }, { match: /\b(MANILA|MNL)\b|马尼拉|馬尼拉/i, ll: [120.9842, 14.5995], name: `Manila` }, { match: /\b(MUMBAI|BOMBAY|BOM)\b|孟买|孟買/i, ll: [72.8777, 19.076], name: `Mumbai` }, { match: /\b(MADRID|MAD)\b|马德里|馬德里/i, ll: [-3.7038, 40.4168], name: `Madrid` }, { match: /\b(NEW DELHI|DELHI|DEL)\b|新德里|德里/i, ll: [77.1025, 28.7041], name: `Delhi` }, { match: /\b(BANGALORE|BENGALURU|BLR)\b|班加罗尔|班加羅爾/i, ll: [77.5946, 12.9716], name: `Bangalore` }, { match: /\b(CHENNAI|MAA)\b/i, ll: [80.2707, 13.0827], name: `Chennai` }, { match: /\b(HANOI|HAN)\b|河内|河內/i, ll: [105.8342, 21.0278], name: `Hanoi` }, { match: /\b(HO CHI MINH|SAIGON|SGN)\b|胡志明/i, ll: [106.6297, 10.8231], name: `Ho Chi Minh City` }, { match: /\b(KARACHI|KHI)\b|卡拉奇/i, ll: [67.0011, 24.8607], name: `Karachi` }, { match: /\b(MELBOURNE|MEL)\b|墨尔本|墨爾本/i, ll: [144.9631, -37.8136], name: `Melbourne` }, { match: /\b(AUCKLAND|AKL)\b|奥克兰|奧克蘭/i, ll: [174.7633, -36.8485], name: `Auckland` }, { match: /\b(SHENZHEN|SZX)\b|深圳/i, ll: [114.0579, 22.5431], name: `Shenzhen` }, { match: /\b(HANGZHOU|HGH)\b|杭州/i, ll: [120.1551, 30.2741], name: `Hangzhou` }, { match: /\b(CHENGDU|CTU)\b|成都/i, ll: [104.0668, 30.5728], name: `Chengdu` }, { match: /\b(NANJING|NKG)\b|南京/i, ll: [118.7969, 32.0603], name: `Nanjing` }, { match: /\b(WUHAN|WUH)\b|武汉|武漢/i, ll: [114.3055, 30.5928], name: `Wuhan` }, { match: /\b(XIY|XI'AN|XIAN)\b|西安/i, ll: [108.9398, 34.3416], name: `Xi'an` }, { match: /\b(CHONGQING|CKG)\b|重庆|重慶/i, ll: [106.5516, 29.563], name: `Chongqing` }, { match: /\b(QINGDAO|TAO)\b|青岛|青島/i, ll: [120.3826, 36.0671], name: `Qingdao` }, { match: /\b(TIANJIN|TSN)\b|天津/i, ll: [117.3616, 39.3434], name: `Tianjin` }, { match: /\b(CHANGSHA|CSX)\b|长沙|長沙/i, ll: [112.9388, 28.2282], name: `Changsha` }, { match: /\b(ZHENGZHOU|CGO)\b|郑州|鄭州/i, ll: [113.6254, 34.7466], name: `Zhengzhou` }, { match: /\b(XIAMEN|XMN)\b|厦门|廈門/i, ll: [118.0894, 24.4798], name: `Xiamen` }, { match: /\b(DUBLIN|DUB)\b|都柏林/i, ll: [-6.2603, 53.3498], name: `Dublin` }, { match: /\b(HELSINKI|HEL)\b|赫尔辛基|赫爾辛基/i, ll: [24.9384, 60.1699], name: `Helsinki` }, { match: /\b(STOCKHOLM|ARN)\b|斯德哥尔摩|斯德哥爾摩/i, ll: [18.0686, 59.3293], name: `Stockholm` }, { match: /\b(OSLO|OSL)\b|奥斯陆|奧斯陸/i, ll: [10.7522, 59.9139], name: `Oslo` }, { match: /\b(COPENHAGEN|CPH)\b|哥本哈根/i, ll: [12.5683, 55.6761], name: `Copenhagen` }, { match: /\b(ZURICH|ZÜRICH|ZRH)\b|苏黎世|蘇黎世/i, ll: [8.5417, 47.3769], name: `Zurich` }, { match: /\b(VIENNA|VIE)\b|维也纳|維也納/i, ll: [16.3738, 48.2082], name: `Vienna` }, { match: /\b(BRUSSELS|BRU)\b|布鲁塞尔|布魯塞爾/i, ll: [4.3517, 50.8503], name: `Brussels` }, { match: /\b(LISBON|LIS)\b|里斯本/i, ll: [-9.1393, 38.7223], name: `Lisbon` }, { match: /\b(MILAN|MILANO|MXP)\b|米兰|米蘭/i, ll: [9.19, 45.4642], name: `Milan` }, { match: /\b(ATHENS|ATH)\b|雅典/i, ll: [23.7275, 37.9838], name: `Athens` }, { match: /\b(WARSAW|WAW)\b|华沙|華沙/i, ll: [21.0122, 52.2297], name: `Warsaw` }, { match: /\b(PRAGUE|PRG)\b|布拉格/i, ll: [14.4378, 50.0755], name: `Prague` }, { match: /\b(BUDAPEST|BUD)\b|布达佩斯|布達佩斯/i, ll: [19.0402, 47.4979], name: `Budapest` }, { match: /\b(BUCHAREST|OTP)\b|布加勒斯特/i, ll: [26.1025, 44.4268], name: `Bucharest` }, { match: /\b(SOFIA|SOF)\b|索菲亚|索菲亞/i, ll: [23.3219, 42.6977], name: `Sofia` }, { match: /\b(KYIV|KIEV|KBP)\b|基辅|基輔/i, ll: [30.5234, 50.4501], name: `Kyiv` }, { match: /\b(RIGA|RIX)\b|里加/i, ll: [24.1052, 56.9496], name: `Riga` }, { match: /\b(TALLINN|TLL)\b|塔林/i, ll: [24.7536, 59.437], name: `Tallinn` }, { match: /\b(VILNIUS|VNO)\b|维尔纽斯|維爾紐斯/i, ll: [25.2797, 54.6872], name: `Vilnius` }, { match: /\b(MOSCOW|MOW|SVO)\b|莫斯科/i, ll: [37.6173, 55.7558], name: `Moscow` }, { match: /SAINT[ -]?PETERSBURG|ST\.?[ -]?PETERSBURG|圣彼得堡|聖彼得堡/i, ll: [30.3351, 59.9343], name: `Saint Petersburg` }, { match: /\b(ISTANBUL|IST)\b|伊斯坦布尔|伊斯坦堡/i, ll: [28.9784, 41.0082], name: `Istanbul` }, { match: /\b(LUXEMBOURG|LUX)\b|卢森堡/i, ll: [6.13, 49.6116], name: `Luxembourg` }, { match: /\b(DUBAI|DXB)\b|迪拜/i, ll: [55.2708, 25.2048], name: `Dubai` }, { match: /\b(TEL AVIV|TLV)\b|特拉维夫/i, ll: [34.7818, 32.0853], name: `Tel Aviv` }, { match: /\b(JOHANNESBURG|JNB)\b|约翰内斯堡|約翰內斯堡/i, ll: [28.0473, -26.2041], name: `Johannesburg` }, { match: /\b(BUF|BUFFALO)\b/i, ll: [-78.8784, 42.8864], name: `Buffalo` }, { match: /\b(HACIENDA[ _.-]*HEIGHTS)\b/i, ll: [-117.9687, 33.9931], name: `Hacienda Heights` }, { match: /\b(NYC|NEW[ _.-]*YORK)\b|CHICAGO[^A-Z0-9]*VPS[^A-Z0-9]*NY/i, ll: [-74.006, 40.7128], name: `New York` }], ar = { HK: `Hong Kong`, SG: `Singapore`, MO: `Macau` };
globalThis.process?.env?.GLOBE_CLOSE;
function or(e2) {
  let t2 = [e2.name, e2.group].filter(Boolean).join(` `);
  for (let e3 of ir) if (e3.match.test(t2)) return { ll: e3.ll, name: e3.name };
  return null;
}
function sr(e2) {
  let t2 = (e2.country || ``).trim().toUpperCase();
  if (!t2) return null;
  let n2 = or(e2), r2 = n2?.ll ?? nr[t2];
  if (!r2) return null;
  let i2 = n2?.name ?? ar[t2] ?? ``, a2 = i2 || rr[t2] || t2;
  return { key: i2 ? `${t2} \xB7 ${i2}` : t2, code: t2, city: i2, label: a2, base: [r2[0], r2[1]] };
}
var cr = [[`\u6B27\u6D32`, `europe`, `eu`], [`\u4E9A\u6D32`, `asia`], [`\u4E1C\u4E9A`, `east asia`], [`\u4E1C\u5357\u4E9A`, `southeast asia`, `south east asia`, `asean`], [`\u5357\u4E9A`, `south asia`], [`\u4E2D\u4E1C`, `middle east`], [`\u5317\u7F8E`, `north america`], [`\u7F8E\u897F`, `west us`, `us west`], [`\u7F8E\u4E1C`, `east us`, `us east`], [`\u5357\u7F8E`, `south america`, `latin america`], [`\u5927\u6D0B\u6D32`, `oceania`], [`\u975E\u6D32`, `africa`], [`\u4E2D\u56FD`, `china`, `cn`], [`\u9999\u6E2F`, `hong kong`, `hk`], [`\u53F0\u6E7E`, `taiwan`, `tw`], [`\u65E5\u672C`, `japan`, `jpn`, `jp`], [`\u97E9\u56FD`, `korea`, `south korea`, `kr`], [`\u65B0\u52A0\u5761`, `singapore`, `sg`], [`\u5370\u5EA6`, `india`, `in`], [`\u9A6C\u6765\u897F\u4E9A`, `malaysia`, `my`], [`\u6CF0\u56FD`, `thailand`, `th`], [`\u8D8A\u5357`, `vietnam`, `vn`], [`\u5370\u5C3C`, `indonesia`, `id`], [`\u83F2\u5F8B\u5BBE`, `philippines`, `ph`], [`\u963F\u8054\u914B`, `uae`, `united arab emirates`, `ae`], [`\u4EE5\u8272\u5217`, `israel`, `il`], [`\u571F\u8033\u5176`, `turkey`, `tr`], [`\u82F1\u56FD`, `uk`, `united kingdom`, `britain`, `england`, `gb`], [`\u7231\u5C14\u5170`, `ireland`, `ie`], [`\u5FB7\u56FD`, `germany`, `de`], [`\u6CD5\u56FD`, `france`, `fr`], [`\u8377\u5170`, `netherlands`, `holland`, `nl`], [`\u897F\u73ED\u7259`, `spain`, `es`], [`\u610F\u5927\u5229`, `italy`, `it`], [`\u6CE2\u5170`, `poland`, `pl`], [`\u745E\u5178`, `sweden`, `se`], [`\u632A\u5A01`, `norway`, `no`], [`\u82AC\u5170`, `finland`, `fi`], [`\u4E39\u9EA6`, `denmark`, `dk`], [`\u745E\u58EB`, `switzerland`, `ch`], [`\u5965\u5730\u5229`, `austria`, `at`], [`\u6377\u514B`, `czech`, `czechia`, `cz`], [`\u4E4C\u514B\u5170`, `ukraine`, `ua`], [`\u7F57\u9A6C\u5C3C\u4E9A`, `romania`, `ro`], [`\u4FC4\u7F57\u65AF`, `russia`, `ru`], [`\u7F8E\u56FD`, `usa`, `america`, `united states`, `us`], [`\u52A0\u62FF\u5927`, `canada`, `ca`], [`\u58A8\u897F\u54E5`, `mexico`, `mx`], [`\u5DF4\u897F`, `brazil`, `br`], [`\u963F\u6839\u5EF7`, `argentina`, `ar`], [`\u6FB3\u5927\u5229\u4E9A`, `australia`, `au`], [`\u65B0\u897F\u5170`, `new zealand`, `nz`], [`\u5357\u975E`, `south africa`, `za`]], lr = { \u6B27\u6D32: [`de`, `nl`, `gb`, `fr`, `es`, `it`, `pl`, `se`, `no`, `fi`, `dk`, `ch`, `at`, `cz`, `ie`, `ua`, `ro`, `ru`], \u4E9A\u6D32: [`jp`, `hk`, `tw`, `sg`, `kr`, `cn`, `my`, `th`, `vn`, `ph`, `id`, `in`, `ae`, `il`], \u4E2D\u4E1C: [`ae`, `il`, `tr`], \u5317\u7F8E: [`us`, `ca`, `mx`], \u5357\u7F8E: [`br`, `ar`], \u5927\u6D0B\u6D32: [`au`, `nz`], \u975E\u6D32: [`za`] }, ur = new Set(cr.flat().filter((e2) => e2.includes(` `)));
function dr(e2) {
  let t2 = e2.toLowerCase();
  for (let e3 of cr) if (e3.includes(t2)) return e3;
  return [];
}
var fr = ir.map((e2) => {
  let t2 = e2.match.source, n2 = t2.match(/[\u4e00-\u9fff]+/g) ?? [], r2 = (t2.match(/\\b\(([^)]*)\)\\b/)?.[1] ?? ``).split(`|`).filter((e3) => /^[A-Z]{2,3}$/.test(e3));
  return { name: e2.name, aliases: [e2.name, ...n2, ...r2] };
});
function pr(e2, t2) {
  return e2.toLowerCase().startsWith(t2) ? /[\u4e00-\u9fff]/.test(t2) ? true : t2.length >= 2 : false;
}
function mr(e2) {
  return e2 ? [...new Set(fr.filter((t2) => t2.name === e2).flatMap((e3) => e3.aliases.filter((e4) => /[\u4e00-\u9fff]/.test(e4))))] : [];
}
function hr(e2) {
  let t2 = e2.toLowerCase(), n2 = [];
  for (let [e3, r2] of Object.entries(lr)) r2.includes(t2) && n2.push(...dr(e3));
  return n2;
}
function gr(e2) {
  let t2 = e2.replace(/[\u3000\u00a0]/g, ` `).trim().toLowerCase();
  return ur.has(t2) ? [t2] : t2.split(/\s+/).filter(Boolean);
}
function _r(e2) {
  let t2 = sr(e2), n2 = (e2.country || ``).trim().toUpperCase();
  return [e2.name, e2.group ?? ``, e2.os, n2, ...dr(n2), ...hr(n2), ...mr(t2?.city ?? ``), t2?.label ?? ``, t2?.city ?? ``].filter(Boolean).join(` `).toLowerCase();
}
function vr(e2, t2) {
  return t2.length <= 3 && /^[a-z0-9]+$/.test(t2) ? RegExp(`\\b${t2}\\b`).test(e2) : e2.includes(t2);
}
function yr(e2) {
  let t2 = e2.toLowerCase(), n2 = [(e3) => e3.includes(t2)], r2 = /* @__PURE__ */ new Set();
  for (let e3 of dr(t2)) r2.add(e3);
  for (let [e3, n3] of Object.entries(lr)) if (dr(e3).includes(t2)) for (let e4 of n3) r2.add(e4);
  for (let e3 of fr) e3.aliases.some((e4) => pr(e4, t2)) && r2.add(e3.name.toLowerCase());
  r2.delete(t2);
  for (let e3 of r2) n2.push((t3) => vr(t3, e3));
  return n2;
}
function br(e2, t2) {
  let n2 = e2.toLowerCase(), r2 = [];
  for (let e3 of t2) {
    if (!e3.trim()) continue;
    let t3 = 0;
    for (; ; ) {
      let i3 = n2.indexOf(e3, t3);
      if (i3 < 0) break;
      r2.push([i3, i3 + e3.length]), t3 = i3 + Math.max(1, e3.length);
    }
  }
  r2.sort((e3, t3) => e3[0] - t3[0] || e3[1] - t3[1]);
  let i2 = [];
  for (let [e3, t3] of r2) {
    let n3 = i2[i2.length - 1];
    n3 && e3 <= n3[1] ? n3[1] = Math.max(n3[1], t3) : i2.push([e3, t3]);
  }
  return i2;
}
function xr(e2, t2) {
  let n2 = gr(t2);
  if (n2.length === 0) return { shown: e2, query: t2, terms: n2, active: false, hit: e2.length, total: e2.length };
  let r2 = n2.map(yr), i2 = e2.filter((e3) => {
    let t3 = _r(e3);
    return r2.every((e4) => e4.some((e5) => e5(t3)));
  });
  return { shown: i2, query: t2, terms: n2, active: true, hit: i2.length, total: e2.length };
}
function Sr({ text: e2, terms: t2 }) {
  if (!t2?.length || !e2) return (0, L.jsx)(L.Fragment, { children: e2 });
  let n2 = br(e2, t2);
  if (!n2.length) return (0, L.jsx)(L.Fragment, { children: e2 });
  let r2 = [], i2 = 0;
  return n2.forEach(([t3, n3], a2) => {
    t3 > i2 && r2.push(e2.slice(i2, t3)), r2.push((0, L.jsx)(`mark`, { className: `rounded-[3px] bg-foreground/20 px-px text-foreground`, children: e2.slice(t3, n3) }, a2)), i2 = n3;
  }), i2 < e2.length && r2.push(e2.slice(i2)), (0, L.jsx)(L.Fragment, { children: r2 });
}
function Cr({ label: e2, pct: t2, foot: n2, empty: r2 = `\u2014`, icon: i2, plain: a2 = false }) {
  let o2 = t2 === null ? 0 : Math.min(100, Math.max(0, t2));
  return (0, L.jsxs)(`div`, { className: `min-w-0`, children: [(0, L.jsxs)(`div`, { className: `flex items-baseline justify-between gap-2`, children: [(0, L.jsxs)(`span`, { className: `flex min-w-0 items-center gap-1.5 text-xs${a2 ? `` : ` text-muted-foreground`}`, children: [i2 && (0, L.jsx)(i2, { className: `size-3 shrink-0` }), (0, L.jsx)(`span`, { className: `truncate`, children: e2 })] }), (0, L.jsx)(`span`, { className: `tnum text-xs font-medium`, children: t2 === null ? r2 : `${o2 < 10 ? o2.toFixed(1) : o2.toFixed(0)}%` })] }), (0, L.jsx)(`div`, { className: `w-full overflow-hidden rounded-full bg-muted ${a2 ? `my-1.5 h-1` : `mt-1.5 h-1.5`}`, children: (0, L.jsx)(`div`, { className: `h-full rounded-full bg-foreground/70 transition-[width] duration-500`, style: { width: `${o2}%` } }) }), (0, L.jsx)(`div`, { className: `tnum truncate text-muted-foreground ${a2 ? `text-[11px]` : `mt-1.5 text-xs`}`, children: n2 })] });
}
var wr = [`B`, `KB`, `MB`, `GB`, `TB`, `PB`], Tr = (e2) => Math.min(Math.floor(Math.log(e2) / Math.log(1024)), wr.length - 1);
function R(e2, t2) {
  if (!e2 || e2 < 1) return `0 B`;
  let n2 = Tr(e2), r2 = e2 / 1024 ** n2;
  return `${r2.toFixed(n2 === 0 ? 0 : t2 ?? (r2 >= 100 ? 0 : r2 >= 10 ? 1 : 2))} ${wr[n2]}`;
}
function Er(e2, t2) {
  if (e2 > 0 && t2 > 0 && Tr(e2) === Tr(t2)) {
    let n2 = Tr(t2), r2 = (e3) => (e3 / 1024 ** n2).toFixed(n2 === 0 ? 0 : 2);
    return `${r2(e2)} / ${r2(t2)} ${wr[n2]}`;
  }
  return `${R(e2)} / ${R(t2)}`;
}
function Dr(e2) {
  return !e2 || e2 < 0 ? `0 B` : R(e2, e2 / 1024 ** Math.min(Math.floor(Math.log(e2) / Math.log(1024)), 5) >= 100 ? 0 : 1).replace(`.0 `, ` `);
}
function Or(e2) {
  if (!e2 || e2 < 1) return `0 B/s`;
  let t2 = Tr(e2), n2 = e2 / 1024 ** t2;
  return n2 >= 999.5 && t2 < wr.length - 1 && (t2 += 1, n2 = e2 / 1024 ** t2), `${n2.toFixed(+(t2 >= 1 && n2 < 10))} ${wr[t2]}/s`;
}
function kr(e2, t2) {
  return t2 > 0 ? Math.min(100, e2 / t2 * 100) : 0;
}
function Ar(e2) {
  if (!e2) return `\u2014`;
  let t2 = Math.floor(e2 / 86400), n2 = Math.floor(e2 % 86400 / 3600), r2 = Math.floor(e2 % 3600 / 60);
  return t2 > 0 ? `${t2} \u5929 ${n2} \u5C0F\u65F6` : n2 > 0 ? `${n2} \u5C0F\u65F6 ${r2} \u5206` : `${r2} \u5206`;
}
function jr(e2) {
  if (!e2) return null;
  let t2 = (/* @__PURE__ */ new Date(`${e2}T00:00:00`)).getTime();
  return Number.isNaN(t2) ? null : Math.ceil((t2 - Date.now()) / 864e5);
}
var Mr = { USD: `$`, CNY: `\xA5`, EUR: `\u20AC`, GBP: `\xA3`, JPY: `\xA5` };
function Nr(e2) {
  return Mr[e2] ?? ``;
}
function Pr(e2, t2) {
  return Mr[t2] ? e2.toFixed(2) : `${e2.toFixed(2)} ${t2}`.trim();
}
function Fr(e2, t2) {
  return `${Nr(t2)}${Pr(e2, t2)}`;
}
var Ir = { monthly: `\u6708\u4ED8`, quarterly: `\u5B63\u4ED8`, semiannual: `\u534A\u5E74\u4ED8`, yearly: `\u5E74\u4ED8`, biennial: `\u4E24\u5E74\u4ED8`, triennial: `\u4E09\u5E74\u4ED8`, once: `\u4E00\u6B21\u6027` }, Lr = { monthly: `\u6708`, quarterly: `\u5B63`, semiannual: `\u534A\u5E74`, yearly: `\u5E74`, biennial: `\u4E24\u5E74`, triennial: `\u4E09\u5E74`, once: `\u4E00\u6B21\u6027` }, Rr = new Intl.DateTimeFormat(`zh-CN`, { hour: `2-digit`, minute: `2-digit` }), zr = new Intl.DateTimeFormat(`zh-CN`, { month: `2-digit`, day: `2-digit`, hour: `2-digit`, minute: `2-digit` }), Br = new Intl.DateTimeFormat(`zh-CN`, { month: `2-digit`, day: `2-digit` });
function Vr(e2) {
  return Rr.format(e2);
}
function Hr(e2) {
  return e2 <= 24 ? Vr : e2 <= 168 ? (e3) => zr.format(e3) : (e3) => Br.format(e3);
}
function Ur(e2) {
  return e2.replace(`GNU/Linux `, ``).replace(/\s*\([^)]*\)\s*$/, ``);
}
function Wr(e2) {
  return e2.replace(/\((R|TM|r|tm)\)/g, ``).replace(/\s+(CPU|Processor)\b/g, ``).replace(/\s+\d+-Core\b/g, ``).replace(/\s+/g, ` `).trim();
}
var Gr = [1, 2, 5, 10, 15, 30, 60, 120, 180, 360, 720, 1440, 2880, 10080, 20160, 43200, 86400, 129600, 259200].map((e2) => e2 * 6e4);
function Kr(e2, t2, n2 = 8) {
  let r2 = Gr.find((r3) => (t2 - e2) / r3 <= n2) ?? Gr[Gr.length - 1], i2 = new Date(e2).getTimezoneOffset() * 6e4, a2 = [];
  for (let n3 = Math.ceil((e2 - i2) / r2) * r2 + i2; n3 <= t2; n3 += r2) a2.push(n3);
  return a2;
}
function qr(e2, t2, n2 = 10, r2 = 1 / 0) {
  let i2 = Math.min(r2, Math.max(e2, t2)) / 4, a2 = n2 ** Math.floor(Math.log(i2) / Math.log(n2)), o2 = Jr[n2].map((e3) => e3 * a2).find((e3) => e3 >= i2);
  return Math.min(r2, (o2 ?? i2) * 4);
}
var Jr = { 10: [1, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10], 1024: [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024] };
function Yr(e2) {
  return [0, 0.25, 0.5, 0.75, 1].map((t2) => e2 * t2);
}
var Xr = [1, 2, 2.5, 5, 10];
function Zr(e2, t2) {
  if (!Number.isFinite(e2) || !Number.isFinite(t2) || !(t2 > e2)) return [];
  let n2 = (t2 - e2) / 4, r2 = 10 ** Math.floor(Math.log10(Math.max(n2, Number.MIN_VALUE))), i2 = (e3) => {
    let t3 = e3 * r2;
    return Number.isFinite(t3) && t3 > 0 ? t3 : n2;
  }, a2 = i2(Xr.find((e3) => e3 * r2 >= n2) ?? 10), o2 = (n3) => Math.floor(t2 / n3) - Math.ceil(e2 / n3) + 1, s2 = Xr.filter((e3) => e3 * r2 < a2);
  for (; o2(a2) < 3 && s2.length; ) a2 = i2(s2.pop());
  let c2 = [], l2 = Math.ceil(e2 / a2 - 1e-9);
  for (let e3 = l2; c2.length < 64; e3++) {
    let n3 = e3 * a2;
    if (n3 > t2 + a2 * 1e-9) break;
    c2.push(n3);
  }
  return c2;
}
function Qr(e2) {
  let t2 = e2.hi - e2.lo;
  if (!(t2 > 0) || !(e2.factor > 0) || !Number.isFinite(e2.anchor)) return { lo: e2.lo, hi: e2.hi };
  let n2 = e2.anchor - (e2.anchor - e2.lo) * e2.factor, r2 = e2.anchor + (e2.hi - e2.anchor) * e2.factor, i2 = Math.min(e2.floor, t2);
  if (r2 - n2 < i2) {
    let t3 = Math.min(Math.max(e2.ratio, 0), 1);
    n2 = e2.anchor - t3 * i2, r2 = e2.anchor + (1 - t3) * i2;
  }
  return n2 < 0 && (n2 = 0), r2 > e2.cap && (r2 = e2.cap), r2 - n2 < i2 * 1e-9 && (r2 = Math.min(e2.cap, n2 + i2), r2 - n2 < i2 * 1e-9 && (n2 = Math.max(0, r2 - i2))), { lo: n2, hi: r2 };
}
function $r(e2, t2 = 7, n2 = 3) {
  let r2 = t2 >> 1;
  return e2.map((t3, i2) => {
    if (t3 === null) return t3;
    let a2 = e2.slice(Math.max(0, i2 - r2), i2 + r2 + 1).filter((e3) => e3 !== null), o2 = ei(a2), s2 = Math.max(ei(a2.map((e3) => Math.abs(e3 - o2))), 1);
    return Math.abs(t3 - o2) > n2 * 1.4826 * s2 ? o2 : t3;
  });
}
function ei(e2) {
  let t2 = [...e2].sort((e3, t3) => e3 - t3), n2 = t2.length >> 1;
  return t2.length % 2 ? t2[n2] : (t2[n2 - 1] + t2[n2]) / 2;
}
var ti = [`system`, `auto`, `light`, `dark`], ni = [`both`, `card`, `detail`, `none`];
function ri(e2) {
  return e2 === `both` || e2 === `card`;
}
function ii(e2) {
  return e2 === `both` || e2 === `detail`;
}
var ai = { cardStyle: `plain`, listTop: `bothBudget`, pingLines: ``, remarkPlacement: `both`, rankingsOn: true, themeMode: `system` }, oi = [`classic`, `plain`, `latency`, `detailed`, `wide`, `compact`];
function si(e2) {
  let t2 = e2 === `detail` ? `latency` : e2;
  return oi.includes(t2) ? t2 : null;
}
function ci(e2) {
  return si(e2) ?? ai.cardStyle;
}
function li(e2, t2 = {}) {
  if (e2 === `none` || e2 === `groups` || e2 === `summary` || e2 === `budget` || e2 === `both` || e2 === `bothBudget`) return e2;
  let n2 = t2.showSummary !== void 0 || t2.showGroupTabs !== void 0, r2 = t2.showSummary === true, i2 = t2.showGroupTabs === true;
  return r2 && i2 ? `both` : r2 ? `summary` : i2 ? `groups` : n2 ? `none` : ai.listTop;
}
function ui(e2) {
  return e2 === `groups` || e2 === `both` || e2 === `bothBudget`;
}
function di(e2) {
  return e2 === `summary` || e2 === `budget` || e2 === `both` || e2 === `bothBudget`;
}
function fi(e2) {
  return e2 === `budget` || e2 === `bothBudget`;
}
function pi(e2) {
  let t2 = e2 && typeof e2 == `object` ? e2 : {};
  return { cardStyle: ci(t2.cardStyle), listTop: li(t2.listTop, { showSummary: t2.showSummary, showGroupTabs: t2.showGroupTabs }), pingLines: typeof t2.pingLines == `string` ? t2.pingLines : ai.pingLines, remarkPlacement: ni.includes(t2.remarkPlacement) ? t2.remarkPlacement : ai.remarkPlacement, rankingsOn: typeof t2.rankingsOn == `boolean` ? t2.rankingsOn : ai.rankingsOn, themeMode: ti.includes(t2.themeMode) ? t2.themeMode : ai.themeMode, pveVmNodes: typeof t2.pveVmNodes === `string` ? t2.pveVmNodes : `21
16`, integratedGpuNodes: typeof t2.integratedGpuNodes === `string` ? t2.integratedGpuNodes : `` };
}
function mi(e2 = /* @__PURE__ */ new Date()) {
  return (e2.getUTCHours() + 8) % 24;
}
function hi(e2 = /* @__PURE__ */ new Date()) {
  let t2 = mi(e2);
  return t2 >= 19 || t2 < 7;
}
function gi(e2, t2, n2 = /* @__PURE__ */ new Date()) {
  return e2 === `dark` ? true : e2 === `light` ? false : e2 === `auto` ? hi(n2) : t2;
}
function _i(e2) {
  return (e2.public_remark ?? ``).trim();
}
function vi(e2) {
  return e2.split(/[,，]/).map((e3) => e3.trim()).filter(Boolean);
}
function yi(e2) {
  return vi(_i(e2));
}
function bi(e2) {
  return (e2.remark ?? ``).split(/\r?\n/).flatMap((e3) => vi(e3));
}
function xi(e2, t2) {
  return ii(t2) && Si(e2).length > 0;
}
function Si(e2) {
  let t2 = bi(e2).map((e3) => ({ text: e3, own: true })), n2 = yi(e2).map((e3) => ({ text: e3, own: false }));
  return [...t2, ...n2];
}
function Ci(e2) {
  if (typeof e2.month_used == `number`) return e2.month_used;
  let { month_rx: t2, month_tx: n2 } = e2;
  switch (e2.traffic_mode) {
    case `up`:
      return n2;
    case `down`:
      return t2;
    case `max`:
      return Math.max(t2, n2);
    default:
      return t2 + n2;
  }
}
function wi(e2) {
  return e2.cpu_cores > 0 || e2.mem_total > 0;
}
function Ti(e2) {
  return typeof e2.last_seen_ago == `number` ? Math.max(0, e2.last_seen_ago) : e2.last_seen ? Math.max(0, Date.now() / 1e3 - e2.last_seen) : 0;
}
function Ei({ node: e2 }) {
  let [t2, n2] = (0, S.useState)(false), r2 = (e2.country || ``).trim().toUpperCase();
  return r2 ? t2 ? (0, L.jsx)(Dn, { variant: `outline`, className: `shrink-0 font-normal text-muted-foreground`, children: r2 }) : (0, L.jsx)(`img`, { src: `/flags/${r2 === "TW" ? "cn" : r2.toLowerCase()}.svg`, alt: r2, title: r2, width: 24, height: 18, loading: `lazy`, className: `h-[18px] w-6 shrink-0 -translate-y-px rounded-[3px] object-cover ring-1 ring-border/70`, onError: () => n2(true) }) : null;
}
function Di(e2) {
  if (e2.online) return e2.metrics ? `\u5728\u7EBF ${Ar(e2.metrics.uptime)}` : `\u5728\u7EBF`;
  if (!wi(e2)) return null;
  let t2 = Ti(e2);
  return t2 >= 60 ? `\u79BB\u7EBF ${Ar(t2)}` : `\u79BB\u7EBF`;
}
function Oi(e2) {
  return e2.price > 0 ? Fr(e2.price, e2.currency) : null;
}
function ki(e2) {
  return e2.price <= 0 ? null : Ir[e2.billing_cycle] ?? (e2.billing_cycle || null);
}
function Ai(e2) {
  let t2 = e2.expires_in === void 0 ? jr(e2.expires_at) : e2.expires_in;
  return t2 == null ? null : t2 < 0 ? `\u5DF2\u8FC7\u671F ${-t2} \u5929` : t2 === 0 ? `\u4ECA\u5929\u5230\u671F` : `\u5269\u4F59 ${t2} \u5929`;
}
function ji({ node: e2 }) {
  return (Ai(e2) ?? `\u65E0\u671F\u9650`).replace(/(\d) 天$/, `$1\xA0\u5929`);
}
function Mi({ node: e2 }) {
  let t2 = Di(e2), n2 = Oi(e2), r2 = ki(e2);
  return !t2 && !n2 ? null : (0, L.jsxs)(`div`, { "data-meta": ``, className: `mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground`, children: [(0, L.jsx)(`span`, { className: `truncate`, children: t2 }), n2 && (0, L.jsx)(`span`, { className: `tnum shrink-0`, children: r2 ? `${n2} / ${r2}` : n2 })] });
}
function Ni({ children: e2, ...t2 }) {
  return (0, L.jsx)(`div`, { ...t2, className: `min-w-0 space-y-1.5 overflow-hidden rounded-md bg-muted/60 px-2 py-2 text-xs`, children: e2 });
}
function z({ icon: e2, children: t2, wrap: n2 }) {
  return (0, L.jsxs)(`span`, { className: `flex min-w-0 items-center gap-1.5`, children: [(0, L.jsx)(e2, { className: `size-3 shrink-0` }), (0, L.jsx)(`span`, { className: n2 ? `tnum truncate stat-wrap` : `tnum truncate`, children: t2 })] });
}
function B(e2) {
  return e2.traffic_limit > 0 ? Er(Ci(e2), e2.traffic_limit) : `${R(Ci(e2))} / \u221E`;
}
function Pi({ chips: e2, max: t2 = `full`, keep: n2 = false, compact: r2 = false }) {
  return (0, L.jsx)(L.Fragment, { children: e2.map((e3, i2) => (0, L.jsxs)(Dn, { variant: e3.own ? `outline` : `secondary`, className: (n2 ? `shrink-0 ` : `min-w-0 shrink `) + `font-normal ` + (e3.own ? `gap-1 text-muted-foreground ` : ``) + (r2 ? `px-1.5 py-[0px] text-[11px] leading-3.5` : ``), style: { maxWidth: t2 === `full` ? void 0 : t2 }, title: e3.own ? `\u4EC5\u81EA\u5DF1\u53EF\u89C1\uFF1A` + e3.text : e3.text, children: [e3.own && (0, L.jsx)(A, { className: `size-3 shrink-0`, "aria-hidden": true }), (0, L.jsx)(`span`, { className: `min-w-0 truncate`, children: e3.text })] }, i2 + `-` + e3.text)) });
}
function Fi(props) {
  return L.jsx(_RebuiltCard, props);
}
function Ii({ className: e2, ...t2 }) {
  return (0, L.jsx)(`div`, { "data-slot": `skeleton`, className: xn(`animate-pulse rounded-md bg-accent`, e2), ...t2 });
}
var Li = `modulepreload`, Ri = function(e2) {
  return `/` + e2;
}, zi = {}, Bi = function(e2, t2, n2) {
  let r2 = Promise.resolve();
  if (t2 && t2.length > 0) {
    let o2 = function(e4) {
      return Promise.all(e4.map((e5) => Promise.resolve(e5).then((e6) => ({ status: `fulfilled`, value: e6 }), (e6) => ({ status: `rejected`, reason: e6 }))));
    }, s2 = function(e4) {
      return import.meta.resolve ? import.meta.resolve(e4) : new URL(e4, import.meta.url).href;
    };
    let e3 = document.getElementsByTagName(`link`), i3 = document.querySelector(`meta[property=csp-nonce]`), a2 = i3?.nonce || i3?.getAttribute(`nonce`);
    r2 = o2(t2.map((t3) => {
      if (t3 = Ri(t3, n2), t3 = s2(t3), t3 in zi) return;
      zi[t3] = true;
      let r3 = t3.endsWith(`.css`);
      for (let n3 = e3.length - 1; n3 >= 0; n3--) {
        let i5 = e3[n3];
        if (i5.href === t3 && (!r3 || i5.rel === `stylesheet`)) return;
      }
      let i4 = document.createElement(`link`);
      if (i4.rel = r3 ? `stylesheet` : Li, r3 || (i4.as = `script`), i4.crossOrigin = ``, i4.href = t3, a2 && i4.setAttribute(`nonce`, a2), document.head.appendChild(i4), r3) return new Promise((e4, n3) => {
        i4.addEventListener(`load`, e4), i4.addEventListener(`error`, () => n3(Error(`Unable to preload CSS for ${t3}`)));
      });
    }));
  }
  function i2(e3) {
    let t3 = new Event(`vite:preloadError`, { cancelable: true });
    if (t3.payload = e3, window.dispatchEvent(t3), !t3.defaultPrevented) throw e3;
  }
  return r2.then((t3) => {
    for (let e3 of t3 || []) e3.status === `rejected` && i2(e3.reason);
    return e2().catch(i2);
  });
}, Vi = (0, S.lazy)(() => Bi(() => import("./NodeDetail-mrgu-1-6-3-20261125.js").then((e2) => ({ default: e2.NodeDetail })), []));
function Hi({ pct: e2 }) {
  return (0, L.jsx)(`div`, { className: `mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted`, children: (0, L.jsx)(`div`, { className: `h-full rounded-full bg-foreground/70 transition-[width] duration-500`, style: { width: `${e2 === null ? 0 : Math.min(100, Math.max(0, e2))}%` } }) });
}
function Ui(e2) {
  return e2 === null ? `\u2014` : `${e2 < 10 ? e2.toFixed(1) : e2.toFixed(0)}%`;
}
function Wi(e2) {
  if (!e2.online) return _offlineText(e2);
  let t2 = e2.metrics?.uptime;
  if (t2 === void 0 || t2 <= 0) return `\u5728\u7EBF`;
  let n2 = Math.floor(t2 / 86400);
  if (n2 > 0) return `${n2} \u5929`;
  let r2 = Math.floor(t2 / 3600);
  return r2 > 0 ? `${r2} \u5C0F\u65F6` : `${Math.floor(t2 / 60)} \u5206`;
}
function Gi(e2) {
  let t2 = e2.expires_in === void 0 ? jr(e2.expires_at) : e2.expires_in;
  return t2 == null ? { text: `\u221E`, soon: false, muted: true } : t2 < 0 ? { text: `\u8FC7\u671F ${-t2} \u5929`, soon: true, muted: false } : t2 <= 7 ? { text: `${t2} \u5929`, soon: true, muted: false } : { text: `${t2} \u5929`, soon: false, muted: false };
}
var Ki = { name: 0, os: 1280, uptime: 768, expiry: 1024, price: 1024, load: 768, net: 640, cpu: 0, mem: 640, disk: 768, traffic: 0 }, qi = { name: ``, os: `w-36`, uptime: `w-16`, expiry: `w-14`, price: `w-28`, load: `w-14`, net: `w-24 lg:w-44`, cpu: `w-14 sm:w-16 xl:w-20`, mem: `w-14 sm:w-16 xl:w-20`, disk: `w-12 xl:w-20`, traffic: `w-28 sm:w-32 xl:w-36` }, Ji = (e2) => e2 === 0 ? `` : e2 <= 640 ? `hidden sm:table-cell` : e2 <= 768 ? `hidden md:table-cell` : e2 <= 1024 ? `hidden lg:table-cell` : `hidden xl:table-cell`, V = (e2) => `${Ji(Ki[e2])} ${qi[e2]}`.trim(), Yi = `px-2 py-2 text-center text-xs font-normal text-muted-foreground`, Xi = `whitespace-nowrap px-2 py-2 text-center align-middle`;
function Zi() {
  let e2 = () => Object.values(Ki).filter((e3) => innerWidth >= e3).length, [t2, n2] = (0, S.useState)(e2);
  return (0, S.useEffect)(() => {
    let t3 = () => n2(e2());
    return addEventListener(`resize`, t3), () => removeEventListener(`resize`, t3);
  }, []), t2;
}
function Qi({ node: e2, span: t2, onOpenDetail: n2, historyDays: r2, remarkPlacement: i2 }) {
  return (0, L.jsx)(`tr`, { className: `bg-muted/30`, children: (0, L.jsx)(`td`, { colSpan: t2, className: `p-0`, children: (0, L.jsx)(`div`, { className: `border-t border-border/60 px-4 py-3`, children: wi(e2) ? (0, L.jsx)(S.Suspense, { fallback: (0, L.jsx)(Ii, { className: `h-72` }), children: (0, L.jsx)(Vi, { node: e2, embedded: true, onOpenDetail: n2, historyDays: r2, remarkPlacement: i2 }) }) : (0, L.jsx)(`p`, { className: `py-6 text-center text-sm text-muted-foreground`, children: `\u8FD8\u6CA1\u6709\u63A5\u5165\u3002\u5728\u540E\u53F0\u751F\u6210\u5B89\u88C5\u547D\u4EE4\u5E76\u6267\u884C\u4E00\u6B21\u3002` }) }) }) });
}
function $i({ node: e2, span: t2, open: n2, onToggle: r2, onOpenDetail: i2, onWarm: a2, historyDays: o2, remarkPlacement: s2, terms: c2, selected: l2 }) {
  let u2 = e2.online ? e2.metrics : null, d2 = u2 ? u2.cpu : null, f2 = u2 ? kr(u2.mem_used, u2.mem_total) : null, p2 = u2 ? kr(u2.disk_used, u2.disk_total) : null, m2 = Ci(e2), h2 = e2.traffic_limit > 0 ? Er(m2, e2.traffic_limit) : `${R(m2)} / \u221E`, g2 = e2.traffic_limit > 0 ? kr(m2, e2.traffic_limit) : null, _2 = Gi(e2), v2 = Ir[e2.billing_cycle] ?? (e2.billing_cycle || null);
  return (0, L.jsxs)(L.Fragment, { children: [(0, L.jsxs)(`tr`, { role: `button`, "aria-expanded": n2, tabIndex: 0, "data-node-card": e2.id, "data-online": e2.online ? "true" : "false", "data-selected": l2 ? `1` : void 0, onClick: r2, onKeyDown: (e3) => (e3.key === `Enter` || e3.key === ` `) && (e3.preventDefault(), r2()), onPointerOver: a2, onFocus: a2, onTouchStart: a2, className: `cursor-pointer outline-none transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 ${n2 ? `bg-muted/30` : ``} ${l2 ? `bg-accent` : ``}`, children: [(0, L.jsx)(`td`, { className: `px-3 py-2 align-middle`, children: (0, L.jsxs)(`span`, { className: `flex min-w-0 items-center gap-2`, children: [(0, L.jsx)(D, { className: `size-3.5 shrink-0 text-muted-foreground/60 transition-transform ${n2 ? `rotate-90` : ``}` }), (0, L.jsx)(Ei, { node: e2 }), (0, L.jsx)(`span`, { className: `truncate text-sm font-medium`, children: (0, L.jsx)(Sr, { text: e2.name, terms: c2 }) }), (0, L.jsx)(_NodeActions, { node: e2, onOpen: i2 }), _virtualizationInfo(e2) && (0, L.jsx)(`span`, { className: `node-compact-virt`, title: _virtualizationInfo(e2).title, children: _virtualizationInfo(e2).label }), (0, L.jsx)(_OfflineLabel, { node: e2 })] }) }), (0, L.jsx)(`td`, { className: `${V(`os`)} ${Xi} ${e2.os ? `` : `text-muted-foreground`}`, children: (0, L.jsx)(`span`, { className: `block truncate`, children: e2.os ? Ur(e2.os) : `\u2014` }) }), (0, L.jsx)(`td`, { className: `${V(`uptime`)} ${Xi} ${wi(e2) ? `` : `text-muted-foreground`}`, children: Wi(e2) }), (0, L.jsx)(`td`, { className: `${V(`expiry`)} ${Xi} tnum ${_2.muted ? `text-muted-foreground` : ``} ${_2.soon ? `font-medium` : ``}`, children: _2.text }), (0, L.jsx)(`td`, { className: `${V(`price`)} ${Xi} tnum ${e2.price > 0 ? `` : `text-muted-foreground`}`, children: e2.price > 0 ? (0, L.jsxs)(`span`, { className: `block truncate`, children: [Fr(e2.price, e2.currency), v2 ? ` / ${v2}` : ``] }) : `\u2014` }), (0, L.jsx)(`td`, { className: `${V(`load`)} ${Xi} tnum ${u2 ? `` : `text-muted-foreground`}`, children: (0, L.jsx)(_SegmentMetric, { node: e2, kind: `load`, table: true }) }), (0, L.jsx)(`td`, { className: `${V(`net`)} ${Xi}`, children: (0, L.jsxs)(`div`, { className: `tnum flex flex-col items-center gap-0.5 lg:flex-row lg:justify-center lg:gap-1`, children: [(0, L.jsxs)(`span`, { className: `inline-flex items-center gap-1`, children: [(0, L.jsx)(ie, { className: `size-3 shrink-0 text-muted-foreground` }), u2 ? Or(u2.net_rx) : `\u2014`] }), (0, L.jsx)(`span`, { className: `hidden text-muted-foreground/60 lg:inline`, children: `|` }), (0, L.jsxs)(`span`, { className: `inline-flex items-center gap-1`, children: [(0, L.jsx)(E, { className: `size-3 shrink-0 text-muted-foreground` }), u2 ? Or(u2.net_tx) : `\u2014`] })] }) }), (0, L.jsxs)(`td`, { className: `${V(`cpu`)} ${Xi}`, children: [(0, L.jsx)(_SegmentMetric, { node: e2, kind: `cpu`, table: true })] }), (0, L.jsxs)(`td`, { className: `${V(`mem`)} ${Xi}`, children: [(0, L.jsx)(_SegmentMetric, { node: e2, kind: `mem`, table: true })] }), (0, L.jsxs)(`td`, { className: `${V(`disk`)} ${Xi}`, children: [(0, L.jsx)(_SegmentMetric, { node: e2, kind: `disk`, table: true })] }), (0, L.jsxs)(`td`, { className: `${V(`traffic`)} ${Xi}`, children: [(0, L.jsx)(`span`, { className: `tnum block truncate font-medium`, children: h2 }), (0, L.jsx)(Hi, { pct: g2 })] })] }), n2 && (0, L.jsx)(Qi, { node: e2, span: t2, onOpenDetail: i2, historyDays: o2, remarkPlacement: s2 })] });
}
function ea({ nodes: e2, onOpen: t2, onWarm: n2, historyDays: r2, remarkPlacement: i2, terms: a2, cursorId: o2 }) {
  let s2 = Zi(), [c2, l2] = (0, S.useState)(null);
  return (0, L.jsx)(`div`, { "data-card-style": `compact`, className: `overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm`, children: (0, L.jsxs)(`table`, { className: `w-full table-fixed text-xs`, children: [(0, L.jsx)(`thead`, { children: (0, L.jsxs)(`tr`, { className: `border-b bg-muted/40`, children: [(0, L.jsx)(`th`, { className: `${V(`name`)} px-3 py-2 text-left text-xs font-normal text-muted-foreground`, children: `\u540D\u79F0` }), (0, L.jsx)(`th`, { className: `${V(`os`)} ${Yi}`, children: `\u7CFB\u7EDF` }), (0, L.jsx)(`th`, { className: `${V(`uptime`)} ${Yi}`, children: `\u5728\u7EBF` }), (0, L.jsx)(`th`, { className: `${V(`expiry`)} ${Yi}`, children: `\u5269\u4F59` }), (0, L.jsx)(`th`, { className: `${V(`price`)} ${Yi}`, children: `\u4EF7\u683C` }), (0, L.jsx)(`th`, { className: `${V(`load`)} ${Yi}`, children: `\u8D1F\u8F7D` }), (0, L.jsxs)(`th`, { className: `${V(`net`)} ${Yi}`, children: [`\u7F51\u901F`, (0, L.jsx)(`span`, { className: `hidden lg:inline`, children: ` \u2193|\u2191` })] }), (0, L.jsx)(`th`, { className: `${V(`cpu`)} ${Yi}`, children: `CPU` }), (0, L.jsx)(`th`, { className: `${V(`mem`)} ${Yi}`, children: `\u5185\u5B58` }), (0, L.jsx)(`th`, { className: `${V(`disk`)} ${Yi}`, children: `\u786C\u76D8` }), (0, L.jsx)(`th`, { className: `${V(`traffic`)} ${Yi}`, children: `\u6D41\u91CF` })] }) }), (0, L.jsx)(`tbody`, { className: `divide-y divide-border/60`, children: e2.map((e3) => (0, L.jsx)($i, { node: e3, span: s2, open: c2 === e3.id, onToggle: () => l2((t3) => t3 === e3.id ? null : e3.id), onOpenDetail: () => t2(e3.id, `latency`), onWarm: n2, historyDays: r2, remarkPlacement: i2, terms: a2, selected: e3.id === o2 }, e3.id)) })] }) });
}
function ta(e2) {
  let t2 = e2.metrics ? `\u8FD0\u884C\u65F6\u95F4 ${Ar(e2.metrics.uptime)}` : e2.online ? `\u5728\u7EBF` : wi(e2) ? `\u5DF2\u79BB\u7EBF` : `\u672A\u63A5\u5165`;
  return [Ur(e2.os), t2].filter(Boolean).join(` \xB7 `);
}
function na(e2) {
  let t2 = e2.metrics;
  return t2 ? kr(t2.load[0], Math.max(1, e2.cpu_cores || 1)) : null;
}
function ra(e2) {
  let t2 = Lr[e2.billing_cycle], n2 = e2.price > 0 ? `\u4EF7\u683C ${Fr(e2.price, e2.currency)}${t2 ? `/${t2}` : ``}` : ``, r2 = e2.expires_in === void 0 ? jr(e2.expires_at) : e2.expires_in;
  return [n2, r2 == null ? `` : r2 < 0 ? `\u5DF2\u8FC7\u671F ${-r2} \u5929` : r2 === 0 ? `\u4ECA\u5929\u5230\u671F` : `\u5269\u4F59 ${r2} \u5929`].filter(Boolean).join(` \xB7 `);
}
function ia(e2) {
  return e2.traffic_limit > 0 ? Er(Ci(e2), e2.traffic_limit) : `${R(Ci(e2))} / \u221E`;
}
var aa = 3;
function oa({ label: e2, value: t2, pct: n2, title: r2 }) {
  return (0, L.jsxs)(`div`, { className: `min-w-0`, title: r2, children: [(0, L.jsx)(`div`, { className: `truncate text-xs text-muted-foreground`, children: e2 }), (0, L.jsx)(`div`, { className: `tnum mt-0.5 truncate text-[13px] font-semibold leading-[18px]`, children: t2 }), (0, L.jsx)(`div`, { className: `mt-1 h-[3px] w-full overflow-hidden rounded-full bg-muted`, children: (0, L.jsx)(`div`, { className: `h-full rounded-full bg-foreground/70 transition-[width] duration-500`, style: { width: `${n2 === null ? 0 : Math.min(100, Math.max(0, n2))}%` } }) })] });
}
function sa(props) {
  return L.jsx(_RebuiltCard, { ...props, cardStyle: "wide" });
}
var ca = (e2) => Number.isFinite(e2) && e2 >= 0 ? e2 : 0, la = (e2, t2) => e2.sort - t2.sort || e2.id - t2.id;
function ua(e2) {
  return ca(e2.total_rx) + ca(e2.total_tx);
}
function da(e2, t2) {
  return !e2.online || !e2.metrics ? 0 : ca(t2 === `download` ? e2.metrics.net_rx : e2.metrics.net_tx);
}
function fa(e2, t2) {
  return [...e2].sort((e3, n2) => t2(n2) - t2(e3) || la(e3, n2)).slice(0, 5);
}
function pa(e2) {
  let t2 = e2.expires_at?.slice(0, 10);
  if (!t2 || !/^\d{4}-\d{2}-\d{2}$/.test(t2)) return null;
  let n2 = Date.parse(`${t2}T00:00:00Z`);
  return Number.isFinite(n2) && new Date(n2).toISOString().slice(0, 10) === t2 ? t2 : null;
}
function ma(e2) {
  return e2.filter((e3) => pa(e3) !== null).sort((e3, t2) => pa(e3).localeCompare(pa(t2)) || la(e3, t2));
}
function ha({ nodes: e2, onOpen: t2, onWarm: n2 }) {
  let [r2, i2] = (0, S.useState)(`download`), [, a2] = (0, S.useState)(0);
  (0, S.useEffect)(() => {
    let e3 = setInterval(() => a2((e4) => e4 + 1), 6e4);
    return () => clearInterval(e3);
  }, []);
  let o2 = fa(e2, ua), s2 = (e3) => da(e3, r2), c2 = fa(e2.filter((e3) => e3.online && e3.metrics), s2), l2 = ma(e2), u2 = (e3, r3 = true) => (0, L.jsxs)(`button`, { type: `button`, className: `ranking-node`, title: e3.name, onClick: () => t2(e3.id), onPointerEnter: n2, onFocus: n2, children: [r3 && (0, L.jsx)(Ei, { node: e3 }), (0, L.jsx)(`span`, { children: e3.name })] }), d2 = (e3, t3) => (0, L.jsx)(`tr`, { children: (0, L.jsx)(`td`, { colSpan: t3, className: `ranking-empty`, children: e3 }) });
  return (0, L.jsxs)(`section`, { className: `rankings-grid`, "aria-label": `\u8282\u70B9\u6392\u884C\u699C`, children: [(0, L.jsxs)(`article`, { className: `ranking-card`, "aria-labelledby": `traffic-ranking-title`, children: [(0, L.jsx)(`header`, { className: `ranking-header`, children: (0, L.jsx)(`h2`, { id: `traffic-ranking-title`, children: `\u8282\u70B9\u6D41\u91CF\u6392\u884C` }) }), (0, L.jsxs)(`table`, { className: `ranking-table`, children: [(0, L.jsx)(`thead`, { children: (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`th`, { "aria-label": `\u6392\u540D` }), (0, L.jsx)(`th`, { children: `\u540D\u79F0` }), (0, L.jsx)(`th`, { "aria-label": `\u6D41\u91CF\u5360\u6BD4` }), (0, L.jsx)(`th`, { className: `ranking-right`, children: `\u7D2F\u8BA1\u6D41\u91CF` })] }) }), (0, L.jsx)(`tbody`, { children: o2.length ? o2.map((e3, t3) => (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`td`, { className: `ranking-index`, children: t3 + 1 }), (0, L.jsx)(`td`, { children: u2(e3) }), (0, L.jsx)(`td`, { className: `ranking-bar-cell`, children: (0, L.jsx)(`div`, { className: `ranking-bar`, "aria-hidden": `true`, children: (0, L.jsx)(`span`, { style: { width: `${ua(o2[0]) ? ua(e3) / ua(o2[0]) * 100 : 0}%` } }) }) }), (0, L.jsx)(`td`, { className: `ranking-right ranking-value`, children: R(ua(e3), 1) })] }, e3.id)) : d2(`\u6682\u65E0\u8282\u70B9\u6D41\u91CF\u6570\u636E`, 4) })] })] }), (0, L.jsxs)(`article`, { className: `ranking-card ranking-speed`, "aria-labelledby": `speed-ranking-title`, children: [(0, L.jsxs)(`header`, { className: `ranking-header`, children: [(0, L.jsx)(`h2`, { id: `speed-ranking-title`, children: `\u8282\u70B9\u5B9E\u65F6\u6392\u884C` }), (0, L.jsxs)(`div`, { className: `ranking-select`, children: [(0, L.jsxs)(`select`, { "aria-label": `\u5B9E\u65F6\u6392\u884C\u901F\u5EA6\u7C7B\u578B`, value: r2, onChange: (e3) => i2(e3.target.value), children: [(0, L.jsx)(`option`, { value: `download`, children: `\u4E0B\u8F7D\u901F\u7387` }), (0, L.jsx)(`option`, { value: `upload`, children: `\u4E0A\u4F20\u901F\u7387` })] }), (0, L.jsx)(ce, { size: 15, "aria-hidden": `true` })] })] }), (0, L.jsxs)(`table`, { className: `ranking-table`, children: [(0, L.jsx)(`thead`, { children: (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`th`, { "aria-label": `\u6392\u540D` }), (0, L.jsx)(`th`, { children: `\u540D\u79F0` }), (0, L.jsx)(`th`, { "aria-label": `\u901F\u5EA6\u5360\u6BD4` }), (0, L.jsx)(`th`, { className: `ranking-right`, children: `\u5B9E\u65F6\u901F\u5EA6` })] }) }), (0, L.jsx)(`tbody`, { children: c2.length ? c2.map((e3, t3) => (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`td`, { className: `ranking-index`, children: t3 + 1 }), (0, L.jsx)(`td`, { children: u2(e3) }), (0, L.jsx)(`td`, { className: `ranking-bar-cell`, children: (0, L.jsx)(`div`, { className: `ranking-bar`, "aria-hidden": `true`, children: (0, L.jsx)(`span`, { style: { width: `${s2(c2[0]) ? s2(e3) / s2(c2[0]) * 100 : 0}%` } }) }) }), (0, L.jsxs)(`td`, { className: `ranking-right ranking-value`, children: [R(s2(e3), 1), `/s`] })] }, e3.id)) : d2(`\u6682\u65E0\u5728\u7EBF\u8282\u70B9\u901F\u5EA6\u6570\u636E`, 4) })] })] }), (0, L.jsxs)(`article`, { className: `ranking-card ranking-expiry`, "aria-labelledby": `expiry-ranking-title`, children: [(0, L.jsxs)(`header`, { className: `ranking-header`, children: [(0, L.jsxs)(`h2`, { id: `expiry-ranking-title`, children: [(0, L.jsx)(oe, { size: 15, "aria-hidden": `true` }), `\u5230\u671F\u65F6\u95F4\u6392\u884C\u699C`] }), (0, L.jsxs)(`span`, { className: `ranking-count`, children: [`\u5171 `, l2.length, ` \u53F0\u8BBE\u7F6E\u5230\u671F\u65E5`] })] }), (0, L.jsxs)(`table`, { className: `ranking-table`, children: [(0, L.jsx)(`thead`, { children: (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`th`, { children: `#` }), (0, L.jsx)(`th`, { children: `\u8282\u70B9` }), (0, L.jsx)(`th`, { className: `ranking-right`, children: `\u5230\u671F\u65E5\u671F` }), (0, L.jsx)(`th`, { className: `ranking-right`, children: `\u5269\u4F59\u65F6\u95F4` })] }) }), (0, L.jsx)(`tbody`, { children: l2.length ? l2.slice(0, 5).map((e3, t3) => {
    let n3 = typeof e3.expires_in == `number` && Number.isFinite(e3.expires_in) ? e3.expires_in : jr(pa(e3)), r3 = n3 === null ? `\u2014` : n3 < 0 ? `\u5DF2\u8FC7\u671F ${-n3} \u5929` : n3 === 0 ? `\u4ECA\u5929\u5230\u671F` : `\u5269 ${n3} \u5929`;
    return (0, L.jsxs)(`tr`, { children: [(0, L.jsx)(`td`, { className: `ranking-index`, children: t3 + 1 }), (0, L.jsx)(`td`, { children: u2(e3, true) }), (0, L.jsx)(`td`, { className: `ranking-right ranking-date`, children: pa(e3) }), (0, L.jsx)(`td`, { className: `ranking-right ranking-value${n3 !== null && n3 <= 7 ? ` ranking-urgent` : ``}`, children: r3 })] }, e3.id);
  }) : d2(`\u6682\u65E0\u8BBE\u7F6E\u5230\u671F\u65E5\u7684\u8282\u70B9`, 4) })] })] })] });
}
function ga({ value: e2, onChange: t2, onActivate: n2, onClose: r2, hits: i2, onMove: a2, onEnter: o2 }) {
  return (0, L.jsx)(ba, { value: e2, onChange: t2, onActivate: n2, onClose: r2, onMove: a2, onEnter: o2, className: `search-field-wide w-9 shrink-0 sm:focus-within:w-60`, title: e2 === `` ? `\u641C\u7D22\uFF08\u540D\u79F0 / \u5730\u533A / \u7CFB\u7EDF\uFF09` : `\u641C\u7D22\uFF1A${e2}\uFF08${i2} \u53F0\uFF09` });
}
function _a({ value: e2, onChange: t2, onClose: n2, onMove: r2, onEnter: i2 }) {
  return (0, L.jsx)(`div`, { className: `search-row border-t px-4 py-2 sm:hidden`, children: (0, L.jsx)(ba, { value: e2, onChange: t2, onClose: n2, onMove: r2, onEnter: i2, autoFocus: true, variant: `row`, className: `search-field-row flex w-full` }) });
}
var va = `search-input relative z-[1] h-9 w-full min-w-0 rounded-md border border-transparent bg-transparent px-2.5 text-sm text-transparent outline-none transition-all placeholder:text-transparent hover:bg-accent focus:bg-transparent sm:focus:border-input sm:focus:px-8 sm:focus:text-foreground sm:focus:ring-[3px] sm:focus:ring-ring/30 sm:focus:placeholder:text-muted-foreground dark:hover:bg-accent/50`, ya = `search-input relative z-[1] h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-8 text-sm outline-none transition-all placeholder:text-muted-foreground focus:ring-[3px] focus:ring-ring/30`;
function ba({ value: e2, onChange: t2, onActivate: n2, onClose: r2, onMove: i2, onEnter: a2, autoFocus: o2, className: s2, title: c2, variant: l2 = `square` }) {
  let u2 = (0, S.useRef)(null), d2 = l2 === `square`;
  return (0, L.jsxs)(`span`, { className: `search-field tap tap-9 relative flex items-center transition-all duration-150 ${s2 ?? ``}`, onMouseDown: (e3) => {
    e3.target === e3.currentTarget && (e3.preventDefault(), u2.current?.focus());
  }, children: [(0, L.jsx)(me, { className: `pointer-events-none absolute left-2.5 size-4`, "aria-hidden": `true` }), (0, L.jsx)(`input`, { ref: u2, type: `search`, className: d2 ? va : ya, value: e2, autoFocus: o2, onFocus: n2, onChange: (e3) => t2(e3.target.value), onKeyDown: (n3) => {
    if (n3.key === `ArrowDown` || n3.key === `ArrowUp`) {
      n3.preventDefault(), i2?.(n3.key === `ArrowDown` ? 1 : -1);
      return;
    }
    if (n3.key === `Enter`) {
      a2?.();
      return;
    }
    n3.key === `Escape` && (e2 === `` ? (u2.current?.blur(), r2?.()) : t2(``));
  }, placeholder: `\u641C\u7D22\u540D\u79F0/\u5730\u533A/\u7CFB\u7EDF`, title: c2, "aria-label": `\u641C\u7D22\u8282\u70B9\uFF1A\u540D\u79F0\u3001\u5730\u533A\u3001\u7CFB\u7EDF` }), e2 !== `` && (0, L.jsx)(`button`, { type: `button`, className: `search-clear tap tap-y-6 absolute right-1.5 z-[2] size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground`, onClick: () => {
    t2(``), u2.current?.focus();
  }, title: `\u6E05\u7A7A`, "aria-label": `\u6E05\u7A7A\u641C\u7D22`, children: (0, L.jsx)(ye, { className: `size-3.5` }) })] });
}
function xa(e2) {
  let t2 = { total: e2.length, online: 0, dayRx: 0, dayTx: 0, totalRx: 0, totalTx: 0, netRx: 0, netTx: 0, busiest: null, trafficBusiest: null, memoryPressure: null };
  for (let n2 of e2) {
    if (t2.dayRx += n2.day_rx || 0, t2.dayTx += n2.day_tx || 0, t2.totalRx += n2.total_rx || 0, t2.totalTx += n2.total_tx || 0, !n2.online) continue;
    t2.online++;
    let e3 = n2.metrics;
    if (!e3) continue;
    t2.netRx += e3.net_rx, t2.netTx += e3.net_tx;
    let r2 = e3.net_rx + e3.net_tx;
    if (Number.isFinite(r2) && r2 >= 0 && (!t2.trafficBusiest || r2 > t2.trafficBusiest.speed) && (t2.trafficBusiest = { name: n2.name, speed: r2 }), Number.isFinite(e3.mem_total) && e3.mem_total > 0 && Number.isFinite(e3.mem_used) && e3.mem_used >= 0) {
      let r3 = Math.min(100, e3.mem_used / e3.mem_total * 100);
      (!t2.memoryPressure || r3 > t2.memoryPressure.percent) && (t2.memoryPressure = { name: n2.name, percent: r3 });
    }
    (!t2.busiest || e3.cpu > t2.busiest.cpu) && (t2.busiest = { name: n2.name, cpu: e3.cpu });
  }
  return t2;
}
function Sa({ title: e2, hint: t2, detail: n2, children: r2 }) {
  let [i2, a2] = (0, S.useState)(false), o2 = (0, S.useRef)(null);
  return (0, S.useEffect)(() => {
    if (!i2) return;
    let e3 = (e4) => {
      let t4 = e4.target;
      (!(t4 instanceof HTMLElement) || !o2.current?.contains(t4)) && a2(false);
    }, t3 = (e4) => {
      e4.key === `Escape` && a2(false);
    };
    return document.addEventListener(`pointerdown`, e3), document.addEventListener(`keydown`, t3), () => {
      document.removeEventListener(`pointerdown`, e3), document.removeEventListener(`keydown`, t3);
    };
  }, [i2]), (0, L.jsxs)(`div`, { ref: o2, className: `relative flex min-w-0 flex-col ${n2 === void 0 ? `` : `rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}`, title: n2 ? void 0 : t2, tabIndex: n2 ? 0 : void 0, role: n2 ? `button` : void 0, "aria-expanded": n2 ? i2 : void 0, onPointerEnter: n2 ? (e3) => {
    e3.pointerType === `mouse` && a2(true);
  } : void 0, onPointerLeave: n2 ? (e3) => {
    e3.pointerType === `mouse` && a2(false);
  } : void 0, onFocus: n2 ? () => a2(true) : void 0, onBlur: n2 ? () => a2(false) : void 0, onClick: n2 ? () => a2(true) : void 0, children: [(0, L.jsx)(`div`, { className: `truncate text-xs text-muted-foreground`, children: e2 }), r2, n2 !== void 0 && i2 && (0, L.jsx)(`span`, { "data-budget-detail": ``, className: `budget-detail absolute left-0 top-full z-20 block w-max max-w-[15rem] space-y-1 rounded-md border bg-popover px-2.5 py-2 text-xs shadow-md`, children: n2 })] });
}
var Ca = 24, wa = 16;
function Ta({ children: e2 }) {
  let t2 = (0, S.useRef)(null);
  return (0, S.useLayoutEffect)(() => {
    let e3 = t2.current;
    if (!e3) return;
    let n2 = () => {
      e3.style.fontSize = ``, e3.style.lineHeight = ``;
      let t3 = e3.getBoundingClientRect().height, n3 = e3.clientWidth, r3 = e3.scrollWidth;
      n3 > 0 && r3 > n3 && (e3.style.lineHeight = `${t3}px`, e3.style.fontSize = `${Math.max(wa, Math.floor(Ca * n3 / r3))}px`);
    };
    n2();
    let r2 = new ResizeObserver(n2);
    r2.observe(e3);
    let i2 = [0, 120, 400, 1200].map((e4) => window.setTimeout(n2, e4)), a2 = () => n2();
    if (typeof document < `u` && document.fonts) {
      document.fonts.addEventListener?.(`loadingdone`, a2), document.fonts.ready?.then(n2).catch(() => {
      });
      let t3 = window.getComputedStyle(e3);
      document.fonts.load?.(`${t3.fontStyle} ${t3.fontWeight} ${t3.fontSize} ${t3.fontFamily}`)?.then(n2)?.catch(() => {
      });
    }
    return () => {
      r2.disconnect(), i2.forEach((e4) => window.clearTimeout(e4)), document.fonts?.removeEventListener?.(`loadingdone`, a2);
    };
  }, [e2]), (0, L.jsx)(`div`, { ref: t2, className: `tnum mt-1 truncate text-2xl font-semibold tracking-tight`, children: e2 });
}
function Ea({ children: e2, className: t2 = `` }) {
  return (0, L.jsx)(`div`, { className: `tnum mt-auto truncate pt-1 text-xs text-muted-foreground ${t2}`, children: e2 });
}
function Da({ children: e2 }) {
  return (0, L.jsx)(On, { className: `min-w-0 gap-0 p-4`, children: e2 });
}
function Oa({ children: e2 }) {
  return (0, L.jsx)(On, { className: `summary-pair grid min-w-0 grid-cols-2 gap-x-2 gap-y-0 p-4`, children: e2 });
}
function ka({ icon: e2, children: t2 }) {
  return (0, L.jsxs)(`span`, { className: `tnum inline-flex min-w-0 items-center gap-1`, children: [(0, L.jsx)(e2, { className: `size-3 shrink-0` }), (0, L.jsx)(`span`, { className: `truncate`, children: t2 })] });
}
function Aa({ children: e2 }) {
  let t2 = e2.match(/^([0-9.,]+)\s*(.+)$/);
  return t2 ? (0, L.jsxs)(L.Fragment, { children: [t2[1], (0, L.jsxs)(`span`, { className: `text-base font-normal text-muted-foreground`, children: [` `, t2[2]] })] }) : (0, L.jsx)(L.Fragment, { children: e2 });
}
var ja = 100, Ma = 28;
function Na(props) {
  return L.jsx(_SpeedBlocks, props);
}
function Pa({ fleet: e2, searching: t2 = false }) {
  let n2 = e2.total - e2.online;
  return (0, L.jsxs)(Sa, { title: `\u8282\u70B9`, children: [(0, L.jsxs)(Ta, { children: [e2.online, ` `, (0, L.jsxs)(`span`, { className: `text-base font-normal text-muted-foreground`, children: [`/ `, e2.total] })] }), (0, L.jsx)(Ea, { children: e2.total === 0 ? t2 ? `\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9` : `\u8FD8\u6CA1\u6709\u8282\u70B9` : n2 === 0 ? `\u5168\u90E8\u5728\u7EBF` : `${n2} \u53F0\u79BB\u7EBF` })] });
}
function Fa({ fleet: e2 }) {
  return (0, L.jsxs)(Sa, { title: `\u6700\u5FD9\u8282\u70B9`, hint: `\u5728\u7EBF\u8282\u70B9\u4E2D\u5B9E\u65F6\u4E0A\u4F20\u4E0E\u4E0B\u8F7D\u603B\u901F\u7387\u6700\u9AD8\u7684\u8282\u70B9`, children: [(0, L.jsx)(Ta, { children: e2.trafficBusiest ? (0, L.jsx)(Aa, { children: Or(e2.trafficBusiest.speed) }) : `\u2014` }), (0, L.jsx)(Ea, { children: e2.trafficBusiest ? e2.trafficBusiest.name : `\u65E0\u5728\u7EBF\u8282\u70B9` })] });
}
function Ia({ nodes: e2, group: t2, finance: n2 = false, searching: r2 = false }) {
  let i2 = xa(e2), a2 = Pn.get(t2) ?? [];
  return (0, L.jsxs)(`div`, { "data-home-summary": n2 ? `resource` : `basic`, className: `grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4`, children: [n2 ? (0, L.jsxs)(L.Fragment, { children: [(0, L.jsxs)(Oa, { children: [(0, L.jsx)(Pa, { fleet: i2, searching: r2 }), (0, L.jsx)(Fa, { fleet: i2 })] }), (0, L.jsxs)(Oa, { children: [(0, L.jsxs)(Sa, { title: `\u6700\u9AD8\u8D1F\u8F7D`, hint: `\u5728\u7EBF\u8282\u70B9\u4E2D CPU \u4F7F\u7528\u7387\u6700\u9AD8\u7684\u8282\u70B9`, children: [(0, L.jsx)(Ta, { children: i2.busiest ? i2.busiest.cpu.toFixed(1) + `%` : `\u2014` }), (0, L.jsx)(Ea, { children: i2.busiest?.name ?? `\u65E0\u5728\u7EBF\u8282\u70B9` })] }), (0, L.jsxs)(Sa, { title: `\u6700\u9AD8\u538B\u529B`, hint: `\u5728\u7EBF\u8282\u70B9\u4E2D\u5185\u5B58\u4F7F\u7528\u7387\u6700\u9AD8\u7684\u8282\u70B9\uFF08\u5DF2\u7528\u5185\u5B58 / \u603B\u5185\u5B58\uFF09`, children: [(0, L.jsx)(Ta, { children: i2.memoryPressure ? i2.memoryPressure.percent.toFixed(1) + `%` : `\u2014` }), (0, L.jsx)(Ea, { children: i2.memoryPressure?.name ?? `\u65E0\u5185\u5B58\u6570\u636E` })] })] })] }) : (0, L.jsxs)(L.Fragment, { children: [(0, L.jsx)(Da, { children: (0, L.jsx)(Pa, { fleet: i2, searching: r2 }) }), (0, L.jsx)(Da, { children: (0, L.jsx)(Fa, { fleet: i2 }) })] }), (0, L.jsx)(Da, { children: (0, L.jsxs)(Sa, { title: `本期流量`, children: [(0, L.jsxs)(`div`, { className: `summary-day-traffic mt-1 grid grid-cols-2 gap-x-2 text-2xl font-semibold tracking-tight`, children: [(0, L.jsx)(ka, { icon: ie, children: (0, L.jsx)(Aa, { children: R(i2.dayRx) }) }), (0, L.jsx)(ka, { icon: E, children: (0, L.jsx)(Aa, { children: R(i2.dayTx) }) })] }), (0, L.jsx)(Ea, { className: `summary-total-traffic`, children: (0, L.jsxs)(`span`, { className: `inline-flex items-center gap-1.5`, children: [`\u603B\u6D41\u91CF`, (0, L.jsx)(ka, { icon: ie, children: R(i2.totalRx) }), (0, L.jsx)(ka, { icon: E, children: R(i2.totalTx) })] }) })] }) }), (0, L.jsx)(Da, { children: (0, L.jsxs)(Sa, { title: `\u5B9E\u65F6\u7F51\u901F`, children: [(0, L.jsxs)(`div`, { className: `mt-1 grid grid-cols-2 gap-x-2 text-2xl font-semibold tracking-tight`, children: [(0, L.jsx)(ka, { icon: ie, children: (0, L.jsx)(Aa, { children: Or(i2.netRx) }) }), (0, L.jsx)(ka, { icon: E, children: (0, L.jsx)(Aa, { children: Or(i2.netTx) }) })] }), (0, L.jsx)(Na, { series: a2 })] }) })] });
}
var La = `jikasei`, Ra = `jikasei:card_style`;
function za(e2) {
  let [t2, n2] = (0, S.useState)(() => {
    try {
      return si(localStorage.getItem(Ra));
    } catch {
      return null;
    }
  }), r2 = (0, S.useCallback)((t3) => {
    n2(t3 === e2 ? null : t3);
    try {
      t3 === e2 ? localStorage.removeItem(Ra) : localStorage.setItem(Ra, t3);
    } catch {
    }
  }, [e2]);
  return [t2 ?? e2, r2];
}
function Ba() { return ""; }
function Va() {
  let [e2, t2] = (0, S.useState)(() => {
    let mode;
    try {
      mode = localStorage.getItem(`jikasei:theme_mode`);
    } catch {
    }
    return { ...ai, themeMode: [`system`, `auto`, `light`, `dark`].includes(mode) ? mode : ai.themeMode };
  });
  return (0, S.useEffect)(() => {
    let e3 = true;
    return Mn(`/themes/${La}/config`).then((n2) => {
      if (e3) {
        const config = pi(n2);
        try {
          localStorage.setItem(`jikasei:theme_mode`, config.themeMode);
        } catch {
        }
        t2(config);
      }
    }).catch(() => {
    }), () => {
      e3 = false;
    };
  }, []), _nodeDisplayConfig = { pveVmNodes: e2.pveVmNodes ?? `21
16`, integratedGpuNodes: e2.integratedGpuNodes ?? `` }, e2;
}
function Ha() {
  return (0, L.jsxs)(`svg`, { xmlns: `http://www.w3.org/2000/svg`, width: `24`, height: `24`, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: `2`, strokeLinecap: `round`, strokeLinejoin: `round`, "aria-hidden": `true`, children: [(0, L.jsx)(`path`, { d: `M16 7h.01` }), (0, L.jsx)(`path`, { d: `M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20` }), (0, L.jsx)(`path`, { d: `m20 7 2 .5-2 .5` }), (0, L.jsx)(`path`, { d: `M10 18v3` }), (0, L.jsx)(`path`, { d: `M14 17.75V21` }), (0, L.jsx)(`path`, { d: `M7 18a6 6 0 0 0 3.84-10.61` }), (0, L.jsx)(`path`, { d: `M13.6 3.4c.3-1.2 1-1.9 2-1.9.9 0 1.6.7 1.9 1.8` })] });
}
var Ua = `jikasei:site_name`, Wa = ``, Ga = () => Bi(() => import("./NodeDetail-mrgu-1-6-3-20261125.js").then((e2) => ({ default: e2.NodeDetail })), []), Ka = (0, S.lazy)(Ga);
function qa({ hasRemarks: e2 = false, hasConnections: t2 = false }) {
  return (0, L.jsxs)(`div`, { className: `detail-skeleton space-y-4`, "aria-busy": `true`, children: [(0, L.jsxs)(`div`, { className: `flex items-center gap-2`, children: [(0, L.jsx)(Ii, { className: `size-6 shrink-0 rounded-[3px]` }), (0, L.jsx)(Ii, { className: `h-7 w-44` })] }), (0, L.jsx)(`div`, { className: `grid gap-x-6 gap-y-3 md:grid-cols-2 lg:grid-cols-3`, children: (t2 ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5]).map((e3) => (0, L.jsxs)(`div`, { className: `min-w-0`, children: [(0, L.jsx)(Ii, { className: `h-4 w-12` }), (0, L.jsx)(Ii, { className: `h-5 w-28` })] }, e3)) }), e2 && (0, L.jsxs)(`div`, { className: `flex min-w-0 flex-wrap items-center gap-1`, children: [(0, L.jsx)(Ii, { className: `h-[22px] w-24 rounded-full` }), (0, L.jsx)(Ii, { className: `h-[22px] w-16 rounded-full` })] }), (0, L.jsxs)(`div`, { className: `space-y-2 border-t pt-4`, children: [(0, L.jsxs)(`div`, { className: `flex gap-1`, children: [(0, L.jsx)(Ii, { className: `h-6 w-12` }), (0, L.jsx)(Ii, { className: `h-6 w-16` })] }), (0, L.jsxs)(`div`, { className: `flex gap-1`, children: [(0, L.jsx)(Ii, { className: `h-6 w-16` }), (0, L.jsx)(Ii, { className: `h-6 w-16` }), (0, L.jsx)(Ii, { className: `h-6 w-16` })] })] }), (0, L.jsx)(`div`, { className: `space-y-5`, children: [0, 1, 2, 3, 4].map((e3) => (0, L.jsxs)(`div`, { children: [(0, L.jsx)(Ii, { className: `mb-2 h-4 w-16` }), (0, L.jsx)(Ii, { className: `h-40 w-full` })] }, e3)) })] });
}
function Ja() {
  let e2 = new URLSearchParams(location.search);
  return { group: e2.get(`group`), q: e2.get(`q`) ?? `` };
}
function Ya(id, tab, filters) {
  const params = new URLSearchParams();
  if (filters.group !== null) params.set("group", filters.group);
  if (filters.q.trim()) params.set("q", filters.q);
  if (id !== null && tab) params.set("tab", tab);
  return themeRoute(id, params);
}
function Xa(onPop) {
  const [id, setId] = S.useState(routeNodeId);
  S.useEffect(() => {
    const onRoute = () => {
      setId(routeNodeId());
      onPop(Ja());
    };
    addEventListener("popstate", onRoute);
    return () => removeEventListener("popstate", onRoute);
  }, [onPop]);
  return [id, (next, url) => {
    history.pushState({}, "", url ?? themeRoute(next));
    setId(next);
    window.dispatchEvent(new Event("cfsm:navigate"));
    scrollTo(0, 0);
  }];
}
var Za = matchMedia(`(prefers-color-scheme: dark)`);
function Qa(e2) {
  let [t2, n2] = (0, S.useState)(() => {
    try {
      return localStorage.getItem(`theme`);
    } catch {
      return null;
    }
  }), r2 = (0, S.useSyncExternalStore)((e3) => (Za.addEventListener(`change`, e3), () => Za.removeEventListener(`change`, e3)), () => Za.matches), [i2, a2] = (0, S.useState)(() => hi()), [o2, s2] = (0, S.useState)(e2);
  o2 !== e2 && (s2(e2), a2(hi())), (0, S.useEffect)(() => {
    if (e2 !== `auto`) return;
    let t3 = setInterval(() => a2(hi()), 6e4);
    return () => clearInterval(t3);
  }, [e2]);
  let c2 = e2 === `auto` ? i2 : gi(e2, r2), l2 = t2 ? t2 === `dark` : c2;
  return (0, S.useLayoutEffect)(() => {
    document.documentElement.classList.toggle(`dark`, l2);
    document.documentElement.style.colorScheme = l2 ? `dark` : `light`;
    try {
      localStorage.setItem(`jikasei:resolved_theme`, l2 ? `dark` : `light`);
    } catch {
    }
    let e3 = document.head;
    for (let t4 of e3.querySelectorAll(`meta[name="theme-color"]`)) t4.remove();
    let t3 = document.createElement(`meta`);
    t3.name = `theme-color`;
    let n3 = l2 ? `#2b2b2b` : `#fafafa`, r3 = document.createElement(`canvas`);
    r3.width = r3.height = 1;
    let i3 = r3.getContext(`2d`);
    if (i3) {
      i3.fillStyle = n3, i3.fillStyle = n3, i3.fillRect(0, 0, 1, 1);
      let [e4, t4, r4] = i3.getImageData(0, 0, 1, 1).data;
      n3 = `rgb(${e4}, ${t4}, ${r4})`;
    }
    t3.content = n3, e3.append(t3);
  }, [l2]), [l2, () => {
    let e3 = l2 ? `light` : `dark`, t3 = e3 === `dark` === c2 ? null : e3;
    try {
      t3 === null ? localStorage.removeItem(`theme`) : localStorage.setItem(`theme`, t3);
    } catch {
    }
    const root = document.documentElement;
    root.classList.add(`theme-switching`);
    root.classList.toggle(`dark`, e3 === `dark`);
    root.style.colorScheme = e3;
    clearTimeout(window.__themeSwitchTimer);
    window.__themeSwitchTimer = setTimeout(() => root.classList.remove(`theme-switching`), 220);
    n2(t3);
  }];
}
function $a() {
  let e2 = Va(), [t2, n2] = Qa(e2.themeMode), r2 = Ba(), [i2, a2] = (0, S.useState)(null), [o2, s2] = (0, S.useState)(``), { nodes: c2, error: l2, closed: u2 } = Ln(), [d2, f2] = (0, S.useState)(() => Ja().group), [p2, m2] = (0, S.useState)(() => Ja().q), [h2, g2] = (0, S.useState)(false), [_2, v2] = (0, S.useState)(null), [y2, b2] = Xa((0, S.useCallback)((e3) => {
    f2(e3.group), m2(e3.q), v2(null);
  }, [])), [x2, ee2] = za(e2.cardStyle), C2 = x2 === `wide` ? `max-w-[1080px]` : `max-w-[1280px]`, te2 = () => g2(false), ne2 = () => {
    let e3 = typeof matchMedia == `function` && matchMedia(`(max-width: 639px)`).matches;
    g2((t3) => e3 ? !t3 : false);
  }, w2 = () => {
    g2(false), m2(``), v2(null);
  }, T2 = (e3) => {
    m2(e3), v2(null);
  }, re2 = (0, S.useCallback)(() => Mn(`/me`).then((e3) => {
    a2(e3), s2(``);
  }).catch((e3) => s2(e3.message || `\u7F51\u7EDC\u9519\u8BEF`)), []);
  (0, S.useEffect)(() => {
    re2();
  }, [re2]);
  let ie2 = (0, S.useRef)(false), E2 = (0, S.useCallback)(() => {
    ie2.current = true, Ga();
  }, []), ae2 = c2 !== null;
  (0, S.useEffect)(() => {
    if (ie2.current) return;
    if (y2 !== null) {
      E2();
      return;
    }
    if (!ae2) return;
    let e3 = 0, t3 = 0, n3 = requestAnimationFrame(() => {
      t3 = requestAnimationFrame(() => {
        typeof requestIdleCallback == `function` ? e3 = requestIdleCallback(E2, { timeout: 2e3 }) : E2();
      });
    });
    return () => {
      cancelAnimationFrame(n3), cancelAnimationFrame(t3), e3 && cancelIdleCallback(e3);
    };
  }, [y2, ae2, E2]), (0, S.useEffect)(() => {
    u2 && re2();
  }, [u2, re2]), (0, S.useEffect)(() => {
    i2 && !i2.public_page && !i2.authed && (location.href = `/admin#/admin`);
  }, [i2]);
  let oe2 = [...c2 ?? []].sort((e3, t3) => {
    let n3 = (e4) => Number(!!(e4.online && e4.metrics));
    return n3(t3) - n3(e3) || e3.sort - t3.sort || String(e3.id).localeCompare(String(t3.id));
  }), se2 = oe2.find((e3) => e3.id === y2), ce2 = An(oe2, d2, ui(e2.listTop)), D2 = xr(ce2.shown, p2), O2 = { ...ce2, shown: D2.shown }, le2 = ce2.current;
  (0, S.useEffect)(() => {
    y2 === null && history.replaceState({}, ``, Ya(null, null, { group: le2, q: p2 }));
  }, [y2, le2, p2]);
  let ue2 = (e3, t3 = null) => {
    b2(e3, Ya(e3, t3, { group: le2, q: p2 }));
  }, de2 = () => {
    b2(null, Ya(null, null, { group: le2, q: p2 }));
  }, k2 = (e3) => {
    let t3 = D2.shown.length;
    t3 !== 0 && v2((n3) => n3 === null ? e3 === 1 ? 0 : t3 - 1 : (n3 + e3 + t3) % t3);
  }, A2 = () => {
    let e3 = _2 === null ? void 0 : D2.shown[_2];
    e3 && ue2(e3.id);
  }, j2 = _2 !== null && _2 < D2.shown.length ? D2.shown[_2].id : null;
  return (0, S.useEffect)(() => {
    if (!i2) return;
    let e3 = i2.site_name || `Monitor`;
    window.__titleOwned = true, document.title = [se2?.name, e3].filter(Boolean).join(` \xB7 `);
    try {
      localStorage.setItem(Ua, e3);
    } catch {
    }
  }, [se2?.name, i2]), i2 ? !i2.public_page && !i2.authed ? null : (0, L.jsxs)(`div`, { className: `flex min-h-svh flex-col`, children: [(0, L.jsxs)(`header`, { className: `sticky top-0 z-10 border-b bg-background/80 backdrop-blur`, children: [(0, L.jsxs)(`div`, { className: `mx-auto flex ${C2} items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6`, children: [(0, L.jsxs)(`button`, { className: `tap tap-8 flex max-w-[55%] shrink-0 items-center gap-2.5 font-semibold transition-opacity hover:opacity-70`, onClick: de2, children: [(0, L.jsx)(eo, {}), (0, L.jsx)(`span`, { className: `truncate`, children: i2.site_name || `Monitor` })] }), (0, L.jsx)(`div`, { className: `flex-1` }), y2 === null && (0, L.jsx)(ga, { value: p2, onChange: T2, onActivate: ne2, onClose: te2, hits: D2.hit, onMove: k2, onEnter: A2 }), (0, L.jsxs)(`div`, { className: `header-tools -my-1.5 flex min-w-0 items-center gap-3 overflow-x-auto px-1.5 py-1.5`, children: [(0, L.jsx)(Cn, { variant: `ghost`, size: `icon`, asChild: true, children: (0, L.jsx)(`a`, { href: `/admin#/admin`, title: i2.authed ? `\u8FDB\u5165\u540E\u53F0` : `\u767B\u5F55`, "aria-label": i2.authed ? `\u8FDB\u5165\u540E\u53F0` : `\u767B\u5F55`, children: (0, L.jsx)(ve, {}) }) }), y2 === null && (0, L.jsx)(Tn, { value: x2, siteDefault: e2.cardStyle, onPick: ee2 }), r2 && (0, L.jsx)(Cn, { variant: `ghost`, size: `icon`, asChild: true, children: (0, L.jsx)(`a`, { href: r2, title: `\u519C\u573A\u5165\u53E3`, "aria-label": `\u519C\u573A\u5165\u53E3`, children: (0, L.jsx)(Ha, {}) }) }), (0, L.jsx)(Cn, { variant: `ghost`, size: `icon`, onClick: n2, title: `\u5207\u6362\u4E3B\u9898`, "aria-label": `\u5207\u6362\u4E3B\u9898`, children: t2 ? (0, L.jsx)(he, {}) : (0, L.jsx)(fe, {}) })] })] }), y2 === null && h2 && (0, L.jsx)(_a, { value: p2, onChange: T2, onClose: w2, onMove: k2, onEnter: A2 })] }), (0, L.jsxs)(`main`, { className: `mx-auto w-full ${C2} flex-1 space-y-5 px-4 py-4 sm:px-6`, children: [l2 && (0, L.jsx)(`p`, { className: `text-sm text-destructive`, children: l2 }), y2 === null ? c2 ? (0, L.jsxs)(L.Fragment, { children: [di(e2.listTop) && (0, L.jsx)(Ia, { nodes: D2.shown, group: ce2.current, finance: fi(e2.listTop), searching: D2.active }), e2.rankingsOn && (0, L.jsx)(ha, { nodes: D2.shown, onOpen: ue2, onWarm: E2 }), D2.active && D2.shown.length === 0 ? (0, L.jsxs)(`p`, { className: `text-sm text-muted-foreground`, children: [`\u5F53\u524D\u7B5B\u9009\u4E0B\u6CA1\u6709\u5339\u914D\u300C`, D2.query.trim(), `\u300D\u7684\u8282\u70B9 \u2014\u2014 \u540D\u79F0\u3001\u5730\u533A\u3001\u7CFB\u7EDF\u4E09\u5904\u90FD\u80FD\u641C \uFF08\u591A\u4E2A\u8BCD\u7528\u7A7A\u683C\u9694\u5F00\uFF0C\u8981\u540C\u65F6\u547D\u4E2D\uFF09\uFF1B\u70B9\u641C\u7D22\u6846\u91CC\u90A3\u679A \xD7 \u6E05\u6389\u3002`] }) : null, (0, L.jsx)(no, { view: O2, group: d2, onGroup: f2, onOpen: ue2, onWarm: E2, latencyLines: e2.pingLines, cardStyle: x2, historyDays: i2.history_days, remarkPlacement: e2.remarkPlacement, terms: D2.terms, cursorId: j2 })] }) : x2 === `compact` ? (0, L.jsx)(`div`, { className: `space-y-2`, children: [0, 1, 2, 3, 4, 5].map((e3) => (0, L.jsx)(Ii, { className: `h-9` }, e3)) }) : x2 === `wide` ? (0, L.jsx)(`div`, { className: `grid gap-3 md:grid-cols-2`, children: [0, 1, 2, 3].map((e3) => (0, L.jsx)(Ii, { className: `h-56` }, e3)) }) : (0, L.jsx)(`div`, { className: `grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`, children: [0, 1, 2].map((e3) => (0, L.jsx)(Ii, { className: `h-72` }, e3)) }) : c2 ? se2 ? (0, L.jsx)(S.Suspense, { fallback: (0, L.jsx)(qa, { hasRemarks: xi(se2, e2.remarkPlacement), hasConnections: !!se2.metrics }), children: (0, L.jsx)(Ka, { node: se2, historyDays: i2.history_days, remarkPlacement: e2.remarkPlacement }) }) : (0, L.jsxs)(`p`, { className: `py-16 text-center text-sm text-muted-foreground`, children: [`\u8282\u70B9\u4E0D\u5B58\u5728\u6216\u672A\u516C\u5F00\u3002`, (0, L.jsx)(`button`, { className: `underline`, onClick: de2, children: `\u8FD4\u56DE\u5217\u8868` })] }) : (0, L.jsx)(qa, {})] }), L.jsx("footer", {
      className: "py-4 text-center text-xs text-muted-foreground",
      children: L.jsx("a", { href: "https://github.com/huilang-me/CF-Server-Monitor", children: "Powered by CF-Server-Monitor" })
    })] }) : (0, L.jsx)(`div`, { className: `grid min-h-svh place-items-center p-6 text-sm text-muted-foreground`, children: o2 ? (0, L.jsxs)(`div`, { className: `space-y-3 text-center`, children: [(0, L.jsxs)(`p`, { role: `alert`, children: [`\u52A0\u8F7D\u5931\u8D25\uFF1A`, o2] }), (0, L.jsx)(Cn, { onClick: re2, children: `\u91CD\u8BD5` })] }) : `\u52A0\u8F7D\u4E2D\u2026` });
}
function eo() {
  let [e2] = (0, S.useState)(() => document.querySelector(`link[rel~="icon"]`)?.getAttribute(`href`) || `/favicon.svg`), [t2, n2] = (0, S.useState)(false);
  return t2 ? null : (0, L.jsx)(`span`, { className: `size-8 shrink-0 overflow-hidden rounded-full bg-muted ring-1 ring-border/60`, children: (0, L.jsx)(`img`, { src: e2, alt: ``, className: `size-full object-cover`, onError: () => n2(true) }) });
}
function to(e2, t2 = 24, n2 = 12) {
  let [r2, i2] = (0, S.useState)(() => Math.min(e2, t2)), [a2, o2] = (0, S.useState)(e2);
  return a2 !== e2 && (o2(e2), i2(Math.min(e2, t2))), (0, S.useEffect)(() => {
    if (r2 >= e2) return;
    let t3 = setTimeout(() => i2((t4) => Math.min(e2, t4 + n2)), 0);
    return () => clearTimeout(t3);
  }, [r2, e2, n2]), r2;
}
function no({ view: e2, group: t2, onGroup: n2, onOpen: r2, onWarm: i2, latencyLines: a2, cardStyle: o2, historyDays: s2, remarkPlacement: c2, terms: l2, cursorId: u2 }) {
  let { groups: d2, current: f2, shown: p2, tabs: m2, total: h2, showTabs: g2 } = e2, _2 = p2.slice(0, to(p2.length));
  return (0, S.useEffect)(() => {
    u2 !== null && document.querySelector(`[data-node-card="${u2}"]`)?.scrollIntoView({ block: `nearest` });
  }, [u2]), (0, S.useEffect)(() => {
    f2 !== t2 && n2(f2);
  }, [f2, t2, n2]), (0, L.jsxs)(L.Fragment, { children: [g2 && d2.length > 0 && (0, L.jsx)(`div`, { role: `group`, "aria-label": `\u5206\u7EC4`, className: `-mx-1 -mt-2 mb-3 flex gap-1 overflow-x-auto px-1 pb-1`, children: m2.map(([e3, t3, r3]) => (0, L.jsxs)(Cn, { "aria-pressed": f2 === e3, size: `sm`, variant: f2 === e3 ? `secondary` : `ghost`, className: `shrink-0`, onClick: () => n2(e3), children: [t3, (0, L.jsx)(`span`, { className: `tnum text-muted-foreground`, children: r3 })] }, e3 === null ? `*` : `=${e3}`)) }), h2 === 0 ? (0, L.jsx)(`p`, { className: `py-16 text-center text-sm text-muted-foreground`, children: `\u8FD8\u6CA1\u6709\u8282\u70B9` }) : o2 === `compact` ? (0, L.jsx)(ea, { nodes: _2, onOpen: r2, onWarm: i2, historyDays: s2, remarkPlacement: c2, terms: l2, cursorId: u2 }) : o2 === `wide` ? (0, L.jsx)(`div`, { "data-card-style": `wide`, className: `grid items-start gap-3 md:grid-cols-2`, children: _2.map((e3) => (0, L.jsx)(sa, { node: e3, onOpen: () => r2(e3.id), onWarm: i2, remarkPlacement: c2, terms: l2, selected: e3.id === u2 }, e3.id)) }) : (0, L.jsx)(`div`, { "data-card-style": o2, className: `grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3 ${o2 === `detailed` ? `` : `xl:grid-cols-4`}`, children: _2.map((e3) => (0, L.jsx)(Fi, { node: e3, onOpen: () => r2(e3.id), onOpenLatency: () => r2(e3.id, `latency`), onWarm: i2, latencyLines: a2, cardStyle: o2, remarkPlacement: c2, terms: l2, selected: e3.id === u2 }, e3.id)) })] });
}
(0, xe.createRoot)(document.getElementById(`root`)).render((0, L.jsx)(S.StrictMode, { children: (0, L.jsx)($a, {}) }));
export { Ye as C, u as D, w as E, c as O, Mn as S, se as T, Yr as _, Ti as a, Ar as b, ri as c, R as d, Hr as f, Ur as g, Zr as h, wi as i, Dr as l, $r as m, Ei as n, xi as o, Wr as p, Pi as r, Si as s, Ii as t, qr as u, Or as v, de as w, Qr as x, Kr as y };
const _sgStops = [[0, 85, 255, 99], [10, 78, 255, 65], [20, 95, 255, 46], [30, 118, 255, 27], [40, 147, 255, 7], [50, 178, 242, 0], [60, 255, 255, 0], [70, 255, 140, 0], [80, 255, 68, 0], [90, 255, 0, 0], [100, 255, 0, 0]];
const _sgLoadStops = [[0, 85, 255, 99], [0.2, 78, 255, 65], [0.4, 95, 255, 46], [0.5, 118, 255, 27], [0.6, 147, 255, 7], [0.7, 178, 242, 0], [0.8, 255, 255, 0], [0.9, 255, 140, 0], [1, 255, 68, 0], [1.5, 255, 0, 0], [2, 255, 0, 0]];
function _sgNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}
function _sgRatio(used, total) {
  return _sgNumber(used) !== null && _sgNumber(total) > 0 ? Math.min(100, used / total * 100) : null;
}
function _sgColor(value, load = false) {
  const stops = load ? _sgLoadStops : _sgStops;
  const p2 = Math.max(0, Math.min(stops.at(-1)[0], value));
  for (let i2 = 1; i2 < stops.length; i2++) {
    if (p2 <= stops[i2][0]) {
      const t2 = (p2 - stops[i2 - 1][0]) / (stops[i2][0] - stops[i2 - 1][0]);
      return stops[i2].slice(1).map((v2, j2) => Math.round(stops[i2 - 1][j2 + 1] + (v2 - stops[i2 - 1][j2 + 1]) * t2));
    }
  }
  return [255, 0, 0];
}
function _sgValueStyle(value, load = false) {
  if (value === null) return {};
  const rgb = _sgColor(value, load);
  return { "--sg-value-dark": `rgb(${rgb.join(",")})`, "--sg-value-light": `rgb(${rgb.map((n2) => Math.round(n2 * 0.43)).join(",")})` };
}
function _sgData(node, kind) {
  const m2 = node.online ? node.metrics : null;
  const cores = _sgNumber(node.cpu_cores);
  if (kind === "cpu") return { label: "CPU", value: m2 ? _sgNumber(m2.cpu) : null, percent: m2 ? _sgNumber(m2.cpu) : null, unit: "%", foot: `${cores || 0} \u6838` };
  if (kind === "mem" || kind === "disk") {
    const used = m2?.[kind === "mem" ? "mem_used" : "disk_used"];
    const total = m2?.[kind === "mem" ? "mem_total" : "disk_total"];
    const value2 = _sgRatio(used, total);
    return { label: kind === "mem" ? "\u5185\u5B58" : "\u78C1\u76D8", value: value2, percent: value2, unit: "%", foot: m2 && value2 !== null ? `${R(used)} / ${R(total)}` : R(node[kind === "mem" ? "mem_total" : "disk_total"] || 0) };
  }
  const value = m2 ? _sgNumber(m2.load?.[0]) : null;
  const normalized = value !== null && cores > 0 ? value / cores : null;
  return { label: "\u8D1F\u8F7D", value, normalized, percent: normalized === null ? null : normalized * 100, unit: "", foot: m2?.load ? m2.load.map((n2) => _sgNumber(n2) === null ? "\u2014" : n2.toFixed(2)).join(" / ") : "\u2014", hint: cores > 0 ? `1 / 5 / 15 \u5206\u949F\u8D1F\u8F7D\uFF1B\u989C\u8272\u6309\u4E00\u5206\u949F\u8D1F\u8F7D \xF7 ${cores} \u6838\u8BC4\u4F30` : "\u6838\u5FC3\u6570\u672A\u77E5\uFF0C\u6682\u4E0D\u8BC4\u4F30\u8D1F\u8F7D\u989C\u8272\u4E0E\u8FDB\u5EA6" };
}
function _SegmentBar({ percent, kind }) {
  const count = percent === null ? 0 : Math.ceil(Math.max(0, Math.min(100, percent)) / 100 * 24);
  return L.jsx("div", { className: `sg-bar sg-${kind}`, "aria-hidden": true, children: Array.from({ length: 24 }, (_2, i2) => L.jsx("span", { className: i2 < count ? "sg-on" : void 0 }, i2)) });
}
function _SegmentValue({ data, kind }) {
  return L.jsxs("span", { className: `sg-readout${data.value === null ? " sg-empty" : ""}`, children: [
    L.jsx("strong", { className: "sg-value", style: _sgValueStyle(kind === "load" ? data.normalized : data.value, kind === "load"), children: data.value === null ? "\u2014" : data.value.toFixed(kind === "disk" ? 1 : 2) }),
    data.value !== null && data.unit && L.jsx("small", { children: data.unit })
  ] });
}
function _SegmentIcon({ kind }) {
  const icon = kind === "cpu" ? O : kind === "mem" ? j : kind === "disk" ? ue : null;
  return icon ? L.jsx(icon, { className: "sg-icon", "aria-hidden": true }) : L.jsxs("svg", { className: "sg-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, "aria-hidden": true, children: [L.jsx("path", { d: "M4 19a9 9 0 1 1 16 0" }), L.jsx("path", { d: "m12 13 5-5M12 13v4" })] });
}
function _SegmentMetric({ node, kind, table = false }) {
  const data = _sgData(node, kind);
  return L.jsxs("div", { className: `sg-metric sg-${kind}${table ? " sg-table" : ""}`, "data-segment-metric": kind, title: data.hint || `${data.label}\uFF1A${data.value === null ? "\u6682\u65E0\u5B9E\u65F6\u6570\u636E" : data.value.toFixed(2) + data.unit}`, children: [
    table ? L.jsx(_SegmentValue, { data, kind }) : L.jsxs("div", { className: "sg-heading", children: [L.jsxs("span", { className: "sg-label", children: [L.jsx(_SegmentIcon, { kind }), data.label] }), L.jsx(_SegmentValue, { data, kind })] }),
    !table && L.jsx("div", { className: "sg-foot", children: data.foot }),
    L.jsx(_SegmentBar, { percent: data.percent, kind })
  ] });
}
function _SegmentResources({ node, quota = true }) {
  return L.jsxs(L.Fragment, { children: [
    L.jsx("div", { className: "sg-resources", "data-segment-resources": node.id, children: ["cpu", "mem", "disk", "load"].map((kind) => L.jsx(_SegmentMetric, { node, kind }, kind)) }),
    quota && L.jsxs("div", { className: "sg-quota", children: [L.jsx("span", { children: "\u672C\u671F\u6D41\u91CF" }), L.jsx("span", { children: B(node) + (node.traffic_limit > 0 ? ` \xB7 ${Math.min(100, Ci(node) / node.traffic_limit * 100).toFixed(1)}%` : "") })] })
  ] });
}
function _hbSamples(values, limit = 24) {
  if (!values.length) return [];
  const size = Math.min(limit, values.length);
  return Array.from({ length: size }, (_2, i2) => {
    const bucket = values.slice(Math.floor(i2 * values.length / size), Math.floor((i2 + 1) * values.length / size));
    if (bucket.some((n2) => n2 === null || !Number.isFinite(n2) || n2 < 0)) return null;
    return Math.max(...bucket);
  });
}
function _LatencyBlocks({ values, className = "" }) {
  const samples = _hbSamples(values);
  const children = samples.length ? samples.map((value, i2) => L.jsx("span", {
    className: `hb-square ${value === null ? "hb-timeout" : value >= 200 ? "hb-bad" : value >= 100 ? "hb-warn" : "hb-good"}`,
    title: `\u6700\u8FD1 1 \u5C0F\u65F6 \xB7 \u7B2C ${i2 + 1}/${samples.length} \u683C\uFF1A${value === null ? "\u542B\u8D85\u65F6\u6216\u65E0\u6548\u91C7\u6837" : `\u6700\u9AD8 ${value.toFixed(1)} ms`}`
  }, i2)) : Array.from({ length: 24 }, (_2, i2) => L.jsx("span", { className: "hb-square hb-empty" }, i2));
  return L.jsx("span", { className: `hb-latency ${className}`, "data-latency-blocks": "", role: "img", "aria-label": `\u6700\u8FD1 1 \u5C0F\u65F6\u5EF6\u8FDF\u5386\u53F2\uFF0C\u5DE6\u65E7\u53F3\u65B0${samples.length ? "" : "\uFF0C\u6682\u65E0\u6570\u636E"}`, children });
}
function _SpeedBlocks({ series }) {
  const samples = series.slice(-24);
  const max = Math.max(1, ...samples.flatMap((sample) => [sample.rx, sample.tx]));
  return L.jsx("div", { className: "hb-speed", "data-speed-blocks": "", role: "img", "aria-label": "\u5B9E\u65F6\u7F51\u901F\u91C7\u6837\u65B9\u5757\uFF0C\u4E0A\u884C\u4E3A\u4E0B\u8F7D\uFF08\u7D2B\u8272\uFF09\uFF0C\u4E0B\u884C\u4E3A\u4E0A\u4F20\uFF08\u7EA2\u8272\uFF09\uFF0C\u5DE6\u65E7\u53F3\u65B0", children: ["rx", "tx"].map((key) => L.jsx("div", {
    className: `hb-speed-row hb-speed-${key}`,
    children: Array.from({ length: 24 }, (_2, i2) => {
      const sample = samples[i2 - (24 - samples.length)];
      const value = sample?.[key];
      return L.jsx("span", {
        className: `hb-square ${sample ? "hb-speed-sample" : "hb-empty"}`,
        style: sample ? { opacity: 0.5 + Math.max(0, Math.min(1, value / max)) * 0.5 } : void 0,
        title: sample ? `${key === "rx" ? "\u4E0B\u8F7D" : "\u4E0A\u4F20"} ${Or(value)}` : "\u7B49\u5F85\u5B9E\u65F6\u91C7\u6837"
      }, i2);
    })
  }, key)) });
}
function _systemInfo(node) {
  const os = String(node.os || "");
  const kernel = String(node.kernel || "");
  const identity = `${os} ${kernel}`;
  if (/proxmox|\bpve\b|pve-manager/i.test(identity)) return { icon: "proxmox", label: "Proxmox VE (PVE)" };
  const systems = [
    [/windows/i, "windows", "Windows"],
    [/ubuntu/i, "ubuntu", "Ubuntu"],
    [/debian/i, "debian", "Debian"],
    [/alpine/i, "alpinelinux", "Alpine Linux"],
    [/arch/i, "archlinux", "Arch Linux"],
    [/fedora/i, "fedora", "Fedora"],
    [/centos/i, "centos", "CentOS"],
    [/rocky/i, "rockylinux", "Rocky Linux"],
    [/alma/i, "almalinux", "AlmaLinux"],
    [/red\s*hat|rhel/i, "redhat", "Red Hat"],
    [/opensuse|suse/i, "opensuse", "openSUSE"],
    [/freebsd/i, "freebsd", "FreeBSD"],
    [/mac\s*os|darwin|os\s*x/i, "apple", "macOS"],
    [/gentoo/i, "gentoo", "Gentoo"],
    [/nixos/i, "nixos", "NixOS"],
    [/mint/i, "linuxmint", "Linux Mint"]
  ];
  for (const [pattern, icon, label] of systems) if (pattern.test(os)) return { icon, label };
  if (/linux/i.test(identity) || os) return { icon: "linux", label: os || "Linux" };
  return null;
}
function _SystemIcon({ node }) {
  const system = _systemInfo(node);
  if (!system) return null;
  return L.jsx("span", {
    className: "node-system-icon",
    title: [system.label, node.os, node.kernel].filter(Boolean).join(" \xB7 "),
    children: L.jsx("img", { src: `/assets/os-${system.icon}.svg`, width: 14, height: 14, alt: system.label, decoding: "async" })
  });
}
function _dataNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}
function _bytes(value) {
  return _dataNumber(value) === null ? "\u2014" : R(value);
}
function _rate(value) {
  if (_dataNumber(value) === null) return "\u2014";
  const units = ["B/s", "KB/s", "MB/s", "GB/s", "TB/s"];
  let scale = 0;
  while (value >= 1024 && scale < units.length - 1) {
    value /= 1024;
    scale++;
  }
  return `${value.toFixed(scale ? 1 : 0).replace(/\.0$/, "")} ${units[scale]}`;
}
function _stamp(value) {
  if (value === null || value === void 0 || value === "") return null;
  const ms = typeof value === "number" ? value < 1e12 ? value * 1e3 : value : Date.parse(value);
  return Number.isFinite(ms) && ms > 0 ? ms : null;
}
function _clock(value, full = false) {
  const ms = _stamp(value);
  if (!ms) return "\u2014";
  return new Date(ms).toLocaleString("zh-CN", full ? { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" } : { hour: "2-digit", minute: "2-digit" });
}
function _lastSeen(node) {
  return _stamp(node.last_seen) || (_dataNumber(node.last_seen_ago) !== null ? Date.now() - node.last_seen_ago * 1e3 : null);
}
function _offlineText(node, now = Date.now(), since = _lastSeen(node)) {
  if (node.online) return "\u5728\u7EBF";
  if (!since) return wi(node) ? "\u79BB\u7EBF \xB7 \u6700\u540E\u5728\u7EBF\u65F6\u95F4\u672A\u77E5" : "\u672A\u63A5\u5165";
  const seconds = Math.max(0, Math.floor((now - since) / 1e3));
  return `\u5DF2\u79BB\u7EBF ${seconds < 60 ? `${seconds} \u79D2` : Ar(seconds)}`;
}
function _OfflineLabel({ node }) {
  const [now, setNow] = S.useState(Date.now);
  const since = S.useMemo(() => _lastSeen(node), [node.id, node.last_seen, node.last_seen_ago]);
  S.useEffect(() => {
    if (node.online) return;
    const timer = setInterval(() => setNow(Date.now()), 1e4);
    return () => clearInterval(timer);
  }, [node.online]);
  return node.online ? null : L.jsxs("div", { className: "node-offline-label", children: [
    L.jsx("strong", { children: _offlineText(node, now, since) }),
    since && L.jsx("span", { children: `\u6700\u540E\u5728\u7EBF ${_clock(since, true)}` })
  ] });
}
const _trafficRequests = /* @__PURE__ */ new Map();
function _loadTraffic(nodeId, force = false) {
  const cached = _trafficRequests.get(nodeId);
  if (cached?.promise) return cached.promise;
  if (!force && cached && Date.now() - cached.at < 6e4) return Promise.resolve(cached.data);
  const entry = cached || {};
  entry.promise = Mn(`/nodes/${encodeURIComponent(nodeId)}/metrics?hours=24&points=288&series=metrics`).then((data) => {
    entry.data = data;
    entry.at = Date.now();
    return data;
  }).finally(() => {
    entry.promise = null;
  });
  _trafficRequests.set(nodeId, entry);
  if (_trafficRequests.size > 200) for (const [id, value] of _trafficRequests) {
    if (id !== nodeId && !value.promise) {
      _trafficRequests.delete(id);
      break;
    }
  }
  return entry.promise;
}
export function _trafficSummary(data) {
  const start = /* @__PURE__ */ new Date();
  start.setHours(0, 0, 0, 0);
  const rows = (data?.metrics || []).filter((row) => {
    const ts = _stamp(row.ts);
    return ts && ts >= start.getTime() && ts <= Date.now() + 6e4;
  });
  const peak = (key) => rows.reduce((best, row) => _dataNumber(row[key]) !== null && (!best || row[key] > best[key]) ? row : best, null);
  return { tx: peak("net_tx"), rx: peak("net_rx"), updated: rows.reduce((last, row) => Math.max(last, _stamp(row.ts)), 0), count: rows.length };
}
function _useTrafficStats(node, enabled = true) {
  const [state, setState] = S.useState({ data: null, error: "", loading: false });
  const [revision, setRevision] = S.useState(0);
  S.useEffect(() => {
    if (!enabled) return;
    let alive = true;
    const fetchData = (force) => {
      setState((old) => ({ ...old, loading: true }));
      _loadTraffic(node.id, force).then((data) => {
        if (alive) setState({ data, error: "", loading: false });
      }).catch((error) => {
        if (alive) setState((old) => ({ ...old, error: error.message || "\u65E0\u6CD5\u8BFB\u53D6\u5386\u53F2\u6570\u636E", loading: false }));
      });
    };
    setState({ data: null, error: "", loading: true });
    fetchData(revision > 0);
    return () => {
      alive = false;
    };
  }, [node.id, enabled, revision]);
  return { ...state, summary: _trafficSummary(state.data), refresh: () => setRevision((value) => value + 1) };
}
function _ActionGlyph({ kind }) {
  return L.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true, children: kind === "traffic" ? [
    L.jsx("path", { d: "M4 3v17h17" }),
    L.jsx("path", { d: "M8 16v-5m5 5V6m5 10V9" })
  ] : [L.jsx("circle", { cx: 12, cy: 12, r: 9 }), L.jsx("path", { d: "M12 11v6m0-10v1" })] });
}
function _panelLine(label, value, aside, key = label) {
  return L.jsxs("div", { className: "node-panel-line", children: [L.jsx("span", { children: label }), L.jsx("strong", { children: value ?? "\u2014" }), aside && L.jsx("small", { children: aside })] }, key);
}
function _NodeActions({ node, onOpen }) {
  const [open, setOpen] = S.useState(null);
  const box = S.useRef(null), first = S.useRef(null), panel = S.useRef(null);
  const [position, setPosition] = S.useState({ visibility: "hidden" });
  S.useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const rect = box.current?.getBoundingClientRect();
      if (!rect) return;
      const width = Math.min(350, innerWidth - 32), height = panel.current?.offsetHeight || 320;
      const left = Math.max(16, Math.min(innerWidth - width - 16, rect.right - width));
      const below = rect.bottom + 10;
      const top = below + height <= innerHeight - 16 ? below : Math.max(16, rect.top - height - 10);
      setPosition({ left, top, width, visibility: "visible" });
    };
    place();
    const observer = new ResizeObserver(place);
    if (panel.current) observer.observe(panel.current);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);
  const traffic = _useTrafficStats(node, open === "traffic");
  const system = _systemInfo(node);
  S.useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!box.current?.contains(event.target)) setOpen(null);
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(null);
        first.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  const stop = (event) => event.stopPropagation();
  const keydown = (event) => {
    event.stopPropagation();
    if (event.key === "Escape") {
      setOpen(null);
      first.current?.focus();
    }
  };
  const toggle = (kind) => (event) => {
    event.stopPropagation();
    setOpen((value) => value === kind ? null : kind);
  };
  const period = Lr[node.billing_cycle] || node.billing_cycle || "";
  return L.jsxs("span", { ref: box, className: "node-actions", onClick: stop, onKeyDown: keydown, onPointerOver: stop, children: [
    L.jsx("span", { className: `node-status-dot ${node.online ? "is-online" : ""}`, title: node.online ? "\u5728\u7EBF" : "\u79BB\u7EBF", "aria-label": node.online ? "\u5728\u7EBF" : "\u79BB\u7EBF" }),
    L.jsx("button", { ref: first, type: "button", className: "node-icon-button", "data-traffic-toggle": "", "aria-label": "本期流量\u4E0E\u5CF0\u503C\u901F\u5EA6", "aria-expanded": open === "traffic", onClick: toggle("traffic"), children: L.jsx(_ActionGlyph, { kind: "traffic" }) }),
    L.jsx("button", { type: "button", className: "node-icon-button node-os-button", "data-system-toggle": "", "aria-label": "\u670D\u52A1\u5668\u914D\u7F6E", "aria-expanded": open === "system", title: system?.label || "\u670D\u52A1\u5668\u914D\u7F6E", onClick: toggle("system"), children: system ? L.jsx("img", { src: `/assets/os-${system.icon}.svg`, width: 14, height: 14, alt: system.label }) : L.jsx(_ActionGlyph, { kind: "info" }) }),
    open && L.jsxs("section", { ref: panel, style: position, className: "node-action-panel", role: "region", "aria-label": open === "traffic" ? "\u6D41\u91CF\u7EDF\u8BA1" : "\u670D\u52A1\u5668\u914D\u7F6E", children: open === "traffic" ? [
      L.jsx("h4", { children: "本期流量" }),
      _panelLine("\u2191 \u4E0A\u884C", _bytes(node.day_tx), null, "day-tx"),
      _panelLine("\u2193 \u4E0B\u884C", _bytes(node.day_rx), null, "day-rx"),
      L.jsx("h4", { className: "node-panel-divider", children: "\u5CF0\u503C\u901F\u5EA6" }),
      _panelLine("\u2191 \u4E0A\u884C", _rate(traffic.summary.tx?.net_tx), traffic.summary.tx && _clock(traffic.summary.tx.ts)),
      _panelLine("\u2193 \u4E0B\u884C", _rate(traffic.summary.rx?.net_rx), traffic.summary.rx && _clock(traffic.summary.rx.ts)),
      traffic.error && L.jsx("p", { className: "node-panel-error", role: "alert", children: "\u5386\u53F2\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF0C\u6682\u65E0\u6CD5\u663E\u793A\u5CF0\u503C" }),
      !traffic.error && L.jsx("p", { className: "node-panel-note", children: traffic.loading && !traffic.data ? "\u6B63\u5728\u8BFB\u53D6\u5386\u53F2\u91C7\u6837\u2026" : traffic.summary.count ? `\u6309\u5386\u53F2\u91C7\u6837\u7EDF\u8BA1 \xB7 \u66F4\u65B0 ${_clock(traffic.summary.updated)}` : "今日暂无历史采样" }),
      L.jsxs("footer", { children: [L.jsx("button", { type: "button", onClick: traffic.refresh, children: "\u5237\u65B0" }), L.jsx("button", { type: "button", onClick: () => onOpen?.(), children: "\u660E\u7EC6 \u2197" })] })
    ] : [
      L.jsx("h4", { children: "\u670D\u52A1\u5668\u914D\u7F6E" }),
      _panelLine("\u578B\u53F7", node.name || "\u2014"),
      _panelLine("CPU", node.cpu_name ? Wr(node.cpu_name).split("@")[0].trim() : "\u2014", node.cpu_cores ? `${node.cpu_cores} \u903B\u8F91\u6838` : null),
      _panelLine("\u5185\u5B58", _bytes(node.metrics?.mem_total ?? node.mem_total)),
      _panelLine("\u786C\u76D8", _bytes(node.metrics?.disk_total ?? node.disk_total)),
      _panelLine("\u7CFB\u7EDF", node.os || "\u2014"),
      L.jsxs("footer", { children: [L.jsx("span", { children: `\u5230\u671F ${node.expires_at || "\u957F\u671F\u6709\u6548"}` }), L.jsx("span", { children: node.price > 0 ? `${Fr(node.price, node.currency)}${period ? ` / ${period}` : ""}` : "\u2014" })] })
    ] })
  ] });
}
function _NodeBadges({ node, remarkPlacement }) {
  const chips = ri(remarkPlacement ?? "both") ? Si(node) : [];
  return L.jsxs("div", { className: "node-badges", children: [
    node.price > 0 && L.jsx("span", { className: "node-price-badge", children: `${Fr(node.price, node.currency)}${Lr[node.billing_cycle] ? `/${Lr[node.billing_cycle]}` : ""}` }),
    _virtualizationInfo(node) && L.jsx("span", { className: "node-virt-badge", title: _virtualizationInfo(node).title, children: _virtualizationInfo(node).label }),
    ...chips.map((chip, i2) => L.jsx("span", { title: chip.own ? "\u4EC5\u81EA\u5DF1\u53EF\u89C1" : void 0, children: chip.text }, i2)),
    node.online && L.jsx("span", { className: "node-uptime-badge", children: Di(node) })
  ] });
}
function _RebuiltCard({ node, onOpen, onOpenLatency, onWarm, latencyLines, cardStyle = "plain", remarkPlacement, terms, selected }) {
  const m2 = node.online ? node.metrics : null;
  const wide = cardStyle === "wide";
  const latency = ["latency", "detailed", "classic"].includes(cardStyle);
  return L.jsxs(On, {
    "data-node-card": node.id,
    "data-online": node.online ? "true" : "false",
    "data-selected": selected ? "1" : void 0,
    className: `node-card-v2 ${wide ? "node-card-wide" : ""} ${selected ? "outline-2 outline-offset-1 outline-ring" : ""}`,
    onClick: onOpen,
    onPointerOver: onWarm,
    onFocus: onWarm,
    onTouchStart: onWarm,
    role: "button",
    tabIndex: 0,
    onKeyDown: (event) => {
      if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        onOpen();
      }
    },
    children: [
      L.jsxs("header", { className: "node-card-heading", children: [L.jsx(Ei, { node }), L.jsx("h3", { children: L.jsx(Sr, { text: node.name, terms }) }), L.jsx(_NodeActions, { node, onOpen })] }),
      L.jsx(_NodeBadges, { node, remarkPlacement }),
      L.jsx(_OfflineLabel, { node }),
      wi(node) ? L.jsxs(L.Fragment, { children: [
        L.jsx(_SegmentResources, { node }),
        L.jsxs("div", { className: "node-network-v2", children: [
          L.jsxs("div", { className: "node-upload", children: [L.jsx("span", { children: "\u2191" }), L.jsx("strong", { children: _rate(m2?.net_tx) }), L.jsx("small", { children: `\u7D2F\u8BA1 ${_bytes(node.total_tx)}` })] }),
          L.jsxs("div", { className: "node-download", children: [L.jsx("span", { children: "\u2193" }), L.jsx("strong", { children: _rate(m2?.net_rx) }), L.jsx("small", { children: `\u7D2F\u8BA1 ${_bytes(node.total_rx)}` })] })
        ] }),
        cardStyle === "detailed" && L.jsx("div", { className: "node-expiry-line", children: `\u5230\u671F ${node.expires_at || "\u957F\u671F\u6709\u6548"} \xB7 ${Ai(node) || "\u65E0\u671F\u9650"}` }),
        latency && L.jsx(er, { node, lines: latencyLines, onOpen: onOpenLatency || onOpen, adaptive: true })
      ] }) : L.jsx("p", { className: "node-no-data", children: "\u8FD8\u6CA1\u6709\u63A5\u5165\u3002\u5728\u540E\u53F0\u751F\u6210\u5B89\u88C5\u547D\u4EE4\u5E76\u6267\u884C\u4E00\u6B21\u3002" })
    ]
  });
}
export { _dataNumber, _bytes, _rate, _stamp, _clock, _lastSeen, _OfflineLabel, _useTrafficStats, Ci as _quotaUsed };
let _nodeDisplayConfig = { pveVmNodes: "21\n16", integratedGpuNodes: "" };
function _nodeMapping(text, node) {
  for (const row of String(text || "").split(/\r?\n/)) {
    const at2 = row.indexOf("=");
    if (at2 < 0) continue;
    const key = row.slice(0, at2).trim(), value = row.slice(at2 + 1).trim();
    if (value && (key === String(node.id) || key === node.name)) return value;
  }
  return null;
}
function _virtualizationInfo(node) {
  const explicit = String(_nodeDisplayConfig.pveVmNodes || "").split(/\r?\n/).map((row) => row.trim()).filter(Boolean);
  const platform = [node.hypervisor, node.virtualization_platform, node.host_platform, node.virt].filter((value) => typeof value === "string").join(" ");
  const confirmed = explicit.includes(String(node.id)) || explicit.includes(node.name);
  if (confirmed || /proxmox|\bpve\b/i.test(platform)) return { label: "PVE VM", detail: "PVE \u865A\u62DF\u673A", title: confirmed ? "\u7528\u6237\u786E\u8BA4\u7684 PVE \u865A\u62DF\u673A" : "\u5E73\u53F0\u5B57\u6BB5\u6807\u8BC6\u4E3A PVE \u865A\u62DF\u673A" };
  const virt = String(node.virt || "").trim();
  if (virt && virt !== "none") return { label: virt.toUpperCase(), detail: virt.toUpperCase(), title: "\u63A2\u9488\u4E0A\u62A5\u7684\u865A\u62DF\u5316\u7C7B\u578B" };
  return null;
}
function _integratedGpuInfo(node) {
  const name = (value) => typeof value === "string" ? value.trim() : value && typeof value === "object" ? name(value.name || value.model || value.product) : "";
  const direct = [node.igpu_name, node.igpu, node.integrated_gpu, node.metrics?.igpu_name, node.metrics?.igpu, node.metrics?.integrated_gpu];
  for (const value of direct) {
    const text = name(value);
    if (text) return { name: text, source: "\u63A2\u9488\u4E0A\u62A5" };
  }
  const generic = [node.gpu_name, node.gpu_model, node.gpu, node.metrics?.gpu_name, node.metrics?.gpu, ...Array.isArray(node.gpus) ? node.gpus : []];
  for (const value of generic) {
    const text = name(value);
    if (text && (/Intel.*(?:UHD|HD Graphics|Iris)|Radeon.*Graphics/i.test(text) || value?.integrated === true)) return { name: text, source: "\u63A2\u9488\u4E0A\u62A5" };
  }
  const manual = _nodeMapping(_nodeDisplayConfig.integratedGpuNodes, node);
  if (manual) return { name: manual, source: "\u624B\u52A8\u914D\u7F6E" };
  if (!_virtualizationInfo(node) && /\bE-2274G\b/i.test(node.cpu_name || "")) return { name: "Intel UHD Graphics P630", source: "CPU \u89C4\u683C\u63A8\u5B9A", inferred: true };
  return { name: "\u672A\u4E0A\u62A5", source: "\u63A5\u53E3\u5C1A\u672A\u63D0\u4F9B\u6838\u663E\u578B\u53F7" };
}
export { _virtualizationInfo, _integratedGpuInfo };
